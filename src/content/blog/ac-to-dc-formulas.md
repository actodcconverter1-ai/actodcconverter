---
title: "AC to DC Formulas: Choose the Right Circuit Model"
slug: ac-to-dc-formulas
description: Choose the full-wave, half-wave or capacitor-filtered AC to DC
  formula, keeping the waveform, diode-drop and load assumptions explicit.
image: /images/blogs/ac-to-dc-formulas.webp
imageAlt: "Three model equations compared: full-wave average, half-wave average,
  and capacitor-filtered bridge estimate"
author: AC to DC Converter editorial
pubDate: 2026-11-03
updatedDate: 2026-11-17
categories:
  - rectifier-basics
tags:
  - AC to DC
  - formulas
  - rectifier models
seoTitle: "AC to DC Formula: Full-Wave, Half-Wave & Filtered"
metaDescription: "Choose the right AC to DC formula: ideal full-wave and
  half-wave averages or a filtered bridge estimate. Compare equations and a
  worked 12 V example."
status: published
---

There is no universal AC-to-DC multiplier. For an ideal unfiltered sine-wave rectifier, average DC output is `2√2 Vrms/π` for full-wave — about 0.90 times RMS — and `√2 Vrms/π` for half-wave, about 0.45 times RMS. A capacitor-filtered bridge uses a different estimate: available peak minus half the discharge ripple. Select the circuit and the output quantity first, then pick the formula that belongs to them.

