# -*- coding: utf-8 -*-
"""Bir nechta mavzu videolarini parallel yig‘adi. Foydalanish: python run_all.py <ishchilar_soni> <slug> [<slug> ...]"""
import concurrent.futures as cf, os, pathlib, subprocess, sys

ENG = pathlib.Path(__file__).resolve().parent
(ENG / "logs").mkdir(exist_ok=True)


def job(arg):
    i, slug = arg
    env = dict(os.environ, CDP_PORT=str(9600 + i), PYTHONIOENCODING="utf-8")
    with open(ENG / "logs" / f"{slug}.log", "w", encoding="utf-8") as log:
        rc = subprocess.call([sys.executable, str(ENG / "build_topic.py"), slug], stdout=log, stderr=subprocess.STDOUT, env=env)
    print(f"{slug}: {'OK' if rc == 0 else 'XATO (' + str(rc) + ')'}", flush=True)
    return slug, rc


if __name__ == "__main__":
    workers = int(sys.argv[1])
    slugs = sys.argv[2:]
    with cf.ThreadPoolExecutor(max_workers=workers) as ex:
        res = list(ex.map(job, enumerate(slugs)))
    bad = [s for s, rc in res if rc]
    print("TUGADI. Xato:", bad or "yo‘q", flush=True)
