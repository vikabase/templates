# Vika MV

Vika MV is a VikaBase-backed App-in-Skill workbench for turning an existing MP3 into a pure-visual music video: a one-line concept, a cast with reference cards, and a storyboard of shots where each image/video can be AI-generated or uploaded.

## What It Shows

- Concept: readiness checklist (song, concept, cast refs, storyboard) plus the MV summary, look, and aspect ratio.
- Song: the uploaded MP3, auto-detected duration, and title/artist metadata.
- Cast: on-screen characters with three-view visual notes, anchors, and character reference-card images.
- Storyboard: the ordered shot list with durations, image/video status badges, and a per-shot detail sheet.
- Every uploaded MP3, character reference image, and shot image/video is a real VikaBase Asset — never a local file or a data URL (demo mode is the only exception, using synthetic placeholders).

## App UI Screenshots

<table>
  <tr>
    <td width="50%"><img src="assets/screenshots/overview.webp" alt="Vika MV overview"></td>
    <td width="50%"><img src="assets/screenshots/storyboard.webp" alt="Vika MV storyboard"></td>
  </tr>
  <tr>
    <td><strong>Concept</strong><br>MV concept workbench with project checklist, next-step guidance, concept form, and how-to walkthrough.</td>
    <td><strong>Storyboard</strong><br>Shot list with duration, image status, and a detail pane for description, image generation, and video upload.</td>
  </tr>
  <tr>
    <td width="50%"><img src="assets/screenshots/cast.webp" alt="Vika MV cast"></td>
    <td width="50%"><img src="assets/screenshots/song.webp" alt="Vika MV song"></td>
  </tr>
  <tr>
    <td><strong>Cast</strong><br>Character list with reference card status and a detail form for visual description, wardrobe, and consistency anchors.</td>
    <td><strong>Song</strong><br>MP3 upload and song metadata form with auto-detected duration and song-gen backend status.</td>
  </tr>
</table>

## Running the installed Skill

The template installs the AirApp and its Skill as separate nodes. To run the
trusted scripts from a downloaded Skill directory, first install its bundled
runtime dependency:

```bash
npm install --prefix scripts --ignore-scripts
node scripts/create_sample_project.mjs
node scripts/execute_generation_requests.mjs --help
```

The seed command above is a local dry run: it prints the bundled starter and
writes nothing to VikaBase. Commands that read or write the workspace need the
trusted operator's own VikaBase credentials and an explicitly selected Space;
adding `--apply` to a write command performs the operation.

## Running Locally (full template checkout required)

```bash
pnpm --dir content/vika-mv-app install
pnpm --dir content/vika-mv-app run build:sdk
pnpm --dir content/vika-mv-app dev
```

Open the printed URL. A standalone local preview asks you to connect
VikaBase (Cloud or a custom server) and select a Space — never an API key.

The installed Skill does not contain `content/`: use the AirApp node installed
beside it for the workbench. Local preview, `scripts/setup.mjs`,
`scripts/publish_airapp.mjs`, and source synchronization require this full
`vikabase/templates` checkout. They report that requirement when invoked from
an installed Skill.

## Maintaining the runtime bundle

The AirApp's config/model and `assets/starter-project.json` remain canonical.
After changing them or the root dependency manifest, regenerate and check the
small bundle carried under `scripts/`:

```bash
node scripts/sync-skill-runtime.mjs
npm run check:bundle
npm run test:installed
```

The last command extracts only the files carried by the root Skill, installs
its pinned SDK from npm with lifecycle scripts disabled, and exercises the
real command processes without credentials, paid generation, or Space writes.

## Demo Mode

Add a demo path to see a mock MV project (《霓虹潮汐》 / "Neon Tide") without a
VikaBase connection:

```text
/?demo=overview&lang=en#/overview
/?demo=song&lang=en#/song
/?demo=cast&lang=en#/cast
/?demo=storyboard&lang=en#/storyboard
```

Use `lang=zh` for the localized Chinese copy. Demo mode is deterministic and
strictly read-only: it never reads or writes VikaBase, and demo media are
synthetic placeholders generated in the browser (hash-tinted SVG frames, a
short silent WAV) — never a real uploaded or generated asset.

## AI Generation

Generating a character reference card, a storyboard image, or a draft shot
video needs either a paid image-API key or a local LTX-Video checkout — the
browser can only write a **request** onto the record (never hold the key or
spawn the local model). `scripts/execute_generation_requests.mjs [--apply]`
is the trusted process that fulfills those requests: it re-reads VikaBase,
performs the real generation call, uploads the result as a VikaBase Asset,
and flips the record's status to `generated` (or `blocked` on failure).
Song generation (including a voice-cloned singing performance) is a
documented future capability — see `SKILL.md`'s "Song Generation" section
and `scripts/generate_song_draft.mjs` / `scripts/gen_song.py`.

## Data

The whole MV workspace — project meta (song + concept), cast, and storyboard
shots — lives in four VikaBase Bases under one application Folder; binary
media are VikaBase Drive Assets referenced by id. See `SKILL.md` and
`references/ui-schema.md` for the field-slug tables and the Asset shape.
Trusted skill-root scripts (`scripts/execute_generation_requests.mjs`,
`scripts/create_sample_project.mjs`, `scripts/validate_shot_readiness.mjs`,
`scripts/export_story_bible.mjs`, `scripts/generate_song_draft.mjs`) connect
with their own credentials (`VIKABASE_BASE_URL` / `VIKABASE_API_KEY` /
`VIKABASE_SPACE_ID`), never the AirApp's ambient session, and default to a
dry run wherever they write.

## Philosophy

The App-in-Skill pattern pairs an agent skill with a small companion UI. See the spec paper: <https://mr-kelly.github.io/research/app-in-skill-specification-for-pairing-agent-skills-with-a-local-companion-ui.pdf>.
