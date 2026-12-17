# -*- coding: utf-8 -*-
"""Bitta mavzu uchun to‘liq video quvuri:
ovoz (edge-tts) -> orqa fon musiqasi (ducking) -> LOR sprite'lar (Chrome) -> 1080p MP4 -> tekshiruv.

Foydalanish: python build_topic.py <slug> [<slug> ...]
"""
import pathlib, subprocess, sys, shutil, json

ENG = pathlib.Path(__file__).resolve().parent
ROOT = ENG.parent.parent                       # .../Otorinolaringologiya
SITE = ROOT / "RTR_Otorinolaringologiya"


def run(cmd):
    print(">>", " ".join(str(c) for c in cmd), flush=True)
    subprocess.run([str(c) for c in cmd], check=True)


def build(slug: str):
    script = ENG / f"{slug}_script.json"
    work = ENG / f"work_{slug}"
    media = SITE / "public" / "mavzular" / slug / "media"
    media.mkdir(parents=True, exist_ok=True)
    sprites = work / "sprites"
    previews = work / "final_previews"

    voice_mp3 = work / "voice_only.mp3"
    run([sys.executable, ENG / "build_audio.py", script, work, voice_mp3])
    master = work / "master_audio.wav"
    mix_wav = work / "master_mix.wav"
    run([sys.executable, ENG / "mix_music.py", master, mix_wav, media / "audio.mp3", slug])
    run(["node", ENG / "extract_sprites.mjs", work / "timeline.json", sprites])
    run([sys.executable, ENG / "compose_video.py", work / "timeline.json", sprites, mix_wav,
         media / "video.mp4", media / "poster.jpg", previews])
    run([sys.executable, ENG / "verify_video.py", media / "video.mp4"])
    tl = json.loads((work / "timeline.json").read_text(encoding="utf-8"))
    info = {"slug": slug, "duration": tl["totalDuration"],
            "chapters": [{"time": int(s["startTime"]), "label": s["title"]} for s in tl["slides"]]}
    (media / "info.json").write_text(json.dumps(info, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"DONE {slug}: {tl['totalDuration']:.1f}s", flush=True)


if __name__ == "__main__":
    for s in sys.argv[1:]:
        build(s)
