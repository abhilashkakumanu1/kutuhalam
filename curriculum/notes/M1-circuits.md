# M1 · Circuits and breadboards: your first circuit

*Week 1 · Mechatronics track · Thinking tool: **A circuit is a loop***

> **Before class.** Pick up a torch at home. Switch it on and off. Without opening it, draw what you think is inside and how the parts are connected. Bring your drawing.

---

## 1. A circuit is a loop

Electricity is a flow of tiny charged particles (**electrons**) through a material. The flow is called **current**.

Current only flows when there is a **complete path**: out of the battery's **+** side, through the parts, and back into the battery's **−** side. That complete path is a **circuit**.

Break the loop anywhere (a loose wire, a switch turned off) and **everything stops**. That's what a switch does: it opens a gap in the loop.

A torch is the simplest circuit: **battery → switch → bulb → back to battery**.

## 2. Three words: voltage, current, resistance

Think of water in a pipe:

| Electricity | Water picture | Unit |
|---|---|---|
| **Voltage (V)** | How hard the water is pushed (pressure) | volt (V) |
| **Current (I)** | How much water flows per second | ampere (A); small currents in milliamps (mA), 1 A = 1,000 mA |
| **Resistance (R)** | How narrow the pipe is | ohm (Ω) |

More push → more flow. Narrower pipe → less flow. That relationship is **Ohm's law**:

> **V = I × R** (so **I = V ÷ R** and **R = V ÷ I**)

## 3. The breadboard

A **breadboard** lets you build circuits without soldering. Push wires and parts into its holes. Inside, metal strips connect certain holes:

- **Rows of five holes** (in the middle) are connected to each other. Parts placed in the same row are joined.
- The **long rails** along the sides are connected along their whole length. Use one for **+5 V** (usually marked red) and one for **ground, 0 V** (usually blue or black).
- The **gap down the middle** separates the two halves. Rows on opposite sides are *not* connected.

**Power:** we use a small **power module** that plugs into the breadboard and gives **5 V** from a 9 V battery or a USB power bank. Check its jumper is set to 5 V, not 3.3 V.

## 4. Light an LED

An **LED** (light-emitting diode) is a tiny light that only works **one way round**:

- the **long leg** is **+** (anode),
- the **short leg** is **−** (cathode); the rim of the LED is often flat on this side.

Put it in backwards and it simply doesn't light. (It's not broken. Flip it.)

**The circuit:** 5 V rail → **220 Ω resistor** → LED long leg → LED short leg → ground rail.

![An LED circuit: 5 V, through a 220 Ω resistor, through the LED, to ground (0 V).](diagrams/m1-led-circuit.svg)

## 5. Why the resistor? Ohm's law doing a real job

An LED needs about **2 V** across it and works well at about **15 mA** (0.015 A). Our supply is 5 V. Without anything else, the LED would try to take far too much current and could **burn out**.

So the resistor must "use up" the extra **3 V** (5 − 2) while letting 15 mA through:

> **R = V ÷ I = 3 ÷ 0.015 = 200 Ω**

Resistors come in standard values; the nearest one is **220 Ω**. Slightly bigger is safer: a little less current, the LED is just a little dimmer.

Try a **1 kΩ** (1,000 Ω) resistor instead: I = 3 ÷ 1,000 = 0.003 A = 3 mA. The LED is **dimmer**. More resistance, less current, less light. The formula from your textbook just predicted what you saw.

### Reading resistor colour bands

| Resistor | Bands |
|---|---|
| 220 Ω | red, red, brown (then gold) |
| 1 kΩ | brown, black, red (then gold) |
| 10 kΩ | brown, black, orange (then gold) |

First two bands = digits, third = number of zeros. Red-red-brown = 2, 2, one zero = 220.

## 6. Series and parallel

There are two ways to connect two LEDs:

![Series: two LEDs in one chain with one resistor. Parallel: each LED on its own branch with its own resistor, both connected across 5 V and ground.](diagrams/m1-series-parallel.svg)

| | **Series** (one chain) | **Parallel** (side by side) |
|---|---|---|
| How | 5 V → resistor → LED 1 → LED 2 → ground | Each LED has its own resistor, each connected from 5 V to ground |
| Brightness | **Dim**: the two LEDs share the voltage | **Bright**: each gets the full voltage |
| Remove one LED | **Both go off**: the loop is broken | **The other stays on**: its loop is complete |

