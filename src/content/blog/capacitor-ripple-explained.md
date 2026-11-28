---
title: "Capacitor Ripple Voltage: Formula, Example and Limits"
slug: capacitor-ripple-explained
description: Estimate capacitor ripple from load current, recharge frequency and
  capacitance, then check the assumptions behind the small-ripple approximation.
image: /images/blogs/capacitor-ripple-explained.webp
imageAlt: Capacitor top, valley, and approximate average labeled on a repeated
  linear discharge waveform
author: AC to DC Converter editorial
pubDate: 2026-11-03
categories:
  - rectifier-basics
  - worked-examples
tags:
  - capacitor ripple
  - filtering
  - charge balance
seoTitle: "Capacitor Ripple Voltage: Formula & 12 V Example"
metaDescription: Estimate capacitor ripple with Vr(pp) ≈ I/(fr × C). Work
  through a 12 V bridge example and see how load, capacitance and frequency
  affect DC output.
status: published
updatedDate: 2026-11-17
---

For a constant-current load on a single-phase full-wave bridge, the small-ripple estimate is ΔVpp of approximately I/(2fC). Use the AC input frequency for f and capacitance in farads for C. With 0.1 A, 50 Hz, and 1,000 µF, that gives 1 V peak-to-peak. This guide explains where that formula comes from, works it through a complete 12 V example, and shows exactly where the small-ripple approximation stops being trustworthy. It does not include ESR, finite charging time, or regulation, and knowing those boundaries is as important as knowing the formula itself. Size the capacitor with the [smoothing capacitor calculator](/smoothing-capacitor-calculator/), and use the [AC to DC calculator](/ac-to-dc-calculator/) to see the same filtered bridge model with your own numbers.

 

## Begin with stored charge

The defining capacitor relationship is Q equals C times V. If capacitance remains constant, a change in stored charge corresponds to ΔQ equals C times ΔV. Current is the rate of charge flow, so a constant current over an interval Δt removes charge I times Δt. Combining those relationships gives ΔV equals I times Δt divided by C. The expression has a straightforward interpretation: more current removes more charge, a longer discharge time allows a larger decline, and more capacitance produces a smaller voltage change for the same lost charge. The units check the result, and that check is worth doing every time. An ampere is a coulomb per second, so amperes multiplied by seconds gives coulombs. A farad is a coulomb per volt. Dividing coulombs by farads therefore gives volts. This dimensional check is a useful way to catch a missing frequency factor or a microfarad conversion error before interpreting a numerical answer. 

## Why a bridge uses twice the input frequency

