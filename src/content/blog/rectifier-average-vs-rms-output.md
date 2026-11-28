---
title: Rectifier Average vs RMS Output Voltage
slug: rectifier-average-vs-rms-output
description: Compare average and total RMS output for ideal full-wave and
  half-wave rectifiers, keeping the DC component separate from RMS ripple.
image: /images/blogs/rectifier-average-vs-rms-output.webp
imageAlt: Ideal full-wave and half-wave outputs compared by average and total RMS values
author: AC to DC Converter editorial
pubDate: 2026-11-03
categories:
  - measurement-guides
tags:
  - rectifier average
  - RMS output
  - ripple
  - waveform analysis
seoTitle: "Average vs RMS Rectifier Voltage: Formulas & Example"
metaDescription: "12 V RMS: full-wave averages 10.80 V, half-wave 5.40 V — yet total
  RMS is 12 V and 8.49 V. See why average and RMS differ, with the ripple
  factor."
status: published
updatedDate: 2026-11-17
---

An ideal full-wave rectifier fed by a 12 V RMS sine averages about 10.8038 V but has a total RMS output of 12 V — and an ideal half-wave rectifier from the same input averages about 5.4019 V with a total RMS of about 8.4853 V. Those pairs of numbers describe the same waveforms. The difference is not a contradiction, a loss, or a measurement error; average and RMS are different mathematical operations, and rectification changes them by different amounts. Check your own numbers with the [full-wave calculator](/full-wave-rectifier-calculator/) or the [half-wave calculator](/half-wave-rectifier-calculator/).

The average describes the signed area per unit time — roughly, how much net DC the waveform carries. RMS describes the square root of the mean squared voltage — roughly, how much heating effect the waveform has in a resistor. Rectification changes the sign pattern of the waveform, and that affects these two operations differently.

## Average and RMS output at 12 V input

| Ideal waveform | Complete-cycle average | Total RMS |
|---|---|---|
| Original sine | `0 V` | `12 V` |
| Full-wave rectified | `10.8038 V` | `12 V` |
| Half-wave rectified | `5.4019 V` | `8.4853 V` |

These are zero-drop, unfiltered results. The [full-wave calculator](/full-wave-rectifier-calculator/) and [half-wave calculator](/half-wave-rectifier-calculator/) use the corresponding ideal model. A capacitor changes the waveform and requires a separate estimate, and a real diode drop changes the numbers again — so treat this table as the reference for the ideal case, and always say which case you mean.

## Define the waveform before the statistic

An ideal full-wave output is y(θ) = Vm|sin θ|. It retains every input magnitude and makes the negative half-cycle positive. Its period is half the input period, although averaging over a complete input cycle gives the same answer as averaging over one output period. Nothing is discarded; the negative half is folded upward.

An ideal half-wave output is Vm sin θ during the positive half-cycle and zero during the negative half-cycle. It therefore contains a full interval with no output. Keeping that zero interval in the averaging window is essential; leaving it out would calculate a conditional average over conduction rather than the complete-cycle average, and the answer would come out twice as large as it should. The zero half is part of the waveform, not an absence of data.

## Derive the full-wave average

The area under sin θ between zero and π is 2. Full-wave rectification provides two such positive areas in a complete input cycle, so the total normalised area is 4. Multiplying by Vm and dividing by the cycle length 2π gives Vavg = 2Vm/π.

Substitute Vm = √2 Vrms,input to obtain Vavg = (2√2/π) Vrms,input. The coefficient is approximately 0.900316 — the familiar rule that an ideal full-wave average is about 0.9 times the RMS input. For a 12 V RMS input, the average is approximately 10.8038 V.

This is an average of a pulsating voltage, and that word "pulsating" carries the whole warning. The ideal waveform still reaches zero between peaks, and its peak is approximately 16.9706 V in the example. The average does not describe its minimum, and it does not establish that a load sees a nearly constant supply.

## Derive the full-wave RMS

Squaring removes the effect of sign: |sin θ|² equals sin² θ. The ideal full-wave output therefore has exactly the same squared waveform as its sine input. Its mean square remains Vm²/2, and its total RMS is Vm/√2.

For the 12 V RMS input example, full-wave output RMS is consequently 12 V. The ideal rectifier changes polarity without discarding either half-cycle's magnitude. There is no need to invoke an empirical multiplier to obtain this result; it follows immediately from the definition.

## Derive the half-wave values

For half-wave rectification, only the positive sine area contributes. Its area is 2Vm over a complete input cycle of length 2π, giving Vavg = Vm/π. With a 12 V RMS sine input, that is approximately 5.4019 V — exactly half the full-wave average, because exactly half the area is missing.

For RMS, integrate the squared sine over only the conducting half-cycle, while retaining the full cycle in the denominator. The integral of sin² θ from zero to π is π/2. The resulting mean square is Vm²/4, so output RMS is Vm/2.

