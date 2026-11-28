# makefun-x-reposts-02 entry

Entry for the make.fun bounty "Get the most reposts and likes on make.fun's newest X posts".

## The entry

Three quote posts from [@Z_Metaverse](https://x.com/Z_Metaverse), each quoting a different one of
make.fun's newest posts on [@makefunai](https://x.com/makefunai), each carrying "make.fun" and the
play code `makefun-reef-binder-osprey` in its own words. The posts are listed in `POSTS.json`:

1. https://x.com/Z_Metaverse/status/2126534813712867560 — quotes make.fun's P vs NP desk bounty post
2. https://x.com/Z_Metaverse/status/2126535847143248164 — quotes make.fun's $1,000 Minecraft bounty post
3. https://x.com/Z_Metaverse/status/2126536430608621890 — quotes make.fun's $1,000 Minecraft announcement post

Score: 2 points per repost, 2 per quote, 1 per like across all listed posts; top 50 share $500.
Deadline: 28 Nov 2026, 14:30 WIB.

## What the program does

`main.ts` (Node 22, standard library only) copies `POSTS.json` from the repository root to the
output directory, where the make.fun gate reads it. Before copying, it validates `POSTS.json`:
it must parse as JSON and hold a non-empty `posts` array of `https://x.com/<handle>/status/<digits>`
URLs, otherwise it fails with a clear error and a non-zero exit. Nothing the program writes about
the posts is scored.

Run it locally the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`.

## License

MIT — see `LICENSE`.
