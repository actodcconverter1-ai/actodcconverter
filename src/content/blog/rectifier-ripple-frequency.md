---
title: "Rectifier Ripple Frequency: Formula and 50/60 Hz Examples"
slug: rectifier-ripple-frequency
description: Ripple repeats once per AC cycle in a half-wave rectifier and twice
  per cycle in a single-phase full-wave rectifier.
image: /images/blogs/rectifier-ripple-frequency.webp
imageAlt: One input sine cycle aligned with one half-wave output pulse and two
  full-wave output pulses
author: AC to DC Converter editorial
pubDate: 2026-11-03
categories:
  - rectifier-basics
  - voltage-measurement
tags:
  - ripple frequency
  - full-wave
  - timing
seoTitle: "Rectifier Ripple Frequency: Half, Full & 3-Phase Formula"
metaDescription: "Ripple frequency is f for half-wave and 2f for full-wave: 100 Hz at 50 Hz input, 120 Hz at 60 Hz. See the timing and how 2f enters I/(2fC)."
status: published
updatedDate: 2026-11-17
---

The ripple frequency formula is `fr = f` for half-wave rectification and `fr = 2f` for single-phase full-wave rectification, where `f` is the AC input frequency. At 50 Hz input, the outputs repeat at 50 Hz and 100 Hz respectively; at 60 Hz input, they repeat at 60 Hz and 120 Hz. Frequency describes how often the pattern repeats, not the voltage amplitude of the ripple. Try it: the [AC to DC calculator](/ac-to-dc-calculator/) applies the same 2f timing in its filtered-bridge ripple estimate.

## Ripple frequency formula and reference table

| Rectifier | Ripple frequency | 50 Hz input | 60 Hz input |
|---|---|---|---|
| Half-wave | `fr = f` | `50 Hz` | `60 Hz` |
| Single-phase full-wave | `fr = 2f` | `100 Hz` | `120 Hz` |

Use the [ideal half-wave calculator](/half-wave-rectifier-calculator/) or [ideal full-wave calculator](/full-wave-rectifier-calculator/) to reproduce these pulse frequencies. The [capacitor ripple equation](/blog/capacitor-ripple-explained/) uses the same timing; do not double an already doubled ripple frequency. That last warning is the most valuable sentence in this guide, and the worked examples below show exactly how the doubling error happens.

## Frequency and period describe the same timing differently

Frequency is the number of repetitions per second. Period is the time required for one repetition. They are reciprocals: T = 1/f and f = 1/T. Hertz means repetitions per second, nothing more exotic than that.

A 50 Hz input has a period of 1/50 s, or 20 ms. A 60 Hz input has a period of 1/60 s, approximately 16.667 ms. Each complete sine cycle contains a positive half-cycle and a negative half-cycle, so its crests of opposite polarity are separated by half the input period.

## Half-wave output has one pulse per input cycle

An ideal half-wave rectifier passes one half of the sine and blocks the other. The resulting output has one positive half-sine followed by a zero interval. The next identical positive pulse occurs one complete input period later.

Its output pattern therefore repeats at f. For 50 Hz input, there is one pulse every 20 ms, giving a 50 Hz repetition frequency. For 60 Hz input, there is one pulse every approximately 16.667 ms, giving 60 Hz repetition. One pulse per cycle, one repetition per cycle — the output timing is the input timing, unchanged.

## Full-wave output has two pulses per input cycle

Ideal full-wave rectification changes the negative half-cycle to positive output polarity. A positive output pulse now occurs for each input half-cycle. The sequence repeats after half the original input period because the reflected negative half has the same shape as the positive half.

Its output period is therefore T/2, and its repetition frequency is 1/(T/2) = 2/T = 2f. At 50 Hz AC input, the output pulses are 10 ms apart and repeat at 100 Hz. At 60 Hz input, they are approximately 8.333 ms apart and repeat at 120 Hz. Nothing has been added to the circuit to make this happen; the doubling is a timing consequence of using both half-cycles, not an extra oscillation introduced by a capacitor. The ideal full-wave waveform already has the doubled repetition frequency before smoothing is considered. The [full-wave calculator](/full-wave-rectifier-calculator/) reports that value alongside its ideal waveform average, peak, and valley.

## A capacitor changes shape, not the number of input crests

A smoothing capacitor stores charge near a rectified crest and supplies the load between later charging intervals. Under the simplified bridge model, replenishment opportunities still occur twice per AC input cycle. The capacitor changes the output between those crests rather than creating an unrelated low-frequency timing source. The humps get flatter; the number of humps per second does not change.

