---
title: 'Bridge rectifiers at 50 Hz and 60 Hz: what changes?'
slug: bridge-rectifier-at-50hz-and-60hz
description: 'Compare charging intervals, ripple frequency, and simplified capacitor ripple while holding the other inputs constant.'
image: /images/blogs/bridge-rectifier-at-50hz-and-60hz.webp
imageAlt: '50 Hz and 60 Hz inputs compared with 100 Hz and 120 Hz bridge ripple repetition rates'
author: AC to DC Converter editorial
pubDate: 2026-11-03
categories: [worked-examples, rectifier-basics]
tags: [50 Hz, 60 Hz, bridge rectifier, ripple frequency]
seoTitle: '50 Hz vs 60 Hz Bridge Rectifier Ripple: Worked Comparison'
metaDescription: 'Compare 50 Hz and 60 Hz single-phase bridge models, derive the change from 100 Hz to 120 Hz ripple, and calculate its effect on a smoothing capacitor estimate.'
status: published
---

A 60 Hz bridge does not produce more DC than a 50 Hz bridge — it produces the same crest, more often. A single-phase full-wave bridge gives two rectified crests per input cycle, so 50 Hz becomes 100 Hz of ripple repetition and 60 Hz becomes 120 Hz. With the same load and capacitance, the shorter interval at 60 Hz leaves less time for the capacitor to discharge: estimated ripple falls from 1 V to about 0.833333 V peak-to-peak, the valley rises from about 14.5706 V to about 14.7372 V, and the average rises only from about 15.0706 V to about 15.1539 V.

This comparison changes frequency while deliberately holding RMS voltage, waveform shape, diode assumptions, load, and capacitance fixed. It does not predict that arbitrary equipment designed for one supply frequency can operate on another — transformer behaviour, ratings, and control circuits are outside this limited comparison. Reproduce both cases in the [AC to DC calculator](/ac-to-dc-calculator/) and compare every reported value, not just the headline average.

## Count the events in one input cycle

A sine input completes one full positive-and-negative cycle in a time T = 1/f: 0.02 seconds, or 20 milliseconds, at 50 Hz, and approximately 0.016667 seconds, or 16.667 milliseconds, at 60 Hz. The 60 Hz cycle is shorter by about 3.333 milliseconds, and that shorter cycle is the entire story of this comparison.

Full-wave rectification makes both half-cycles contribute positive output, so the positive crest from one half-cycle is followed by another rectified crest half an input period later. Their approximate separation is therefore 1/(2f): 10 milliseconds at 50 Hz, and approximately 8.333 milliseconds at 60 Hz.

## Keep input frequency and ripple frequency separate

The calculator's frequency input is the AC input frequency, and in bridge modes it reports ripple frequency as twice that value. Enter 50 for a 50 Hz source; do not enter 100 merely because you expect 100 Hz output ripple. The input field and the reported output describe different things, and swapping them is the easiest way to get a wrong answer from a correct model.

The distinction matters in the small-ripple formula ΔVpp ≈ I/(2fC): the factor two already accounts for the two bridge charging opportunities. If you enter the doubled ripple frequency for f and retain the factor two, you count the doubling twice and predict half the intended ripple.

