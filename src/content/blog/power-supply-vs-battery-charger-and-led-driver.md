---
title: 'Power Supply vs Battery Charger vs LED Driver'
slug: power-supply-vs-battery-charger-and-led-driver
description: 'Understand why a DC voltage supply, chemistry-specific battery charger, and constant-current LED driver need different control and protection.'
image: /images/blogs/power-supply-vs-battery-charger-and-led-driver.webp
imageAlt: 'Voltage supply, battery charger, and LED driver control objectives compared'
author: AC to DC Converter editorial
pubDate: 2026-11-05
categories: [power-supply-concepts]
tags: [battery charger, LED driver, constant voltage, constant current, AC-DC adapter]
seoTitle: 'Power Supply vs Battery Charger vs LED Driver'
metaDescription: 'Compare DC supplies, battery chargers, and LED drivers by regulated quantity, current limits, protection, and application—not voltage labels alone.'
status: published
---

A DC power supply, a battery charger, and an LED driver may all contain AC-to-DC conversion, but they do not control the same quantity — and that is why a matching voltage label never proves one can replace another. A supply holds a voltage steady. A charger manages a battery through a sequence that depends on its chemistry and state. A constant-current LED driver holds a current steady while its voltage adjusts. The worked examples below keep the arithmetic honest: a 12 V, 2 A adapter is a 24 W rating, not a promise of compatibility; an LED string at 0.35 A across 18–24 V draws about 6.3–8.4 W; and a 10 W load behind a 90%-efficient stage needs about 11.11 W at its input. Try the numbers for the conversion stage itself with the [AC to DC calculator](/ac-to-dc-calculator/).

The useful question is always what happens as the load changes. Does the unit maintain a voltage? Regulate a current within a voltage range? Follow a charging sequence based on battery condition?

## Start with the controlled quantity

| Device or stage | Main control goal | Information still needed |
| --- | --- | --- |
| Constant-voltage DC supply | Maintain a specified output voltage | Current capacity, allowed load behaviour, protection |
| Battery charger | Manage charging for the specified battery system | Chemistry, series count, current/voltage limits, temperature and termination |
| Constant-current LED driver | Maintain LED current within its operating range | String voltage range, current rating, dimming and fault behaviour |

These categories can overlap inside one product. A charger may switch between current and voltage regulation as the battery fills. An LED product can include its own current-control electronics and accept a constant-voltage input. Describe the complete system before assigning a category from its connector or enclosure — the box shape tells you nothing about the control loop inside.

![Power conversion followed by load-specific control](/images/education/application-control.svg)

The diagram compares the control objective required by each load. It is a functional explanation, not a battery or mains connection diagram. Read it as a map of responsibilities: conversion makes DC, and a second, load-specific stage decides what that DC is allowed to do.

## An AC-DC adapter supplies a rail

A regulated adapter is commonly specified by output voltage and maximum continuous current under stated conditions. In normal voltage regulation, the load determines its current demand; the adapter does not automatically force its full rated current into every load. A 2 A adapter connected to a device that draws 0.5 A delivers 0.5 A. Its overload behaviour may instead involve current limiting, shutdown, or restart operation, and which one it uses matters when the load misbehaves.

For example, a hypothetical 12 V, 2 A supply has a nominal 24 W output rating. That number does not establish connector polarity, transient capability, compatibility with a battery, or permission to exceed a device's input rating. Our guide to [why voltage does not determine available DC current](/blog/ac-voltage-does-not-determine-dc-current/) explains this distinction without assuming an ideal unlimited source.

## A charger manages a changing energy-storage load

A battery's state changes during charging, and that is what makes charging a control problem rather than a power problem. Safe charge control depends on its chemistry, cell arrangement, permitted current, temperature, and operating condition. Charging may involve preliminary checks, controlled-current operation, controlled-voltage operation, and a defined completion or maintenance policy. The correct sequence and thresholds come from the battery and charger specifications, not a generic converter formula.

