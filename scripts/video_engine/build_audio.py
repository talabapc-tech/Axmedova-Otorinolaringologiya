# -*- coding: utf-8 -*-
"""Uzbek neural TTS + word-level timestamps + per-frame RMS audio envelope builder."""
import asyncio, json, pathlib, subprocess, sys
import numpy as np
import edge_tts
import imageio_ffmpeg

FPS = 30
PRE_PAD = 0.55    # smooth visual entrance before voice starts
POST_PAD = 0.95   # breathing pause at end of slide

FF = imageio_ffmpeg.get_ffmpeg_exe()


def run_ff(args):
    subprocess.run([FF, "-y", "-loglevel", "error"] + args, check=True)


def decode_pcm_mono(mp3_path: pathlib.Path, sr: int = 24000) -> np.ndarray:
    cmd = [FF, "-loglevel", "error", "-i", str(mp3_path), "-f", "s16le", "-ac", "1", "-ar", str(sr), "pipe:1"]
    res = subprocess.run(cmd, stdout=subprocess.PIPE, check=True)
    return np.frombuffer(res.stdout, dtype=np.int16).astype(np.float32) / 32768.0


def compute_rms_per_frame(samples: np.ndarray, sr: int, total_dur: float, pre_pad: float) -> list[float]:
    n_frames = max(1, int(round(total_dur * FPS)))
    out = []
    # Normalize against 96th percentile energy so waveform always looks lively
    abs_s = np.abs(samples)
    ref = float(np.percentile(abs_s, 96)) if len(abs_s) > 0 else 0.1
    ref = max(ref, 0.04)
    for f in range(n_frames):
        t0 = f / FPS - pre_pad
        t1 = (f + 1) / FPS - pre_pad
        if t1 <= 0 or t0 >= len(samples) / sr:
            out.append(0.0)
            continue
        i0 = max(0, int(t0 * sr))
        i1 = min(len(samples), max(i0 + 1, int(t1 * sr)))
        seg = samples[i0:i1]
        rms = float(np.sqrt(np.mean(seg * seg))) if len(seg) > 0 else 0.0
        val = min(1.0, (rms / ref) * 1.15)
        out.append(round(val, 3))
    return out


async def synthesize_slide(text: str, voice: str, rate: str, mp3_path: pathlib.Path):
    comm = edge_tts.Communicate(text, voice, rate=rate, boundary="WordBoundary")
    words = []
    audio_chunks = bytearray()
    async for chunk in comm.stream():
        if chunk["type"] == "audio":
            audio_chunks.extend(chunk["data"])
        elif chunk["type"] == "WordBoundary":
            words.append({
                "text": chunk["text"],
                "start": round(chunk["offset"] / 1e7, 3),
                "end": round((chunk["offset"] + chunk["duration"]) / 1e7, 3),
            })
    mp3_path.write_bytes(bytes(audio_chunks))
    return words


async def build(script_path: pathlib.Path, work_dir: pathlib.Path, out_audio_mp3: pathlib.Path):
    data = json.loads(script_path.read_text(encoding="utf-8"))
    voice = data.get("voice", "uz-UZ-MadinaNeural")
    rate = data.get("rate", "-4%")
    work_dir.mkdir(parents=True, exist_ok=True)
    out_audio_mp3.parent.mkdir(parents=True, exist_ok=True)

    padded_wavs = []
    timeline_slides = []
    cursor = 0.0

    # Synthesize all slides concurrently (caches raw mp3 + words json)
    async def get_slide_tts(idx, slide):
        raw_mp3 = work_dir / f"s{idx:02d}_raw.mp3"
        words_json = work_dir / f"s{idx:02d}_words.json"
        if raw_mp3.exists() and words_json.exists():
            return json.loads(words_json.read_text(encoding="utf-8"))
        words = await synthesize_slide(slide["narration"], voice, rate, raw_mp3)
        words_json.write_text(json.dumps(words, ensure_ascii=False), encoding="utf-8")
        return words

    all_words = await asyncio.gather(*(get_slide_tts(i, s) for i, s in enumerate(data["slides"], 1)))

    for idx, (slide, words) in enumerate(zip(data["slides"], all_words), 1):
        raw_mp3 = work_dir / f"s{idx:02d}_raw.mp3"
        pad_wav = work_dir / f"s{idx:02d}_pad.wav"

        samples = decode_pcm_mono(raw_mp3, sr=24000)
        speech_dur = len(samples) / 24000.0
        pre = PRE_PAD if idx > 1 else 0.75
        post = POST_PAD if idx < len(data["slides"]) else 1.4
        total_dur = round(pre + speech_dur + post, 3)

        # Shift word timings by pre-padding
        shifted_words = [
            {
                "text": w["text"],
                "start": round(w["start"] + pre, 3),
                "end": round(w["end"] + pre, 3),
            }
            for w in words
        ]
        rms_frames = compute_rms_per_frame(samples, 24000, total_dur, pre)

        # Build exact padded WAV for seamless audio track
        pre_ms = int(round(pre * 1000))
        run_ff([
            "-i", str(raw_mp3),
            "-af", f"adelay={pre_ms}|{pre_ms},apad=pad_dur={post:.3f},loudnorm=I=-16:TP=-1.5:LRA=11",
            "-t", f"{total_dur:.3f}",
            "-ar", "44100", "-ac", "2", "-c:a", "pcm_s16le",
            str(pad_wav),
        ])
        padded_wavs.append(pad_wav)

        timeline_slides.append({
            **slide,
            "slideIndex": idx - 1,
            "startTime": round(cursor, 3),
            "duration": total_dur,
            "speechDuration": round(speech_dur, 3),
            "prePad": pre,
            "words": shifted_words,
            "rms": rms_frames,
        })
        cursor = round(cursor + total_dur, 3)
        print(f"  Slide {idx:02d}: speech={speech_dur:.2f}s total={total_dur:.2f}s words={len(shifted_words)}", flush=True)

    # Concatenate all padded wavs using relative filenames (safe when parent path contains apostrophe!)
    concat_txt = work_dir / "audio_concat.txt"
    concat_txt.write_text("".join(f"file '{p.name}'\n" for p in padded_wavs), encoding="utf-8")
    master_wav = work_dir / "master_audio.wav"
    run_ff(["-f", "concat", "-safe", "0", "-i", str(concat_txt), "-c:a", "pcm_s16le", str(master_wav)])
    run_ff(["-i", str(master_wav), "-c:a", "libmp3lame", "-b:a", "128k", str(out_audio_mp3)])

    timeline = {
        "slug": data["slug"],
        "code": data["code"],
        "type": data["type"],
        "hours": data["hours"],
        "module": data["module"],
        "spec": data["spec"],
        "teacher": data["teacher"],
        "org": data["org"],
        "title": data["title"],
        "subtitle": data["subtitle"],
        "fps": FPS,
        "width": 1920,
        "height": 1080,
        "totalDuration": cursor,
        "totalFrames": int(round(cursor * FPS)),
        "slides": timeline_slides,
    }
    (work_dir / "timeline.json").write_text(json.dumps(timeline, ensure_ascii=False), encoding="utf-8")
    print(f"Done! Total duration: {cursor:.2f}s ({timeline['totalFrames']} frames). Audio: {out_audio_mp3}")


if __name__ == "__main__":
    script = pathlib.Path(sys.argv[1])
    work = pathlib.Path(sys.argv[2])
    mp3 = pathlib.Path(sys.argv[3])
    asyncio.run(build(script, work, mp3))
