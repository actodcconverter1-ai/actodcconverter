---
title: "Bridge rectifier diode losses: what a two-drop estimate means"
slug: bridge-rectifier-diode-losses
description: Understand the useful 2Vf voltage model and why it does not replace
  current-waveform or thermal analysis.
image: /images/blogs/bridge-rectifier-diode-losses.webp
imageAlt: Conceptual bridge conduction path showing two forward diode drops and
  a separate power-loss calculation
author: AC to DC Converter editorial
pubDate: 2026-11-03
categories:
  - rectifier-basics
  - component-behavior
tags:
  - diode loss
  - forward voltage
  - bridge rectifier
seoTitle: "Bridge Rectifier Diode Losses: Why Subtract 2Vf?"
metaDescription: Why does a bridge rectifier lose two diode drops? Trace the
  current path, estimate voltage loss and learn where the constant-Vf model
  stops being useful.
status: published
---

A bridge rectifier loses two diode drops, not four and not one. If each conducting diode is assumed to drop 0.7 V, the path loses 1.4 V. A 12 V RMS sine has a crest of about 16.9706 V, so the reservoir capacitor can only charge toward about 15.5706 V. Use the [AC to DC calculator](/ac-to-dc-calculator/) to try the estimate with your own inputs.

A bridge contains four diodes, so subtracting four drops feels natural. Subtracting one drop also feels plausible, because there is only one output. Both are wrong, and the current path shows why. During one half-cycle, current enters through one diode, crosses the load, and returns through a second diode. During the next half-cycle the other pair takes over, while the output polarity stays the same. At any instant, exactly two diodes are in the conducting path. The other two are reverse-biased and carry essentially no load current. Subtracting 2.8 V would charge the circuit for two diodes that are not conducting. Subtracting only 0.7 V would forget one diode that is.

## Apply the drop to the correct voltage quantity

For a sinusoidal input, the ideal crest is the square root of two times the RMS voltage. In the capacitor-filtered bridge model used on this site, the available top is approximately that crest minus two forward drops, with negative results limited to zero: Vtop is approximately √2 × Vrms − 2Vf. At 12 V RMS, the sine crest is about 16.9706 V, and subtracting the 1.4 V conducting-path drop gives about 15.5706 V at the top. The capacitor then discharges between charging crests, so its estimated average depends on the ripple as well. It is not automatically equal to that top voltage, and treating the top as the average quietly inflates every downstream number. Near the zero crossings, real diodes stop conducting instead of producing negative load voltage. 

## Distinguish voltage loss from power loss

Voltage loss and power loss are different quantities with different units, and keeping them apart is the whole discipline of this topic. Voltage drop is measured in volts. Power dissipation is measured in watts and depends on both current and voltage. At an instant when the conducting path carries current i, a fixed-drop bridge model gives conduction power p of approximately 2Vf × i. If the fixed-drop approximation holds across the relevant current waveform, averaging gives P of approximately 2Vf × Ipath,average. Under steady-state charge balance, the average bridge output current supplies the load's average current, ignoring leakage and other losses. That chain of reasoning motivates the familiar rough expression Pbridge of approximately 2Vf × Iload. It is an average conduction estimate inside a fixed-voltage model. It does not say that instantaneous current equals load current at every moment, and it does not account for a current-dependent forward characteristic, dynamic effects, or the device's thermal path. 

## Work through an illustrative conduction estimate

Assume a hypothetical steady average load of 0.1 A and a fixed drop of 0.7 V per conducting diode. The two-drop estimate is Pbridge of approximately 2 × 0.7 × 0.1, which equals 0.14 W. At 0.5 A under the same deliberately fixed-drop assumption, it becomes 0.7 W. The loss scales linearly with average current in this model because the voltage term is held constant. Double the current and the estimated conduction loss doubles. These examples explain how the model scales. They are not measured results for a named bridge, and they do not justify extrapolating the same forward voltage to a different current. The output-power calculation is different again. If an estimated average output were 15 V at 0.1 A, its approximate load power would be 1.5 W for a constant-current load at that nearly steady voltage. Comparing that 1.5 W with the 0.14 W conduction estimate does not yield a complete supply efficiency, because the transformer, the capacitor, and every other loss remain outside this partial calculation.

## Why capacitor charging produces pulses

A reservoir capacitor keeps supplying the load even after the rectified source voltage has fallen below the stored capacitor voltage. While that is happening, the bridge carries essentially no load current. It conducts only during intervals when the source voltage rises high enough to recharge the capacitor and support the load at the same time. The bridge current is therefore pulsed, not continuous, even though the load current may be steady. The charge removed between recharging intervals still has to be replaced. If the same quantity of charge is transferred over a shorter conducting interval, the average current during that interval must be greater than the average current over the whole cycle. For example, transferring 0.001 coulomb over a hypothetical 1 millisecond interval implies 1 A averaged over that interval. Spread the same charge over 10 milliseconds and it corresponds to 0.1 A. 