**Your house is wired in parallel.** How do you know? Switching off a light doesn't switch off the fan. Each appliance has its own loop.

Old festival light strings were often wired in series: one bulb fails and the whole string goes dark.

## 7. The debugging routine

When something doesn't work (and it often won't, first time), follow this every time:

1. What did you **expect** to happen?
2. What **actually** happened?
3. **Check power first:** is the battery connected? Are + and − the right way round?
4. **Check one connection at a time**, following the current from + to −.
5. **Change one thing**, then test again.

Common culprits today: LED backwards; a wire in the right row but on the wrong side of the middle gap; the power module set to 3.3 V.

## Safety

- Batteries and USB only. **Never mains electricity.**
- **Never connect + directly to −** with a wire (a "short circuit"): the battery heats up fast.
- If anything gets **hot**, disconnect the battery and call the facilitator.

---

## Key words

| Word | Meaning |
|---|---|
| **Circuit** | A complete loop for current to flow |
| **Current** | The flow of electric charge (amperes, A) |
| **Voltage** | The push that drives current (volts, V) |
| **Resistance** | How much something opposes current (ohms, Ω) |
| **Ohm's law** | V = I × R |
| **LED** | Light-emitting diode: a light that works one way only |
| **Series** | Parts connected in one chain |
| **Parallel** | Parts connected on separate branches |
| **Short circuit** | + connected to − with almost no resistance: dangerous |

## Try this at home

1. Find three things at home that use batteries. For each, find the + and − marks.
2. Look at a switchboard at home. Is the house wired in series or parallel? Give your evidence.

## Check yourself

1. Why doesn't a torch light up when its switch is off?
2. An LED needs 2 V at 10 mA from a 5 V supply. What resistor do you need?
3. You put an LED in and it doesn't light. Name two things to check.
4. In a series circuit, one LED is removed. What happens to the other, and why?
5. Why is a short circuit dangerous?

## Recap (the five lines to remember)

1. Current only flows around a complete loop.
2. V = I × R.
3. LEDs work one way, and always need a resistor.
4. Series: one chain, shared voltage. Parallel: separate loops, each independent.
5. Debug: expect, observe, power first, one connection at a time, change one thing.

<div class="teacher">

## Teacher notes

### Answers to "Check yourself"

1. The switch opens a gap: the loop is incomplete.
2. R = (5 − 2) ÷ 0.010 = **300 Ω**; use the next standard value up, 330 Ω.
3. LED orientation; power (battery, module jumper at 5 V); wire rows and the middle gap.
4. It goes off: the single path is broken.
5. Almost no resistance means very high current; the battery and wire heat up quickly, can melt insulation or damage the battery.

### Deeper background

- **Conventional current vs electron flow.** We say current flows from + to −; electrons actually move from − to +. The convention predates the discovery of electrons. If a student asks, say both are right; we use the convention.
- **Series LED maths.** Two red LEDs in series need ~4 V, leaving ~1 V across 220 Ω: I ≈ 4.5 mA, hence dim. Three red LEDs (~6 V) won't light at all from 5 V.
- **Resistor power.** At 15 mA the resistor dissipates P = V × I = 3 × 0.015 ≈ 0.045 W; standard ¼ W resistors are fine.
- **Different LED colours** have different forward voltages (red ~2 V, green/blue/white ~3 V). White LEDs at 5 V with 220 Ω draw about 9 mA; fine.

### Common misconceptions

- **"Current gets used up."** Current is the same all around a series loop; energy is transferred, not current.
- **"The battery stores current."** It stores energy and provides voltage.
- **"Longer wire = less light."** For these short wires, wire resistance is negligible.

### Running the session

- Peel the back off one breadboard (sacrifice one) to show the metal strips; it removes most later confusion.
- Teach multimeter use: DC voltage on the 20 V range; red probe on +, black on ground.

### Sources and checks

- NCERT Class 10 Science, chapter on Electricity (Ohm's law, series and parallel).
- LED values: typical datasheet figures for 5 mm red LEDs (forward voltage ~1.8–2.2 V).

</div>
