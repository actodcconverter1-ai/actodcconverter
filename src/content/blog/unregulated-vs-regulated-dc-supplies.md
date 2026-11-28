---
title: 'Unregulated vs regulated DC supplies: where the rectifier model ends'
slug: unregulated-vs-regulated-dc-supplies
description: 'Understand why a rectifier estimate is not a prediction of an adapter or regulated output.'
image: /images/blogs/unregulated-vs-regulated-dc-supplies.webp
imageAlt: 'Block diagram separating an unregulated rectifier reservoir from a downstream regulated output'
author: AC to DC Converter editorial
pubDate: 2026-11-03
categories: [power-supply-concepts, rectifier-basics]
tags: [regulated DC, unregulated supply, dropout]
seoTitle: 'Unregulated vs Regulated DC Supply Voltage Explained'
metaDescription: 'Learn why rectifier average, capacitor valley, regulated output, dropout, and ripple rejection are different quantities in AC to DC power supplies.'
status: published
---

An AC to DC rectifier estimate describes selected behaviour of a defined rectifier circuit. It does not automatically predict the output printed on an AC adapter. A regulated supply contains additional circuitry intended to control its output, so the relationship between its input and output differs from the simple bridge-and-capacitor model.

The most useful distinction is the location of the quantity being discussed. A reservoir capacitor may carry an unregulated voltage with repeating ripple. A downstream regulator may produce a different nominal level and a different ripple waveform. Both can exist in the same supply, but their voltages should not be given the same label. The [AC to DC calculator](/ac-to-dc-calculator/) concerns the rectifier stage only: its filtered mode estimates the reservoir voltage before a regulator, and its result should never be relabelled as the guaranteed output of a regulated adapter.

## Rectification and regulation do different jobs

Rectification directs current so an alternating input can produce an output of one polarity. Filtering stores and releases energy to change the waveform between rectified crests. Regulation adds a control function intended to maintain an output within its operating conditions.

These functions can be arranged in different ways. A simple educational diagram might show transformer, bridge, reservoir capacitor, regulator, and load. An actual switch-mode adapter can have a more involved architecture. The calculator concerns selected rectifier models. It does not contain a regulator control model or a switch-mode conversion model, and its result should not be relabelled as the guaranteed output of either.

## Understand an unregulated reservoir voltage

In the simplified capacitor-filtered bridge model, the capacitor recharges toward the sine peak minus two fixed diode drops. A load then removes charge between charging opportunities. With approximately constant current and linear discharge, ripple is estimated from I/(2fC).

At 12 V sinusoidal RMS, 50 Hz, 0.1 A, 1,000 µF, and 0.7 V per conducting diode, the available top is about 15.5706 V. Estimated peak-to-peak ripple is 1 V, giving a valley of 14.5706 V and a midpoint average of 15.0706 V.

These numbers refer to the modelled reservoir node. They are not a promise that a nominally "12 V" adapter will produce 15.0706 V, because an adapter's label, regulation circuitry, source impedance, load conditions, and operating specifications must be understood separately.

## Average voltage does not describe the lowest input

The midpoint average is useful for summarising a small, approximately linear ripple, but it hides the minimum level during the cycle. A downstream circuit can behave differently at the valley than it does at the average, and the valley is where a regulator most often gets into trouble.

For the example above, a statement that the reservoir is "about 15.1 V DC" leaves out the estimated fall to 14.5706 V. If the next stage needs headroom above its desired output, the valley becomes an important part of the analysis. The average alone cannot show whether headroom is maintained throughout the cycle. See [RMS, peak, and average voltage](/blog/rms-peak-average-voltage/) for the waveform definitions.

## A linear regulator needs operating headroom

