# M5 · Arduino intro and the line follower

*Week 9 · Mechatronics track · Thinking tool: **A program is a list of rules***

> **Before class.** Imagine walking along a painted line on the ground with your eyes almost closed, looking only at your feet. What rules would you follow to stay on it? Write them as "If ___, then ___."

---

## 1. What is an Arduino?

An **Arduino Uno** is a small, cheap computer on a board. It has:

- **pins** you can connect wires to,
- a tiny **processor** that runs one program, over and over,
- a **USB port** to load programs from a laptop.

Some pins are **inputs** (they *read* a signal: is this pin HIGH or LOW?). Some are **outputs** (they *set* a pin HIGH or LOW to control things).

In M3 and M4, *you* decided when the LED or motor turned on. Now a **program** decides.

## 2. Your first program: Blink

Open the free **Arduino IDE** (the app you write code in). Choose *File → Examples → Basics → Blink*, then *Upload*.

The small LED on the board starts blinking: on for 1 second, off for 1 second.

Find the number `1000` in the code (it means 1,000 milliseconds = 1 second). Change it to `200`. Upload again. Now it blinks fast.

> **You just changed a machine's behaviour by changing a number.** That's programming.

Every Arduino program has two parts:

| Part | Runs | Used for |
|---|---|---|
| `setup()` | **once**, at the start | Setting which pins are inputs and outputs |
| `loop()` | **again and again**, forever | The main job: sense, decide, act |

## 3. Sense → decide → act

Your robot follows a black line using two IR sensors (like the one in M3), mounted at the front, pointing down, one each side of the line.

When the robot is centred, **both sensors see white** floor. When it drifts, one sensor ends up **over the black line**.

The robot's brain runs this loop, many times every second:

1. **Sense:** read both sensors.
2. **Decide:** use simple rules.
3. **Act:** set the motor speeds.
4. Go back to 1.

### The four rules

| Left sensor | Right sensor | What it means | What to do |
|---|---|---|---|
| white | white | Line is between the sensors | **Go straight** |
| **black** | white | Robot drifted right; line is to the left | **Turn left** |
| white | **black** | Robot drifted left; line is to the right | **Turn right** |
| **black** | **black** | Crossing a thick black band | **Stop** (finish line) |

That's the whole "intelligence" of a line follower: **four rules, repeated fast**.

## 4. Feedback: why four simple rules work

Each time the robot drifts, a sensor sees the line, and the robot turns back. Then it drifts the other way, and turns back again. It **wobbles** along the line, constantly correcting.

This is a **feedback loop**: the robot's output (where it moves) changes its input (what the sensors see), which changes its next output.

You use feedback all the time: riding a bicycle, carrying a full glass of water, steering an auto. You don't plan every movement; you **notice and correct**.

## 5. Measure before you trust

Some sensor modules say **1 (HIGH)** over black; others say **0 (LOW)**. Don't guess. **Measure.**

1. Upload the code and open the **Serial Monitor** (set to 9600).
2. Hold the robot so a sensor is over white. Note the number.
3. Move it over black. Note the number.
4. Set `ON_LINE` in the code to match what it showed over black.

This habit (**check what the sensor actually says before you write rules about it**) matters in all engineering, and in science too.

## 6. Reading the code

The full code is in the teacher edition and the curriculum. Here are the important pieces:

```cpp
int baseSpeed = 140;  // 0–255. Slower is more accurate on curves.
int turnSpeed = 120;
```

These are **variables**: named numbers you can change. Speeds go from **0** (stopped) to **255** (full speed).

```cpp
bool leftOnLine = digitalRead(LEFT_SENSOR) == ON_LINE;
```

**Sense:** read the left sensor; `leftOnLine` becomes `true` or `false`.

```cpp
if (!leftOnLine && !rightOnLine) {
  drive(baseSpeed, baseSpeed);      // go straight
} else if (leftOnLine && !rightOnLine) {
  drive(-turnSpeed / 2, turnSpeed); // turn left
}
```

**Decide and act.** `!` means **not**, `&&` means **and**. Read the first line aloud: *"If left is not on the line, and right is not on the line, drive both wheels at base speed."*

To turn left, the code runs the **left wheel slightly backwards** and the **right wheel forwards**: a sharp turn (remember differential drive from M4).

### How does the Arduino control speed?

The Arduino can only switch a pin fully on (5 V) or fully off (0 V). To make "half speed", it switches the motor on and off **very fast** (about 500–1,000 times a second): on half the time, off half the time. The motor can't keep up with the flicker, so it just runs at about half speed. This trick is called **PWM** (pulse-width modulation). That's what `analogWrite(pin, 140)` does: on about 55% of the time.

