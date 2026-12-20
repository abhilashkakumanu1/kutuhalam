# M6 · Tune and race

*Week 11 · Mechatronics track · Thinking tool: **Tuning is a feedback loop***

> **Before class.** Think of something you got better at by practising: a cricket shot, a recipe, a song. How did you improve? Did you change many things at once, or one at a time?

---

## 1. Working is not the same as working well

Last session, your robot followed the line. Today the goal is to make it follow the line **faster** and **more reliably**. That's called **tuning**.

Engineers rarely get the best settings on the first try. They **test, measure, change, and test again**. That cycle is itself a feedback loop, just like the robot's own sense → decide → act.

| Robot's feedback loop | Your tuning loop |
|---|---|
| Sense the line | Run a lap and time it |
| Decide which way to turn | Decide what to change |
| Act: set motor speeds | Change one setting |
| Repeat many times a second | Repeat many times today |

## 2. Change ONE thing at a time

This is the most important rule of the day.

Suppose you change the speed **and** the sensor height together, and the robot gets faster. Which change helped? You can't tell. Maybe one helped a lot and the other made it worse.

> **Change one thing, test, record. Keep it or undo it. Then change the next thing.**

Scientists call this a **fair test**: only one variable changes, everything else stays the same. (You'll see the same idea in the science track.)

## 3. What you can change

| Variable | What it does | Likely effect |
|---|---|---|
| `baseSpeed` | Speed on straight sections | Faster laps, but may overshoot curves |
| `turnSpeed` | How hard it turns when it sees the line | Higher = sharper turns; too high = zig-zag |
| **Sensor height** | Distance from sensors to floor | Too high = can't tell black from white |
| **Sensor spacing** | How far apart the two sensors are | Closer = more frequent corrections; wider = drifts further before correcting |
| **Sensitivity dial** | The small pot on each sensor module | Sets the black/white threshold |
| **Batteries** | Fresh vs used | Fresh batteries = faster motors |

## 4. Keep a tuning log

Write **every test** in a table:

| Test # | What we changed | Lap time | Completed the lap? | Keep or undo? |
|---|---|---|---|---|
| 1 | Baseline (last session's settings) | 24.1 s | Yes | (start) |
| 2 | baseSpeed 140 → 170 | 19.8 s | Yes | Keep |
| 3 | baseSpeed 170 → 200 | (n/a) | No, flew off at the sharp curve | Undo |
| 4 | turnSpeed 120 → 150 | 18.9 s | Yes | Keep |

*(These numbers are just an example.)*

Your log is evidence. Without it, you're guessing. With it, you can **see patterns**: "every time we went above 180, we fell off the sharp curve."

## 5. The speed vs accuracy trade-off

Look at the example log. Faster speeds cut lap times, until the robot started **missing the curve**.

Why? The robot checks its sensors many times a second, but at high speed it travels further between checks. By the time a sensor sees the line, the robot may already be past it.

> **Faster is less accurate. More careful is slower.** The best setting is the fastest one that still finishes every lap.

This trade-off is everywhere:

- writing an exam: fast vs careful,
- cooking: high flame (fast, may burn) vs low flame (slow, safe),
- a cricket shot: hit hard (risky) vs block (safe),
- and in F5: higher return vs higher risk.

## 6. Race day rules

- Each team gets **three timed laps**. The **best** counts.
- Prizes for: **fastest lap**, **most improved** (baseline vs best), and **best tuning log**.

Notice that two of the three prizes are about **how you improved**, not just who's fastest.

## 7. Bonus: a soil-moisture sensor for your plant

If your team finishes early, connect a soil-moisture sensor to your Arduino to tell you when your plant needs water.

- Sensor **analog output** → Arduino **A0**; VCC → 5V; GND → GND.
- `analogRead(A0)` gives a number from **0 to 1023**. For most modules, **higher = drier**.
- Measure dry soil, then just-watered soil. Set the threshold **between** them.
- The built-in LED turns on when the soil is dry: *"Water me!"*

This is the same pattern as the night-light (M3) and the line follower (M5): **sense → decide → act**.

---

## Key words

| Word | Meaning |
|---|---|
| **Tuning** | Adjusting settings to improve performance |
| **Variable** | Something you can change and measure |
| **Fair test** | Changing only one variable at a time |
| **Baseline** | Your starting result, to compare against |
| **Log** | A written record of every test and result |
| **Trade-off** | Gaining one thing by giving up another |
| **Calibrate** | Measure real values to set a threshold correctly |

## Try this at home

1. Pick something you're practising (a skill, a recipe, a game). For one week, change one thing at a time and keep a mini log.
2. Spot one speed vs accuracy trade-off at home and explain it to someone.

## Check yourself

1. Why should you change only one thing per test?
2. Your robot completes laps at baseSpeed 160 but falls off at 190. What would you try next?
3. Why does a faster robot miss curves more often?
4. What is a baseline, and why do you need one?
5. Give one example of a speed vs accuracy trade-off outside robotics.

## Recap (the five lines to remember)

1. Tuning is a feedback loop: test, measure, change, repeat.
2. Change one thing at a time.
3. Log every test; the log is your evidence.
4. Speed and accuracy trade off.
5. The best setting is the fastest one that still finishes reliably.

<div class="teacher">

## Teacher notes

### Answers to "Check yourself"

1. So you know which change caused the result.
2. Try between them (e.g. 175), or keep 160 and raise `turnSpeed`, or bring the sensors closer together. One at a time.
3. It travels further between sensor checks and has more momentum; corrections come too late.
4. Your starting result; without it, you can't measure improvement.
5. Exams, cooking, typing, driving, cricket.

### Running the session

- Add one **sharper curve** to the track before the session.
- Fresh batteries for the race; note in the log when batteries are changed (it's a variable!).
- Rotate laptop drivers so every student edits code at least once.
- Timekeeping: one stopwatch per team; time from the start line until the robot crosses the finish band (or fails).

### Deeper background

- **Loop timing.** Serial printing slows the loop slightly; teams can comment out the print lines for racing (as the code says) and may notice better cornering. A nice discovery to let them make.
- **Why "most improved" matters.** It rewards the process and keeps teams with weaker hardware engaged.
- **Capacitive vs resistive soil sensors.** Cheap resistive probes corrode within weeks if powered continuously in wet soil. For a long-term setup, use a capacitive sensor, or power the probe only when reading (from a digital pin).
- **analogRead** on the Uno is 10-bit: 0–1023 for 0–5 V.

### Common misconceptions

- **"Faster motors = faster laps."** Only up to the point where the robot stays on the line.
- **"We changed lots and it improved, so it all helped."** Untangle with one-at-a-time tests.

### Sources and checks

- Arduino documentation: `analogRead()` (docs.arduino.cc).
- Soil-sensor code is in the Mechatronics chapter; test on your hardware first.

</div>
