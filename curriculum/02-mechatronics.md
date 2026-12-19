# Track 2 · Mechatronics

**6 sessions · Saturday week 1, then Wednesdays weeks 3, 5, 7, 9, and Saturday week 11**

**Thinking tool:** *Systems and feedback loops.* Any machine is input → process → output. Break a big system into small parts, test each part alone, then connect them and tune using what you observe.

**Team project:** a line-following robot, raced on demo day.

**Debugging routine** (print it and stick it on every team's table, and use it in every session):

1. What did you *expect* to happen?
2. What *actually* happened?
3. Check power first: is the battery connected, and are the + and − the right way round?
4. Check one connection at a time, following the current from + to −.
5. Change **one** thing, then test again.

**Safety:** batteries and USB only, never mains. Never connect a battery's + and − directly with a wire. If anything gets hot, disconnect the battery and call the facilitator.

**Buying the parts:** students and teams source everything on this track themselves (see Overview §3.2). Share the full parts list in **week 1** so teams can compare a local electronics market with online shops and order early; delivery can take a week. One team member keeps the team's parts box and brings it to every session.

**Power for M1–M3:** a breadboard power module (MB102 type) set to **5 V**, fed by a 9 V battery or a USB power bank. All values below assume 5 V.

---

## M1 · Circuits and breadboards: your first circuit

**Week 1 · Saturday · 75 minutes**

**Thinking tool:** *A circuit is a loop.* Nothing flows unless there's a complete path from + back to −.

**By the end, students can:**

- explain how a breadboard's rows and rails are connected inside,
- light an LED with a resistor and explain why the resistor is needed,
- use Ohm's law (V = I × R) to choose a resistor,
- build series and parallel circuits and explain the difference.

**Materials (per team):** breadboard, MB102 power module + 9 V battery (or USB power bank), 5 red LEDs, 2 green LEDs, resistors (220 Ω × 6, 1 kΩ × 2), 20 jumper wires, a multimeter (one per team if possible, otherwise shared).

**Key idea (board):** an LED needs about 2 V and works well at about 15 mA (0.015 A). With 5 V supply, the resistor must "use up" the other 3 V: R = V ÷ I = 3 ÷ 0.015 = 200 Ω. The nearest standard value is **220 Ω**. The textbook formula is doing a real job.

**Plan:**

| Time | What happens |
|---|---|
| 0–10 | **Hook.** Show a torch. Ask: *What has to be true for this to light up?* Draw battery → switch → bulb → back. Introduce the loop idea. |
| 10–20 | **Inside a breadboard.** Show a breadboard with its back peeled off (keep one for this). Rows of five holes are connected; the long side rails are connected along their length. Teams plug in the power module and check 5 V on the rail with the multimeter. |
| 20–35 | **Light an LED.** 5 V rail → 220 Ω → LED long leg (+) → LED short leg (−) → ground rail. Then flip the LED: it doesn't light (one-way device). Then swap 220 Ω for 1 kΩ: dimmer. Why? |
| 35–45 | **Ohm's law.** Work the 200 Ω calculation together. Ask what would happen with no resistor (too much current: the LED can burn out). |
| 45–65 | **Series vs parallel.** Build two LEDs in a chain with one resistor (series): both dim, and removing one turns both off. Then build two LEDs, each with its own resistor, side by side across the rails (parallel): both bright, and they work independently. Ask: *How is your house wired? How do you know?* (Parallel: switching off one light doesn't turn off the fan.) |
| 65–75 | **Close.** Each team shows its parallel circuit and explains it in one sentence. Thinking tool on the board. Materials role checks every part is back in the team's parts box. |

**Watch out for:** LEDs in backwards; wires in the same row as each other but not the component; the power module's jumper set to 3.3 V instead of 5 V.

**Connects to:** electricity chapters in Class 10 science; F1 (systems that solve problems).

**Evidence of learning:** working parallel circuit plus a one-sentence explanation of why the resistor is there.

---

## M2 · Potentiometers and switches

**Week 3 · Wednesday · 80 minutes**

**Thinking tool:** *Control the input, change the output.* A dial is just a resistor you can adjust.

**By the end, students can:**

- explain what a potentiometer is and use it as a variable resistor,
- build an LED dimmer,
- use push buttons and slide switches,
- build a tone generator whose pitch is controlled by a dial.

**Materials (per team):** M1 kit plus a 10 kΩ potentiometer, a 47 kΩ potentiometer, a push button, a slide switch, a 555 timer IC, a 0.1 µF (104) ceramic capacitor, a 10 nF (103) capacitor, two 1 kΩ resistors, a passive piezo buzzer.

**Plan:**

| Time | What happens |
|---|---|
| 0–10 | **Hook.** Show a fan regulator or volume knob. Ask: *What's actually changing when you turn this?* |
| 10–30 | **LED dimmer.** A potentiometer has three legs; using the middle leg (wiper) and one outer leg makes a variable resistor. Circuit: 5 V → 220 Ω → potentiometer (outer leg → wiper) → LED → ground. Turn the knob: brightness changes. Ask why the fixed 220 Ω is still needed (at zero resistance on the dial, the LED still needs protecting). |
| 30–40 | **Switches.** Add a push button in series: LED on only while pressed. Swap for a slide switch: stays on. Where do you see each kind? (Doorbell vs light switch.) |
| 40–70 | **Tone generator (555 timer).** Build from the wiring list below. Turn the 47 kΩ dial: the pitch changes. Explain simply: the chip charges and empties the capacitor again and again; more resistance means slower charging, slower clicking, lower pitch. |
| 70–80 | **Close.** Each team plays a "tune" on its dial. Thinking tool on the board. *Where else does turning one input change an output?* |

**555 tone generator wiring list** (pin 1 is next to the dot or notch, counting anticlockwise from above):

| Pin | Connect to |
|---|---|
| 1 (GND) | ground rail |
| 8 (VCC) | 5 V rail |
| 4 (RESET) | 5 V rail |
| 7 (DISCHARGE) | 1 kΩ to 5 V (this is R1) |
| 7 → 6 | 1 kΩ in series with the 47 kΩ potentiometer (this is R2) |
| 6 and 2 | joined together |
| 2 | 0.1 µF capacitor to ground |
| 5 | 10 nF capacitor to ground |
| 3 (OUTPUT) | buzzer +; buzzer − to ground |

**For stronger students:** frequency ≈ 1.44 ÷ ((R1 + 2·R2) × C). With R2 at its smallest (1 kΩ) that's about 4,800 Hz; with R2 at its largest (48 kΩ) about 150 Hz. Have them predict, then listen.

**Watch out for:** the 555 put in backwards (it gets warm: disconnect at once); pins 2 and 6 not joined.

**Connects to:** M3 (sensors are resistors that change by themselves), Ma2 (formulas you can hear).

**Evidence of learning:** working dimmer and tone generator.

---

## M3 · Sensors

**Week 5 · Wednesday · 80 minutes**

**Thinking tool:** *Sensors turn the world into signals.* A machine can only respond to what it can measure.

**By the end, students can:**

- explain what an LDR is and how it responds to light,
- build a voltage divider and a transistor switch,
- build an automatic night-light,
- use an IR obstacle sensor module and explain how it detects objects.

**Materials (per team):** M2 kit plus an LDR (light-dependent resistor), a BC547 NPN transistor, a 10 kΩ potentiometer, a 1 kΩ resistor, an IR obstacle sensor module (FC-51 type, with VCC, GND, OUT pins).

**Plan:**

| Time | What happens |
|---|---|
| 0–10 | **Hook.** Ask: *How do streetlights know when to switch on?* Measure an LDR with the multimeter in bright light and covered by a hand: its resistance changes a lot. |
| 10–40 | **Night-light.** Build: 5 V → 10 kΩ potentiometer → **node B**; node B → LDR → ground; node B → 1 kΩ → transistor base. LED circuit: 5 V → 220 Ω → LED → transistor collector; emitter → ground. (BC547 with the flat face towards you, legs down: Collector, Base, Emitter left to right.) Cover the LDR: the LED switches on. Explain: in the dark, the LDR's resistance goes up, the voltage at node B rises, and the transistor acts like a switch that turns on. The potentiometer sets how dark it must get. |
| 40–65 | **IR obstacle sensor.** The module has an IR LED that shines invisible light and a receiver that sees the reflection. Connect VCC to 5 V and GND to ground. Its OUT pin goes LOW when something is close. Add an LED: 5 V → 220 Ω → LED → OUT, so the LED lights when an object is near. Adjust the module's small potentiometer for range. Test with white paper vs black paper: black reflects less IR. *That's exactly how the robot will see a black line.* |
| 65–80 | **Close.** Teams list five sensors in a phone or a house. Thinking tool on the board. |

**Watch out for:** the transistor in backwards; ambient sunlight confusing the IR sensor (work away from windows); the LDR placed where the LED's own light hits it.

**Connects to:** M5 (the robot's line sensors), G (bonus soil-moisture sensor in M6), S2 (light).

**Evidence of learning:** the night-light working when covered; one sentence on why black paper is harder for the IR sensor to see.

---

## M4 · Motors, gears and a motor driver; build the chassis

**Week 7 · Wednesday · 80 minutes**

**Thinking tool:** *Trade speed for strength.* Gears let you swap fast-and-weak for slow-and-strong. (A bicycle's gears are the same trade-off.)

**By the end, students can:**

- explain gear ratio and the speed vs torque trade-off,
- explain why a motor needs a driver,
- reverse a motor's direction using a driver,
- assemble the robot chassis.

**Materials (per team):** 2WD robot chassis kit (base plate, two TT gear motors with wheels, a caster wheel, screws), an L298N motor driver module, a 6 × AA battery holder with switch and batteries, a screwdriver, jumper wires; one set of plastic gears (or a bicycle) for the demo.

**Plan:**

| Time | What happens |
|---|---|
| 0–15 | **Gears.** Show two meshing gears (or a bicycle). Count teeth. *Gear ratio = teeth on driven gear ÷ teeth on driving gear.* A 40-tooth gear driven by a 10-tooth gear turns 4× slower but with about 4× the turning force. Open a TT motor's gearbox if you have a spare: the tiny fast motor drives a gear train to make the wheel slow and strong. |
| 15–30 | **Why a motor driver?** A motor needs much more current than a small chip can give. The driver is a set of electronic switches controlled by small signals. On the L298N: battery + to **12V** terminal, battery − to **GND**, motor to **OUT1/OUT2**. Leave the ENA jumper on (full speed). Connect **IN1** to the module's 5 V terminal and **IN2** to GND: motor spins. Swap them: it reverses. Both the same: it stops. |
| 30–70 | **Build the chassis.** Mount motors, wheels, caster, battery holder and L298N on the base plate. Wire both motors to the driver. Test each motor forward and back with jumper wires on IN1–IN4. Label the left and right motors. |
| 70–80 | **Close.** Push the robot by hand: does it roll straight? Thinking tool on the board. |

**Watch out for:** loose screws on motor mounts (the robot will veer); motor wires reversed (fine, just note it; fix in code or swap the wires); batteries left switched on.

**Connects to:** M5, the gear ratio idea in Ma2 (multiplying ratios).

**Evidence of learning:** a chassis where both wheels can be driven forward and backward from the driver.

---

## M5 · Arduino intro and the line follower

**Week 9 · Wednesday · 80 minutes**

**Thinking tool:** *A program is a list of rules.* The robot repeats "sense → decide → act" many times a second. That's a feedback loop.

**By the end, students can:**

- upload a program to an Arduino,
- read a sensor's value in the Serial Monitor,
- change numbers in code and predict the effect,
- wire and run a two-sensor line follower.

**Materials (per team):** the M4 chassis, an Arduino Uno with USB cable, two IR line-sensor modules (TCRT5000 type, with digital OUT), jumper wires, **one laptop per team** (brought by one team member's family, with the free Arduino IDE installed and tested at home before the session). The track: white chart paper or a white flex banner with a loop of black electrical tape about 3–4 cm wide (two strips side by side), with gentle curves.

**Wiring:**

| From | To |
|---|---|
| L298N ENA | Arduino D5 (remove the ENA jumper first) |
| L298N IN1, IN2 | D7, D8 (left motor) |
| L298N IN3, IN4 | D9, D10 (right motor) |
| L298N ENB | D6 (remove the ENB jumper first) |
| L298N GND | Arduino GND (**the grounds must be shared**) |
| Left sensor OUT | D2 |
| Right sensor OUT | D3 |
| Both sensors VCC / GND | Arduino 5V / GND |
| L298N 5V terminal | Arduino 5V pin, **only when running on batteries**: unplug this wire while the USB cable is connected |

Mount the sensors at the front, pointing down, about 5–10 mm above the floor, spaced slightly wider than the black line, so both see white when the robot is centred.

**Plan:**

| Time | What happens |
|---|---|
| 0–10 | **Blink.** Open *File → Examples → Basics → Blink*, upload. Change `1000` to `200`. Upload again. *You just changed a machine's behaviour by changing a number.* |
| 10–25 | **See what the sensors see.** Wire the sensors. Upload the line-follower code below, open the Serial Monitor (9600 baud), and hold the robot so each sensor is over white, then black. Write down which value means "on the line" and set `ON_LINE` accordingly. This is the most important step: **measure before you trust**. |
| 25–40 | **Read the code together.** Walk through `loop()`: read both sensors → decide → drive. Act it out: two students are the sensors, one is the "brain", two are the wheels. |
| 40–70 | **Wire the motors and run.** Lift the robot so the wheels spin in the air: check both wheels go forward when neither sensor sees the line. If a wheel spins backwards, swap that motor's two wires on the L298N. Then put it on the track. |
| 70–80 | **Close.** What does the robot do at a sharp curve? Write down one thing to tune next time (speed, sensor height, sensor spacing). Thinking tool on the board. |

**Line-follower code** (two sensors, L298N):

```cpp
// Kutuhalam line follower: 2 IR sensors + L298N motor driver
const int ENA = 5;   // left motor speed (PWM)
const int IN1 = 7;
const int IN2 = 8;
const int ENB = 6;   // right motor speed (PWM)
const int IN3 = 9;
const int IN4 = 10;
const int LEFT_SENSOR = 2;
const int RIGHT_SENSOR = 3;

// Tuning step 1: open the Serial Monitor, hold each sensor over the black line,
// and see what it prints. If it prints 1 over black, keep HIGH. If 0, change to LOW.
const int ON_LINE = HIGH;

int baseSpeed = 140;  // 0-255. Slower is more accurate on curves.
int turnSpeed = 120;

void setMotor(int en, int inA, int inB, int speed) {
  if (speed >= 0) {
    digitalWrite(inA, HIGH);
    digitalWrite(inB, LOW);
  } else {
    digitalWrite(inA, LOW);
    digitalWrite(inB, HIGH);
    speed = -speed;
  }
  analogWrite(en, constrain(speed, 0, 255));
}

void drive(int left, int right) {
  setMotor(ENA, IN1, IN2, left);
  setMotor(ENB, IN3, IN4, right);
}

void setup() {
  int outputs[] = {ENA, IN1, IN2, ENB, IN3, IN4};
  for (int pin : outputs) pinMode(pin, OUTPUT);
  pinMode(LEFT_SENSOR, INPUT);
  pinMode(RIGHT_SENSOR, INPUT);
  Serial.begin(9600);
}

void loop() {
  bool leftOnLine = digitalRead(LEFT_SENSOR) == ON_LINE;
  bool rightOnLine = digitalRead(RIGHT_SENSOR) == ON_LINE;

  // Comment out these three lines when racing: printing slows the loop a little.
  Serial.print(leftOnLine);
  Serial.print(" ");
  Serial.println(rightOnLine);

  if (!leftOnLine && !rightOnLine) {
    drive(baseSpeed, baseSpeed);          // line is between the sensors: go straight
  } else if (leftOnLine && !rightOnLine) {
    drive(-turnSpeed / 2, turnSpeed);     // line drifted left: turn left
  } else if (!leftOnLine && rightOnLine) {
    drive(turnSpeed, -turnSpeed / 2);     // line drifted right: turn right
  } else {
    drive(0, 0);                          // both on black: finish line, stop
  }
}
```

**Watch out for:** grounds not connected between Arduino and L298N (the most common bug: motors twitch or do nothing); ENA/ENB jumpers still on (speed changes have no effect); wrong board selected in the IDE (*Tools → Board → Arduino Uno*).

**Connects to:** M3 (IR sensing), M6, the "rules" idea in the AI roundtable.

**Evidence of learning:** the robot follows at least a straight section and one gentle curve; the team can explain what each of the four `if` branches does.

---

## M6 · Tune and race

**Week 11 · Saturday · 75 minutes**

**Thinking tool:** *Tuning is a feedback loop.* Change one thing, measure, keep it or undo it. Speed and accuracy are a trade-off.

**By the end, students can:**

- improve a robot's lap time by changing one variable at a time,
- record each change and its result in a table,
- explain the speed vs accuracy trade-off with their own data.

**Materials:** each team's robot and laptop, fresh batteries, the race track (add one sharper curve), a stopwatch per team, a tuning log sheet per team.

**Tuning log** (one row per test):

| Test # | What we changed | Lap time | Did it complete the lap? | Keep or undo? |
|---|---|---|---|---|

**Plan:**

| Time | What happens |
|---|---|
| 0–10 | **Baseline.** Each team runs one timed lap with last session's settings and records it. |
| 10–45 | **Tuning sprints.** Teams change **one thing per test**: `baseSpeed`, `turnSpeed`, sensor height, sensor spacing, the sensor module's sensitivity dial. Record each test. Rotate who drives the laptop. |
| 45–65 | **The race.** Each team gets three timed laps; the best counts. Celebrate fastest lap, *most improved* (baseline vs best) and *best tuning log*. |
| 65–75 | **Close.** Teams look at their log: when they went faster, what happened to reliability? Thinking tool on the board. |

**Bonus: soil-moisture sensor for their plant** (for teams that finish early, or as a demo-day extra). Connect a soil-moisture module's analog output to **A0**, VCC to 5V, GND to GND. Read values in dry soil and in just-watered soil, then set the threshold between them.

```cpp
const int SOIL = A0;
const int LED = 13;      // built-in LED
int dryThreshold = 600;  // calibrate: read dry soil and wet soil, pick a number in between

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int value = analogRead(SOIL);   // for most modules: higher value = drier soil
  Serial.println(value);
  digitalWrite(LED, value > dryThreshold ? HIGH : LOW);  // LED on = water me
  delay(1000);
}
```

(Cheap resistive probes corrode if left powered in soil for weeks. For a long-term setup, use a capacitive moisture sensor.)

**Connects to:** Ma2 (measuring and comparing), G (the plant), demo day robot race.

**Evidence of learning:** the tuning log with at least five tests, and a completed race lap.
