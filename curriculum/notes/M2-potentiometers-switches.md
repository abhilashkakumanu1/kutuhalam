# M2 · Potentiometers and switches

*Week 3 · Mechatronics track · Thinking tool: **Control the input, change the output***

> **Before class.** Find a fan regulator, a volume knob or a dimmer at home. Turn it slowly. What do you think is actually changing inside when you turn it?

---

## 1. A dial is a resistor you can adjust

In M1 you saw that **more resistance means less current**: a 1 kΩ resistor made the LED dimmer than a 220 Ω one. What if you could change the resistance smoothly, with a knob?

That's a **potentiometer** ("pot" for short).

A potentiometer has **three legs**:

- the **two outer legs** connect to the ends of a strip of resistive material,
- the **middle leg** (the **wiper**) touches the strip at a point that moves as you turn the knob.

Use **one outer leg and the wiper**, and you have a **variable resistor**: turning the knob changes how much of the strip the current must pass through.

A **10 kΩ** pot can be set anywhere from about 0 Ω to 10,000 Ω.

## 2. Build an LED dimmer

**Circuit:** 5 V → **220 Ω** → pot (outer leg → wiper) → LED → ground.

Turn the knob: the LED goes from bright to dim.

**Why keep the fixed 220 Ω?** When the pot is turned all the way to 0 Ω, the LED would have nothing protecting it. The 220 Ω is a **safety floor**: the current can never go above the safe level from M1.

> This is a common design habit: **always ask, "what happens at the extremes?"** What happens when the dial is at zero? At maximum?

## 3. Switches

A switch opens or closes a gap in the loop.

| Type | How it behaves | Where you see it |
|---|---|---|
| **Push button** (momentary) | Closed **only while pressed** | Doorbell, keyboard keys, lift buttons |
| **Slide or toggle switch** | **Stays** where you put it | Light switch, power switch on a toy |

Add a push button in series with your LED: it lights only while you press. Swap it for a slide switch: it stays on.

## 4. Build a tone generator (555 timer)

The **555 timer** is a small chip that has been used for more than 50 years. Here, it switches its output **on and off very fast**, thousands of times a second. Connect that to a **buzzer** and you hear a tone.

### How it works (simply)

1. The chip lets a **capacitor** (a tiny store of charge) fill up through resistors.
2. When it's full enough, the chip **empties** it.
3. Then it fills again. And empties again. Over and over.

Each fill-and-empty is one "click". Many clicks per second make a **tone**.

> **More resistance → slower filling → fewer clicks per second → lower pitch.**

So if one of those resistors is a **47 kΩ potentiometer**, turning the knob changes the pitch. You've built a musical instrument from a resistor you can turn.

### Wiring list

Pin 1 is next to the **dot or notch** on the chip. Count **anticlockwise** looking from above.

| Pin | Connect to |
|---|---|
| 1 (GND) | ground rail |
| 8 (VCC) | 5 V rail |
| 4 (RESET) | 5 V rail |
| 7 (DISCHARGE) | 1 kΩ to 5 V (this is **R1**) |
| 7 → 6 | 1 kΩ in series with the 47 kΩ pot (this is **R2**) |
| 6 and 2 | joined together |
| 2 | 0.1 µF capacitor (marked 104) to ground |
| 5 | 10 nF capacitor (marked 103) to ground |
| 3 (OUTPUT) | buzzer +; buzzer − to ground |

### Predict, then listen (for the curious)

> **Frequency ≈ 1.44 ÷ ((R1 + 2 × R2) × C)**

With C = 0.1 µF (0.0000001 F):

| R2 setting | Frequency | Sounds like |
|---|---|---|
| Smallest: 1 kΩ | 1.44 ÷ (3,000 × 0.0000001) ≈ **4,800 Hz** | a high whistle |
| Largest: 48 kΩ | 1.44 ÷ (97,000 × 0.0000001) ≈ **150 Hz** | a low hum |

