# M4 · Motors, gears and a motor driver; build the chassis

*Week 7 · Mechatronics track · Thinking tool: **Trade speed for strength***

> **Before class.** On a bicycle with gears, which gear do you use to climb a slope? Which for a flat road? What do you feel in your legs in each? (No geared cycle? Think of riding up a slope standing on the pedals.)

---

## 1. Motors: electricity into movement

A **DC motor** turns electrical energy into spinning. Connect it to a battery and it spins one way. **Swap the wires** and it spins the other way.

Small motors spin **very fast** (thousands of turns per minute) but with very little **turning force**. You can stop one by pinching the shaft. That's no good for moving a robot: it needs to turn wheels **slowly and strongly**.

The fix is **gears**.

## 2. Gears: trading speed for strength

When two gears mesh, the teeth of one push the teeth of the other.

> **Gear ratio = teeth on the driven gear ÷ teeth on the driving gear**

**Example:** a small **10-tooth** gear (on the motor) drives a big **40-tooth** gear (on the wheel).

Gear ratio = 40 ÷ 10 = **4**.

- The small gear must turn **4 times** to turn the big gear **once**. The wheel turns **4× slower**.
- In exchange, the wheel turns with about **4× the turning force** (called **torque**).

![A small 10-tooth driving gear meshing with a large 40-tooth driven gear. Ratio 4:1. The big gear turns four times slower with about four times the torque.](diagrams/m4-gears.svg)

You can't get both. **Speed and strength are a trade-off.** That's this session's thinking tool.

### Your bicycle does the same

- **Low gear** (climbing): pedals turn easily, wheel turns slowly. **Strength.**
- **High gear** (flat road): pedals are harder, wheel turns fast. **Speed.**

### Inside a TT motor

The yellow **TT gear motors** in your kit have a tiny fast motor plus a **gear train** (several gears in a row) inside the plastic box. Each pair multiplies the ratio. The result: a wheel that turns slowly and strongly enough to move a robot.

## 3. Why a motor needs a driver