Dropout describes the minimum input-to-output voltage difference needed for a linear regulator to maintain its specified regulating behaviour under stated conditions. [TI's LDO dropout explanation](https://www.ti.com/document-viewer/lit/html/ssztac2) discusses this distinction and the behaviour when the input falls below the required level: the regulator stops regulating and its output follows the input down.

For a hypothetical illustration, suppose a downstream stage required its input to remain 0.5 V above a desired 12 V output. The minimum input condition would then be 12.5 V under that deliberately assumed requirement. Comparing that value with a modelled reservoir valley is more relevant than comparing it only with the average. In the worked example the valley is 14.5706 V, comfortably above 12.5 V — but if the load doubled, the valley would fall to 13.5706 V, and if it doubled again to 0.4 A, ripple would reach 4 V and the valley would fall to about 11.5706 V, below the 12.5 V minimum. The average would still look healthy long after the valley had crossed it.

## Regulation is not the same as perfect ripple removal

A regulated output can still contain ripple and noise. Power supply rejection ratio, or PSRR, describes how an input disturbance is attenuated to the output under specified conditions. It is not a universal promise that all input ripple disappears, and a regulator with poor PSRR at the ripple frequency can pass a surprising amount of it through.

[TI's discussion of power-supply ripple rejection](https://www.ti.com/lit/an/slyt202/slyt202.pdf) explains PSRR as a frequency-dependent input-to-output ripple relationship. This means a value quoted at one frequency and operating condition should not automatically be applied to every other case.

For a purely mathematical example, 40 dB of voltage-ripple rejection corresponds to an amplitude ratio of 100 because 20 log₁₀(100) = 40. If that rejection genuinely applied to a particular 1 V input-ripple component, the corresponding output component would be 0.01 V.

## Separate ripple rejection from generated noise

Input ripple passing through a regulator is not the only possible output disturbance. A regulator can also contribute noise of its own, and a load can introduce changes that the control system responds to over time. The output you measure is the sum of what got through and what was generated inside.

[Analog Devices' AN-1120](https://www.analog.com/en/resources/app-notes/an-1120.html) distinguishes intrinsic and extrinsic noise sources in LDO regulators. That distinction is useful when reading measurements: an output-noise specification and a PSRR curve describe different aspects of behaviour, and a supply can have excellent rejection yet a noisy output, or a quiet output that still passes input ripple.

## A switch-mode supply requires its own model

A switch-mode regulator controls energy transfer using switching action and associated circuitry. Its output is not generally found by subtracting a fixed voltage from a bridge's reservoir level. Different topologies and control conditions create different relationships, and the reservoir voltage may be only loosely related to the final output.

[Analog Devices' AN-140](https://www.analog.com/en/resources/app-notes/an-140.html) introduces linear and switching-regulator concepts and highlights the role of the control loop. The important point here is architectural: regulation involves more than the passive rectifier relationships implemented on this site. A switch-mode adapter may hold its output steady while its internal reservoir swings over a wide range — that is the point of the control loop.

## Load changes have more than one consequence

In the site's constant-current approximation, increasing load current increases estimated reservoir ripple in direct proportion. It also lowers the midpoint average and valley while leaving the assumed available top unchanged. Those are consequences of the chosen simplified equations: with 12 V RMS, 50 Hz, 1,000 µF, doubling the load from 0.1 A to 0.2 A doubles ripple from 1 V to 2 V, drops the average from 15.0706 V to 14.5706 V, and drops the valley from 14.5706 V to 13.5706 V.

A regulator may maintain its output over some range and cease doing so outside the conditions for which it is specified — so the regulated rail can look perfectly steady while the reservoir falls, and then collapse suddenly once headroom runs out. Distinguish the nodes and use a model appropriate to each stage.

## Read an adapter description carefully

A meaningful adapter assessment uses its documented output convention, voltage and current specifications, operating range, and applicable conditions. A nominal label alone cannot explain every transient, load, ripple, or temperature behaviour. "12 V, 2 A" tells you the intended output and a current limit; it does not tell you the ripple, the regulation accuracy, or what happens at 3 A.

Likewise, "regulated" is not a numerical specification by itself. It identifies a function, but a useful engineering statement needs limits and conditions. "Unregulated" does not mean a value can never be estimated; it means the voltage is not being held by the same kind of control function considered here, so it will move with line and load.

## Use the calculator at the correct boundary

The calculator is appropriate for comparing its defined rectifier models and understanding how the filtered estimate depends on RMS input, assumed diode drop, constant load current, frequency, and capacitance. It deliberately leaves regulation and equipment qualification outside that boundary.

Record a result as "estimated unregulated reservoir average, with estimated peak and valley" when that is what was calculated. If a downstream regulator is involved, assess it separately with the relevant manufacturer data and operating conditions. Do not silently rename the reservoir estimate as regulated output — that single renaming is the error this whole guide exists to prevent.

## Keep a two-stage calculation readable

When a study includes both a reservoir and a regulator, record them as separate stages. The reservoir section can contain its assumed RMS source, diode drops, current, capacitance, average, and valley. The regulator section can then contain its intended output, relevant operating conditions, justified headroom requirement, and the manufacturer evidence used for any additional assessment.

This organisation prevents an output target from being accidentally substituted for an input measurement. It also makes uncertainty visible: a reservoir average may be estimated while a regulator's transient response remains unassessed. Unknown information should remain marked unknown instead of being filled with a familiar but unsupported default.

## Frequently asked questions

<details data-schema-faq>
<summary>Why does my 12 V adapter not measure 15 V like the rectifier calculation?</summary>
<p>Because the calculation estimates the unregulated reservoir voltage before any regulator, while the adapter label describes its regulated output. The two are different nodes in the same supply.</p>
</details>

<details data-schema-faq>
<summary>What is dropout in a linear regulator?</summary>
<p>The minimum input-to-output voltage difference needed for the regulator to maintain its specified behaviour. If the reservoir valley falls below the output plus dropout, the regulator stops regulating.</p>
</details>

<details data-schema-faq>
<summary>Does a regulator remove all ripple?</summary>
<p>No. A regulator attenuates input ripple according to its PSRR, which is frequency-dependent, and it can also add noise of its own. The regulated output can still contain ripple.</p>
</details>
