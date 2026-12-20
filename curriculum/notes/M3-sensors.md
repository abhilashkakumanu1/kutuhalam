# M3 · Sensors

*Week 5 · Mechatronics track · Thinking tool: **Sensors turn the world into signals***

> **Before class.** How do streetlights know when to switch on? How does an automatic tap know your hands are under it? Write down your guesses.

---

## 1. Machines can only respond to what they measure

You know when it's getting dark because your eyes sense light. A machine has no eyes. It needs a **sensor**: a part that changes its electrical behaviour when something in the world changes.

> **A sensor turns a change in the world (light, heat, distance, moisture) into a change in an electrical signal.**

Your phone is full of them: a light sensor dims the screen in the dark, a proximity sensor turns the screen off near your ear, a motion sensor knows which way you hold it.

## 2. The LDR: a resistor that responds to light

An **LDR** (light-dependent resistor) is a resistor whose value changes with light:

| Condition | LDR resistance (typical) |
|---|---|
| Bright light | low (a few hundred ohms to a few kΩ) |
| Dark (covered by a hand) | high (tens or hundreds of kΩ) |

In class, you measured it with the multimeter: the number jumped when you covered it.

In M2 you turned a knob to change resistance. An LDR changes resistance **by itself**, when the light changes. That's the whole idea of a sensor.

## 3. The voltage divider: turning resistance into voltage

Circuits respond to **voltage**, so we need to turn the LDR's changing resistance into a changing voltage. We use a **voltage divider**: two resistors in series between 5 V and ground. The point between them (call it **node B**) has a voltage somewhere between 0 and 5 V.

> The voltage at node B depends on how the two resistances compare. **Whichever resistor is bigger takes the bigger share of the 5 V.**

In our circuit, the **pot** is on top (from 5 V) and the **LDR** is on the bottom (to ground):

- **Bright:** LDR resistance is low → it takes a small share → node B is **low**.
- **Dark:** LDR resistance is high → it takes a big share → node B is **high**.

Turning the pot changes the balance, so it sets **how dark** it must get before node B rises enough.

## 4. The transistor: a switch controlled by a small signal

The voltage at node B can't power an LED properly by itself. We use a **transistor**: an electronic switch.

A **BC547** transistor has three legs. Hold it with the **flat face towards you**, legs down: **Collector, Base, Emitter** (left to right).

- A **small** current into the **base** turns the switch **on**,
- then a **bigger** current can flow from **collector** to **emitter** (through the LED).

So: dark → node B rises → current flows into the base → transistor turns on → LED lights.

### The night-light circuit

- **Divider:** 5 V → 10 kΩ pot → **node B** → LDR → ground.
- **Base:** node B → 1 kΩ → transistor base.
- **LED:** 5 V → 220 Ω → LED → transistor collector; emitter → ground.

![Night-light circuit: a voltage divider of a pot and an LDR feeds a transistor base through 1 kΩ; the transistor switches an LED with a 220 Ω resistor.](diagrams/m3-night-light.svg)

Cover the LDR: the LED switches on. You've built a tiny version of an automatic streetlight.

## 5. The IR obstacle sensor

An **IR** (infrared) obstacle sensor module has two parts side by side:

- an **IR LED** that shines **infrared light** (invisible to your eyes, but your phone camera can often see it as a faint purple glow), and
- an **IR receiver** that detects light **bouncing back**.

When something is close, IR reflects back to the receiver, and the module's **OUT** pin goes **LOW** (0 V). When nothing is there, it stays **HIGH**.

**Wiring:** VCC → 5 V, GND → ground. Add an indicator: 5 V → 220 Ω → LED → OUT. When an object is near, OUT goes low, current flows through the LED, and it lights.

The small blue potentiometer on the module sets the **range**.

### White vs black

Hold white paper near it, then black paper at the same distance. **Black reflects much less IR**, so the sensor may not "see" it.

> **That's exactly how your robot will follow a black line**: sensors see the bright floor, but not the dark line.

## 6. Sensors all around you

| Sensor | Measures | Where |
|---|---|---|
| Light sensor | Light level | Phone screen brightness, streetlights |
| Proximity (IR) | Something nearby | Phone near your ear, automatic taps |
| Accelerometer | Movement and tilt | Phone screen rotation, step counters |
| Thermistor | Temperature | Fridges, ACs, thermometers |
| Soil-moisture probe | Water in soil | Automatic watering (you'll try one in M6) |
| Microphone | Sound | Phones, voice assistants |

---

## Key words

| Word | Meaning |
|---|---|
| **Sensor** | A part that turns a change in the world into an electrical signal |
| **LDR** | Light-dependent resistor: resistance falls in bright light |
| **Voltage divider** | Two resistors in series; the middle point gives a voltage between them |
| **Transistor** | An electronic switch controlled by a small current |
| **Base / Collector / Emitter** | The three legs of a transistor |
| **Infrared (IR)** | Light just beyond red, invisible to our eyes |
| **HIGH / LOW** | A signal near 5 V / near 0 V |

## Try this at home

1. Point a TV remote at your phone's camera and press a button. Can you see the IR LED flash?
2. List five sensors in your house or a family member's phone. For each, what does it measure?

## Check yourself

1. What does an LDR do when you cover it?
2. In the night-light, why does node B's voltage rise in the dark?
3. Why do we need a transistor instead of powering the LED straight from node B?
4. What does the IR module's OUT pin do when an object is close?
5. Why is black paper harder for the IR sensor to detect than white paper?

## Recap (the five lines to remember)

1. A sensor turns the world into a signal.
2. An LDR's resistance goes up in the dark.
3. A voltage divider turns changing resistance into changing voltage.
4. A transistor is a switch: a small signal controls a bigger current.
5. IR sensors see reflections; black reflects little IR.

<div class="teacher">

## Teacher notes

### Answers to "Check yourself"

1. Its resistance rises (a lot).
2. The LDR's resistance becomes large compared with the pot, so it takes a larger share of the 5 V.
3. The divider can only supply a tiny current (it's going through tens of kΩ); the transistor amplifies it into enough current to light the LED.
4. It goes LOW (0 V).
5. Black surfaces absorb most of the IR, so little reflects back to the receiver.

### Deeper background

- **Divider formula.** V_B = 5 × R_LDR ÷ (R_pot + R_LDR). With the pot at 10 kΩ: bright (LDR ≈ 1 kΩ) → V_B ≈ 0.45 V; dark (LDR ≈ 100 kΩ) → V_B ≈ 4.5 V. The BC547 turns on when the base reaches about 0.6–0.7 V.
- **Why the 1 kΩ base resistor?** It limits base current and protects the transistor.
- **IR modules** like the FC-51 use an LM393 comparator: the onboard pot sets the threshold, and the output is digital (HIGH/LOW), not a distance measurement.
- **Phone cameras** often show IR as purple-white; some newer phones filter IR on the main camera, so try the front camera.

### Common misconceptions

- **"The LDR produces electricity."** It doesn't; it only changes resistance (unlike a solar cell).
- **"IR is heat."** IR is light; we feel strong IR as warmth, but these LEDs are far too weak to feel.

### Watch out for

- Transistor legs reversed: nothing works (or it behaves strangely).
- Sunlight from windows swamps the IR sensor; work in shade.
- The LDR "sees" its own LED and flickers on and off; point them away from each other. (A nice accidental lesson in **feedback**.)

### Sources and checks

- BC547 datasheet (pinout varies slightly by manufacturer; most TO-92 BC547s are C-B-E with the flat face forward, but check yours).
- NCERT Class 10 Science (light, electricity) for links.

</div>
