---
title: "Full-Wave Bridge Rectifier: Circuit, Working and DC Output"
slug: full-wave-bridge-rectifier-explained
description: A full-wave bridge rectifier uses four diodes to turn both AC
  half-cycles into pulsating DC. Two diodes conduct at a time; a capacitor can
  smooth the output.
image: /images/blogs/full-wave-bridge-rectifier-explained.webp
imageAlt: A signed sine waveform becoming positive full-wave pulses, with
  optional capacitor filtering shown as a separate stage
author: AC to DC Converter editorial
pubDate: 2026-11-03
updatedDate: 2026-11-17
categories:
  - rectifier-basics
tags:
  - bridge rectifier
  - full-wave
  - filtering
seoTitle: "Full-Wave Bridge Rectifier: Working, Circuit & Formulas"
metaDescription: "12 V RMS gives a 10.80 V full-wave average, 16.97 V peak and 100 Hz ripple. Trace the 4-diode bridge paths and the filtered 15.07 V estimate."
status: published
---

Feed a bridge rectifier 12 V RMS at 50 Hz and the ideal unfiltered answer is three numbers, not one: an average of about 10.80 V, a peak of about 16.97 V, and ripple repeating at 100 Hz. Add a smoothing capacitor — 1,000 µF, a 0.1 A load, 0.7 V per diode — and the picture changes completely: the estimated average rises to about 15.07 V, with only about 1 V of ripple. Both answers are correct — they describe two different waveforms — so this guide keeps the two models apart throughout. Run the numbers yourself with the [AC to DC calculator](/ac-to-dc-calculator/), which offers the unfiltered calculation and a separate filtered-output mode.


## What the output waveform actually looks like

Picture the input as v = Vm sin θ, a sine wave swinging positive, then negative, then positive again. The bridge takes the absolute value of that wave, Vm|sin θ|. Every negative hump is folded upward, so the output becomes a train of identical positive half-sines, one after another, with no gaps in polarity — only brief moments at zero between humps.

Notice what does not change: the peak stays Vm. Rectification rearranges polarity; it does not amplify the wave. Between crests the unfiltered output falls to zero, so it is pulsating DC, not a flat voltage.

