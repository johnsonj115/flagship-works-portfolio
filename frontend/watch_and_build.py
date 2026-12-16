import os
import signal
import subprocess
import sys
import time
from datetime import datetime

DOCS_ROOT = "/docs"
WATCH_TARGETS = [
    os.path.join(DOCS_ROOT, "zensical.toml"),
    os.path.join(DOCS_ROOT, "docs"),
    os.path.join(DOCS_ROOT, "overrides"),
]

running = True


def handle_sig(signum, frame):
    global running
    print(f"[{datetime.now().isoformat(timespec='seconds')}] Received signal {signum}, shutting down watcher.", flush=True)
    running = False


signal.signal(signal.SIGTERM, handle_sig)
signal.signal(signal.SIGINT, handle_sig)


def snapshot_mtimes() -> dict:
    snap = {}
    for target in WATCH_TARGETS:
        if os.path.isfile(target):
            try:
                st = os.stat(target)
                snap[target] = (st.st_mtime_ns, st.st_size)
            except OSError:
                pass
        elif os.path.isdir(target):
            for root, dirs, files in os.walk(target):
                dirs[:] = [d for d in dirs if not d.startswith(".")]
                for fn in files:
                    if fn.startswith("."):
                        continue
                    fp = os.path.join(root, fn)
                    try:
                        st = os.stat(fp)
                        snap[fp] = (st.st_mtime_ns, st.st_size)
                    except OSError:
                        pass
    return snap


def run_build(clean: bool = False):
    cmd = ["zensical", "build"] + (["--clean"] if clean else [])
    ts = datetime.now().isoformat(timespec="seconds")
    print(f"[{ts}] Running {' '.join(cmd)} ...", flush=True)
    res = subprocess.run(cmd, cwd=DOCS_ROOT, capture_output=True, text=True)
    if res.stdout.strip():
        print(res.stdout.strip(), flush=True)
    if res.stderr.strip():
        print(res.stderr.strip(), file=sys.stderr, flush=True)
    status = "succeeded" if res.returncode == 0 else f"failed (exit {res.returncode})"
    print(f"[{datetime.now().isoformat(timespec='seconds')}] Build {status}.", flush=True)


def main():
    run_build(clean=True)
    last_snap = snapshot_mtimes()
    print(f"[{datetime.now().isoformat(timespec='seconds')}] Watching {len(last_snap)} source files for changes...", flush=True)

    while running:
        time.sleep(2.0)
        if not running:
            break
        cur_snap = snapshot_mtimes()
        if cur_snap != last_snap:
            # Debounce multi-file or editor saves
            time.sleep(1.5)
            cur_snap = snapshot_mtimes()
            files_removed = bool(set(last_snap) - set(cur_snap))
            run_build(clean=files_removed)
            last_snap = cur_snap


if __name__ == "__main__":
    main()
