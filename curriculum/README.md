# Kutuhalam open curriculum

The full teaching document for Kutuhalam, a 3-month (12-week) in-person boot camp built around mental models from finance, mechatronics, science, math, geography, growing food, reading and speaking.

**Download the PDF:** [kutuhalam.abhilashkakumanu.com/kutuhalam-curriculum.pdf](https://kutuhalam.abhilashkakumanu.com/kutuhalam-curriculum.pdf)

## Chapters

| File | Contents |
|---|---|
| [00-overview.md](00-overview.md) | Why, goals, setup, team roles, weekly rhythm, 12-week calendar, principles, safety, adapting |
| [01-finance.md](01-finance.md) | F1–F7: money, budgeting, inflation, interest, investing, earning, money safety |
| [02-mechatronics.md](02-mechatronics.md) | M1–M6: circuits to a line-following robot, with wiring tables and Arduino code |
| [03-science.md](03-science.md) | S1–S4: egg drop, periscope, pH indicator, DNA and cells; germination experiment |
| [04-math.md](04-math.md) | Ma1–Ma2: visual proofs, exponential growth, probability, estimation |
| [05-geography.md](05-geography.md) | Geo1–Geo3: maps, India and the Krishna delta, supply chains |
| [06-grow.md](06-grow.md) | Growing a crop for 12 weeks; growth journal; harvest |
| [07-rituals.md](07-rituals.md) | Reading circle, roundtables, guest speakers, stage time |
| [08-projects.md](08-projects.md) | The eight projects, with look-fors instead of marks |
| [09-demo-day.md](09-demo-day.md) | Rehearsal plan and demo-day run sheet |
| [10-materials.md](10-materials.md) | Full materials list for 30 students |

## Build the PDF

The PDF is built from these Markdown files with headless Chrome (run locally, then commit the PDF):

```bash
npm run curriculum   # writes public/kutuhalam-curriculum.pdf
```

Set `CHROME_PATH` if Chrome isn't in the default location.

## Contributing

Corrections, translations (Telugu especially), new activity ideas and notes on what worked in your classroom are welcome as issues or pull requests. Please keep the stance: complement school, no marks, real data only.

## License

The curriculum (everything in this folder) is licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/): you may share and adapt it, including commercially, with credit to Kutuhalam, and must share adaptations under the same license. The website code is MIT-licensed (see the repository's `LICENSE`).
