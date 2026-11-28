---
title: "Single-Phase vs Three-Phase Rectifiers: Voltage and Ripple"
slug: single-phase-vs-three-phase-rectifiers
description: A single-phase full-wave bridge produces two pulses per AC cycle; a
  three-phase six-diode bridge produces six, giving more frequent pulses and
  lower ideal unfiltered ripple.
image: /images/blogs/single-phase-vs-three-phase-rectifiers.webp
imageAlt: Single-phase two-pulse and three-phase six-pulse rectifier outputs
  compared over two input cycles
author: AC to DC Converter editorial
pubDate: 2026-11-05
updatedDate: 2026-11-16
categories:
  - rectifier-basics
  - power-supply-concepts
tags:
  - three-phase rectifier
  - six-pulse bridge
  - line-to-line RMS
  - ripple frequency
seoTitle: "Single-Phase vs Three-Phase Rectifiers: Output & Ripple"
metaDescription: "Compare single-phase and three-phase rectifiers: diode count,
  average DC output and ripple frequency. See 2f vs 6f and the correct RMS input
  basis."
status: published
---

At 50 Hz input, a single-phase full-wave bridge repeats its output at 100 Hz, while a balanced three-phase six-pulse bridge repeats at 300 Hz. The three-phase waveform gives a filter three times as many charging opportunities per second, with shallower valleys between pulses. The voltage conventions differ too: the ideal unfiltered average of a single-phase bridge is about 0.9003 times the RMS voltage across its two AC terminals, while the ideal three-phase average is about 1.3505 times the **line-to-line RMS** voltage. Try the numbers in the [three-phase rectifier calculator](/three-phase-rectifier-calculator/), and use the [single-phase AC to DC calculator](/ac-to-dc-calculator/) only for its stated single-phase models, never for a three-phase DC bus.

The most expensive mistake here is made before any formula is used: mixing up line-to-line and phase-to-neutral voltage. Three-phase equipment may be specified either way, and confusing the two introduces a factor of √3 — about 1.732 — before the rectifier calculation has even started. This guide compares the circuits conceptually; it is not an installation or mains-wiring procedure.

## Define the supply before comparing the bridges

A balanced three-phase supply contains three sinusoidal phase voltages separated by 120 electrical degrees. In a balanced wye system, the line-to-line RMS voltage is √3 times the phase-to-neutral RMS voltage. Those are two measurements of the same supply, not alternative names for one number.

Write the quantity beside every input, for example "24 V RMS line-to-line." Do not assume that a transformer nameplate, a single-phase measurement, and a drive's input rating all describe the same terminals. Our [RMS, peak, and average guide](/blog/rms-peak-average-voltage/) explains the measurement conventions that still apply to each waveform, so record the supply in one sentence before touching a formula: "Balanced three-phase, 24 V RMS line-to-line, 50 Hz, six-diode bridge."

## Compare specific topologies, not broad labels

| Configuration | Typical diode count | Rectified pulse repetition | Essential distinction |
| --- | --- | --- | --- |
| Single-phase half-wave | One | f | Only one input half-cycle contributes |
| Single-phase full-wave bridge | Four | 2f | Two diodes conduct in each current path |
| Three-phase full-wave bridge | Six | 6f | Output follows successive line-to-line segments |

"Three-phase rectifier" can describe several arrangements, and the six-diode bridge discussed here is only one of them. A centre-tapped single-phase full-wave circuit is likewise a different topology from a four-diode bridge, with a different transformer convention. Identify the actual circuit before choosing a formula, because the pulse count — and therefore the ripple frequency and the average — follows the topology, not the label. The [half-wave/full-wave comparison](/blog/half-wave-vs-full-wave-rectifier/) covers the single-phase distinction in more detail.

![Single-phase two-pulse and three-phase six-pulse output waveforms](/images/education/rectifier-types.svg)

The pulse comparison describes rectification alone. A downstream filter or regulator changes the delivered waveform, and its effect cannot be inferred from diode count.