[Texas Instruments' battery-charging application note](https://www.ti.com/lit/an/snva557/snva557.pdf) discusses charging methods and the importance of matching the method to the battery. Its examples should not be treated as universal settings for other chemistries or cell counts. A lithium cell, a lead-acid battery, and a nickel-based pack have different voltage limits, different termination rules, and different failure modes — applying one chemistry's profile to another is how batteries get damaged.

## The wall adapter and the cell charger can be separate

A portable device may accept power from a USB or other DC adapter, then use internal electronics to manage the battery and the device's operating load. The external source supplies energy; the internal charger controls how much reaches the cells and when. This split is the normal arrangement in phones, laptops, and power tools, and it explains why the wall adapter and the charger are two different products with two different specifications.

USB power negotiation, where applicable, is another interface requirement rather than a substitute for cell-level charge management. Negotiating 20 V from a USB-C source says nothing about what voltage the cells inside should receive. [TI's charger-system overview](https://www.ti.com/video/5837776585001) separates the DC input source from charging functions. This explains why replacing a damaged adapter requires matching the device's documented input and interface, while replacing its battery-charging electronics is a different engineering problem. Do not infer either requirement from an AC input label alone.

## Bare LEDs usually need controlled current

An LED's forward voltage varies with current, temperature, and device variation. A small voltage change can produce a much larger current change, so treating a bare LED string as a fixed resistance can give a misleading result.

A constant-current driver controls current while its output voltage adjusts within a specified compliance range. If the string needs more voltage, the driver raises its output; if it needs less, the driver lowers it — always holding the current at the setpoint. [TI's LED-driver considerations](https://www.ti.com/lit/an/slyt084/slyt084.pdf) explains why current control helps stabilise LED operation. The driver must still accommodate the actual string voltage and fault conditions. "Constant current" does not mean its output voltage is unlimited, nor does it guarantee that any number of series LEDs will work.

## A voltage-fed lighting product is a different load

Some LED strips, lamps, or modules include resistors or local current regulation and are designed for a specified constant-voltage source. Other LED assemblies require an external constant-current driver. Both may be advertised as LED lighting, so the load manufacturer's interface specification is decisive. Two products that look identical on a shelf can need opposite drivers.

TI's [LED power-supply design overview](https://www.ti.com/solution/led-power-supply) includes both current-regulated and voltage-regulated architectures. When reading a label, look for the required output mode as well as voltage, current, and power.

## Work through current and power without inventing compatibility

Suppose an illustrative LED string is specified for 0.35 A and its expected operating voltage spans 18–24 V. Its electrical load power spans approximately 6.3–8.4 W because P = VI: 0.35 × 18 = 6.3 W at the low end, and 0.35 × 24 = 8.4 W at the high end. A suitable current-control stage would need to cover that voltage range at the required current, along with its other specified limits. A 24 V constant-voltage adapter alone does not establish the string current — at 24 V it might push far more than 0.35 A through a string whose forward voltage happens to sit at the low end of its range.

Separately, consider a hypothetical downstream controller delivering 10 W at an assumed 90% efficiency. Its input power would be 10/0.90 ≈ 11.11 W, before other system loads. That is a power-budget example, not a measured efficiency or a charger recommendation. Account for the actual controller's input range, losses, and operating conditions instead of assigning a convenient percentage to an unknown product.

## Automotive and EV systems contain several conversion stages

In a conventional vehicle, the alternator produces AC that is rectified for the vehicle's DC electrical system. Electronics connected to that bus must also tolerate the specified electrical environment — cranking dips, load dumps, and ripple that a bench supply never produces. [TI's automotive application brief](https://www.ti.com/document-viewer/lit/html/slvaf88) discusses alternator-related supply variation and ripple. An ordinary bench adapter rating does not demonstrate automotive transient suitability, however generous its current rating looks.

EV charging introduces another distinction: an AC charging interface supplies AC to the vehicle's onboard conversion system, whereas an external DC charger performs conversion before its DC connection to the vehicle. The [DOE charging-infrastructure explanation](https://afdc.energy.gov/vehicles/electric-school-buses-p4-m1) distinguishes these paths. The complete charging system coordinates current, voltage, communications, isolation, and protection.

## Solar power does not start as AC

Photovoltaic modules generate DC. Grid-connected solar systems commonly use an inverter to produce AC; battery-storage systems can include DC-DC conversion or bidirectional stages. AC-to-DC conversion may appear when charging storage from an AC source, but it is not the intrinsic function of a solar panel. Calling a panel an AC-to-DC converter gets the energy flow backwards.

The [U.S. Department of Energy's power-electronics explanation](https://www.energy.gov/cmei/systems/solar-power-electronic-devices) distinguishes those conversion directions. This matters when comparing products called solar chargers, inverters, and power supplies: their input source and control responsibilities can be entirely different despite a shared battery connection.

## Frequently asked questions

<details data-schema-faq>
<summary>Can a current-limited bench supply charge a battery?</summary>
<p>Current limiting alone does not establish the correct charging sequence, temperature supervision, termination, or fault handling. Use a charging system approved for the particular battery; do not improvise settings from this comparison.</p>
</details>

<details data-schema-faq>
<summary>Does a smooth DC reading prove the right output?</summary>
<p>No. A meter reading cannot establish transient behaviour, isolation, charging control, or current regulation. [Measuring rectifier output](/blog/measuring-rectifier-output-voltage/) explains why even voltage readings need a defined measurement convention.</p>
</details>

<details data-schema-faq>
<summary>What can the AC-to-DC calculator tell me?</summary>
<p>The [calculator](/ac-to-dc-calculator/) estimates supported circuit quantities under stated assumptions. It does not certify a charger, driver, adapter, or installation. Start with the load's documented interface, identify which stage regulates it, then check the complete source-and-load system. That sequence is more reliable than matching a single number printed beside a DC symbol.</p>
</details>
