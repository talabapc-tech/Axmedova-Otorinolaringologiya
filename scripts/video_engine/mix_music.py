# -*- coding: utf-8 -*-
"""Orqa fon musiqasini sintez qiladi (original, mualliflik huquqisiz ambient musiqa)
va diktor ovozi ustiga «ducking» (sidechain) bilan aralashtiradi: ovoz gapirganda musiqa pasayadi,
pauzalarda yengil ko‘tariladi — gapiruvchi ovozi har doim aniq eshitiladi.

Foydalanish: python mix_music.py <voice.wav> <out_mix.wav> <out_mix.mp3> <seed>
"""
import subprocess, sys, wave, zlib
import numpy as np
import imageio_ffmpeg

SR = 44100
FF = imageio_ffmpeg.get_ffmpeg_exe()

# nota chastotalari (Gs)
def midi(n):
    return 440.0 * 2 ** ((n - 69) / 12.0)

# Bir nechta yumshoq progressiyalar (MIDI ildiz, akkord intervallari)
PROGS = [
    [(57, (0, 3, 7, 10)), (53, (0, 4, 7, 11)), (60, (0, 4, 7, 11)), (55, (0, 4, 7, 10))],   # Am7 Fmaj7 Cmaj7 G7
    [(50, (0, 3, 7, 10)), (58, (0, 4, 7, 11)), (53, (0, 4, 7, 11)), (57, (0, 3, 7, 10))],   # Dm7 Bbmaj7 Fmaj7 Am7
    [(60, (0, 4, 7, 11)), (57, (0, 3, 7, 10)), (53, (0, 4, 7, 11)), (55, (0, 4, 7, 9))],     # Cmaj7 Am7 Fmaj7 G6
    [(52, (0, 3, 7, 10)), (48, (0, 4, 7, 11)), (55, (0, 4, 7, 10)), (50, (0, 3, 7, 10))],   # Em7 Cmaj7 G7 Dm7
    [(55, (0, 4, 7, 11)), (52, (0, 3, 7, 10)), (57, (0, 3, 7, 10)), (50, (0, 4, 7, 10))],   # Gmaj7 Em7 Am7 D7
]


def reverb(x, rng, length=2.2, mix=0.35):
    n = int(SR * length)
    ir = rng.standard_normal(n) * np.exp(-np.linspace(0, 6.5, n))
    ir[:200] *= np.linspace(0, 1, 200)
    out = np.empty_like(x)
    for ch in range(2):
        L = len(x) + n
        N = 1 << (L - 1).bit_length()
        y = np.fft.irfft(np.fft.rfft(x[:, ch], N) * np.fft.rfft(ir, N), N)[: len(x)]
        out[:, ch] = x[:, ch] * (1 - mix) + y * mix * 0.35
    return out


