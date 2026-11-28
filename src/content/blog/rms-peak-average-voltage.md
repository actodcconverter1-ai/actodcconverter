---
title: "RMS vs Peak vs Average Voltage: Formulas and Examples"
slug: rms-peak-average-voltage
description: Compare sine-wave RMS, peak, peak-to-peak and average voltage, then
  distinguish the average of rectified output from its RMS value.
image: /images/blogs/rms-peak-average-voltage.webp
imageAlt: Sinusoidal input with positive peak, negative peak, RMS level, and
  zero signed average identified
author: AC to DC Converter editorial
pubDate: 2026-11-03
categories:
  - voltage-measurement
  - rectifier-basics
tags:
  - RMS
  - peak voltage
  - average voltage
seoTitle: "RMS vs Peak vs Average Voltage: Formulas & 12 V Example"
metaDescription: "Vpk = √2 × Vrms: 12 V RMS is 16.97 V peak and 33.94 V
  peak-to-peak. Convert RMS, peak and average — and see why rectified average
  differs from RMS."
status: published
updatedDate: 2026-11-17
---

For a sine wave without DC offset, peak voltage is `Vpk = √2 Vrms` and peak-to-peak voltage is `Vpp = 2Vpk`. Its signed complete-cycle average is zero. Rectification creates a nonzero average, while RMS remains a separate measurement. Always identify the waveform before converting between these quantities — the conversion factors belong to the sine wave, not to voltage in general. The [AC to DC calculator](/ac-to-dc-calculator/) asks for sinusoidal AC RMS voltage at the rectifier input, and its formulas depend on that definition.

That opening paragraph contains the whole guide in miniature. Three quantities — peak, RMS, average — three different questions about one waveform, and three different answers from the same 12 V RMS input: a peak of about 16.9706 V, a peak-to-peak span of about 33.9411 V, and a signed average of zero. After ideal full-wave rectification the average becomes about 10.8038 V while the RMS stays 12 V.

## Sine-wave voltage quick reference

| Quantity | Relationship | At 12 V RMS input |
|---|---|---|
| RMS voltage | `Vrms` | `12 V` |
| Positive peak | `√2 Vrms` | `16.9706 V` |
| Peak-to-peak | `2√2 Vrms` | `33.9411 V` |
| Signed complete-cycle average | `0` | `0 V` |

