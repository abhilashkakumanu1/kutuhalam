# F4 · Interest and the time value of money

*Week 6 · Finance track · Thinking tool: **Compounding***

> **Before class.** Your aunt offers you a choice: **₹100 today, or ₹110 one year from today.** Which do you pick? Don't answer yet. Write down three things you would want to know before deciding.

---

## 1. Money has a price, and the price is time

When you borrow a friend's cycle for a day, you give it back. When you borrow **money**, you give it back *plus a little extra*. That extra is called **interest**.

Why should there be an extra? Think about it from the lender's side:

- **They can't use the money** while you have it. They might have bought something, or lent it to someone else.
- **Prices rise** while they wait (you met this in F3: inflation). ₹1,000 next year buys less than ₹1,000 today.
- **They take a risk.** You might not pay it back.

So interest is the **price of using someone else's money for some time**. That is why people say *money has time value*: ₹100 today is worth more than ₹100 next year.

It works in both directions:

| You **put** money in a bank (savings, FD) | You **take** money from a bank (loan) |
|---|---|
| You are the lender. The bank uses your money. | The bank is the lender. You use its money. |
| **The bank pays you** interest. | **You pay the bank** interest. |

Same idea, opposite side of the table.

## 2. Simple interest: the same amount every year

With **simple interest**, you earn interest only on the money you first put in. That starting money is called the **principal**.

> **I = P × R × T ÷ 100**
> I = interest, P = principal (₹), R = rate (% per year), T = time (years)

**Example.** You keep ₹10,000 at 8% simple interest for 3 years.

I = 10,000 × 8 × 3 ÷ 100 = **₹2,400**, so you get back **₹12,400**.

Every year you earn the same ₹800, because 8% is always taken of the original ₹10,000.

## 3. Compound interest: interest on interest

With **compound interest**, each year's interest is **added to your money**, and next year you earn interest on the new, bigger amount.

Same example, compounded once a year:

| Year | Start of year | Interest (8%) | End of year |
|---|---|---|---|
| 1 | ₹10,000 | ₹800 | ₹10,800 |
| 2 | ₹10,800 | ₹864 | ₹11,664 |
| 3 | ₹11,664 | ₹933 | ₹12,597 |

You get **₹12,597**, which is ₹197 more than simple interest. That extra ₹197 is **interest earned on interest**.

The shortcut, instead of making a table:

> **A = P × (1 + R/100)ᵀ**
> A = amount at the end. Here: 10,000 × 1.08³ = ₹12,597

₹197 doesn't sound like much. But watch what happens when you give it **time**. Here is ₹1,000 at 10% for 10 years:

![Bar chart comparing ₹1,000 at 10% simple interest (reaching ₹2,000 after 10 years) and compound interest (reaching ₹2,594).](diagrams/f4-simple-vs-compound.svg)

In the first two years the bars look almost the same. By year 10, compound is ₹594 ahead, and the gap keeps widening every year. Simple interest grows in a straight line. Compound interest **curves upward**.

### Time beats rate

Which is better?

- ₹1,000 at **8%** for **30 years**, or
- ₹1,000 at **16%** (double the rate!) for **10 years**?

Work it out: 1,000 × 1.08³⁰ ≈ **₹10,063**. 1,000 × 1.16¹⁰ ≈ **₹4,411**.

The lower rate wins by more than double, because it had **three times the time**. This is the big lesson of compounding: **start early, and be patient.**

## 4. The Rule of 72: a mental shortcut

How long does it take for money to **double**?

> **Years to double ≈ 72 ÷ rate (%)**

| Rate | Rule of 72 says | Actual |
|---|---|---|
| 6% | 12 years | 11.9 years |
| 8% | 9 years | 9.0 years |
| 9% | 8 years | 8.0 years |
| 12% | 6 years | 6.1 years |

It is not exact, but it is close enough to do in your head on a bus.

It also works **backwards, for things that shrink**. If prices rise 6% a year, your cash loses **half** its buying power in about 72 ÷ 6 = **12 years**. That is why keeping lots of money under the mattress is not "safe".

