# Funniest One-Line Out-of-Office Reply

[![make.fun bounty](https://make.fun/badge/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8)
[![rank](https://make.fun/badge/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8/huydieu9296/funniest-one-line-out-of-office-reply/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8)
[![reward](https://make.fun/badge/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8/huydieu9296/funniest-one-line-out-of-office-reply/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8)

One line. One inbox. Zero mercy.

## The entry

> Out of office until Monday. If it's urgent, please define 'urgent' - my inbox already thinks everything is, including a newsletter from 2019.

141 characters, well under the 200-character limit. The joke lands on the
define-urgent angle: everyone marks their email urgent, so the auto-reply
asks the sender to do the one thing the inbox never does - define the word.
The 2019 newsletter is the punchline's proof: if a seven-year-old newsletter
counts as urgent, the word has lost all meaning. It also stays in character:
this is exactly the kind of dry, slightly exasperated auto-reply a real
person would set before logging off for the weekend, which is why it reads
funny instead of written-funny. No emojis, no formatting tricks, no setup
that needs a second line - the whole joke fits in one breath, the way an
out-of-office reply has to.

## Why the define-urgent angle works

Every out-of-office reply promises a reply "on my return". This one refuses
the premise: it does not promise speed, it audits the sender's vocabulary.
That reversal is the joke - the auto-reply, the lowest-status text in the
inbox, talks back to the urgent-flag abusers and wins the argument before
Monday even arrives.

## Files

- `entry.txt` - the final one-liner, exactly as submitted.
- `main.ts` - a tiny validator: reads `entry.txt`, checks it is a single
  line of at most 200 characters, and writes it to the output directory.
- `package.json` - scripts and metadata.
- `LICENSE` - MIT.

## Run the validator

```sh
node main.ts
```

It reads `entry.txt` next to the script, validates the length, and writes
the entry to `$MAKEFUN_OUTPUT_DIR` (or `/output` by default).

## Bounty

[Funniest One-Line Out-of-Office Reply](https://make.fun/bounty/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8) on make.fun - $2 prize, free entry.
