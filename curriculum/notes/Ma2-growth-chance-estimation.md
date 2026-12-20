# Ma2 · Exponential growth, probability and estimation

*Week 8 · Math track · Thinking tool: **See it, then prove it** (and estimate first, then check)*

> **Before class.** Guess: if you could fold a sheet of paper in half 42 times, how thick would it be? As thick as a book? As tall as a building? Write your guess down before class.

---

## Part A · Doubling

### 1. Adding vs doubling

Two ways to grow:

- **Adding (linear):** +2 every step. 2, 4, 6, 8, 10, 12…
- **Doubling (exponential):** ×2 every step. 2, 4, 8, 16, 32, 64…

They start the same. By the 10th number, adding has reached **20**; doubling has reached **1,024**. By the 20th: **40** vs over **10 lakh**.

> Doubling looks slow at first, then suddenly explodes. That's why people **underestimate** it.

### 2. Folding paper

A sheet of paper is about **0.1 mm** thick. Each fold **doubles** the thickness.

| Folds | Thickness | About as thick as… |
|---|---|---|
| 0 | 0.1 mm | a sheet of paper |
| 10 | 0.1 × 2¹⁰ ≈ **102 mm** | a fat book |
| 20 | ≈ **105 m** | a 30-storey building |
| 30 | ≈ **107 km** | higher than most of the atmosphere |
| 42 | ≈ **4,40,000 km** | **beyond the Moon** (about 3,84,400 km away) |

You can't really fold paper 42 times (most people manage 6 or 7), but the maths is real. **Doubling 42 times turns a sheet of paper into a bridge to the Moon.**

### 3. Rice on a chessboard

An old story: a clever person asks a king for rice: **1 grain** on the first square of a chessboard, **2** on the second, **4** on the third, doubling each time.

- Square 10: 512 grains (a small handful).
- Square 20: over **5 lakh** grains (a sack or two).
- Square 64 alone: 2⁶³ ≈ **9 followed by 18 zeros** grains.

That's hundreds of times more rice than the whole world grows in a year. The king can't pay.

### 4. Doubling is compounding

In F4, compound interest grew money by a **percentage** each year. Doubling is compounding at **100% per step**. The **Rule of 72** tells you how many steps it takes to double at smaller rates: at 8% a year, about 9 years.

Where doubling hides in real life:

- **Viral messages and rumours:** each person forwards to two more.
- **Bacteria:** one splits into two, every 20 minutes in good conditions.
- **Savings** with compound interest.
- **Your own plant** in its early weeks (look at your growth chart).

But nothing doubles forever. Bacteria run out of food; plants run out of space and light. Real growth curves usually **level off** into an **S-shape**. Look for it in your growth journal.

## Part B · Chance

### 5. Rolling two dice

Roll two dice and add them. The total can be anything from **2 to 12**. Which total comes up most?

List **every** possible result. Each die has 6 faces, so there are **6 × 6 = 36** equally likely outcomes:

| + | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| **1** | 2 | 3 | 4 | 5 | 6 | **7** |
| **2** | 3 | 4 | 5 | 6 | **7** | 8 |
| **3** | 4 | 5 | 6 | **7** | 8 | 9 |
| **4** | 5 | 6 | **7** | 8 | 9 | 10 |
| **5** | 6 | **7** | 8 | 9 | 10 | 11 |
| **6** | **7** | 8 | 9 | 10 | 11 | 12 |

Count:

- **7** appears **6 times** out of 36: probability 6/36 = **1/6**.
- **2** and **12** each appear **once**: probability **1/36**.

So **7 is the most likely total**: there are more ways to make it.

> **Probability = number of ways it can happen ÷ total number of equally likely outcomes**

### 6. More rolls, closer to the prediction

Your pair's 50 rolls probably looked messy: maybe 6 came up more than 7. The **whole class's** several hundred rolls looked much more like the table predicted, with 7 on top and a neat hill shape.

> **The more times you repeat an experiment, the closer the results get to the true probability.**

This is the **law of large numbers**. It's why a casino always wins in the long run, and why four weeks of share prices (F5) tell you very little.

## Part C · Estimation

### 7. Fermi estimates: big answers from small guesses

How many autos run in Vijayawada? Nobody in class knows. But you can **break it into smaller questions** you *can* guess:

| Part | Example estimate | Why |
|---|---|---|
| People in the city | 15 lakh | a rough guess for a large city |
| Auto rides per person per week | 2 | some people take many, many take none |
| Total rides per day | 15,00,000 × 2 ÷ 7 ≈ **4.3 lakh** | |
| Rides one auto does per day | 25 | a ride every half-hour or so |
| **Autos needed** | 4,30,000 ÷ 25 ≈ **17,000** | |

*These are example guesses, not facts.* Your team's numbers will differ.

This method is named after **Enrico Fermi**, a physicist famous for making quick, surprisingly good estimates.

**Why it works:** some guesses will be too high and some too low, and the errors often partly cancel. Teams with completely different guesses usually end up within a few times of each other.

**The real skill:** write down every **assumption**. Then you can **improve one at a time** (look up the city's population, ask auto drivers how many rides they do). That's the same "change one thing" habit from M6 and S1.

---

## Key words

| Word | Meaning |
|---|---|
| **Linear growth** | Adding the same amount each step |
| **Exponential growth** | Multiplying by the same amount each step |
| **S-curve** | Growth that speeds up, then levels off |
| **Probability** | Ways it can happen ÷ all equally likely outcomes |
| **Outcome** | One possible result |
| **Law of large numbers** | More trials bring results closer to the true probability |
| **Fermi estimate** | Breaking a big unknown into small, guessable parts |
| **Assumption** | Something you take as true for now, to be checked later |

## Try this at home

1. Try folding the biggest sheet you can find (a newspaper). How many folds did you manage? How thick would it be after 15?
2. Estimate how many rotis your family eats in a year. Write each assumption.

## Check yourself

1. Sequence A adds 10 each time: 10, 20, 30… Sequence B doubles: 1, 2, 4… Which is bigger at the 5th number? At the 10th?
2. Why can't you fold paper 42 times, even though the maths works?
3. What's the probability of rolling a total of 4 with two dice?
4. Why do more rolls give results closer to the prediction?
5. In a Fermi estimate, why must you write down your assumptions?

## Recap (the five lines to remember)

1. Doubling starts slow, then explodes; people underestimate it.
2. Doubling is compounding at 100%; nothing doubles forever in nature.
3. Probability = ways ÷ all equally likely outcomes; 7 is most likely with two dice.
4. More trials, closer to the truth.
5. Big unknowns break into small guesses; write every assumption.

<div class="teacher">

## Teacher notes

### Answers to "Check yourself"

1. 5th number: A = **50**, B = **16**. 10th number: A = **100**, B = **512**. Adding wins early; doubling wins later.
2. Each fold needs the paper to be twice as long relative to its thickness; the paper runs out of length and becomes too thick to bend.
3. Ways: (1,3), (2,2), (3,1) = 3 ways → **3/36 = 1/12**.
4. Random variation averages out over many trials (law of large numbers).
5. So others can check them and you can improve the weakest ones one at a time.

### Numbers checked

- 0.1 mm × 2¹⁰ = 102.4 mm; × 2²⁰ ≈ 104.9 m; × 2³⁰ ≈ 107.4 km; × 2⁴² ≈ 4,39,800 km. Earth–Moon average ≈ 3,84,400 km.
- 2⁶³ ≈ 9.22 × 10¹⁸ grains. At ~25 mg per grain, that's about 2.3 × 10¹¹ tonnes; world rice production is on the order of 5 × 10⁸ tonnes a year, so roughly 400–500 years' worth. "Hundreds of times a year's harvest" is safe.
- Fermi example: 15,00,000 × 2 ÷ 7 ≈ 4,28,571 rides/day; ÷ 25 ≈ 17,143 autos.

### Deeper background

- **Paper folding record.** Britney Gallivan (2002) derived a formula for the paper length needed and folded a long strip 12 times. Nice story for a curious student.
- **Bacteria doubling** time (~20 minutes) applies to fast species like *E. coli* in ideal lab conditions.
- **Vijayawada population** depends on the boundary (city vs urban agglomeration); the 2011 census figures are around 10–15 lakh. Let students look it up afterwards and discuss which boundary fits their estimate.

### Common misconceptions

- **"Each total from 2 to 12 is equally likely."** The 36-outcome table fixes this.
- **"After many 7s, a 7 is less likely next."** The gambler's fallacy: dice have no memory.
- **"Fermi estimates are just guessing."** They're structured guessing with checkable assumptions.

### Sources and checks

- Probability: NCERT Class 10 Probability chapter.
- Rice production: FAO statistics (fao.org), order of magnitude only.

</div>