def synth(duration, seed):
    rng = np.random.default_rng(seed)
    prog = PROGS[seed % len(PROGS)]
    chord_len = 8.0
    n = int(duration * SR) + SR
    t = np.arange(n) / SR
    pad = np.zeros((n, 2))
    arp = np.zeros((n, 2))
    nchords = int(duration / chord_len) + 2
    for ci in range(nchords):
        root, ivs = prog[ci % len(prog)]
        t0 = ci * chord_len
        i0 = int(t0 * SR)
        seg = int((chord_len + 3.0) * SR)
        i1 = min(n, i0 + seg)
        if i0 >= n:
            break
        tt = (np.arange(i1 - i0)) / SR
        # yumshoq attack/release
        env = np.minimum(1.0, tt / 2.2) * np.clip((chord_len + 3.0 - tt) / 3.0, 0, 1)
        for k, iv in enumerate([0] + list(ivs)):
            f = midi(root + iv - (12 if k == 0 else 0))
            for det, pan in ((-0.0035, 0.35), (0.0035, 0.65)):
                ff = f * (1 + det)
                w = (np.sin(2 * np.pi * ff * tt) + 0.35 * np.sin(4 * np.pi * ff * tt) + 0.12 * np.sin(6 * np.pi * ff * tt))
                w *= 0.06 * env * (0.85 + 0.15 * np.sin(2 * np.pi * (0.07 + 0.02 * k) * tt + k))
                pad[i0:i1, 0] += w * (1 - pan)
                pad[i0:i1, 1] += w * pan
        # arpej (pluck) — sekin, notalar akkord tovushlaridan
        step = 0.75
        notes = [root + 12 + iv for iv in ivs] + [root + 24 + ivs[0]]
        tpos = t0
        j = 0
        while tpos < t0 + chord_len and tpos < duration:
            nn = notes[(j * 2 + int(rng.integers(0, 2))) % len(notes)]
            f = midi(nn)
            L = int(2.4 * SR)
            a = int(tpos * SR)
            b = min(n, a + L)
            if b > a:
                tau = (np.arange(b - a)) / SR
                vel = 0.5 + 0.5 * rng.random()
                w = (np.sin(2 * np.pi * f * tau) + 0.25 * np.sin(4 * np.pi * f * tau)) * np.exp(-tau * 1.9) * 0.05 * vel
                w *= np.minimum(1.0, tau / 0.01)
                pan = 0.25 + 0.5 * rng.random()
                arp[a:b, 0] += w * (1 - pan)
                arp[a:b, 1] += w * pan
            tpos += step * (1.0 if rng.random() > 0.2 else 2.0)
            j += 1
    x = pad[:n] + arp[:n]
    # oddiy aks-sado (delay)
    d = int(0.42 * SR)
    echo = np.zeros_like(x)
    echo[d:] = arp[:n][:-d] * 0.35
    x = x + echo
    x = reverb(x, rng)
    x = x[: int(duration * SR)]
    # yumshoq kiritish/chiqarish
    fi = int(2.0 * SR); fo = int(3.0 * SR)
    x[:fi] *= np.linspace(0, 1, fi)[:, None]
    x[-fo:] *= np.linspace(1, 0, fo)[:, None]
    peak = np.max(np.abs(x)) or 1.0
    x = x / peak * 0.5
    return x


def write_wav(path, x):
    pcm = (np.clip(x, -1, 1) * 32767).astype(np.int16)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(pcm.tobytes())


def wav_duration(path):
    with wave.open(str(path), "rb") as w:
        return w.getnframes() / w.getframerate()


def main():
    voice, out_wav, out_mp3, seed_s = sys.argv[1:5]
    seed = zlib.crc32(seed_s.encode()) % 100000
    dur = wav_duration(voice)
    music = synth(dur + 1.0, seed)
    mpath = str(voice).replace(".wav", "_music.wav")
    write_wav(mpath, music)
    # musiqa ovoz ostida: sidechain ducking; musiqa sathi ovozdan ancha past
    flt = (
        "[0:a]asplit=2[v1][v2];"
        "[1:a]volume=0.50,aformat=sample_rates=44100:channel_layouts=stereo[m];"
        "[m][v1]sidechaincompress=threshold=0.05:ratio=3:attack=40:release=900:makeup=1[duck];"
        "[v2][duck]amix=inputs=2:duration=first:weights='1 0.9':normalize=0,alimiter=limit=0.95[o]"
    )
    subprocess.run([FF, "-y", "-loglevel", "error", "-i", str(voice), "-i", mpath, "-filter_complex", flt,
                    "-map", "[o]", "-ar", "44100", "-ac", "2", "-c:a", "pcm_s16le", out_wav], check=True)
    subprocess.run([FF, "-y", "-loglevel", "error", "-i", out_wav, "-c:a", "libmp3lame", "-b:a", "160k", out_mp3], check=True)
    print(f"MUSIC MIX OK: {out_wav} ({dur:.1f}s)")


if __name__ == "__main__":
    main()
