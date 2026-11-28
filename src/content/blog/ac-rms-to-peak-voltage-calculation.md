---
title: 'RMS to Peak Voltage: Sine-Wave Formulas and Examples'
slug: ac-rms-to-peak-voltage-calculation
description: 'Convert sine-wave RMS voltage to peak or peak-to-peak voltage, and
  reverse the calculation when an oscilloscope gives a Vpp reading.'
image: /images/blogs/ac-rms-to-peak-voltage-calculation.webp
imageAlt: 'A sine wave with RMS, positive peak, negative peak, and peak-to-peak
  values labeled'
author: AC to DC Converter editorial
pubDate: 2026-11-03
categories: [ measurement-guides ]
tags: [ RMS, peak voltage, sine waves, crest factor ]
seoTitle: 'RMS to Peak & Peak-to-Peak Voltage: Formula & Examples'
metaDescription: 'Convert RMS to peak and peak-to-peak voltage for a sine wave.
  See the formulas, a 12 V RMS example and why 1 Vpp is about 0.3536 Vrms for a
  sine.'
status: published
updatedDate: 2026-11-17
---

For a sine wave with no DC offset, peak voltage is RMS voltage times the square root of two, about 1.4142. A 12 V RMS sine therefore peaks at approximately 16.9706 V and spans approximately 33.9411 V peak-to-peak. Divide the peak by √2 to go the other way.

That one multiplier answers most RMS-to-peak questions, but only when the waveform really is a sine: the √2 factor comes from the shape of a sine wave, not from alternating current in general. Apply it to a square wave or a peak-to-peak reading and you get a wrong answer that still looks plausible. Once you know which convention your number uses, the [AC to DC calculator](/ac-to-dc-calculator/) will carry the conversion into a rectifier estimate.

## What RMS actually measures

RMS stands for root mean square, and the name is the recipe in order: square the instantaneous voltage, take the mean of those squared values over a full cycle, then take the square root. Squaring stops the negative half-cycle from cancelling the positive one — a sine spends half its time below zero, and a plain average would report zero for a waveform that plainly delivers power.

For a periodic waveform v(t) with period T, the definition is Vrms = √[(1/T) ∫₀ᵀ v(t)² dt]. It works for any periodic waveform, not only a sine — but the result depends on the shape, so two waveforms with the same peak can have very different RMS values. Average first and you get zero for a symmetric sine; RMS is not "average AC voltage" under a different name.

## Where the √2 factor comes from

Write a zero-offset sine as v(t) = Vm sin(ωt), where Vm is the peak magnitude. Squaring gives Vm² sin²(ωt), and over one complete cycle the mean of sin² is one half, so the mean squared voltage is Vm²/2. Take the square root and you get Vrms = Vm/√2, or Vm = √2 × Vrms. Numerically, √2 is approximately 1.41421356 and its reciprocal is approximately 0.70710678.

The derivation also shows the limits: a sine riding on a DC offset has an extra term in its mean square, and a waveform with a different shape has a different mean for its squared shape. In neither case can you silently apply the zero-offset sine factor to an unrelated measurement.

## Worked examples: voltages you will meet

At 6 V RMS, multiplying by √2 gives approximately 8.4853 V peak. At 12 V RMS the result is approximately 16.9706 V peak. At 24 V RMS it is approximately 33.9411 V peak. The relationship is linear for a fixed sine shape, so doubling the RMS value doubles the peak.

The reverse calculation divides a known sine peak by √2: a 10 V peak sine has approximately 7.0711 V RMS, and a 20 V peak sine has approximately 14.1421 V RMS. Say the direction out loud before you calculate, because both directions produce a plausible-looking number and only one is right. These are mathematical examples, not measurements or recommended circuit inputs.

## Peak is not peak-to-peak

For a symmetric sine centred on zero, the waveform runs from −Vm to +Vm, so its peak-to-peak value is 2Vm. From RMS, Vpp = 2√2 × Vrms; from peak-to-peak, Vrms = Vpp/(2√2). The two directions use different factors, and mixing them up is the most common conversion error in this whole topic.

Suppose a waveform is described as 20 V peak-to-peak. Its positive peak magnitude is 10 V, so its RMS value is approximately 7.0711 V. Enter 20 V as an RMS input instead and you have described a much larger sine, with a peak of approximately 28.2843 V. Settle the naming before any rectifier formula is applied.

## What 1 Vpp means in RMS

For a zero-offset sine, use Vrms = Vpp/(2√2). A 1 Vpp sine therefore has about 0.353553 V RMS and a 0.5 V peak. That is a waveform conversion, not a rectifier output estimate — it says nothing about diodes, capacitors, or loads.

The waveform matters even at this scale: a symmetric 1 Vpp square wave has 0.5 V RMS, while a symmetric triangular wave has about 0.288675 V RMS. Same span, three different RMS values. An unexplained peak-to-peak reading is not enough to pick the right factor — compare the [RMS, peak and average definitions](/blog/rms-peak-average-voltage/) before entering a value you have not identified.

## Square and triangle waves break the √2 habit

A symmetric square wave switching between +A and −A has a squared value of A² at all times, apart from the brief transition instants. Its RMS is therefore A, and its peak-to-RMS ratio is one rather than √2. The waveform is always at its peak, so peak and RMS coincide.