[Texas Instruments TIDUB95, section 3.1](https://www.ti.com/lit/ug/tidub95/tidub95.pdf), identifies the doubled frequency for a full bridge when deriving a smoothing-capacitor relationship from charge and discharge time. The site's [filtered bridge calculator](/ac-to-dc-calculator/) uses that same timing assumption in its simplified ripple estimate.

## Put the correct frequency into the ripple equation

For a constant-current discharge approximation, ΔV ≈ IΔt/C. Using the approximate full-wave interval Δt ≈ 1/(2finput) gives ΔVpp ≈ I/(2finputC). If ripple frequency fripple is defined separately as 2finput, the equivalent expression is ΔVpp ≈ I/(frippleC).

These are the same equation written with different frequency definitions. Problems arise when a user enters the doubled ripple frequency into a field labelled AC input frequency and then retains the extra factor of two in the denominator. That counts the full-wave timing advantage twice and underestimates ripple by a factor of two.

For example, with 50 Hz input, 0.1 A, and 1,000 µF, use 0.1/(2 × 50 × 0.001) = 1 V p-p. Alternatively use 0.1/(100 × 0.001) = 1 V p-p with ripple frequency. Using 0.1/(2 × 100 × 0.001) would incorrectly produce 0.5 V for those assumptions. The check is trivial once you know to look for it: if you doubled the frequency, drop the factor of two, or if you kept the factor of two, use the input frequency. Never both.

## Compare 50 Hz and 60 Hz under matched assumptions

Hold RMS voltage, load current, capacitance, and assumed diode drop constant. With a full-wave bridge at 50 Hz input, the simplified discharge interval is 10 ms. At 60 Hz, it is approximately 8.333 ms, which is five sixths as long.

Because the constant-current ripple estimate is proportional to discharge time, estimated ripple at 60 Hz is five sixths of the 50 Hz estimate. If the 50 Hz case gives 1 V p-p, the 60 Hz case gives approximately 0.8333 V p-p. This comparison follows directly from the model's timing assumptions: a faster mains frequency tops the capacitor up sooner, so it sags less.

## Ripple frequency is not ripple percentage

Frequency answers how often the pattern repeats. Peak-to-peak ripple answers the voltage difference between its top and bottom. Ripple percentage is a ratio that requires a stated denominator, such as peak-to-peak ripple divided by average DC or by available top voltage. Three different questions, three different numbers, and none of them substitutes for another.

At the same 100 Hz repetition frequency, two filtered bridge models can have very different ripple voltages because their load currents or capacitances differ. Conversely, changing voltage amplitude in an ideal unfiltered waveform changes its peak-to-peak variation without changing its repetition frequency.

This site's 20% filtered-ripple guardrail compares estimated peak-to-peak ripple with available top voltage. That is a model-scope check, not a frequency setting and not a universal definition of ripple factor. Do not compare percentages from two tools unless they use the same numerator, denominator, waveform assumptions, and output quantity.

## Repetition frequency and harmonics are different descriptions

A nonsinusoidal repeating waveform can be represented by a DC component plus sinusoidal components at integer multiples of its fundamental repetition frequency. The repeated full-wave shape is not a pure 100 Hz sine just because its fundamental pattern repeats at 100 Hz for 50 Hz input. It is a 100 Hz pattern built from a DC term plus harmonics at 200 Hz, 400 Hz, and beyond.

The calculator reports the model's basic ripple repetition frequency. It does not perform Fourier analysis, estimate harmonic amplitudes, or identify every frequency a measurement may contain.

## Keep the model boundaries visible

The f and 2f relationships here concern single-phase half-wave and full-wave rectification of the specified input. Three-phase rectifiers, switching converters, controlled conduction, and other topologies can require different timing models. A similar name does not justify reusing the same ripple equation.

For a clear result, write "50 Hz AC input; 100 Hz bridge ripple repetition" rather than an unexplained "100 Hz." Keep the input frequency label intact when entering a calculator, and use the equivalent ripple-frequency equation only when its definition is explicit. This small labelling discipline prevents a common factor-of-two error and makes the resulting estimate much easier to check.

## Check timing with a simple pulse timeline

Mark an input cycle from 0 to 20 ms for a 50 Hz example. Positive input crests occur once in that interval, and negative crests occur halfway between successive positive ones. After ideal full-wave rectification, both become positive output crests. The interval between neighbouring output crests is 10 ms, which corresponds to 100 Hz.

Now remove every alternate output pulse to represent the ideal half-wave pattern. The remaining neighbouring crests are 20 ms apart, so repetition returns to 50 Hz. This timeline is a useful independent check because it does not rely on remembering whether a particular formula contained a two.

## Frequently asked questions

<details data-schema-faq>
<summary>What is the ripple frequency of a full-wave rectifier?</summary>
<p>Twice the input frequency: 100 Hz at 50 Hz input, 120 Hz at 60 Hz.</p>
</details>

<details data-schema-faq>
<summary>What is the ripple frequency of a half-wave rectifier?</summary>
<p>Input frequency f: 50 Hz at 50 Hz input, versus 2f for full-wave.</p>
</details>

<details data-schema-faq>
<summary>Does a capacitor change ripple frequency?</summary>
<p>No. A capacitor changes the waveform shape between crests, not the number of charging opportunities.</p>
</details>
