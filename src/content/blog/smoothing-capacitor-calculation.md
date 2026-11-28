---
title: 'Smoothing capacitor calculation: from load current to ripple'
slug: smoothing-capacitor-calculation
description: 'Derive a useful capacitance estimate without mistaking it for a complete component selection.'
image: /images/blogs/smoothing-capacitor-calculation.webp
imageAlt: 'Charge balance diagram connecting load current, discharge interval, capacitance, and ripple'
author: AC to DC Converter editorial
pubDate: 2026-11-03
updatedDate: 2026-11-13
categories: [capacitor-filtering, worked-examples]
tags: [smoothing capacitor, ripple voltage, charge balance]
seoTitle: 'Smoothing Capacitor Calculation & Ripple Examples'
metaDescription: "C ≈ I/(2fΔV): 0.1 A at 50 Hz with 1 V ripple needs about 1,000 µF; at 60 Hz about 833 µF. Worked examples, unit checks and limits."
status: published
---

A smoothing capacitor calculation answers one particular question: how much charge storage would produce a chosen voltage change during an assumed discharge interval? It does not, by itself, choose a suitable capacitor or establish the output of every AC power supply. Keeping that distinction clear makes the arithmetic far more useful, because the number it produces is an estimate under stated assumptions, not a shopping list.

In short: **C ≈ I/(2fΔV)**. A 0.1 A load at 50 Hz with 1 V of ripple needs about 1,000 µF, and the same load at 60 Hz needs about 833 µF. Try it in the [smoothing capacitor calculator](/smoothing-capacitor-calculator/) or the [AC to DC calculator](/ac-to-dc-calculator/). This guide assumes a single-phase bridge rectifier on sinusoidal AC, a roughly constant-current load, and a capacitor that recharges near each crest and discharges almost linearly between crests.

![Reservoir capacitor connected in parallel with the load after a rectifier](/images/education/capacitor-filter.svg)

The storage capacitor supplies the load between rectified crests; the diagram shows functional connections, not component ratings or a construction plan.

## Define the ripple you actually mean

Ripple is the changing part of the output. In this calculation, allowed ripple means peak-to-peak voltage: the difference between the upper and lower capacitor voltage during a steady repeating cycle. A 1 V peak-to-peak allowance does not mean 1 V RMS, and it does not describe a regulator's output noise. Those are three different quantities that happen to share a unit, and swapping them silently is one of the most common errors in this subject.

A requirement for a downstream regulated rail needs a different analysis, because the regulator changes how input disturbances reach its output. The [AC to DC calculator](/ac-to-dc-calculator/) reports capacitor ripple as peak-to-peak voltage, and its peak, average, and valley results are separate quantities, not alternative names for the same output.

## Derive the charge-balance estimate

Capacitance relates a change in stored charge to a change in voltage: ΔQ = CΔV. If a constant current I flows for an interval Δt, the removed charge is IΔt. Equating the two expressions gives ΔV = IΔt/C, and rearranging for capacitance gives C = IΔt/ΔV. That is the whole derivation — everything else is deciding what Δt is.

A full-wave bridge has two rectified crests in one input cycle. If the input frequency is f, the crest-to-crest interval is 1/(2f). Approximating the entire interval as capacitor discharge therefore gives:

**C ≈ I/(2fΔVpp).**

