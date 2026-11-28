---
title: 'AC to DC calculator worked examples: average, peak, and ripple'
slug: ac-to-dc-calculator-worked-examples
description: 'Follow complete numerical examples for filtered and ideal rectifier models, including a rejected high-ripple case.'
image: /images/blogs/ac-to-dc-calculator-worked-examples.webp
imageAlt: 'Worked 12 V RMS bridge example showing 15.5706 V top, 15.0706 V average, and 14.5706 V valley'
author: AC to DC Converter editorial
pubDate: 2026-11-03
updatedDate: 2026-11-13
categories: [worked-examples, rectifier-basics]
tags: [AC to DC examples, bridge calculator, ripple]
seoTitle: 'AC to DC Calculator Worked Examples with Ripple'
metaDescription: 'Check AC to DC calculations step by step for filtered bridges, ideal full-wave and half-wave rectifiers, 50/60 Hz cases, and high-ripple rejection.'
status: published
---

The headline result of the site's default example is an estimated filtered average of approximately 15.0706 V from a 12 V RMS sine, with an estimated valley of approximately 14.5706 V and 1 V of peak-to-peak ripple. The same 12 V input also gives an ideal full-wave average of 10.803796 V and an ideal half-wave average of 5.401898 V. None contradicts the others — they describe different circuits, and this guide works each one from its inputs.

A worked example is only useful when it shows the assumptions as clearly as the arithmetic: the same AC RMS input gives different DC quantities because an ideal unfiltered rectifier and a capacitor-filtered bridge do not have the same waveform. These are hypothetical numerical checks, not measured equipment performance. The [AC to DC calculator](/ac-to-dc-calculator/) separates basic rectification, filtering, and regulator analysis; for these examples, use mode B with a four-diode bridge and constant-current load for filtered results, and mode A with zero forward drop for ideal results.

## The four reference cases at a glance

The default filtered bridge — 12 V RMS, 50 Hz, 0.7 V per diode, 0.1 A load, 1,000 µF — gives a mean of approximately 15.070563 V and a valley of approximately 14.570563 V at 100 Hz ripple repetition. The ideal full-wave case at the same 12 V RMS gives 10.803796 V with a 0 V valley at 100 Hz; the ideal half-wave case gives 5.401898 V with a 0 V valley at 50 Hz. The default bridge with only 100 µF is rejected: its estimated ripple exceeds the model's scope.

Voltage alone does not specify the filtered row — keep the full input set beside any number you quote.

## Example one: the default 12 V filtered bridge

Choose mode B, Filtered DC output, and the four-diode bridge. Enter 12 V sinusoidal RMS, 50 Hz AC input, 0.7 V drop per conducting diode, a constant 0.1 A load, and 1,000 µF capacitance.

First calculate the input sine peak: 12 × √2 ≈ 16.970563 V. Two conducting diode drops subtract 1.4 V, leaving an estimated available top of 15.570563 V. Convert capacitance to farads first: 1,000 µF = 0.001 F — a missed factor of a million is the most common unit error here.

Next calculate ripple: 0.1/(2 × 50 × 0.001) = 1 V peak-to-peak. The estimated valley is 15.570563 − 1 = 14.570563 V, the midpoint average is 15.570563 − 0.5 = 15.070563 V, and ripple repetition is 2 × 50 = 100 Hz. These outputs describe an approximate unregulated reservoir waveform, not a regulated supply specification.

## Check the default result in reverse

