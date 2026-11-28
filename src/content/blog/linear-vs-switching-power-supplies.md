---
title: "Linear vs Switching AC to DC Power Supplies: Compare the Whole System"
slug: linear-vs-switching-power-supplies
description: "Compare conventional linear and switching supplies by conversion stages, regulation, heat, ripple, efficiency, and the needs of the actual load."
image: /images/blogs/linear-vs-switching-power-supplies.webp
imageAlt: "Regulator-stage block diagram comparing linear loss with a supplied switching-efficiency example"
author: AC to DC Converter editorial
pubDate: 2026-11-05
categories: [power-supply-concepts]
tags: [linear regulator, switching regulator, efficiency, dropout, power dissipation]
seoTitle: "Linear vs Switching Power Supplies: Heat and Efficiency"
metaDescription: "12 V to 5 V at 0.2 A loses about 1.41 W in a linear stage (about 41% efficient). Compare heat, dropout, ripple and noise at the same boundary."
status: published
---

In short: a 12 V to 5 V linear stage at 0.2 A loses about 1.41 W and is about 41% efficient — more than half the input power becomes heat. A switching stage changes that loss balance entirely, but it brings its own checks around noise, transients, and light-load behaviour. Neither label is universally better; the right question is which complete supply meets your voltage, load, noise, thermal, size, isolation, and cost constraints. A linear supply and a switching supply can both deliver regulated DC, but they control energy in fundamentally different ways, and comparing them honestly means comparing whole systems at the same boundary. For the rectifier-stage voltages behind the comparison, use the [AC to DC calculator](/ac-to-dc-calculator/).

A conventional linear AC-to-DC supply usually combines a line-frequency transformer, rectifier, reservoir capacitor, and linear regulator. An isolated switching supply commonly rectifies the incoming AC first, then transfers energy through a controlled high-frequency conversion stage. Comparing a linear-regulator efficiency figure with an unrelated AC-to-DC supply rating confuses two different measurement boundaries — the most common error in this debate.

## A regulator is not the whole power supply

A linear regulator is a DC-to-DC control stage. It can follow a transformer supply, a battery, or even a switching converter. Similarly, a switching regulator can be one stage inside a larger AC-to-DC system. The names do not automatically describe the source, the isolation, or all the losses before them.

![Two AC-to-DC conversion paths with distinct rectification, magnetic, and regulation stages](/images/education/conversion-stages.svg)

*Compare complete input-to-output paths before comparing the losses of one regulator within them.*

ROHM's [transformer-system overview](https://techweb.rohm.com/product/power-ic/acdc/6/) places the low-frequency transformer before rectification. Its [switching-system overview](https://techweb.rohm.com/product/power-ic/acdc/12621/) describes the alternative arrangement, in which rectification precedes high-frequency switching. These are representative architectures, not an exhaustive list — but they show why the stage diagram matters more than the label.

## How linear regulation spends its headroom

A linear regulator holds its output steady by adjusting a pass element, burning the excess voltage as heat. It needs sufficient input-to-output headroom, known as dropout voltage. Dropout depends on the device and the operating point; it is not always a fixed two-volt allowance, despite how often that figure gets quoted as a rule.

Check the lowest input voltage — including ripple valleys and relevant supply variation — against the desired output plus the required headroom. An acceptable average input does not guarantee regulation throughout a ripple cycle. The [unregulated versus regulated supply guide](/blog/unregulated-vs-regulated-dc-supplies/) explains why smoothing and regulation remain different functions.

The regulator must also stay within its input range, output-current limits, stability requirements, and thermal limits. Dropout is one necessary check, not an assessment of the entire design. Texas Instruments' [SLVA118 application report](https://www.ti.com/lit/an/slva118/slva118.pdf) discusses these LDO operating considerations.

## Calculating linear-stage loss, honestly

For a simple single-input positive linear regulator, let Vin be the regulator input voltage, Vout its output voltage, Iout the load current, and Iq its ground or quiescent current. Assuming input current is Iout + Iq:

- Output power: Pout = Vout × Iout.
- Input power: Pin = Vin × (Iout + Iq).
- Regulator loss: Ploss = (Vin − Vout) × Iout + Vin × Iq.
- Stage efficiency: η = Pout/Pin.

If Iq is negligible compared with Iout, efficiency approaches Vout/Vin and loss approaches (Vin − Vout) × Iout. Those simplified limits should not hide an appreciable quiescent-current contribution at light load, where Iq stops being a footnote and starts dominating the result.

Texas Instruments' [TPS7A11 datasheet](https://www.ti.com/document-viewer/TPS7A11/datasheet) is an example where a separate bias supply must be included in an efficiency calculation — the simple single-rail expression is not universal.

## Worked example: 12 V to 5 V at 0.2 A

Assume a hypothetical linear stage with a steady 12 V input, 5 V output, 0.2 A load, and 1 mA quiescent current. Output power is 1 W. Input power is 12 × 0.201 = 2.412 W. Calculated regulator loss is therefore 1.412 W and stage efficiency is approximately 41.46%.