The charge relation and the distinction between input frequency and doubled bridge ripple frequency are described in [Texas Instruments TIDUB95, section 3.1](https://www.ti.com/lit/ug/tidub95/tidub95.pdf). The remaining calculation follows directly from rearranging that relationship under the stated assumptions. Actual charging takes time, so the approximation is not a substitute for a simulated or measured waveform — but for a small-ripple case it is close enough to size the problem and to catch gross errors.

## Keep amperes, hertz, and farads consistent

Use amperes for load current, hertz for the AC input frequency, and volts for allowed peak-to-peak ripple. The resulting capacitance is in farads, and to express that answer in microfarads, multiply by one million.

Suppose current is written as 100 mA. Convert it to 0.1 A first. Likewise, 1,000 µF equals 0.001 F. Entering "100" into an amperes field when the intended quantity is 100 mA creates a thousandfold error. Entering "1,000" as farads when the intended value is microfarads creates a millionfold error. Both mistakes are easy to make and both produce answers that look confident while being wildly wrong.

## Work through a 50 Hz example

Take a hypothetical steady load of 0.1 A, input frequency of 50 Hz, and allowed ripple of 1 V peak-to-peak. The bridge crest interval is 1/(2 × 50) = 0.01 seconds. The assumed charge removed during that interval is 0.1 × 0.01 = 0.001 coulombs.

Dividing 0.001 coulombs by the 1 V allowance gives 0.001 F, or 1,000 µF. Checking in the opposite direction gives ripple ≈ 0.1/(2 × 50 × 0.001) = 1 V. This reverse calculation is worth doing every time: it catches an accidentally inverted formula or a missed microfarad conversion, and it takes seconds.

| Quantity | Substitution | Estimated result |
| --- | --- | --- |
| Recharge frequency | 2 × 50 Hz | 100 Hz |
| Capacitance | 0.1 A / (100 Hz × 1 V) | 0.001 F = 1,000 µF |
| Ripple check | 0.1 A / (100 Hz × 0.001 F) | 1 V p-p |
| At 0.2 A, same capacitor | 0.2 / (100 × 0.001) | 2 V p-p |

## See how frequency and current change the result

At 60 Hz, keeping the same 0.1 A current and 1 V ripple allowance gives C ≈ 0.1/(120 × 1) = 0.0008333 F, or about 833 µF. The shorter interval between bridge crests reduces the charge that must be stored for each discharge period, so less capacitance does the same job.

At 50 Hz, doubling current to 0.2 A while preserving the 1 V allowance doubles the estimated capacitance to 2,000 µF. Halving the allowance to 0.5 V doubles it again to 4,000 µF. These proportional relationships follow directly from the equation and are useful for checking a calculation without reproducing every decimal. Do not transfer the bridge's factor of two to a half-wave circuit. A half-wave rectifier has one charging opportunity per input cycle, so the interval becomes 1/f. The topology must be identified before the frequency multiplier is chosen.

## Connect capacitance to peak and valley voltage

Capacitance determines an estimated voltage swing, but that swing needs a starting level. In the site's filtered bridge model, the available top is approximately √2 times sinusoidal RMS input voltage minus two assumed diode forward drops.

For 12 V RMS and an illustrative 0.7 V drop per diode, the available top is about 15.5706 V. With the 1 V ripple from the previous example, the estimated valley is 14.5706 V. Approximating the discharge as linear places the average halfway between them, about 15.0706 V.

Those figures are internally consistent model outputs. They do not guarantee that a particular transformer, bridge, capacitor, and load will produce those readings — source resistance, diode behaviour, and capacitor losses all shift them. For the reasoning behind the midpoint average and its limitations, see [AC to DC formulas](/blog/ac-to-dc-formulas/). A capacitor changes the waveform; it does not magically create regulated voltage.

## Check the approximation before relying on it

The assumed straight discharge line is easiest to interpret when ripple is relatively small compared with the available peak. Large ripple makes the simple picture less representative, because the discharge is no longer close to linear and the charging interval is no longer negligible. The calculator rejects filtered cases where the estimated ripple exceeds 20% of that peak.

This percentage is a tool guardrail, not a physical boundary between valid and invalid circuits, and not a guarantee of a particular percentage error. A case below the guardrail still omits source resistance, conduction angle, diode dynamics, capacitor losses, and changing load behaviour. A rejected case needs a more appropriate circuit model rather than an artificial input change designed only to make the warning disappear.

## Separate capacitance from a complete capacitor specification

A value in microfarads describes only one component property. It does not specify voltage capability, ripple-current capability, temperature behaviour, life, or construction. Those properties require the actual manufacturer's data and the circuit's operating conditions, and no capacitance calculation can supply them.

[TDK's aluminum electrolytic capacitor technical information](https://www.tdk-electronics.tdk.com/download/185386/5f33d2619fa73419e2a4af562122e90c/pdf-generaltechnicalinformation.pdf) explains that ripple-current heating and operating temperature affect useful life. That is a different question from the charge-balance calculation above. Increasing nominal capacitance alone does not establish that every other component limit has been satisfied — a capacitor with the right microfarads and the wrong ripple-current rating will still fail early.

The [capacitor ESR and ripple-current guide](/blog/capacitor-esr-and-ripple-current/) explains these distinct checks: maximum operating voltage including the no-load crest, ripple-current rating, ESR-related heating, and required life. Reducing calculated voltage ripple does not establish acceptable capacitor heating or rectifier charging-current stress, and a bigger capacitor can actually increase the rectifier's peak charging current.

## Record a reproducible calculation

Save the circuit model, input frequency, load-current assumption, allowed ripple convention, unit conversions, and final capacitance estimate together. If input RMS voltage and diode drops were used to check peak and valley, record those as well.

For the example here, a clear note is: "single-phase full-wave bridge, 50 Hz input, constant 0.1 A load, approximately 1 V peak-to-peak reservoir ripple; charge-balance estimate C ≈ 1,000 µF." That statement is far more informative than an isolated capacitor number, because it lets another person reproduce the result — or find the assumption that was wrong.

## Distinguish a nominal value from a worst-case check

The equation can be evaluated with more than one set of assumptions. For example, if a hypothetical effective capacitance were 800 µF rather than the nominal 1,000 µF, the same 0.1 A and 50 Hz model would give 1.25 V peak-to-peak ripple. This is simply a sensitivity example; it does not assign a tolerance to any real component.

Similarly, a hypothetical increase in load to 0.12 A would produce 1.5 V ripple with 800 µF. That result follows from combining the changed assumptions explicitly. It is more informative than rounding the nominal answer upward and assuming that every uncertainty has been covered. A worst-case study needs justified input bounds and a model adequate for the decision being made.

## Frequently asked questions

<details data-schema-faq>
<summary>How do you calculate smoothing capacitance?</summary>
<p>Use C ≈ I/(2fΔV). A 0.1 A load at 50 Hz with 1 V ripple needs about 1,000 µF.</p>
</details>

<details data-schema-faq>
<summary>What capacitance gives 1 V ripple at 60 Hz and 0.1 A?</summary>
<p>About 833 µF, because the shorter interval between crests stores less charge per discharge.</p>
</details>

<details data-schema-faq>
<summary>Does capacitance alone choose the capacitor?</summary>
<p>No. Capacitance is one property; voltage, ripple-current, temperature and life ratings need the manufacturer's data.</p>
</details>