**Hz (hertz)** means "times per second". 150 Hz = 150 clicks every second.

## 5. Input → process → output

Every circuit today followed the same pattern:

| | Input | Process | Output |
|---|---|---|---|
| Dimmer | Turn the knob | Resistance changes the current | Brightness |
| Push button | Press | Loop closes | LED on |
| Tone generator | Turn the knob | 555 clicks faster or slower | Pitch |

This **input → process → output** pattern is how engineers think about every machine, from a fan regulator to your robot.

---

## Key words

| Word | Meaning |
|---|---|
| **Potentiometer** | A resistor you can adjust with a knob |
| **Wiper** | The middle leg of a pot that moves along the resistive strip |
| **Variable resistor** | A resistor whose value can change |
| **Momentary switch** | Closed only while pressed |
| **Capacitor** | A part that stores a small amount of charge |
| **555 timer** | A chip that can switch on and off at a steady rate |
| **Frequency** | How many times per second something repeats (Hz) |

## Try this at home

1. List five knobs or dials at home. For each, what's the input and what's the output?
2. Hum the lowest and highest notes you can. Guess their frequencies, then look up the range of human hearing.

## Check yourself

1. Which two legs of a potentiometer do you use to make a variable resistor?
2. Why do we keep a fixed 220 Ω resistor in the dimmer?
3. Is a doorbell a momentary or a toggle switch? Why does it need to be that kind?
4. In the 555 circuit, what happens to the pitch when you increase resistance? Why?
5. Describe the dimmer as input → process → output.

## Recap (the five lines to remember)

1. A potentiometer is a resistor you can turn.
2. Always ask what happens at the extremes.
3. Push buttons are momentary; toggle switches stay put.
4. The 555 fills and empties a capacitor; more resistance means lower pitch.
5. Every machine is input → process → output.

<div class="teacher">

## Teacher notes

### Answers to "Check yourself"

1. One outer leg and the middle leg (wiper).
2. At 0 Ω on the pot, the LED would have no current limit and could burn out.
3. Momentary: it should only ring while pressed.
4. Pitch drops: the capacitor charges more slowly, so fewer cycles per second.
5. Input: knob position. Process: resistance limits current. Output: LED brightness.

### Deeper background

- **Potentiometer as a voltage divider.** With all three legs used (ends to 5 V and ground, wiper as output), a pot gives an adjustable voltage between 0 and 5 V. This is what M3's night-light and the Arduino's analog inputs rely on. Worth previewing for strong students.
- **555 astable mode.** The capacitor charges through R1 + R2 and discharges through R2 only. Charge time ≈ 0.693 (R1 + R2) C; discharge ≈ 0.693 R2 C. Their sum gives f ≈ 1.44 ÷ ((R1 + 2R2) C).
- **Why a passive buzzer?** A passive piezo needs an oscillating signal (which the 555 provides). An *active* buzzer has its own oscillator and beeps at one fixed pitch; it won't change with the dial. Check students bought the passive kind.
- **Capacitor codes.** "104" = 10 × 10⁴ pF = 100,000 pF = 0.1 µF. "103" = 10 nF.
- **Human hearing** is roughly 20 Hz to 20,000 Hz, with the upper limit falling with age. Students may hear the 4,800 Hz tone as more piercing than adults do.

### Common misconceptions

- **"The pot reduces voltage, so the LED gets less voltage."** In the dimmer, the pot limits current; the LED's voltage stays near 2 V while lit.
- **"The 555 is a tiny computer."** It's a fixed circuit, not programmable.

### Watch out for

- The 555 inserted backwards gets warm quickly: disconnect immediately.
- Pins 2 and 6 not joined: no tone.
- Active buzzer bought instead of passive: one fixed beep regardless of the dial.

### Sources and checks

- Texas Instruments NE555 datasheet (astable frequency formula).

</div>
