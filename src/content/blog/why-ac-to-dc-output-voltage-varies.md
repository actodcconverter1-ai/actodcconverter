---
title: 'Why AC to DC output voltage varies with line, load, and components'
slug: why-ac-to-dc-output-voltage-varies
description: 'Use controlled comparisons to distinguish arithmetic changes from effects outside a simplified rectifier model.'
image: /images/blogs/why-ac-to-dc-output-voltage-varies.webp
imageAlt: 'Cause-and-effect diagram connecting RMS input, diode drop, load current, frequency, and capacitance to rectifier output'
author: AC to DC Converter editorial
pubDate: 2026-11-03
categories: [power-supply-concepts, worked-examples]
tags: [load variation, line variation, model sensitivity]
seoTitle: 'Why AC to DC Output Voltage Changes: Line & Load'
metaDescription: 'Explore how RMS input, diode drop, load, frequency, and capacitance change a filtered rectifier estimate, and distinguish those effects from real circuit behavior.'
status: published
---

A filtered rectifier output is not generally one immutable number attached to an AC voltage label. Its waveform can change when the source, load, or component behaviour changes — and the same "12 V AC" input can produce a reservoir anywhere from about 13.6 V to about 15.6 V. A calculator can explain some of those dependencies, but only the dependencies represented in its equations. Try the baseline yourself in the [AC to DC calculator](/ac-to-dc-calculator/): 12 V RMS, 50 Hz, 0.1 A, 1,000 µF, and two 0.7 V diode drops give a top of about 15.5706 V, a midpoint average of 15.0706 V, and a valley of 14.5706 V.

The useful approach is to separate controlled model comparisons from predictions about complete hardware. In a controlled comparison, one input changes while the others are deliberately held fixed. In a real circuit, several quantities may move together. This guide works through the variables in the site's filtered bridge estimate, one change at a time.

## Start with a complete baseline

Use a baseline that includes more than RMS voltage. The default filtered bridge example is 12 V sinusoidal RMS at the rectifier input, 50 Hz AC input frequency, an assumed 0.7 V forward drop per diode, constant 0.1 A load, and 1,000 µF capacitance.

The model's available top is approximately 12√2 − 1.4 = 15.5706 V. Its charge-balance ripple is 0.1/(2 × 50 × 0.001) = 1 V peak-to-peak. The estimated midpoint average is 15.0706 V and the valley is 14.5706 V.

These values establish a reproducible reference. Without the model, load, frequency, and capacitance, saying "12 V AC produces this DC voltage" leaves out information that materially affects the result.

## Change RMS input while holding the other assumptions fixed

Within the selected model, top voltage is √2 times RMS input minus two fixed diode drops. A change of 1 V RMS therefore changes the modelled top by approximately 1.4142 V, provided the result remains above the diode threshold.

For a hypothetical fall from 12 V RMS to 11.4 V RMS, the top falls by about 0.8485 V. Because current, frequency, and capacitance were held fixed, estimated ripple remains 1 V. The modelled average becomes about 14.2220 V and the valley about 13.7220 V.

## Separate source variation from transformer regulation

A transformer's secondary can change with loading as well as with its input. These are related to the source presented to the rectifier but are not the same question as the bridge's own mathematical conversion, and they must be kept apart when diagnosing a variation.