This guide compares three reference cases — ideal unfiltered full-wave, ideal unfiltered half-wave, and capacitor-filtered bridge — each starting with sinusoidal single-phase RMS voltage at the rectifier input. The [calculator methodology](/ac-to-dc-calculator/#methodology) also covers nonzero diode-drop clipping, resistance loads, and a separate regulator stage; those models should not silently inherit an ideal multiplier. Try the numbers in the [AC to DC calculator](/ac-to-dc-calculator/) as you read.

## Choose the formula by circuit and output quantity

Start with the question, not the number. Sine crest: Vpk = √2 × Vrms. Full-wave mean: Vavg = 2Vpk/π — no capacitor, ideal zero-drop diodes, complete-cycle average. Half-wave mean: Vavg = Vpk/π — one half-cycle blocked, zero diode drop, average includes the blocked interval.

For a filtered bridge the questions change. Crest that can charge the capacitor: Vtop ≈ max(0, Vpk − 2Vf), two conducting drops — not the loaded average. Current-load ripple: ΔVpp ≈ I/(2fC), for a bridge with small, approximately linear discharge under constant current. Filtered mean and valley: Vavg ≈ Vtop − ΔVpp/2 and Vvalley ≈ Vtop − ΔVpp — not regulation.

Use mode B with a bridge and constant-current load for the filtered rows; for either ideal average in mode A, set forward drop to zero and choose the corresponding topology.

## Start with sinusoidal RMS input

Write a sine input as v = Vm sin θ, where Vm is its positive peak. The mean square of sin θ over a complete cycle is one half, so Vrms = Vm/√2, or Vm = √2 × Vrms. That relationship is the foundation every formula on this page stands on.

For 12 V RMS input, the sine peak is approximately 16.9706 V — an input waveform property, not a rectifier's average output, and not including diode loss. If the input is a square wave, a distorted waveform, or a peak reading entered as though it were RMS, the calculation has started with the wrong model.

## Ideal full-wave average: about 0.9 times RMS

An ideal full-wave rectifier changes the negative half of the input sine into positive output, giving Vm|sin θ|. Integrate that waveform over one complete cycle and divide by the cycle length: the area under the absolute sine over 0 to 2π is four, giving Vavg = 2Vm/π.

Substituting Vm = √2 × Vrms gives Vavg = 2√2 × Vrms/π, approximately 0.900316 × Vrms, so a 12 V RMS input has an ideal full-wave average of about 10.8038 V. The [full-wave rectifier calculator](/full-wave-rectifier-calculator/) uses this complete-cycle average.

The output is still pulsating: peak approximately 16.9706 V, valley zero. Calling the average "DC" describes the nonzero mean component, not a flat waveform. This ideal model assumes zero diode drop, no smoothing capacitor, and a resistive load — a useful analytical reference, and the number people most often quote when they say "12 V AC gives about 11 V DC" without naming the circuit.

## Ideal half-wave average: about 0.45 times RMS

An ideal half-wave rectifier passes one half-cycle and blocks the other, and its complete-cycle average must include the interval during which the output is zero. Integrating the positive half-sine and dividing by the entire 2π cycle gives Vavg = Vm/π.

For sinusoidal RMS input this becomes Vavg = √2 × Vrms/π, approximately 0.450158 × Vrms, so with 12 V RMS input the ideal average is about 5.4019 V. Its peak remains 16.9706 V because the surviving crest has not changed; there are simply fewer contributing parts of the cycle.

The [half-wave calculator](/half-wave-rectifier-calculator/) reports the complete-cycle average rather than the average of only the conducting half; confusing those intervals introduces a factor-of-two error — the most expensive single mistake in rectifier arithmetic. These multipliers agree with the rounded resistive-load factors in [Hammond Manufacturing's rectifier design guide](https://www.hammfg.com/electronics/transformers/rectifier).

## A capacitor-filtered bridge is a different model

A smoothing capacitor stores charge near rectified crests and supplies the load between them, so its average sits closer to the available crest than the unfiltered full-wave average, provided ripple remains small and the charging source behaves approximately as assumed.

The calculator first estimates the available top voltage as Vtop ≈ max(0, √2 × Vrms − 2Vf), where Vf is the assumed forward drop of one conducting diode and a bridge path contains two such drops. The default 0.7 V is an illustrative input, not a universal property of silicon diodes — real drops vary with current, temperature, and device.

At 12 V RMS and 0.7 V per diode, the estimated top is 16.9706 − 1.4 = 15.5706 V — still not the loaded average, since load current removes charge between crests. A zero-load calculation is only a limiting case, because leakage and other losses sit outside this model.

## Derive ripple from charge balance

For approximately constant load current I, the charge removed over a time interval Δt is IΔt, and for capacitance C the corresponding voltage change is ΔV = IΔt/C. In a full-wave bridge, charging opportunities occur twice per AC input cycle, so taking the approximate discharge interval as 1/(2f) gives ΔVpp ≈ I/(2fC).

Here f is the AC input frequency in hertz, C is in farads, and I is in amperes; entered microfarads must be multiplied by 10⁻⁶ — a 1,000 µF capacitor is 0.001 F, and entering 1,000 as farads would understate ripple by a factor of a million. [Texas Instruments TIDUB95, section 3.1](https://www.ti.com/lit/ug/tidub95/tidub95.pdf) describes the capacitance and charge relationship and identifies the doubled ripple frequency of a full bridge.

Assuming an approximately linear discharge, its midpoint estimates the average: Vavg ≈ Vtop − ΔVpp/2, and the valley is Vvalley ≈ Vtop − ΔVpp. These are deliberately simplified — charging takes time in a real circuit, and a real load may not draw constant current — but within the small-ripple scope, the linear approximation is the model.

## Work through the complete 12 V example

Take 12 V RMS, 50 Hz input, a filtered bridge, 0.7 V per diode, 0.1 A load, and 1,000 µF. Convert capacitance first — 1,000 µF = 0.001 F — and the available top is approximately 15.5706 V.

Ripple is 0.1 ÷ (2 × 50 × 0.001), which equals 1 V peak-to-peak; the average estimate is then 15.5706 − 0.5 = 15.0706 V, the estimated valley is 15.5706 − 1 = 14.5706 V, and ripple frequency is 100 Hz.

Those four values answer different questions: the average summarises the waveform's mean, the valley its lowest point, the peak its available top, and ripple the difference between top and bottom. None establishes available output current, thermal suitability, or a regulated output specification — include the assumptions rather than copying a bare "15 V supply" label.

## Understand the approximation guardrail

This site's filtered model rejects cases where estimated ripple exceeds 20% of the available top voltage — a product guardrail for the small-ripple approximation, not a universal design limit, a component rating, or a promise about accepted results' error.

If the calculation is rejected, inspect which assumption has become unsuitable: a larger capacitor, lower modelled current, or different operating condition may reduce the estimated ripple, but an accepted number alone does not validate a circuit. A fuller simulation may be needed for source impedance, charging pulses, variable load behaviour, and diode characteristics.

The model also rejects positive load current when the sine crest cannot overcome the assumed pair of diode drops, and zero input with zero load can return zero as a mathematical boundary case — neither implies a real supply's operating capability.

## Avoid common formula substitutions

Do not subtract two fixed diode drops from the ideal full-wave average and assume this exactly models a real bridge: diodes stop conducting near zero crossings, so the conduction interval changes.

Do not apply the ideal full-wave multiplier to a capacitor-filtered result, use peak-to-peak input voltage as though it were RMS, or interpret the same formula as a regulated adapter, inverter, three-phase converter, or switching supply. Similar product names do not make their mathematical assumptions equivalent.

For reproducibility, record RMS voltage, frequency, topology, diode assumption, and load and filter settings. The [worked examples](/blog/ac-to-dc-calculator-worked-examples/) demonstrate complete input-to-output checks; a result named only "DC voltage" is not sufficiently defined.

## Check a result without repeating the same mistake

Check independently of the calculator entry sequence: for an ideal full-wave result, multiply the reported average by π/2 to recover the assumed sine peak, then divide by √2 to recover the input RMS; for half-wave, multiply by π first.

For the filtered example, add half the reported ripple to the reported average to recover the modelled top, subtract the full ripple to recover the valley, then add the diode drops and divide by √2 to check the input RMS. 

These checks cannot prove the model matches a physical circuit, but they can expose a unit error, the wrong model selection, or a confusion between average and peak.

For a resistance load, current falls as capacitor voltage falls, so use the calculator's resistance setting and the [capacitor ripple guide](/blog/capacitor-ripple-explained/) rather than a guessed current.

## Frequently asked questions

<details data-schema-faq><summary>Which AC to DC formula should I use?</summary><p>Match the formula to the circuit. Ideal full-wave without a capacitor: Vavg = 2√2 Vrms/π, about 0.90 times RMS. Ideal half-wave: Vavg = √2 Vrms/π, about 0.45 times RMS. Capacitor-filtered bridge: top as √2 Vrms minus two diode drops, then subtract half the ripple I/(2fC). A 12 V RMS input gives about 10.8038 V, 5.4019 V, or 15.0706 V by model.</p></details>

<details data-schema-faq><summary>Why is the filtered bridge result higher than the ideal full-wave average?</summary><p>Because the capacitor holds the output near the crest instead of letting it fall to zero each half-cycle. The ideal full-wave average of 10.8038 V describes a pulsating waveform with a zero valley; the filtered estimate of 15.0706 V describes a reservoir waveform whose valley is 14.5706 V at 0.1 A and 1,000 µF.</p></details>

<details data-schema-faq><summary>Can I just subtract the diode drops from the ideal average?</summary><p>No. Subtracting two fixed drops from the ideal full-wave average is a different approximation with no derivation behind it, because diodes stop conducting near zero crossings. The correct filtered route subtracts the drops from the peak to get the available top, then accounts for ripple separately.</p></details>
