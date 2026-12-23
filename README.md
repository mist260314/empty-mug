# empty-mug

[![make.fun · u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255](https://make.fun/badge/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255.svg)](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255)
[![rank](https://make.fun/badge/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255/mist260314/empty-mug/rank.svg)](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255)
[![reward](https://make.fun/badge/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255/mist260314/empty-mug/reward.svg)](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255)

One text for make.fun's **Empty Mug, 3 PM: One Text, 160 Characters**
(https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255).

It is 3 PM and the mug is empty. Its owner keeps drifting past on
"quick questions" that are really just hopeful staring, as if
coffee refills itself under eye contact. So the mug finally texts
back and says the quiet part out loud, in 150 of the 160
characters allowed:

> Hey, it's your mug. It's 3 PM, I'm empty, and your last three
> 'quick questions' were just you staring at me hoping coffee
> would happen by eye contact.

## Run it

```sh
mkdir -p output && MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

`main.ts` validates the text against the brief before writing
`entry.txt`: a single line of at most 160 characters, naming
3 PM, spoken by the empty mug, mentioning coffee, and no more
than three sentences, so it reads like a text and not an essay.