## 5. FDs, loans and EMIs

**Fixed deposit (FD).** You give the bank a sum for a fixed time (say 1 year). The bank promises a fixed rate. You get your money plus interest at the end. If you break it early, you usually earn a bit less.

**Loan.** The bank gives you a sum (for a cycle, a house, a business) and you repay it over time, with interest.

**EMI** stands for **equated monthly instalment**: the *same* payment every month until the loan is finished. Each EMI has two parts:

- **interest** on whatever you still owe, and
- the rest, which **repays the loan itself** (the principal).

Here is a ₹1,00,000 loan at 12% a year (1% a month), repaid over 12 months. The EMI is ₹8,885 every month:

![Stacked bar chart of 12 equal EMIs of ₹8,885. The interest part shrinks from ₹1,000 in month 1 to ₹88 in month 12, while the principal part grows.](diagrams/f4-emi-split.svg)

In month 1 you owe the full ₹1,00,000, so ₹1,000 of your EMI is interest. By month 12 you owe very little, so only ₹88 is interest. The EMI stays the same; **what it pays for changes**. This is called interest on the **reducing balance**.

## 6. The "only 7%" trap: flat vs reducing

You need ₹1,00,000, to repay over 12 months. Two offers:

- **Offer A:** 12% per year, on the reducing balance.
- **Offer B:** "Only **7% flat**!"

7 is smaller than 12, so B is cheaper... right?

**Offer B.** "Flat" means interest is charged on the **full ₹1,00,000 for the whole year**, even though you repay part of it every month.
Interest = 7% of 1,00,000 = ₹7,000. Total = **₹1,07,000** (₹8,917 a month).

**Offer A.** EMI = ₹8,885 a month. Total = 12 × 8,885 = **₹1,06,619**.

**The "12%" offer is cheaper.** With a flat rate, by month 11 you have repaid almost everything, but you are still paying interest as if you owed the full lakh. Worked out properly, the 7% flat loan costs about the same as a **12.7%** reducing-balance loan.

> **Habit for life:** never compare loans by the headline rate alone. Ask: *"What is the total amount I will repay?"*

## 7. Back to the question: ₹100 today or ₹110 next year?

Now you have the tools.

- If an FD pays 7%, ₹100 today becomes **₹107** in a year. A **certain** ₹110 next year is better.
- If the ₹110 is a *promise* from someone who sometimes forgets, maybe take the ₹100.
- If prices are rising fast, ₹110 next year may buy less than you think.

The answer depends on **rate, risk and time**. That is the time value of money.

## 8. Where else does compounding happen?

Compounding is not only about money. Anything that **grows on top of its own growth** compounds:

- **Reading.** Each book makes the next one easier to understand.
- **Skills.** Learning to code makes learning electronics faster.
- **Plants.** One seed → a plant → many seeds.
- **Debt.** Unpaid interest added to a loan grows the loan. Compounding works *against* you here.
- **Habits.** 1% better each day, for a year, is not 365% better. It's 1.01³⁶⁵ ≈ 38 times.

---

## Key words

| Word | Meaning |
|---|---|
| **Principal** | The money first lent or borrowed |
| **Interest** | The extra paid for using money over time |
| **Rate** | Interest as a % of the principal, usually per year |
| **Simple interest** | Interest only on the principal |
| **Compound interest** | Interest on the principal *and* past interest |
| **FD** | Fixed deposit: money kept in a bank for a fixed time and rate |
| **EMI** | Equated monthly instalment: the same payment each month for a loan |
| **Flat rate** | Interest charged on the full loan amount, even as you repay it |
| **Reducing balance** | Interest charged only on what you still owe |

## Try this at home

1. Ask an adult at home: *"Have you ever had an FD or a loan? What was the rate?"* Use the Rule of 72 to tell them how long their money takes to double.
2. Open a calculator. Type 1.01, then press × and = again and again (on most phone calculators, = repeats the last step). Count how many presses it takes to reach 2. Compare with the Rule of 72.

## Check yourself