## 7. Wiring checklist

| From | To |
|---|---|
| L298N ENA, ENB | Arduino D5, D6 (**remove the ENA/ENB jumpers first**) |
| L298N IN1, IN2 | D7, D8 (left motor) |
| L298N IN3, IN4 | D9, D10 (right motor) |
| L298N GND | Arduino GND (**grounds must be shared**) |
| Left / right sensor OUT | D2 / D3 |
| Sensors VCC / GND | Arduino 5V / GND |

**The #1 bug:** grounds not connected between the Arduino and the L298N. The signals have no common "0 V" to measure from, so the motors twitch or do nothing.

**Test safely:** lift the robot so the wheels spin in the air first. Both should spin **forward** when neither sensor sees the line. If one spins backwards, swap that motor's two wires.

---

## Key words

| Word | Meaning |
|---|---|
| **Arduino** | A small programmable computer on a board |
| **Program / code** | A list of instructions for a computer |
| **Upload** | Send a program from the laptop to the Arduino |
| **`setup()` / `loop()`** | Runs once at start / runs again and again |
| **Variable** | A named value that can change |
| **Serial Monitor** | A window that shows what the Arduino prints |
| **Feedback loop** | Output affects input, which affects the next output |
| **PWM** | Switching on and off fast to control average power |

## Try this at home

1. Write the rules for a simple task (making tea, crossing a road) as "If ___, then ___" statements. Could a robot follow them? What's missing?
2. Watch someone ride a bicycle. Count how often they make tiny corrections in 10 seconds.

## Check yourself

1. What's the difference between `setup()` and `loop()`?
2. Both sensors see white. What does the robot do, and why?
3. The left sensor sees black. Which way should the robot turn?
4. Why do we check the Serial Monitor before trusting `ON_LINE`?
5. The motors twitch but don't run properly. What's the first thing to check?

## Recap (the five lines to remember)

1. An Arduino runs one program: `setup()` once, `loop()` forever.
2. Robots work by sense → decide → act, repeated fast.
3. A line follower is four rules plus feedback.
4. Measure what sensors actually say before writing rules.
5. Shared grounds, jumpers off, wheels in the air before the track.

<div class="teacher">

## Teacher notes

### Answers to "Check yourself"

1. `setup()` runs once at power-on; `loop()` repeats forever.
2. Goes straight: the line is between the sensors.
3. **Left**: the line is on the left, so the robot has drifted right.
4. Different modules output opposite logic; the rules depend on it.
5. That the L298N GND and Arduino GND are connected.

### Before the session

- Each team's laptop must have the **Arduino IDE installed and Blink tested at home**. Installing drivers in class eats the session. Clone boards may need a CH340 USB driver; mention this to families in the materials list.
- Check *Tools → Board → Arduino Uno* and the right *Port*.
- Make the track: white chart paper or flex banner, black electrical tape 3–4 cm wide (two strips side by side), gentle curves, and a thick black crossing band for the finish.

### The power wire

The L298N 5V terminal → Arduino 5V pin powers the Arduino from the batteries. **Unplug this wire while USB is connected**: two 5 V sources fighting can damage the board or the laptop's port. Make it a ritual: "USB in, power wire out."

### Deeper background

- **PWM frequency.** On the Uno, pins 5 and 6 run PWM at about 980 Hz; pins 9, 10 at about 490 Hz.
- **Why the inner wheel reverses at half speed.** `drive(-turnSpeed / 2, turnSpeed)` pivots more sharply than just stopping the wheel, which helps on curves. Tuning `turnSpeed` is a key M6 variable.
- **Bang-bang control.** This is the simplest control strategy (full correction or none), which causes wobble. Advanced line followers use more sensors and **PID control**, which corrects in proportion to how far off the line the robot is. A great extension for a strong team after demo day.
- **`analogWrite` values.** 140/255 ≈ 55% duty cycle. Below about 80–100, TT motors may stall on carpet or under load.

### Common misconceptions

- **"The robot can see the line."** It knows only two bits of information: left black or not, right black or not.
- **"The code runs once."** `loop()` runs thousands of times a second (slowed a little by Serial printing).
- **"Analog write = analog voltage."** It's fast switching (PWM), not a true in-between voltage.

### Watch out for

- ENA/ENB jumpers left on: speed changes have no effect.
- Sensors too high (more than ~10 mm): they can't tell black from white reliably.
- Shiny tape or glossy paper reflecting IR: matte surfaces work best.

### Sources and checks

- Arduino documentation: `analogWrite()`, `digitalRead()` (docs.arduino.cc).
- The full sketch is in the Mechatronics chapter of the curriculum; it was syntax-checked but should be tested on your hardware before class.

</div>
