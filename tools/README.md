# tools/

Needs `python3` and `node`. Run from the repo root.

- `python3 tools/build.py` writes `data.js` from `worlds/` and `src/data.template.js`; `--check` exits 1 if `data.js` is out of date.
- `python3 tools/check.py` is the validation suite (exit 1 on any failure). Run it before every commit.
- `tools/scene_lib.py` is a library for scripted edits: `State()` parses `data.js`; `scene_world()` rebuilds a world as scenes with matched sets; `write_world_files()` writes the result back to `worlds/`; `harness()` runs the real quick-page prompt code for every world and tension; `commit_many()` makes one atomic commit (set `GITHUB_TOKEN` in the environment; never in a file).

Environment: `COUPLES_ROOT` points the tools at another checkout (default: the repo these tools are in). Files missing locally are read from GitHub.

## Authoring helpers in scene_lib.py (not used by check.py)
`check.py` only needs `STUBS`, `run_js`, `harness`, `metric`, `worlds_of` and `inline_of` from `scene_lib.py`. The rest (`State`, `scene_world`, `write_world_files`, `commit_many`, `raw_live`) are authoring helpers used by one-off edit scripts: load every world, rebuild a world from scenes, write the world files, and commit several files atomically through the git data API (needs `GITHUB_TOKEN`). They look unused to static analysers (vulture) but are kept on purpose.
