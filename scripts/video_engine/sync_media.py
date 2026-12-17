# -*- coding: utf-8 -*-
"""public/mavzular/*/media/info.json fayllaridan lib/media.ts ni yaratadi (video davomiyligi va bo‘limlari)."""
import json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent.parent / "RTR_Otorinolaringologiya"
out = {}
for info in sorted((ROOT / "public" / "mavzular").glob("*/media/info.json")):
    d = json.loads(info.read_text(encoding="utf-8"))
    if not (info.parent / "video.mp4").exists():
        continue
    sec = int(round(d["duration"]))
    out[d["slug"]] = {
        "duration": f"{sec // 60:02d}:{sec % 60:02d}",
        "chapters": [{"time": c["time"], "label": c["label"], "tag": f"{i + 1:02d}"} for i, c in enumerate(d["chapters"])],
    }
ts = "// Avtomatik yaratilgan (sync_media.py). Qo‘lda tahrirlamang.\nexport const MEDIA: Record<string, { duration: string; chapters: { time: number; label: string; tag: string }[] }> = " + json.dumps(out, ensure_ascii=False, indent=2) + ";\n"
(ROOT / "lib" / "media.ts").write_text(ts, encoding="utf-8")
print("media.ts:", ", ".join(out))