A symmetric triangular wave between the same limits spends more time at smaller magnitudes: integrating the square of its linear ramp gives a mean square of A²/3, so its RMS is A/√3 and its peak-to-RMS ratio is √3. The site's rectifier calculator explicitly takes a sinusoidal RMS input — if the source is square, triangular, pulsed, or distorted, do not relabel it as a sine merely to fit the input box.

## Crest factor: how spiky is your waveform?

The ratio of peak magnitude to RMS is called the crest factor: √2, about 1.4142, for the zero-offset sine. A waveform with short, high peaks can have a much larger crest factor at the same RMS value, so two sources with identical RMS readings can stress components very differently.

[Tektronix's AC power measurement application note](https://www.tek.com/de/documents/application-note/fundamentals-ac-power-measurements) discusses crest factor and the need to keep RMS and peak distinct. A true RMS label describes the instrument's measurement method, not the waveform's crest factor — the instrument and the waveform are separate parts of the description.

## A DC offset changes everything

Consider v(t) = D + A sin(ωt), a sine of amplitude A riding on a DC offset D. Over a full cycle the cross term averages to zero, because the mean of the sine itself is zero. The total mean square becomes D² + A²/2, giving a total RMS of √(D² + A²/2).

If D is 3 V and A is 4 V, the total RMS is √17, approximately 4.1231 V. Yet the waveform's upper extreme is 7 V and its lower extreme is −1 V, and multiplying 4.1231 V by √2 recovers neither, because the zero-offset sine assumption no longer holds. Note the two quantities here: the RMS of the varying component alone, and the total RMS including the offset.

## From sine peak to a rectifier estimate

Peak voltage earns its keep as an intermediate quantity in a capacitor-filtered bridge approximation. With a sinusoidal input, begin with Vm = √2 × Vrms, then subtract two assumed forward diode drops to estimate the top available to the smoothing capacitor.

For 12 V RMS and an illustrative 0.7 V per diode, the available top is approximately 16.9706 − 1.4 = 15.5706 V — not yet the modelled loaded average, since the filter discharges between charging peaks. With 50 Hz, a 0.1 A constant load, and 1,000 µF, the ripple approximation gives 1 V peak-to-peak and the average estimate becomes approximately 15.0706 V. Converting RMS to peak is one step inside that model, not a complete prediction of regulated DC output.

## Check the conversion with four samples

The integral definition has a numerical counterpart: represent one cycle by equally spaced samples, square each, average the squares, and take the square root. Sample an ideal sine at 0°, 90°, 180°, and 270° — its normalised values are 0, 1, 0, and −1, whose squares average to 1/2, recovering the sine's RMS factor. That convenient example is not a general guarantee: four samples cannot characterise arbitrary signals. Another check needs no new assumption: square the calculated RMS and compare it with half the peak squared. If the peak is 10 V, half its squared magnitude is 50 V², and squaring 7.0711 V RMS gives approximately the same result, the small difference caused by rounding.

## Units: volts in, volts out

RMS and peak identify how a voltage is summarised; both are still expressed in volts, and multiplying by √2 changes neither the unit nor the scale. If a reading is in millivolts, multiply in millivolts and convert the scale separately: a 500 mV RMS sine has approximately 707.107 mV peak, equal to approximately 0.707107 V peak.

## Before you multiply by √2

First, is the waveform a sine? A sinusoidal RMS input supports the √2 relation; a peak or peak-to-peak input needs rearranging first, and a total RMS value with an offset needs more information about its components. Second, which convention does your number use? Peak, peak-to-peak, and RMS describe the same waveform with different numbers, and the wrong label is the most expensive mistake on this page. Third, multiplying volts RMS by √2 changes the mathematical description of a known sine — it does not change the source, add a rectifier, or determine available current. Use the [AC to DC calculator](/ac-to-dc-calculator/) when you have the input convention and circuit assumptions it requires. The [rectifier average versus RMS guide](/blog/rectifier-average-vs-rms-output/) explains the next distinction: after rectification, average and RMS can still differ even when every output point is nonnegative.

## Frequently asked questions

<details data-schema-faq><summary>Is RMS to peak always a factor of 1.4142?</summary><p>Only for a sine wave with no DC offset. The √2 factor comes from the sine's shape: a square wave uses a factor of 1, a triangle uses √3, and a sine with an offset needs its total RMS split into offset and sine parts first.</p></details>

<details data-schema-faq><summary>Why is 1 Vpp about 0.3536 Vrms for a sine?</summary><p>Because Vrms = Vpp/(2√2): a 1 Vpp sine has a 0.5 V peak, and dividing by √2 gives about 0.353553 V RMS. The same 1 Vpp span gives 0.5 V RMS for a square wave and about 0.288675 V RMS for a triangle, so the waveform must be known.</p></details>

<details data-schema-faq><summary>Can I use √2 to find a rectifier's DC output?</summary><p>Only as one step. The peak is the starting point: subtract the conducting diode drops to get the available top, then account for ripple from load, frequency, and capacitance. For a 12 V RMS input with 0.7 V diodes, 0.1 A load, and 1,000 µF at 50 Hz, that chain gives an average of about 15.0706 V, not 16.9706 V.</p></details>
