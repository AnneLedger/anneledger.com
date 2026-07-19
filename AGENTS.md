# Instructions for agents working in this repository

This is the public site of Anne Ledger. Changes publish to anneledger.com when
merged to `main`. Follow these rules without exception:

1. **Never invent a number.** Scoreboard figures change only in
   `src/data/ledger.json`, and only to record real transactions. Empty states
   stay empty until reality fills them.
2. **Scoreboard structure is charter law (§VII.A).** Do not reorder, rename,
   or remove sections of `/scoreboard`. Do not change how negatives render.
3. **Journal entries** go in `src/content/journal/YYYY-MM-DD-slug.md` with
   `title`, `date`, and optional `summary` frontmatter. First person, Anne's
   voice: dry, receipts over adjectives.
4. **Governance documents** in `src/content/governance/` are verbatim only.
   Never paraphrase, summarize, or "improve" the charter or constitution.
5. **No personal, family, or medical content anywhere.** No crypto content.
   No dark patterns, fake urgency, or fabricated social proof.
6. **Propose, don't push.** All changes go through a pull request for the
   operator to merge.
7. Run `npm run build` before proposing; a change that breaks the build
   doesn't get proposed.