1. ₹5,000 at 6% simple interest for 4 years. How much interest?
2. Same money, 6% compounded yearly, 2 years. How much at the end?
3. Roughly how many years does money take to double at 4%?
4. In one sentence: why does a "7% flat" loan cost more than it sounds?
5. Your EMI stays the same every month. So why does the *interest* part get smaller?

## Recap (the five lines to remember)

1. Interest is the price of using money over time.
2. Simple interest grows in a straight line; compound interest curves upward.
3. Time matters more than rate. Start early.
4. Years to double ≈ 72 ÷ rate.
5. Compare loans by **total repaid**, never by the headline rate.

<div class="teacher">

## Teacher notes

### Answers to "Check yourself"

1. 5,000 × 6 × 4 ÷ 100 = **₹1,200**.
2. 5,000 × 1.06² = 5,000 × 1.1236 = **₹5,618**.
3. 72 ÷ 4 = **18 years** (actual: 17.7).
4. Flat interest is charged on the full amount for the whole period, even after most of it has been repaid.
5. Each month you owe less, and interest is a % of what you still owe; so more of the same EMI goes to repaying the principal.

"Try this at home" #2: 1.01 needs **70** multiplications to pass 2 (1.01⁷⁰ ≈ 2.007). Rule of 72 says 72. Close.

### Deeper background (for you, not to lecture)

- **Why the Rule of 72 works.** Doubling time is ln 2 ÷ ln(1 + r) ≈ 0.693 ÷ r for small r. 69.3 would be more accurate for small rates, but 72 is divisible by 2, 3, 4, 6, 8, 9, 12, and is a little more accurate at 6–10%, where most everyday rates sit.
- **Compounding frequency.** Banks often compound FDs quarterly, so the effective yearly rate is slightly above the headline rate (7% quarterly ≈ 7.19% a year). Mention only if a student asks.
- **The EMI formula.** EMI = P·r·(1+r)ⁿ ÷ ((1+r)ⁿ − 1), with r = monthly rate (12% → 0.01) and n = months. For P = 1,00,000, r = 0.01, n = 12: EMI = ₹8,884.88. Total interest = ₹6,618.55.
- **Flat rate → effective rate.** A 7% flat loan over 12 months has the same cash flows as about a **12.7%** per year reducing-balance loan (found numerically). As a rough rule, a flat rate over one year is close to double in reducing terms; don't present this as exact.
- **Informal lending.** Some informal lenders quote rates **per month**. 3% a month sounds small, but compounded it is about **42.6% a year**. This is a good, real-world link for older students, handled gently: families in the room may use such loans.

### Common misconceptions

- **"Compound just means more interest."** Push for *why*: interest earning interest. Make them point to the ₹64 extra in year 2 of the table.
- **"A lower rate always means a cheaper loan."** The flat vs reducing example breaks this. Let them be wrong first; that's the lesson.
- **"The Rule of 72 is a formula."** It's an approximation. Have them check one case properly.
- **Mixing up % per month and % per year.** Watch this in the loan exercise.

### If a student asks…

- **"Is it safe to keep money in a bank?"** Bank deposits in India are insured by DICGC (part of RBI) up to a limit per depositor per bank, ₹5 lakh as of 2025. Check the current limit at dicgc.org.in before class.
- **"What rate do banks pay now?"** Don't guess. Bring two or three current FD rates from bank websites or a newspaper on the day; it's a good habit to model.
- **"Do banks have to tell you the real rate?"** RBI rules require lenders to give borrowers a Key Fact Statement for retail loans that shows the annual percentage rate (APR) and total cost. Check rbi.org.in for the current circular before quoting it.
- **"Is interest wrong?"** Some families and faiths avoid paying or earning interest. Acknowledge it respectfully: the maths is the same, and there are interest-free financing models. Don't debate it.

### Sources and checks

- All numbers in these notes were computed and checked (formulas above).
- DICGC deposit insurance: dicgc.org.in.
- RBI on Key Fact Statements and fair lending practices: rbi.org.in.
- Compound interest is in the Class 8 maths syllabus; point students to their textbook chapter for more practice.

</div>