[Hammond Power Solutions' regulation explanation](https://americas.hammondpowersolutions.com/en/resources/faq/general/what-is-voltage-regulation) relates no-load and full-load secondary voltage through transformer impedance. The important consequence for a calculator is that the correct RMS input must correspond to the operating condition being evaluated: a no-load reading belongs to a no-load calculation, and a full-load rating belongs to a full-load one.

## Change the assumed diode forward voltage

The filtered bridge model subtracts two forward drops. If each assumed drop increases from 0.7 V to a hypothetical 0.8 V while all other inputs remain fixed, the available top decreases by 0.2 V. Estimated average and valley decrease by the same 0.2 V because the charge-balance ripple calculation is unchanged: the top moves from 15.5706 V to 15.3706 V, the average from 15.0706 V to 14.8706 V, and the valley from 14.5706 V to 14.3706 V.

This mathematical comparison does not imply that real forward voltage is an independent knob unaffected by operating conditions. [Toshiba's rectifier-diode explanation](https://toshiba.semicon-storage.com/us/semiconductor/knowledge/e-learning/discrete/chap2/chap2-3.html) notes that the forward characteristic depends on current and temperature.

## Increase load current in the charge-balance model

With I/(2fC), doubling current doubles estimated peak-to-peak ripple when frequency and capacitance remain fixed. In the baseline example, changing load from 0.1 A to 0.2 A increases ripple from 1 V to 2 V.

The assumed top remains 15.5706 V in this isolated comparison. Average falls to approximately 14.5706 V because half of the 2 V ripple is subtracted. Valley falls to approximately 13.5706 V because the entire ripple is subtracted. Peak, midpoint, and minimum therefore do not all respond in the same way to this particular model change — the top stays put while the valley falls twice as fast as the average. That asymmetry is exactly why the valley, not the average, is the number that matters for headroom.

## Distinguish constant-current and resistive loads

A constant-current assumption means the model holds load current fixed as voltage changes. A resistive load instead follows current equal to voltage divided by resistance, so its current changes during the ripple cycle — it draws more at the crest and less at the valley.

For example, a hypothetical resistance carrying 0.1 A at 15 V would be 150 Ω. At a different instantaneous voltage, the same resistance would not necessarily draw exactly 0.1 A: at 14.5706 V it would draw about 0.097 A, and at 15.5706 V about 0.104 A. Reusing one average-current number can still be a useful approximation in a limited study, but its meaning should remain visible — the "0.1 A load" is an average over the cycle, not a current that flows at every instant.

## Change capacitance and preserve its units

At the baseline current and frequency, increasing capacitance from 1,000 µF to 2,000 µF halves the charge-storage ripple from 1 V to 0.5 V. The estimated average becomes 15.3206 V and the valley 15.0706 V. The modelled available top remains unchanged, because capacitance affects the discharge between crests, not the crest itself.

Reducing effective capacitance to a hypothetical 800 µF instead gives 1.25 V ripple, an average near 14.9456 V, and a valley near 14.3206 V. This is an illustrative parameter change, not an assigned tolerance for an unspecified component. Capacitance is entered in microfarads and converted to farads for the equation. A unit mistake can dominate all of the subtle effects under discussion: entering 1,000 as farads instead of microfarads makes the calculated ripple a million times too small.

## Change frequency without double-counting the bridge

A full-wave bridge provides two charging opportunities per AC input period. The approximate discharge interval is therefore 1/(2f), where f is the input frequency. A change from 50 Hz to 60 Hz with other assumptions fixed reduces baseline ripple from 1 V to about 0.8333 V, and the valley rises from 14.5706 V to about 14.7373 V.

The charge-balance relation and doubled bridge ripple frequency are described in [TI TIDUB95, section 3.1](https://www.ti.com/lit/ug/tidub95/tidub95.pdf). Keep the convention clear: 100 Hz is the modelled ripple repetition for a 50 Hz input, not the value to enter into a field already labelled AC input frequency. Entering 100 Hz as the input frequency would apply the factor of two a second time and underestimate ripple by half.

## Recognise effects the input fields do not represent

The calculator does not include capacitor ESR, leakage, source resistance, charging conduction angle, diode dynamics, startup inrush, load transients, or a downstream regulator. Changing none of the visible inputs does not imply that these effects are absent from a real circuit — it only means the model cannot see them.

For instance, ESR can contribute a current-related voltage component in addition to charge-storage ripple. A regulator can respond to reservoir variation according to its own operating conditions and control behaviour. These mechanisms cannot be reconstructed from the displayed average alone, so a measurement that disagrees with the model is not necessarily a wrong measurement.

## Use the small-ripple guardrail honestly

The site rejects filtered estimates whose calculated ripple exceeds 20% of available peak. That is a chosen limit on the simplified approximation, not a manufacturer rating, a universal physical threshold, or a claim that every accepted result has a fixed error percentage. In the baseline, 1 V of ripple against a 15.5706 V top is about 6.4% — comfortably inside the guardrail — while doubling the load twice would push ripple to 4 V, about 26% of the top, and the calculator would refuse the case.

If an input change triggers rejection, the result is useful information about scope. Do not change an unrelated setting merely to make the warning disappear. Either evaluate a genuinely different scenario or use a more appropriate circuit model.

## Compare scenarios one change at a time

Create a baseline record, change one justified input, and compare top, average, valley, and ripple together. If several real conditions change simultaneously, list them rather than pretending one controlled sensitivity explains the whole observation.

For an independent check, derive the difference directly where possible. Doubling capacitance halves charge-storage ripple; adding 0.1 V to each of two assumed diode drops lowers the modelled top by 0.2 V. These relationships help catch data-entry errors before detailed interpretation — if doubling the capacitance does not halve the ripple in your result, something was entered wrong.

## Frequently asked questions

<details data-schema-faq>
<summary>Why does my DC output fall when the load increases?</summary>
<p>Because the reservoir capacitor discharges further between charging crests. Doubling a 0.1 A load to 0.2 A doubles ripple from 1 V to 2 V, and the valley falls from 14.5706 V to 13.5706 V.</p>
</details>

<details data-schema-faq>
<summary>Why does the same supply read differently on 50 Hz and 60 Hz mains?</summary>
<p>The bridge recharges twice per input cycle, so 60 Hz gives shorter discharge intervals than 50 Hz. Baseline ripple falls from 1 V to about 0.8333 V.</p>
</details>

<details data-schema-faq>
<summary>Can a calculator result be right and still disagree with a measurement?</summary>
<p>Yes. The model omits source resistance, ESR, diode dynamics and load transients, and it may use a different load condition than the measurement. Compare like conditions before concluding either is wrong.</p>
</details>