[Texas Instruments TIDUB95, section 3.1](https://www.ti.com/lit/ug/tidub95/tidub95.pdf) presents a charge-balance capacitor relation and identifies the full-bridge repetition rate as twice the input frequency; the numerical comparisons here are independently worked examples using that stated model.

## Calculate a 50 Hz example

Choose an illustrative 12 V RMS sine input, fixed diode drop of 0.7 V per conducting diode, 0.1 A constant load, and 1,000 µF capacitance (0.001 F). These settings define the example rather than describe a measured supply — a clean, repeatable test case, not a design.

The input peak is 12√2, approximately 16.9706 V, and the bridge's assumed two-diode path reduces the available top to approximately 15.5706 V. At 50 Hz, ripple is estimated as 0.1/(2 × 50 × 0.001), which is 1 V peak-to-peak.

The corresponding modelled valley is top minus ripple, approximately 14.5706 V, and approximating the discharge as linear, its midpoint average is top minus half the ripple, approximately 15.0706 V. Ripple repetition is 100 Hz, with approximately 10 milliseconds between crests.

## Change only the frequency to 60 Hz

Keeping every other example input unchanged, the sine peak and fixed-drop top remain the same in this simplified model — frequency does not appear in the top-voltage equation, so the crest the capacitor charges to is unchanged. What changes is how long the capacitor must hold that charge before the next crest arrives.

The new ripple estimate is 0.1/(2 × 60 × 0.001), approximately 0.833333 V peak-to-peak. The valley becomes approximately 15.5706 − 0.833333 = 14.7372 V, and the midpoint average approximately 15.5706 − 0.416667 = 15.1539 V. Thus the average changes by only about 0.083333 V in this example, while the ripple span changes by about 0.166667 V.

The modest average change is easier to interpret when all quantities are shown together. The example does not say that frequency raised the available sine crest — it says that the modelled capacitor lost less charge between more closely spaced recharge opportunities, so the estimated valley and midpoint moved upward while the top stayed put.

## Use ratios to understand the change

With current and capacitance fixed, the formula makes ripple inversely proportional to frequency, so ripple at 60 Hz divided by ripple at 50 Hz is 50/60, or 5/6. The 60 Hz estimate is approximately 83.333% of the 50 Hz estimate, a decrease of approximately 16.667% relative to the 50 Hz value.

The reverse wording uses a different percentage base, and that is where people trip: going from 60 Hz to 50 Hz multiplies ripple by 60/50, or 1.2 — a 20% increase relative to the smaller 60 Hz ripple. Both statements are consistent; the reference value changed. A 16.667% decrease one way is a 20% increase the other way, because the two percentages are measured against different starting points.

## Find capacitance for the same modelled ripple

Rearranging the same equation gives C ≈ I/(2fΔVpp). For an illustrative 0.1 A current and target 1 V peak-to-peak ripple, the estimate is 0.001 F at 50 Hz, or 1,000 µF, and approximately 0.000833333 F at 60 Hz, or 833.333 µF. The higher frequency needs about 167 µF less capacitance for the same modelled ripple, because the capacitor is recharged more often.

This arithmetic is a comparison of idealised capacitance values, not a component selection: actual capacitor tolerances, voltage conditions, ripple-current heating, ESR, ageing, and application requirements have not been assessed. A target value calculated from charge balance does not establish that a named capacitor is suitable.

## Compare an unfiltered bridge

An ideal unfiltered full-wave average is 2Vm/π, where Vm = √2 × Vrms. Frequency does not appear in that expression, because the normalised waveform shape and its average fraction of peak are unchanged when the cycle is stretched or compressed in time — stretching a sine changes when its humps arrive, not how tall they are or what fraction of the peak their average represents.

At the same 12 V RMS input, ideal full-wave average remains approximately 10.8038 V at both 50 Hz and 60 Hz, peak remains approximately 16.9706 V, and the valley is zero. What changes is how often the humps repeat: 100 times per second versus 120.

## Contrast half-wave timing

An ideal half-wave rectifier has one contributing crest per input cycle, followed by the blocked half-cycle, so its waveform repeats at the input frequency: 50 Hz for a 50 Hz source, or 60 Hz for a 60 Hz source. Its ideal complete-cycle average remains Vm/π for the same input RMS and sine shape, so frequency changes the repetition rate and nothing else in that model either.

The main calculator does not offer a half-wave capacitor-filtered model, so do not take its bridge filter settings and assume the same factor-two timing applies to another circuit. A half-wave smoothing model would need to state its own recharge interval and assumptions explicitly, because its capacitor waits a full cycle between crests rather than half a cycle.

## Write a comparison that another reader can reproduce

A concise comparison should state what stayed fixed as carefully as what changed. For these examples, write "12 V RMS sine at the bridge input, 0.7 V assumed per diode, 0.1 A constant load, and 1,000 µF; compare 50 Hz with 60 Hz", then give ripple frequency, peak-to-peak ripple, average, and valley under the same approximation.

Avoid a statement such as "60 Hz produces more DC" without those conditions: it hides whether the input RMS changed, whether a capacitor was present, and whether DC means peak or average. A reader cannot reproduce that claim, and a different circuit could make it misleading — in the unfiltered case, for instance, the average does not change at all.

## Round after the comparison

A useful presentation gives approximately 15.071 V versus 15.154 V average, with 1.000 V versus 0.833 V peak-to-peak ripple, labelled as estimates under unchanged assumptions. The arithmetic detail supports the comparison without turning it into a measurement claim.

## Recognise the simplified model's boundary

The filtered bridge calculation assumes approximately constant current, negligible recharge time, and a roughly linear small discharge, and it rejects estimated ripple above 20% of the available top. That threshold is a tool guardrail chosen to limit the approximation's scope, not a guaranteed accuracy boundary — a case inside it can still differ from hardware, because omitted effects remain omitted.

Use the [AC to DC calculator](/ac-to-dc-calculator/) to reproduce both frequency cases and compare all reported values. The [capacitor ripple guide](/blog/capacitor-ripple-explained/) explains the charge-balance assumption in more detail. Keep the input convention, circuit, and operating conditions beside the answer so a 50 Hz versus 60 Hz comparison remains specific and meaningful.

## Frequently asked questions

<details data-schema-faq><summary>Does a 60 Hz bridge give more DC voltage than a 50 Hz bridge?</summary><p>Only slightly, and only in the filtered model. The crest is the same at both frequencies: a 12 V RMS input gives a top of about 15.5706 V either way. At 60 Hz the capacitor discharges for 8.333 ms instead of 10 ms, so ripple falls from 1 V to about 0.833333 V and the average rises from about 15.0706 V to about 15.1539 V; in the unfiltered model the average stays at about 10.8038 V at both frequencies.</p></details>

<details data-schema-faq><summary>Why is ripple 100 Hz at 50 Hz input and 120 Hz at 60 Hz?</summary><p>A full-wave bridge rectifies both half-cycles, so it produces two crests per input cycle and ripple repetition is twice the input frequency: 2 × 50 = 100 Hz and 2 × 60 = 120 Hz. Enter the input frequency in the calculator, not the ripple frequency, or the formula's factor of two will be counted twice.</p></details>

<details data-schema-faq><summary>How much less capacitance does 60 Hz need for the same ripple?</summary><p>About one-sixth less. For 0.1 A and a 1 V peak-to-peak ripple target, the charge-balance estimate is 1,000 µF at 50 Hz and about 833.333 µF at 60 Hz — a comparison of idealised values, not a component choice. Tolerances, ESR, ripple-current heating, and voltage rating still need separate assessment.</p></details>