## Average current is not RMS or surge current

Two waveforms can carry the same average charge per cycle but have very different RMS currents. A narrow, tall pulse contributes more strongly to mean squared current than a broad, low pulse carrying the same total charge, because squaring punishes large values disproportionately. Resistive heating is therefore not determined by average current alone. Startup creates yet another operating condition, because an initially discharged capacitor does not begin at its steady-state voltage. The first charging event can draw a large inrush current that no steady-state ripple equation models. A non-repetitive surge rating, a repetitive operating limit, and an average rectified-current rating cannot be exchanged as though they described the same test. A real manufacturer's data sheet makes these distinctions explicit: [Vishay's KBPE0480 data sheet](https://www.vishay.com/docs/98775/kbpe0480.pdf) lists separate electrical and surge-related ratings with stated conditions. 

## Use forward-voltage data under relevant conditions

A forward characteristic relates instantaneous current and forward voltage. If voltage changes throughout a current pulse, a more representative average conduction calculation integrates the product of voltage and current over the cycle. Replacing that product with one constant drop multiplied by average current is an approximation, and it should be labelled as one. The [Toshiba explanation of rectifier forward characteristics](https://toshiba.semicon-storage.com/us/semiconductor/knowledge/e-learning/discrete/chap2/chap2-3.html) notes dependence on current and temperature. That is why a catalogue headline or a familiar rule of thumb is not a universal operating value. A diode that drops 0.7 V at one current and temperature may drop noticeably more or less at another, and the charging pulses described above mean the diode spends its conducting time at currents well above the load average. The 0.7 V figure is an illustrative assumption, and the [diode forward-voltage guide](/blog/diode-forward-voltage-drop/) explains why a real device requires condition-specific data.

## Keep the thermal question separate

Watts of estimated loss do not directly establish junction temperature. Temperature depends on how heat leaves the junction through the package and the surrounding structure, as well as the operating environment and the time history of the loss. A calculator that only accepts input RMS voltage, frequency, load current, capacitance, and diode drop has not been given enough information to answer a thermal question. Likewise, a current rating from a data sheet belongs to its stated conditions. It cannot safely be treated as an unconditional current capacity for every mounting arrangement. A bridge bolted to a heatsink, a bridge in still air inside a warm enclosure, and a bridge on a crowded board are three different thermal situations sharing one part number. When documenting a result, use separate lines for the assumed forward voltage, the estimated average conduction power, and the still-unverified thermal and current-waveform questions.

## Read the calculator result as a partial model

The [AC to DC calculator](/ac-to-dc-calculator/) uses two diode drops to estimate the filtered bridge's available top voltage. It then uses charge balance for ripple and a midpoint approximation for average DC. It does not output bridge power dissipation, peak charging current, or component temperature, and that omission is deliberate. Changing the per-diode drop changes the available peak, valley, and average, while the simple ripple equation remains tied to current, frequency, and capacitance. That behaviour is intentional and follows the selected model. For a reproducible estimate, record which quantity was calculated and which assumptions were fixed. "Two assumed 0.7 V diode drops" is clear. "The bridge always loses 1.4 V" is too broad.

## Compare two assumptions without claiming a device improvement

Suppose a model is evaluated first with 0.7 V per diode and then with a hypothetical 0.5 V per diode, while every other input remains fixed. The available top increases by 0.4 V because two conducting drops have each decreased by 0.2 V. With the same simplified ripple, the estimated average and valley also increase by 0.4 V. Nothing else in the model moves, because the ripple equation does not contain the diode drop directly. This is a clean mathematical sensitivity test. It does not establish that changing to an unspecified diode technology will produce that improvement in the real circuit. Different devices can change the charging interval, the current waveform, the leakage, and other properties the fixed-drop calculation omits. A meaningful product comparison requires actual operating data for both devices at the same conditions. Labelling hypothetical comparisons honestly makes the tool helpful for understanding dependencies while leaving device qualification to the evidence it requires.

## Frequently asked questions

<details data-schema-faq>
<summary>How many diode drops does a bridge rectifier lose?</summary>
<p>Two per conducting path. With 0.7 V assumed per diode, the pair loss is 1.4 V, so a 12 V RMS input with a 16.9706 V crest gives about a 15.5706 V top.</p>
</details>

<details data-schema-faq>
<summary>Does the 2Vf estimate give bridge efficiency?</summary>
<p>No. It gives an average conduction estimate, about 0.14 W at 0.1 A with 0.7 V per diode. Transformer, capacitor, and other losses are still missing, so it is not a complete efficiency figure.</p>
</details>

<details data-schema-faq>
<summary>Why can diode current exceed the load current?</summary>
<p>Because the capacitor supplies the load between charging intervals, the bridge must replace that charge in short pulses. The same charge over a shorter time means a higher current while the bridge conducts.</p>
</details>
