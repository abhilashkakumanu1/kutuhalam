# Ma1 · Visual proofs: why πr², and Pythagoras by rearranging squares

*Week 4 · Math track · Thinking tool: **See it, then prove it***

> **Before class.** You probably know a circle's area is πr². Try to explain **why**, in your own words, without using the formula. Stuck? Good. That's today's question.

---

## 1. Remembering vs understanding

Most of us remember formulas like **A = πr²** and **a² + b² = c²**. Far fewer of us can say **why** they're true.

A formula you understand is one you can:

- **rebuild** if you forget it,
- **trust**, because you've seen it work,
- **use** in new situations.

Today, every formula starts as a **picture you can cut and move**.

## 2. Why is a circle's area πr²? (Picture 1: slices)

First, two facts about circles:

- **r** is the **radius** (centre to edge).
- The distance around the circle (the **circumference**) is **2πr**. (π, "pi", is about 3.14: every circle's circumference is a bit more than 3 times its width.)

Now:

1. Fold a paper circle in half four times. Unfold it: you have **16 equal slices**.
2. Cut them out.
3. Lay them in a row, alternately **point-up, point-down**.

![A circle cut into 16 slices, rearranged alternately point-up and point-down into a shape like a bumpy rectangle with height r and length πr.](diagrams/ma1-circle-slices.svg)

The result looks like a **bumpy rectangle**:

- Its **height** is about **r** (the length of each slice).
- Its **length** is **half the circumference**: half the curved edges are on the top, half on the bottom. Half of 2πr = **πr**.

Area of a rectangle = length × height ≈ **πr × r = πr²**.

**With more slices** (32, 64, 1,000), the bumps get smaller and the shape gets closer to a perfect rectangle. With infinitely many slices, it *is* one. That idea (taking more and more, smaller and smaller pieces) is the beginning of a branch of maths called **calculus**.

## 3. Same answer, different picture (Picture 2: rings)

Imagine a circle made of **wool wound in a tight spiral**, like a coil of rope. Cut it once, from the edge to the centre, and straighten all the strands.

- The **outer** strand is the longest: the full circumference, **2πr**.
- The strands get shorter towards the centre, down to almost **0**.

Stacked up, the strands form a **triangle** with base **2πr** and height **r**.

Area of a triangle = ½ × base × height = ½ × 2πr × r = **πr²**.

**Two completely different pictures give the same answer.** That's a strong sign the formula is right.

## 4. Pythagoras by rearranging

In a **right-angled triangle**, the longest side (opposite the right angle) is the **hypotenuse**, c. The other two sides are a and b.

> **Pythagoras' theorem: a² + b² = c²**

Here's a proof you can hold in your hands.

You have **two big squares**, each with side **a + b**, and **eight identical right triangles** (sides a, b, c).

![Two equal squares of side a+b. Left: four triangles in the corners leave a tilted square of area c² in the middle. Right: the same four triangles arranged as two rectangles leave two squares of areas a² and b².](diagrams/ma1-pythagoras.svg)

- **Square A:** place four triangles in the corners. A **tilted square** is left in the middle. Its side is c, so its area is **c²**.
- **Square B:** arrange the four triangles as two rectangles. **Two squares** are left: one of side a (area **a²**) and one of side b (area **b²**).

Both big squares are the **same size**. Both contain the **same four triangles**. So the leftover areas must be **equal**:

> **c² = a² + b²**

**Check with your card triangles** (a = 6 cm, b = 8 cm, c = 10 cm): 6² + 8² = 36 + 64 = 100 = 10². ✓

## 5. Checking vs proving

There's a big difference:

| **Checking** | **Proving** |
|---|---|
| 36 + 64 = 100 works for **one** triangle | The rearrangement works for **every** right triangle |
| You could check a million triangles and still not be sure about the next one | Once proved, it's true forever, for all of them |

The rearrangement never used the numbers 6 and 8. It works whatever a and b are. That's what makes it a **proof**.

## 6. The knotted rope: maths builders use

Take a rope with **12 equally spaced knots**. Make a triangle with sides of **3, 4 and 5** knots. The corner between the 3 and 4 sides is a **perfect right angle**, because 3² + 4² = 9 + 16 = 25 = 5².

Builders have used this trick for thousands of years to make square corners. In ancient India, the **Baudhayana Sulba Sutra**, a text on building fire altars written well over 2,000 years ago, describes this same relationship between the sides of a rectangle and its diagonal.

**Try it:** to check whether a room's corner is square, measure 3 m along one wall and 4 m along the other. If the diagonal between the marks is exactly 5 m, the corner is square. (Masons often use 3, 4 and 5 feet, or 6, 8 and 10.)

---

## Key words

| Word | Meaning |
|---|---|
| **Radius (r)** | Distance from a circle's centre to its edge |
| **Circumference** | Distance around a circle: 2πr |
| **π (pi)** | Circumference ÷ diameter, about 3.14 |
| **Hypotenuse** | The longest side of a right triangle, opposite the right angle |
| **Proof** | An argument that shows something is true in every case |
| **Pythagorean triple** | Whole numbers that fit a² + b² = c² (3-4-5, 6-8-10, 5-12-13) |

## Try this at home

1. Use the 3-4-5 rule (or 30-40-50 cm with a tape measure) to check whether a table corner or door frame at home is square.
2. Wrap a thread around a round plate, then measure the plate across the middle. Divide. How close to 3.14 do you get?

## Check yourself

1. In the slices picture, why is the rectangle's length πr and not 2πr?
2. Why do more slices make the picture more accurate?
3. A circle has radius 7 cm. Use π ≈ 22/7 to find its area.
4. In your own words, why do the two Pythagoras squares prove a² + b² = c²?
5. Is 5-12-13 a right triangle? Show your check.

## Recap (the five lines to remember)

1. Understanding a formula means you can rebuild it from a picture.
2. A circle's slices make a rectangle πr long and r high: area πr².
3. Rings straightened into a triangle give the same answer.
4. Same square, same triangles, so a² + b² = c².
5. Checking works for one case; proving works for all.

<div class="teacher">

## Teacher notes

### Answers to "Check yourself"

1. Half the circumference is along the top, half along the bottom; each side of the "rectangle" is half of 2πr.
2. The curved bumps get flatter; in the limit, the shape becomes an exact rectangle.
3. A = 22/7 × 7 × 7 = **154 cm²**.
4. The two big squares have equal area and contain equal triangles, so what's left over (c² in one; a² + b² in the other) must be equal.
5. 25 + 144 = 169 = 13². **Yes.**

### Deeper background

- **The slices argument is a limit argument**: it's rigorous only once you accept that the error goes to zero. Good to say honestly: "this picture becomes a proof with calculus".
- **The rings argument** is essentially integrating 2πx from 0 to r.
- **Baudhayana's statement** (Sulba Sutra, roughly 800–500 BCE by common estimates; dating is uncertain): the diagonal of a rectangle produces both areas that its length and breadth produce separately. That is Pythagoras' theorem stated for rectangles. Avoid claims about who was "first"; many cultures (Mesopotamian, Chinese, Indian, Greek) knew the relationship.
- **Pythagoras by rearrangement** is one of hundreds of known proofs.

### Running the session

- r = 8 cm circles: area ≈ 201 cm²; circumference ≈ 50.3 cm, so the "rectangle" is about 25 cm × 8 cm.
- Uneven slices are fine; the idea still works.
- Insist students say the reasoning in words from the picture before writing the formula.

### Common misconceptions

- **"π = 22/7."** It's an approximation (π is irrational). 22/7 ≈ 3.1429; π ≈ 3.1416.
- **"Pythagoras works for all triangles."** Only right-angled ones.
- **"If it works for three examples, it's proved."** That's the key lesson of the day.

### Sources and checks

- NCERT Class 7/8 (circles, area); Class 10 (Pythagoras via similar triangles in older editions).
- Baudhayana Sulba Sutra: standard history-of-mathematics references.

</div>