## How the six-diode bridge selects a voltage

In the ideal balanced bridge, the conducting upper diode connects the most positive phase to the positive DC terminal, and the conducting lower diode connects the most negative phase to the negative terminal. The load therefore sees the difference between those two phases: one of the instantaneous line-to-line voltages.

The selected pair changes every 60 electrical degrees, which is why the circuit is called six-pulse: six intervals of 60 degrees make one full input cycle. It does not mean the input has six phases — it has three, and the bridge takes the highest and lowest of them at any instant. In the ideal description, two diodes carry load current at a time. Real source inductance makes current transfer take a finite interval, so the handover between diode pairs overlaps. The [Virginia Tech rectifier-model thesis](https://vtechworks.lib.vt.edu/items/d1e3e79e-04f6-4168-bbc4-fa6840afefff) illustrates this commutation overlap and why ideal switching is an approximation.

## Ripple timing: 2f versus 6f

At 50 Hz, a single-phase full-wave bridge repeats its rectified output at 100 Hz, while a balanced six-pulse bridge repeats at 300 Hz. At 60 Hz the corresponding frequencies are 120 Hz and 360 Hz. The intervals between pulse peaks are about 10 ms and 3.33 ms in the 50 Hz examples — the three-phase bridge is topped up three times as often.

More frequent charging opportunities can reduce the storage interval a filter must bridge, which is the real practical advantage: a reservoir capacitor has only about 3.33 ms to discharge before the next pulse arrives, instead of about 10 ms. But ripple magnitude also depends on capacitance, load current, conduction interval, source impedance, and balance. A frequency advantage is not a universal "three times less ripple" guarantee. Pulse repetition — how often the output is refreshed — and voltage variation — how far the output falls between pulses — are different things; see [rectifier ripple frequency](/blog/rectifier-ripple-frequency/).

## Derive the ideal average using line-to-line RMS

For the conventional ideal six-pulse model — balanced sinusoidal input, negligible source inductance, no diode drop, and continuous conduction — the average DC output is:

**Vdc = (3√2/π) × VLL,RMS ≈ 1.35047 × VLL,RMS.**

One way to see where the factor comes from is to average six identical 60° segments. Each segment is a line-to-line cosine centred on its crest. Integrating its crest magnitude, √2 × VLL,RMS, over −π/6 to +π/6 and multiplying by 3/π gives the expression above. [MathWorks' official average-value rectifier documentation](https://www.mathworks.com/help/simscape-electrical/ref/averagevaluerectifierthreephase.html) explicitly uses line-to-line RMS and this same conversion ratio.

Work it through for a concrete 24 V RMS line-to-line source. The average is approximately 1.35047 × 24 ≈ 32.411 V. The line-to-line sine crest is √2 × 24 ≈ 33.941 V. The mean and the crest are different quantities even though both describe the same ideal source, and the gap between them — about 1.53 V — is the depth of the valleys in the unfiltered waveform. Compare with the single-phase case on its own basis: a 24 V RMS single-phase bridge averages about 0.9003 × 24 ≈ 21.6 V, with a crest of the same 33.941 V. Its valleys are far deeper because the output falls much further between its two pulses per cycle.

## A capacitor-input bus is not the same average model

A reservoir capacitor changes the picture. It can charge toward the available line-to-line crest and discharge between charging intervals, so at very light load its bus voltage can approach the crest — less conducting-path losses — rather than the 1.35047 average. Loaded operation requires the actual charging and discharge behaviour, not the unfiltered average.

Take a conceptual 400 V line-to-line input. The ideal six-pulse average is about 1.35047 × 400 ≈ 540.2 V, whereas the sinusoidal crest is about √2 × 400 ≈ 565.7 V. A lightly loaded capacitor-input bus sits closer to 565.7 V; a heavily loaded one sags toward and below 540.2 V, depending on capacitance, current, and source impedance. These figures demonstrate model selection; they are not safe component ratings. Do not insert 400 V into the site's single-phase filtered-bridge model to estimate an industrial DC bus — it assumes a single-phase input and a different charging pattern. The [capacitor calculation guide](/blog/smoothing-capacitor-calculation/) explains the narrower charge-balance assumptions it is built on.

## Diode losses, harmonics, and equipment stress

Two conducting devices still produce losses in the three-phase bridge. Forward voltage depends on current and temperature, so a fixed-drop estimate cannot establish heat-sink size or junction temperature. The [bridge diode-loss article](/blog/bridge-rectifier-diode-losses/) separates a voltage-drop approximation from thermal design: knowing the output loses roughly a volt or two tells you nothing about how hot the diodes run.

DC ripple and AC input-current distortion are also different problems. A relatively smooth DC bus does not prove sinusoidal mains current — a six-pulse bridge draws current in pulses, and its input current can be heavily distorted even while its DC output looks clean. [ABB's harmonics guide](https://library.e.abb.com/public/bc35ffb4386c4c039e3a8ec20cef89c5/Technical_guide_No_6_3AFE64292714_RevF_EN.pdf) discusses six-pulse drive front ends, inductance, and multi-pulse alternatives. Harmonic compliance requires a system assessment; the output-voltage multiplier cannot predict it.

## Keep the voltage comparison separate from power

Neither the 0.9003 single-phase average factor nor the 1.35047 three-phase factor is an efficiency. Both relate particular voltage quantities under different circuit assumptions. Efficiency instead compares real output power with real input power at the same operating point, and it needs measured or modelled power on both sides.

RMS input current alone is insufficient unless the input waveform and power factor are also accounted for, because a distorted current waveform can carry a large RMS value while delivering little useful power. Likewise, multiplying an average DC voltage by an arbitrary current limit does not establish transformer capacity. A useful comparison records source ratings, load demand, thermal limits, and input-current behaviour separately from the average-voltage result. Otherwise a correct voltage calculation can support an incorrect equipment conclusion.

## Controlled rectifiers and industrial applications

Replacing diodes with controlled devices such as silicon-controlled rectifiers adds firing control: the bridge only starts conducting partway through each segment, so the average output depends on firing timing as well as on load and conduction assumptions. A diode-bridge result cannot simply be relabelled as an SCR result, and the 1.35047 factor does not apply once the firing angle moves away from zero.

Industrial drives often rectify three-phase AC into a DC link and then use an inverter stage to supply a motor at variable frequency. Other equipment uses active front ends or additional DC-DC conversion after the rectifier. Finding a rectifier inside a product therefore does not mean its final output is unregulated DC. This site's calculator intentionally does not calculate SCR firing behaviour, drive performance, commutation overlap, or three-phase equipment ratings.

## Frequently asked questions

<details data-schema-faq>
<summary>Does a three-phase bridge need a neutral?</summary>
<p>The conventional six-diode bridge uses three line terminals and develops its output from line-to-line differences, so it needs no neutral for rectification. That does not specify protective earthing, isolation, protection, or the correct connection of any particular product. Follow its documented supply requirements.</p>
</details>

<details data-schema-faq>
<summary>Can a larger capacitor replace three-phase input?</summary>
<p>No. Capacitance stores charge; it does not create extra supply phases or change a two-pulse topology into six-pulse rectification. It can also increase charging-current stress. <a href="https://www.hammfg.com/electronics/transformers/rectifier">Hammond's rectifier guide</a> distinguishes filter configurations and their current implications.</p>
</details>

<details data-schema-faq>
<summary>Which calculator should I use here?</summary>
<p>Use the <a href="/ac-to-dc-calculator/">AC to DC calculator</a> only for its stated single-phase models. For the three-phase case, use the <a href="/three-phase-rectifier-calculator/">three-phase rectifier calculator</a>. Start any comparison by recording topology, input measurement convention, filtering, and the output quantity required.</p>
</details>