This table assumes a sine wave centred on zero. For a rectified waveform, use the [average and RMS output comparison](/blog/rectifier-average-vs-rms-output/); for a peak-to-peak reading, follow the [Vpp-to-RMS example](/blog/ac-rms-to-peak-voltage-calculation/#what-1-vpp-means-in-rms). Keep this table beside you while reading: every derivation below is an explanation of one of its rows.

## Peak is the waveform's largest excursion

For a symmetric sine written as v = Vm sin θ, Vm is the positive peak relative to the waveform's zero reference. The negative peak is −Vm. Peak-to-peak voltage is the span from the negative extreme to the positive extreme, so Vpp = 2Vm for this waveform. Peak is a distance from zero to one extreme; peak-to-peak is the distance from one extreme to the other. They differ by a factor of two, and confusing them doubles every result that follows.

## RMS comes from the mean square

Root mean square means exactly what its name describes: square the instantaneous values, find their mean over the chosen interval, and take the square root. For a periodic waveform, the usual complete-cycle RMS is the square root of the integral of v² divided by the cycle length. There is no shortcut past the definition — RMS is a procedure, and the familiar √2 factor is what that procedure gives for a sine.

For a sine, v² = Vm² sin² θ. The mean of sin² θ over a complete cycle is one half, so Vrms = Vm/√2. Reversing that expression gives Vm = √2 Vrms. The familiar factors of approximately 0.707107 and 1.414214 are consequences of the sine waveform, not general voltage conversion constants. Keysight's [guide to better AC RMS measurements](https://www.keysight.com/us/en/assets/7018-01113/application-notes/5988-6916.pdf) discusses how waveform shape affects what an AC meter reports.

## Signed average can be zero while RMS is positive

The signed average of a symmetric sine is zero over a complete cycle because its positive and negative areas cancel. Its RMS remains positive because squaring removes the sign before averaging. There is no contradiction: these operations answer different questions. Average asks how much net DC the waveform carries; RMS asks how much heating it does. A sine carries no net DC and still heats a resistor — both statements are true at once.

Consider a sine with a 10 V peak: its complete-cycle signed average is 0 V, its RMS is about 7.0711 V, and its peak-to-peak span is 20 V. Describing all three prevents a reader from confusing "zero average" with "zero waveform."

## Rectification changes the average without changing the ideal crest

An ideal full-wave rectifier reflects each negative half-cycle upward. The resulting waveform is Vm|sin θ|. Its average over a complete input cycle is 2Vm/π, approximately 0.636620 Vm. Its positive crest remains Vm, and its valley is zero. Rectification has created a DC component out of nothing but sign flips — the energy was always there, and now its average is visible.

An ideal half-wave rectifier passes one half-cycle and blocks the other. Averaged over the whole input cycle, including the zero-output half, its mean is Vm/π, approximately 0.318310 Vm. That is half the full-wave mean because half the contributing area is absent. The zero half counts: forget it and the average doubles, which is the most common arithmetic error in this topic.

Neither rectified average should be substituted for RMS. In the ideal full-wave case, squaring the reflected waveform gives the same squared values as the original sine, so its RMS is unchanged. In the ideal half-wave case, the squared contribution occupies only half as much of the complete cycle. From that integration, its output RMS is Vm/2.

## Work through one 12 V RMS input

Start with a sinusoidal input of 12 V RMS. Its positive peak is 12√2, approximately 16.9706 V. Its negative peak is approximately −16.9706 V, and its input peak-to-peak span is approximately 33.9411 V. The signed average of the original sine is zero.

After ideal full-wave rectification, the complete-cycle average is 2 × 16.9706/π, approximately 10.8038 V. The ideal output RMS remains 12 V, the peak remains 16.9706 V, and the valley is zero. After ideal half-wave rectification, the complete-cycle average is approximately 5.4019 V and output RMS is approximately 8.4853 V.

Those values do not compete to be the one "correct voltage." They describe different properties. A clear result might say "10.8038 V ideal full-wave average from 12 V RMS sinusoidal input" rather than merely "10.8 V DC."

## Filtering introduces a new waveform

A capacitor-filtered bridge no longer follows the entire rectified sine between crests. The capacitor stores charge near the top and supplies the load while the input falls below it. Its voltage therefore depends on load current, capacitance, frequency, source behaviour, and diode characteristics. The sine-wave table at the top of this guide no longer applies directly, because the waveform is no longer a sine.

This site's simplified filtered model estimates top voltage as √2 Vrms minus two fixed diode drops. It estimates peak-to-peak ripple from I/(2fC), then takes the midpoint of an approximately linear discharge as average DC. The [capacitor ripple guide](/blog/capacitor-ripple-explained/) works through that approximation in detail.

The filtered average should not be substituted for the unfiltered full-wave mean. Nor should it be called the same as RMS without calculating the waveform's mean square. A small-ripple waveform may have numerically similar average and RMS values, but closeness in a particular case does not make the definitions interchangeable.

## Why the waveform assumption matters

Two waveforms can have the same RMS value and different peaks. The sine's peak-to-RMS ratio is √2, but a symmetric square wave with levels +A and −A has RMS A and peak A — a crest factor of one, not 1.414. A short-duration pulse waveform can have a much larger peak for the same RMS value, depending on its timing.

## A practical reading checklist

Before entering a value, identify where the voltage is measured, whether it is RMS or peak, whether the source is reasonably described as sinusoidal, and which rectifier model will be used. If the number comes from a label rather than a measurement, keep its stated operating condition attached.

## Distinguish conversion precision from measurement precision

The factors √2 and π can be evaluated to many decimal places, but that does not add information to an input measurement. If the source is recorded as 12 V RMS without an uncertainty statement, displaying 16.970562748 V as a computed peak does not establish that the physical peak is known to the nearest nanovolt. The extra digits are arithmetic, not knowledge.

Keep extra digits while checking arithmetic, then report a suitable number of meaningful digits for the original measurement and purpose. A calculator can format a result consistently, but it cannot infer an instrument's calibration, bandwidth, resolution, or uncertainty from a numerical input alone.

## Frequently asked questions

<details data-schema-faq>
<summary>What is the peak voltage of a 12 V RMS sine wave?</summary>
<p>About 16.97 V. Peak equals √2 times RMS, and the peak-to-peak span is about 33.94 V.</p>
</details>

<details data-schema-faq>
<summary>Is the average of a sine wave zero?</summary>
<p>Its signed complete-cycle average is zero. Rectification creates a nonzero average, while RMS stays a separate measurement.</p>
</details>

<details data-schema-faq>
<summary>Why is rectified average different from RMS?</summary>
<p>Average is the waveform mean; RMS comes from the mean square. Ideal full-wave average from 12 V RMS is about 10.80 V, while RMS stays 12 V.</p>
</details>