Since input RMS is Vm/√2, ideal half-wave output RMS is input RMS divided by √2. The example gives approximately 8.4853 V RMS. Its average is half the full-wave average, but its RMS is not half the full-wave RMS, because the square-root operation changes the scaling relationship.

## Keep the numerical comparison together

For the same 12 V RMS sinusoidal input, all three waveforms have a peak magnitude of approximately 16.9706 V. The original sine averages to zero and has 12 V RMS. The full-wave output averages to approximately 10.8038 V and retains 12 V RMS. The half-wave output averages to approximately 5.4019 V and has approximately 8.4853 V RMS.

This comparison separates the waveform from the summary statistic. If a question asks for complete-cycle average DC output, use the average column of that mental comparison. If it asks for total RMS output under the stated ideal model, use the RMS relationship instead.

## Separate DC average from the remaining ripple

Any periodic waveform can be written as its average D plus a zero-mean remainder r(t). Expanding the square gives (D + r)² = D² + 2Dr + r². The mean of the cross term is zero because r has zero mean.

Therefore total RMS squared equals D² plus the RMS of the zero-mean remainder squared. Rearranging, ripple RMS = √(total RMS² − average²), provided both terms describe the same waveform and observation interval.

For the ideal full-wave example, ripple RMS is √(12² − 10.8038²), approximately 5.2228 V using unrounded intermediate values. This is not its peak-to-peak ripple, which spans zero to the 16.9706 V peak. RMS amplitude and peak-to-peak amplitude remain distinct even after the DC component has been separated.

## Why instrument modes matter here

A measurement labelled AC RMS may report the varying component after removal of the DC level. A combined AC-plus-DC RMS function may report the total instead. Those are different quantities for the same rectifier output, so their readings need not match.

[Keysight's true-RMS measurement guidance](https://www.keysight.com/at/content/lib/resources/training-materials/tip-1-understand-true-rms-measurements-458364.html) notes that AC coupling rejects a DC component. Match the instrument function to the quantity being compared rather than relying on the word RMS alone. An AC-coupled reading of a rectifier output is a ripple measurement wearing an RMS label.

The [Fluke 287/289 manual](https://assets.fluke.com/manuals/287_289_umeng0000.pdf) describes separate AC and DC component readings and a combined AC-plus-DC RMS option for those instruments. That is a device-specific example, not a claim that every meter provides the same functions or performance.

## A filtered output needs a new waveform model

A smoothing capacitor changes the output shape rather than simply relabelling the unfiltered sine. Under the site's simplified constant-current model, it discharges approximately linearly between rapid recharges. Its average is estimated from the midpoint between top and valley — a different calculation from the area-under-the-curve average of the unfiltered case.

Suppose that model gives a top of 15.5706 V and valley of 14.5706 V. The estimated average is 15.0706 V, with 1 V peak-to-peak ripple. For an ideal linear sawtooth centred on its mean, the varying component has RMS equal to its peak-to-peak span divided by √12, approximately 0.288675 V in this example.

That additional RMS relationship belongs to an assumed linear ramp, not the exact waveform of every capacitor-filtered bridge.


## Use constant voltage as a limiting comparison

A perfectly constant voltage D has average D and RMS magnitude |D|. For a positive constant supply, the two numerical values agree because every point on the waveform has the same value. Its zero-mean ripple component is zero. This is the special case that can make it tempting to assume average and RMS always mean the same thing in DC discussions.

For a 15 V average and 0.3 V ripple RMS, total RMS is √(225 + 0.09), approximately 15.0030 V. That near agreement does not mean the ripple vanished; it means the ripple is small relative to the DC level, and the total RMS is only 3 mV above the average.

## Preserve the observation interval

The mathematical results above average complete repeating cycles. Selecting only part of a waveform can change both average and RMS because the included values have changed. A window centred around a crest is not equivalent to one containing an entire cycle, even though both observations concern the same periodic signal.

## Avoid common averaging mistakes

Write the waveform definition and averaging interval first. Then state whether you are finding an average, total RMS, or RMS after removal of the mean. Keep volts, waveform convention, and circuit model beside the result.

## Frequently asked questions

<details data-schema-faq>
<summary>Why is the full-wave average 10.80 V but the RMS 12 V?</summary>
<p>Average and RMS are different operations on the same waveform. The full-wave average is 2Vm/π, about 0.9003 × 12 V = 10.8038 V, while squaring removes the sign flip, so total RMS stays 12 V.</p>
</details>

<details data-schema-faq>
<summary>Is half-wave RMS half of full-wave RMS?</summary>
<p>No. Half-wave average is half the full-wave average (5.4019 V vs 10.8038 V), but half-wave RMS is 12/√2 ≈ 8.4853 V, not 6 V, because RMS scales with the square root of the squared area kept.</p>
</details>

<details data-schema-faq>
<summary>What is the ripple RMS of the ideal full-wave output?</summary>
<p>About 5.2228 V, from √(12² − 10.8038²). That is the RMS of the varying part only — not the peak-to-peak ripple, which spans 0 V to the 16.9706 V peak.</p>
</details>