Neglecting quiescent current would give a 1.4 W loss and 41.67% efficiency — close at this load. But watch what happens as the load falls: at 1 mA load with the same hypothetical 1 mA quiescent current, output power is 0.005 W while input power is 0.024 W, so efficiency is only about 20.83%.

These are arithmetic examples, not measurements of a particular regulator. They exclude rectifier, transformer, wiring, and other system losses, and they do not establish whether a package or board can dissipate the calculated heat.

## Heat needs a separate thermal check

Electrical loss becomes heat that must leave the device through its package and surroundings. A rough steady-state estimate may use junction temperature rise ≈ Ploss × θJA, but the thermal resistance must apply to the actual package, board, airflow, and test conditions — a favourable number borrowed from a different layout is not a guaranteed result.

The [TPS735-Q1 datasheet](https://www.ti.com/lit/ds/symlink/tps735-q1.pdf) explains the voltage-drop and load-current contribution to dissipation and the significance of board heat transfer. Its particular ratings are not transferable to an unspecified regulator.

Reducing excess input voltage can reduce linear-stage heating, provided dropout margin remains adequate at the minimum input. A heatsink may address a thermal constraint, but it does not recover the energy already dissipated or correct an incompatible input rating.

## How switching changes the loss balance

A switching regulator controls energy transfer using switching devices and storage elements — inductors and capacitors that shuttle energy rather than burning the excess. Its losses can include switch conduction, switching transitions, magnetic losses, rectification, controller consumption, and capacitor-related losses, and the proportions shift with load, input voltage, switching frequency, topology, and component selection.

An ideal buck converter in continuous conduction has the steady-state relationship Vout ≈ D × Vin, where D is the switch duty ratio. A duty ratio of 5/12 is about 41.67% — but that number is not the converter's efficiency: duty ratio describes timing, while efficiency compares useful output power with total input power. ROHM's [step-down operating-principle explanation](https://techweb.rohm.com/product/power-ic/dcdc/696/) describes the switched input, energy-storage elements, and feedback involved in buck conversion. An isolated offline flyback uses a different relationship; the buck expression must not be applied to every switching AC-to-DC supply.

## Compare total efficiency at the same boundary

For a complete AC-to-DC supply, efficiency is average DC output power divided by real AC input power at the stated conditions. AC RMS voltage multiplied by RMS current gives apparent power in volt-amperes; it is not automatically real input watts. Power factor and the input-current waveform matter, and ignoring them inflates the apparent efficiency.

If a hypothetical supply delivers 24 W and measured real input power is 30 W, its efficiency is 80% and the difference is 6 W. That result belongs to the tested input, load, and temperature conditions. It cannot be inferred from a duty ratio, a diode drop, or the output-voltage label alone.

Our [AC-to-DC calculator](/ac-to-dc-calculator/) solves defined voltage and regulator models. Treat a regulator-stage estimate as a stage estimate, and use measured or suitably specified real input power when evaluating overall conversion efficiency.

## Noise and regulation are not one-number comparisons

| Requirement | Useful question |
| --- | --- |
| Low output noise | What frequency range and measurement bandwidth apply? |
| Load transients | How much deviation occurs when load current changes? |
| Line ripple rejection | Does the input variation occur within the regulator's useful rejection range? |
| Thermal performance | What loss and temperature rise occur in the intended installation? |
| Size and mass | Which transformer, filter, shielding, and cooling requirements apply? |

Switching introduces periodic transitions that demand attention to filtering and electromagnetic compatibility. Linear regulation can suit noise-sensitive rails, but its rejection varies with frequency and operating conditions. A switching preregulator followed by an LDO can be a deliberate combination rather than a contradiction. Texas Instruments' [low-IQ regulator training](https://www.ti.com/video/series/linear-ldo-low-iq-regulators.html) discusses complementary regulator use.

![Regulator-stage block diagram with linear and supplied-efficiency loss examples](/images/education/regulated-supply.svg)

*Check headroom and thermal conditions before assuming a regulator will hold the requested output.*

## A practical way to choose

Start from the load, not the topology. Write down the required voltage and tolerance, the load current range including standby, the noise limits that actually apply, the thermal environment, and the size and cost budget. Then compare complete supplies against that list, at the same input and load conditions, with efficiency measured as real power in versus real power out. The [power-supply selection guide](/blog/choosing-ac-to-dc-power-supply/) provides that checklist.

## Frequently asked questions

<details data-schema-faq>
<summary>Is a switching supply always more efficient?</summary>
<p>No universal statement covers every operating point. Compare actual loss or measured efficiency at the relevant load and input conditions, especially light load and standby operation, where a switching supply's controller consumption can erase its advantage.</p>
</details>

<details data-schema-faq>
<summary>Does a linear supply have no ripple?</summary>
<p>No. Input ripple, finite rejection, noise, and load response remain relevant. Read the specified conditions and distinguish them from an ideal flat output.</p>
</details>

<details data-schema-faq>
<summary>Which should I choose?</summary>
<p>Write the load requirements first, then compare complete supplies against them. The <a href="/blog/choosing-ac-to-dc-power-supply/">power-supply selection guide</a> provides that checklist. Keep system boundaries clear, calculate heat honestly, and require evidence for claims about performance.</p>
</details>
