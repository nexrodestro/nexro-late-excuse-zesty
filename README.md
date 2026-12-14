# The Funniest One-Line Late Excuse

Entry for make.fun competition
`u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb`.

`main.ts` is a dependency-free Node TypeScript program. It writes one
single-sentence late excuse (59 characters, no trailing newline) to
`/output/entry.txt`. Set `ENTRY_OUTPUT` to override the output path
for local testing.

The program is deterministic: every run writes the same bytes. It
self-checks the gate before writing — length between 1 and 160
characters, a single line, and exactly 59 characters.

Run it with:

```sh
node main.ts
```