The [Hammond Manufacturing rectifier guide](https://www.hammfg.com/electronics/transformers/rectifier) treats resistive, capacitor-input, and choke-input loading as different cases, with diode losses outside its simplified factors. Pick the loading case first; only then pick the formula.

## Why only two diodes conduct at a time

![Four-diode bridge with AC terminals A and B, positive and negative DC nodes, and a resistive load](/images/education/bridge-rectifier.svg)

*Original educational schematic. D1/D4 and D2/D3 are alternate conducting pairs; this is not a mains-wiring or component-selection plan.*

Trace conventional current through the diagram. While terminal A is positive relative to B, current flows A → D1 → positive output → load → negative output → D4 → B. When the input reverses and B goes positive, the path becomes B → D2 → positive output → load → negative output → D3 → A. The source polarity flips; the load current does not.

So although the bridge holds four diodes, each conducting path contains exactly two. That is why the fixed-drop approximation subtracts two forward drops, not four: Vtop ≈ √2 Vrms − 2Vf. With Vf set to 0.7 V, the assumed pair costs 1.4 V. Near the zero crossing the source may not even overcome those two drops, and with a capacitor present, charging also depends on how far the capacitor voltage has fallen — the arrows show possible paths, not a promise of continuous conduction.


## Deriving the ideal average step by step

The average of Vm|sin θ| over a full cycle is the area under the waveform divided by 2π. Each positive half-sine contributes an area of 2Vm, and there are two of them per cycle, so the total area is 4Vm and the mean is 2Vm/π.

For a sine wave, Vm = √2 Vrms, so substituting gives Vavg = 2√2 Vrms/π, approximately 0.9003 × Vrms. With 12 V RMS input, the ideal average is about 10.8038 V, the peak is about 16.9706 V, and the valley is zero. Its conditions do heavy work: zero diode drop, no smoothing capacitor, resistive load. Change any of those and this average no longer describes your circuit. The [full-wave calculator](/full-wave-rectifier-calculator/) labels its result as an ideal waveform average precisely so the meaning stays visible.

## Average, RMS, and peak are three different answers

Here is a fact that trips up even careful readers: full-wave rectification flips signs but leaves squared values untouched, so the ideal output RMS equals the input RMS. For the 12 V RMS example, output RMS is 12 V, average is about 10.8038 V, and peak is about 16.9706 V. None of these contradicts the others. RMS answers a mean-square question, average answers a mean question, and peak answers a largest-instant question.

The practical consequence is about labelling. A bare "10.8 V" in a worksheet hides whether it is an average, an RMS value, or a peak — and each would feed a different next calculation. Always record the convention and whether the waveform is filtered.

## Why ripple repeats at twice the input frequency

One full sine cycle contains one positive crest and one negative crest. The bridge folds both upward, so the output pattern repeats every half input cycle: ripple repetition frequency is 2f. At 50 Hz input the crests sit 10 ms apart and ripple repeats at 100 Hz; at 60 Hz the spacing is about 8.333 ms and repetition is 120 Hz. Frequency here describes pulse timing, not voltage size — a 100 Hz ripple can be large or small depending on the filter.

Adding a capacitor does not remove the two charging opportunities per cycle; it changes what happens between them. The [ripple-frequency guide](/blog/rectifier-ripple-frequency/) keeps this timing relationship separate from peak-to-peak ripple size.

## What a smoothing capacitor actually changes

With a capacitor across the output and a load drawing current, the output can stay above the falling rectified input for part of each interval. The capacitor supplies charge while the source is below it, then recharges near the next crest. Under the small-ripple conditions assumed here, the output no longer dives to zero between humps.

For a simplified constant-current load, the charge lost between crests is approximately I/(2f), and dividing by capacitance gives ripple ΔVpp ≈ I/(2fC). Treating that discharge as roughly linear gives Vavg ≈ Vtop − ΔVpp/2 and Vvalley ≈ Vtop − ΔVpp. This is a second waveform model, not a correction pasted onto the ideal average. Its mean can sit much closer to the crest because the capacitor supports the output between crests. The [capacitor-ripple article](/blog/capacitor-ripple-explained/) derives the charge relationship.

## The two models side by side, same input

Take 12 V RMS at 50 Hz. Ideal unfiltered full-wave gives an average of about 10.8038 V, a peak of 16.9706 V, a valley of zero, ripple repetition of 100 Hz, and a peak-to-peak variation of the full 16.9706 V from zero to crest.

Now specify the filtered bridge: 0.7 V per diode, 0.1 A constant load, 1,000 µF. The available top is about 15.5706 V. Ripple is 0.1/(100 × 0.001) = 1 V peak-to-peak. The estimated average is about 15.0706 V and the estimated valley is 14.5706 V.

| Quantity at 12 V RMS, 50 Hz | Ideal bridge, no capacitor | Bridge plus 1,000 µF at 0.1 A, Vf = 0.7 V |
|---|---|---|
| Mean | 10.8038 V | Approximately 15.0706 V |
| Crest | 16.9706 V | Approximately 15.5706 V |
| Valley | 0 V | Approximately 14.5706 V |
| Variation, peak-to-peak | 16.9706 V | Approximately 1 V |
| Interpretation | Pulsating complete-cycle average | Unregulated small-ripple current-load estimate |

The filtered mean is higher because the waveform is different, not because the bridge created energy.

## When the simplified estimate is not enough

The filtered model assumes a sinusoidal source, fixed diode drops, roughly constant load current, and small, roughly linear ripple. It leaves out source impedance, transformer regulation, diode dynamics, capacitor ESR and tolerance, inrush current, and regulator behaviour. Any of these can matter when a faithful waveform prediction is needed.

The calculator refuses filtered estimates above a 20% ripple-to-top ratio. That is an application guardrail, not a manufacturer rating or an accuracy certificate: an accepted result can still differ from a real circuit because the chosen inputs do not capture every physical effect. The model also cannot derive available output current from input voltage, or settle transformer capability, thermal limits, or component suitability.

## Recording a result so it can be checked

A reproducible bridge calculation lists the input RMS voltage at the rectifier terminals, the input frequency, whether filtering is included, the output quantity, and every active model setting. For filtered mode, add per-diode drop, assumed load current, capacitance, estimated ripple, and estimated valley next to the average.

When two results disagree, compare those definitions before re-doing arithmetic: one may be an ideal average, the other a capacitor crest; one may use primary voltage, the other secondary. Each gap dwarfs rounding.

## Three topologies, no mixed conventions

A [half-wave rectifier](/half-wave-rectifier-calculator/) uses one input half-cycle and offers one charging opportunity per cycle, so the same constant-current ripple approximation uses half the recharge frequency of a bridge. The [half-wave versus full-wave guide](/blog/half-wave-vs-full-wave-rectifier/) weighs that timing benefit against the circuit differences.

A centre-tapped full-wave circuit also uses both half-cycles, but its diode path and voltage convention differ: specify RMS from one winding end to the centre tap, never copy end-to-end secondary RMS into a per-half field.

## Frequently asked questions

<details data-schema-faq>
<summary>Why is the filtered average (15.07 V) higher than the ideal average (10.80 V)?</summary>
<p>They describe different waveforms. The ideal average is the mean of pulsating half-sines that fall to zero; the filtered average is the mean of a capacitor-supported waveform that stays near the crest.</p>
</details>

<details data-schema-faq>
<summary>How many diode drops does a bridge lose?</summary>
<p>Two per conducting path, not four. At any moment only two of the four diodes conduct, so the fixed-drop model subtracts 2Vf — 1.4 V when Vf is 0.7 V per diode.</p>
</details>

<details data-schema-faq>
<summary>What ripple frequency should I expect from a bridge?</summary>
<p>Twice the input frequency: 100 Hz from a 50 Hz supply and 120 Hz from a 60 Hz supply. The ripple voltage size depends on load, capacitance, and frequency through ΔVpp ≈ I/(2fC).</p>
</details>