The peak-to-valley difference should equal the displayed ripple: 15.570563 − 14.570563 = 1 V, allowing for rounding, and the average should sit halfway between them, because the model assumes approximately linear discharge. Charge balance gives a second check: a 0.1 A current over the assumed 0.01-second crest interval removes 0.001 coulombs, and dividing that charge by 0.001 F produces a 1 V change. The same result from a different arrangement exposes a missed unit conversion or a wrong frequency factor. The charge-balance basis and doubled bridge ripple frequency are described in [TI TIDUB95, section 3.1](https://www.ti.com/lit/ug/tidub95/tidub95.pdf); the steps here are independently worked from the stated inputs.

## Example two: ideal full-wave without a capacitor

Keep 12 V RMS and 50 Hz, but choose mode A with a bridge and zero forward drop, or use the [ideal full-wave tool](/full-wave-rectifier-calculator/). The load is resistive and there is no storage capacitor; a nonzero diode setting in mode A describes a different, clipped waveform.

The sine peak remains 16.970563 V. The complete-cycle average of an absolute sine is two times its peak divided by π, so the average output is 2 × 16.970563/π ≈ 10.803796 V. The valley is zero, the peak-to-peak variation is 16.970563 V, and it repeats twice per input cycle, giving 100 Hz ripple repetition.

This average is lower than the filtered example because the waveform returns to zero rather than being supported by a storage capacitor. That is not evidence of two contradictory conversion factors — it is evidence that the selected circuit model matters.

## Example three: ideal half-wave over a complete cycle

Choose mode A, half-wave and zero forward drop with the same 12 V RMS sine and 50 Hz input, or open the [ideal half-wave tool](/half-wave-rectifier-calculator/). One half-cycle contributes output while the other is blocked, and the average is calculated over the entire input period, including the blocked half-cycle.

The average is peak divided by π: 16.970563/π ≈ 5.401898 V. Peak remains 16.970563 V, valley is zero, and the waveform repeats once per AC cycle, giving 50 Hz ripple repetition — exactly half the ideal full-wave result, because exactly half the cycle contributes.

As a scale check, the rounded ideal factors are about 0.45 times RMS for half-wave and 0.90 times RMS for full-wave, agreeing with [Hammond Manufacturing's rectifier guide](https://www.hammfg.com/electronics/transformers/rectifier). Use the analytical expressions for more digits, not rounded multipliers as exact constants.

## Example four: a 24 V, 60 Hz filtered estimate

Return to the filtered bridge model with 24 V RMS, 60 Hz, 0.7 V per diode, 0.2 A load, and 2,200 µF. The sine peak is 24√2 ≈ 33.941125 V, and subtracting 1.4 V gives a top of about 32.541125 V.

Convert 2,200 µF to 0.0022 F. Estimated ripple is 0.2/(2 × 60 × 0.0022), approximately 0.757576 V peak-to-peak, giving a valley of about 31.783550 V and an average of about 32.162338 V. Ripple repetition is 120 Hz.

The result is still an approximation under a constant-current load with fixed diode drops and a simplified discharge shape; none of the input values establishes the suitability of a transformer, bridge, or capacitor.

## Example five: isolate the frequency change

Use the default filtered settings but change input frequency from 50 Hz to 60 Hz, holding RMS voltage, diode drop, current, and capacitance fixed. The available top remains approximately 15.570563 V, because the model's top-voltage equation does not contain frequency.

Ripple becomes 0.1/(120 × 0.001) ≈ 0.833333 V, the midpoint average about 15.153896 V, and the valley about 14.737229 V, with ripple repetition changing from 100 Hz to 120 Hz. The average moves by only about 0.083333 V while the ripple span moves by about 0.166667 V — frequency trims the sag between crests, it does not raise the crest itself.

This comparison isolates the modelled discharge interval; it does not demonstrate that an actual transformer is suitable for either input frequency, or that its real secondary RMS voltage remains unchanged.

## Example six: the zero-load limiting case

Set the filtered model's load current to zero while leaving the default voltage, frequency, diode drop, and capacitance. The charge-balance expression then gives zero discharge ripple. Peak, average, and valley all become the same estimated level, about 15.570563 V.

This is a mathematical limiting case: leakage, measurement loading, and other currents are omitted, so it does not prove that a physical unloaded capacitor holds a perfectly constant voltage, or that an actual diode maintains a 0.7 V drop at vanishing current. At zero AC input and zero load, the model returns zero rather than a negative capacitor voltage; at insufficient input peak with positive requested load, it rejects the case.

## Example seven: a case outside the small-ripple scope

Take the default filtered settings but reduce capacitance to 100 µF. The charge-balance expression would give ripple 0.1/(100 × 0.0001) = 10 V peak-to-peak — about 64% of the available 15.570563 V top.

The calculator rejects this case because its chosen guardrail is 20% of available peak; it does not publish a midpoint output as though the small-ripple approximation still applied. The warning calls for a more suitable model, not an arbitrary input change made only to suppress it.

The 20% threshold is a product scope decision, not a universal design criterion or a guaranteed error bound. A case below it can still differ from actual hardware — the rejection tells you about this model's limits, and a missing answer is not a website fault.

## Check inputs and rounding before comparing results

Negative RMS voltage, nonpositive frequency, unsupported model names, non-finite numbers, and out-of-range physical inputs are rejected — RMS is a nonnegative magnitude, not a way to represent input polarity. Display values are rounded to eight significant digits, so carry extra digits during an independent calculation and round only when comparing displayed output: a last-digit formatting difference is not the same kind of disagreement as a factor-of-two frequency error or a millionfold capacitance-unit error.

## Use the failed example as a model check

The 100 µF case implies a 10 V drop against a 15.570563 V crest, while the allowed 20% scope boundary would be approximately 3.114113 V — that comparison alone explains the rejection. A larger capacitor can reduce modelled ripple, but its voltage, ripple-current, ESR, and inrush requirements still need separate assessment; read the [smoothing-capacitor guide](/blog/smoothing-capacitor-calculation/) before turning this arithmetic into a component choice.

For a correction report, include the selected mode, topology, RMS voltage, frequency, diode setting, and active load and capacitor values, state which displayed quantity differs, and show the independent equation with units. Send it through the [private contact form](/contact/). Distinguish a calculation discrepancy from a physical measurement: real source impedance, charging pulses, measurement location, and load behaviour can explain differences outside the model.

## Frequently asked questions

<details data-schema-faq><summary>Why does the filtered bridge give 15.07 V while the ideal full-wave gives 10.80 V from the same 12 V RMS?</summary><p>They model different circuits. The ideal full-wave average of 10.803796 V describes an unfiltered waveform returning to zero every half-cycle; the filtered bridge average of about 15.070563 V describes a capacitor holding the voltage near the 15.570563 V crest.</p></details>

<details data-schema-faq><summary>Why is the 100 µF case rejected instead of showing a result?</summary><p>At 100 µF the charge-balance ripple would be 10 V peak-to-peak, about 64% of the 15.570563 V top, and the guardrail rejects estimated ripple above 20% of the available top — about 3.114113 V here — because the small-ripple approximation no longer applies.</p></details>

<details data-schema-faq><summary>How do I check a result without re-entering the same numbers?</summary><p>Work backwards: top minus valley should equal the ripple, and the average should sit halfway between them. For the default case, 15.570563 − 14.570563 = 1 V and the average 15.070563 is the midpoint; charge balance gives the same 1 V from 0.1 A over 0.01 s into 0.001 F.</p></details>