A motor needs **a lot of current**: far more than a small chip (like the Arduino you'll use in M5) can safely give. Connect a motor straight to a chip and you could damage the chip.

The solution is a **motor driver**: a set of electronic **switches** (like the transistor in M3, but much stronger). A small signal from a chip tells the driver which way to switch; the driver connects the motor to the **battery**.

We use the **L298N** module. It can drive **two motors**, each forwards or backwards.

### Wiring the L298N

| Terminal | Connect to |
|---|---|
| **12V** | battery + (our 6 × AA pack) |
| **GND** | battery − |
| **OUT1, OUT2** | left motor |
| **OUT3, OUT4** | right motor |
| **ENA, ENB** | leave the jumpers on (full speed for now) |
| **IN1, IN2** | control the left motor |
| **IN3, IN4** | control the right motor |

### Controlling direction

| IN1 | IN2 | Motor |
|---|---|---|
| HIGH (5 V) | LOW (GND) | Forward |
| LOW | HIGH | Backward |
| LOW | LOW | Stop |
| HIGH | HIGH | Stop (brake) |

Try it with jumper wires: connect IN1 to the module's 5 V terminal and IN2 to GND. The motor spins. Swap them: it reverses. In M5, the **Arduino** will do this switching for you, many times a second.

## 4. Building the chassis

A **chassis** is the frame of a vehicle. Yours has:

- a **base plate**,
- **two TT motors with wheels** (one left, one right),
- a **caster wheel** at the front or back (a free-spinning ball or wheel for balance),
- the **battery holder** with its switch,
- the **L298N** driver.

**Steps:**

1. Mount both motors firmly. **Loose motor screws make the robot veer.**
2. Fit the wheels and the caster.
3. Fix the battery holder and the L298N where wires can reach.
4. Wire each motor to its OUT terminals.
5. Test each motor forwards and backwards with jumper wires on IN1–IN4.
6. **Label** the left and right motors (masking tape and a pen).

### How the robot will steer

With two wheels and no steering wheel, the robot steers by **changing wheel speeds**:

| Left wheel | Right wheel | Robot |
|---|---|---|
| Forward | Forward | Goes straight |
| Forward | Stopped | Turns **right** |
| Stopped | Forward | Turns **left** |
| Forward | Backward | Spins on the spot |

This is called **differential drive**. Tanks and many robots steer this way.

---

## Key words

| Word | Meaning |
|---|---|
| **DC motor** | Turns electricity into spinning |
| **Gear ratio** | Teeth on driven gear ÷ teeth on driving gear |
| **Torque** | Turning force |
| **Gear train** | Several gears in a row; ratios multiply |
| **Motor driver** | Strong electronic switches that connect a motor to a battery |
| **Chassis** | The frame of a vehicle |
| **Caster** | A free-turning wheel for balance |
| **Differential drive** | Steering by running two wheels at different speeds |

## Try this at home

1. Find something with gears at home (a cycle, a clock, a mixer, a hand-drill). Count the teeth on two gears and work out the ratio.
2. Push a toy car with two fingers on its back wheels at different speeds. Which way does it turn?

## Check yourself

1. A 12-tooth gear drives a 36-tooth gear. What's the ratio? Which turns faster? Which turns with more force?
2. Why don't we connect a motor straight to a small chip?
3. On the L298N, IN1 is LOW and IN2 is HIGH. What does the motor do?
4. Your robot keeps veering left when both motors run forward. Name two possible causes.
5. How does a two-wheeled robot turn right?

## Recap (the five lines to remember)

1. Motors are fast but weak; gears make them slow and strong.
2. Gear ratio = driven teeth ÷ driving teeth. Speed and torque trade off.
3. A motor driver lets a small signal control a big current.
4. Swap the two inputs to reverse a motor.
5. Two wheels steer by running at different speeds.

<div class="teacher">

## Teacher notes

### Answers to "Check yourself"

1. Ratio = 36 ÷ 12 = **3**. The 12-tooth gear turns faster; the 36-tooth gear has about 3× the torque.
2. Motors draw much more current than a chip pin can supply; it could damage the chip. Motors also create voltage spikes.
3. It spins **backward**.
4. Loose motor mount; one motor slightly faster (they're never identical); a wheel rubbing; caster stuck; uneven weight.
5. Run the left wheel faster than the right (or stop the right).

### Deeper background

- **Torque and losses.** Torque scales with the ratio, minus friction losses in the gears; real gearboxes lose some power, so "about 4×" is honest.
- **TT motors** are commonly sold with about a 1:48 gear ratio (check the listing for the ones your teams bought).
- **L298N voltage drop.** It's an older bipolar design that loses roughly 2 V internally. With 6 × AA (~9 V fresh), the motors see around 7 V. That's why motors run slower as batteries drain, and why fresh batteries matter on race day.
- **The 5V terminal.** With the 12V-regulator jumper fitted (default on most modules), the L298N's onboard regulator produces 5 V, available on the 5V terminal. That's what students use for HIGH during jumper tests. (It can also power the Arduino in M5; check your module.)
- **Why two motors are never identical.** Manufacturing tolerances mean slightly different speeds at the same voltage. The line follower's feedback (M5) corrects for it automatically; that's a great point to come back to.

### Common misconceptions

- **"Bigger gear = faster."** Depends on which is driving. Make them say "driving" and "driven" every time.
- **"The driver makes the motor stronger."** It just switches battery power; strength comes from the battery and the gears.

### Watch out for

- Batteries left switched on in the parts box: flat batteries next week. Make "switch off" part of pack-up.
- Motors wired in reverse: fine, note it; fix in code (M5) or swap the two wires.

### Sources and checks

- STMicroelectronics L298 datasheet (dual full-bridge driver).
- NCERT Class 9/10 for links to force and work (simple machines in earlier classes).

</div>