Full-wave rectification brings both input half-cycles to the same output polarity. A 50 Hz sine has one positive and one negative crest in each 20 ms input cycle. After ideal full-wave rectification, those crests become two positive charging opportunities approximately 10 ms apart. The capacitor therefore gets refilled twice per input cycle, not once, and the discharge interval between refills is roughly half the input period. The simple ripple estimate uses Δt of approximately 1/(2f), where f is the AC input frequency. Substituting this into the charge-balance result gives ΔVpp of approximately I/(2fC). The doubled frequency and the capacitor charge relationship are described in [Texas Instruments TIDUB95, section 3.1](https://www.ti.com/lit/ug/tidub95/tidub95.pdf). The relationship is most useful when that distinction is modest and the resulting ripple is small relative to the available top voltage.

## Use farads in the equation

Capacitors are often described in microfarads, but the equation uses farads. One microfarad is 10⁻⁶ F, so 1,000 µF becomes 0.001 F. Entering 1,000 as the farad value would introduce a factor-of-one-million error, turning a 1 V ripple into a number so small it looks like no ripple at all. Current needs the same attention. A load of 100 mA is 0.1 A. Frequency is the original AC input frequency, such as 50 Hz, because the formula already contains the factor of two for a bridge. Entering 100 Hz as the input and then multiplying by two again halves the predicted ripple incorrectly. A reliable record keeps units attached to every input: 0.1 A, 50 Hz input, and 0.001 F. The calculator labels the user-facing capacitance field in µF and performs that conversion internally. 

## Work through a 1 V ripple example

Choose a constant load current of 0.1 A, an input frequency of 50 Hz, and a capacitance of 1,000 µF. The approximate bridge discharge interval is 1/(2 × 50), which equals 0.01 s. Charge removed over that interval is 0.1 × 0.01, which equals 0.001 C. Dividing by 0.001 F gives a voltage decline of 1 V. Using the combined formula produces the same result: 0.1 divided by (2 × 50 × 0.001) equals 1 V peak-to-peak. At 60 Hz, with the same modelled current and capacitance, the approximate interval is 1/120 s. Ripple becomes about 0.8333 V peak-to-peak. The available top voltage is unchanged if the sinusoidal RMS input and diode-drop assumptions stay unchanged; only the estimated time for discharge has changed in this particular comparison. 

## Connect ripple to peak, valley, and average

For the filtered bridge, the calculator estimates available top voltage as Vtop of approximately √2 times Vrms minus 2Vf, clamped to zero if that expression is negative. Vf is the assumed drop of one conducting diode; the bridge path includes two. With 12 V RMS and 0.7 V per diode, Vtop is about 15.5706 V. The sine crest is about 16.9706 V, and the 1.4 V pair loss brings it down to that top. A 1 V discharge gives an estimated valley of 14.5706 V, which is the top minus the ripple. If the decline is approximated by a straight line, its midpoint is about 15.0706 V, which is the estimated average for that simplified waveform. Peak-to-peak ripple is the distance between top and valley, not the difference between top and average. In this example the top-to-average difference is 0.5 V, while the top-to-valley ripple is 1 V. Confusing these descriptions produces a factor-of-two error even when the underlying charge calculation was correct. 

## Compare changes one input at a time

The ripple equation allows clean sensitivity comparisons within its assumptions. Doubling current from 0.1 A to 0.2 A doubles estimated ripple from 1 V to 2 V. Doubling capacitance from 1,000 µF to 2,000 µF halves it from 1 V to 0.5 V. Doubling input frequency also halves the estimated discharge interval, and therefore halves the ripple. Each comparison holds everything else fixed, so the change in the answer can be attributed to the one input that moved. The equation answers a narrow question about discharge voltage; it does not simulate the whole supply. 

## Small-ripple approximation and the 20% model guardrail

The calculator rejects filtered cases when estimated ripple exceeds 20% of the available top. The threshold defines the tool's chosen small-ripple scope. It does not claim that all accepted results are accurate within a particular percentage, nor does it establish a universal boundary between good and bad circuit designs. For the 15.5706 V available top in the example, a 1 V ripple is approximately 6.42% of the top. That satisfies the model's guardrail comfortably. A much smaller capacitor could make predicted ripple exceed the threshold. The tool then asks for changed conditions or a fuller simulation rather than presenting a simple midpoint estimate as though its assumptions still held. Rejecting an out-of-scope result protects the meaning of the estimate without pretending to solve the more complicated waveform.

## Recognize the omitted circuit effects

The model assumes constant current during discharge. A resistor instead draws current proportional to its voltage, which produces an exponential discharge when isolated from the source. A downstream electronic load may have its own time-dependent behaviour. Constant-current arithmetic should therefore be identified as an assumption rather than treated as a description of every possible load, and a measurement that disagrees with the estimate may simply be showing a different load behaviour. The model also omits capacitor equivalent series resistance, leakage, tolerance, and the source's resistance. Diode characteristics and finite charging intervals affect how the capacitor is replenished. Transformer regulation can change the available input voltage with load. These are reasons to use device data and a more detailed circuit model when the simple estimate is insufficient. An accepted voltage estimate does not select capacitor ripple-current capability, voltage rating, temperature suitability, or service life. Those are separate component questions. 

## Report a reproducible ripple estimate

A clear result states the input as sinusoidal RMS at the bridge terminals, identifies the frequency as AC input frequency, and lists load current, capacitance, and assumed diode drop. Report ripple as peak-to-peak voltage and distinguish the estimated average from the estimated valley. For the example, a useful sentence is: "With a 12 V RMS, 50 Hz sinusoidal input, a filtered bridge using an assumed 0.7 V per diode, 0.1 A constant load, and 1,000 µF, the simplified model estimates 1 V peak-to-peak ripple and about 15.0706 V average." That sentence carries enough context for another reader to reproduce the result, and it carries its assumptions in plain sight. If a measurement differs, first compare the model inputs and definitions rather than adjusting an unexplained multiplier. Check whether the current is approximately constant, whether RMS and peak were distinguished, and whether the capacitance units were converted. The same charge equation can also be rearranged for a mathematical capacitance estimate: C is approximately I/(2fΔVpp). For 0.1 A, 50 Hz, and a target of 0.5 V peak-to-peak, it gives 0.002 F, or 2,000 µF. This is a rearrangement under the same assumptions, not a component recommendation.

## Frequently asked questions

<details data-schema-faq>
<summary>What is the capacitor ripple formula?</summary>
<p>ΔVpp is approximately I/(2fC), with f the AC input frequency and C in farads. For 0.1 A, 50 Hz, and 1,000 µF, that is 0.1 divided by (2 × 50 × 0.001), which equals 1 V peak-to-peak.</p>
</details>

<details data-schema-faq>
<summary>Why is 12 V RMS not 12 V at the capacitor?</summary>
<p>Because the capacitor charges toward the sine crest minus two diode drops. The crest is about 16.9706 V, minus 1.4 V gives a top of about 15.5706 V, and a 1 V ripple then gives an average of about 15.0706 V.</p>
</details>

<details data-schema-faq>
<summary>What does the 20% guardrail mean?</summary>
<p>The calculator rejects filtered cases when ripple exceeds 20% of the available top. The 1 V example is about 6.42% of its 15.5706 V top, so it passes. The guardrail marks the small-ripple model's scope, not a universal design limit.</p>
</details>
