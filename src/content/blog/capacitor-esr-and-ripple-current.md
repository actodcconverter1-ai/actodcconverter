---
title: "Capacitor ESR and ripple current: two different limits"
slug: capacitor-esr-and-ripple-current
description: Separate charge-storage ripple from resistive voltage changes and
  ripple-current heating.
image: /images/blogs/capacitor-esr-and-ripple-current.webp
imageAlt: Equivalent capacitor and series resistance beside separate
  voltage-ripple and heating relationships
author: AC to DC Converter editorial
pubDate: 2026-11-03
categories:
  - capacitor-filtering
  - component-behavior
tags:
  - ESR
  - ripple current
  - capacitor heating
seoTitle: "Capacitor ESR vs Ripple Current: Voltage, Heat & Limits"
metaDescription: Separate capacitor voltage ripple, ESR loss and RMS
  ripple-current ratings. Use heating examples to understand what a simple
  rectifier model can estimate.
status: published
---

A capacitor's value in microfarads tells you how much its voltage moves when charge is removed. It does not tell you how much it heats up, and it does not tell you how much ripple current it can survive. Those are separate questions, answered by two separate quantities: equivalent series resistance, or ESR, and the ripple-current rating. Charge storage sets the voltage ripple. ESR turns current into resistive voltage and heat. The ripple-current rating states what alternating current the part is allowed to carry under stated conditions. This guide keeps the three apart, with worked numbers for each. Use the [AC to DC calculator](/ac-to-dc-calculator/) for the charge-storage ripple estimate, and treat everything beyond that estimate as a question the calculator was never designed to answer.

 

## Start with an ideal capacitor

The ideal capacitor relation is i equals C times dv/dt: current is capacitance multiplied by the rate of voltage change. If current is approximately constant over a discharge interval, voltage changes linearly with slope I/C. Multiplying that slope by the interval gives ΔV equals IΔt/C. More current removes more charge, a longer interval allows a larger decline, and more capacitance produces a smaller voltage change for the same lost charge. In a full-wave bridge reservoir model, using the crest-to-crest interval 1/(2f) gives the familiar estimate ΔVpp of approximately I/(2fC). This is a charge-storage voltage swing. It would exist even if the capacitor's ESR were zero, because the load removes stored charge between charging crests. For a hypothetical 0.1 A load, 50 Hz input, and 1,000 µF, this part of the ripple is 1 V peak-to-peak: 0.1 divided by (2 × 50 × 0.001) equals 1 V. Those require additional information that the capacitance value and the load current do not contain.

## Add an equivalent series resistance

A simple capacitor loss model places a resistance in series with the ideal capacitance. If instantaneous current through that resistance is i, its instantaneous voltage contribution is i × ESR. This term responds to current at each instant, whereas the ideal capacitor voltage responds to accumulated charge over time. The two terms therefore behave differently across a cycle: one follows the current waveform, the other follows its integral. For an illustrative ESR of 0.1 Ω, a 0.1 A current would produce a 0.01 V resistive contribution. A hypothetical 1 A current at another instant would produce 0.1 V using the same fixed-resistance model. These examples are arithmetic demonstrations, not typical values assigned to an unspecified capacitor. 

## Understand why current is not a steady load number

Between source crests, the reservoir capacitor can deliver current to the load. During charging intervals, the source replaces the charge removed earlier while also serving the load. The capacitor's own current is the difference between the current entering its node and the load current, so it is positive while charging and negative while discharging. It is never simply "the load current" in either direction. In a repeating steady state, the capacitor cannot accumulate charge indefinitely. Its net charge change over a complete cycle must be zero. That does not mean its current is zero at every instant. Positive charging current and negative discharging current can balance in area while producing substantial alternating current. This distinction explains why entering DC load current into a ripple formula is not the same as calculating capacitor RMS ripple current. 

## Derive the resistive heating relationship

For an ideal resistance R, instantaneous dissipation is i squared times R. Averaging over a period gives P equals R times the mean of i squared. Since RMS current is the square root of the mean of i squared, the same expression becomes P equals Irms squared times R. Using ESR as a simplified effective resistance gives the familiar illustrative loss relationship P of approximately Iripple,rms squared × ESR. The mathematical consequence is clear and worth pausing over: doubling RMS current while holding resistance fixed multiplies this modelled dissipation by four. That is very different from the linear dependence of an instantaneous resistive voltage on current, where doubling the current only doubles the voltage. Confusing the two relationships can hide why current waveform details matter so much to heating. 

## Compare two waveforms with equal average charge

Consider a deliberately simplified pulse example. A 1 A current flowing for one tenth of a cycle and zero for the remainder has an average of 0.1 A, because 1 A times one tenth equals 0.1 A. Its RMS value is the square root of (1 squared × 0.1), approximately 0.316 A. A continuous 0.1 A current has the same 0.1 A average but an RMS value of 0.1 A. Through the same resistance, the first waveform's mean squared current is ten times larger, because 0.316 squared is 0.1 while 0.1 squared is 0.01. The same charge per cycle, the same average current, and ten times the resistive heating. The practical lesson is to ask which current convention a specification or equation requires. "Current" without an average, RMS, peak, or waveform description is often incomplete information in a rectifier-filter discussion.

## Read ratings with their stated conditions

[TDK's aluminum electrolytic capacitor technical information](https://www.tdk-electronics.tdk.com/download/185386/5f33d2619fa73419e2a4af562122e90c/pdf-generaltechnicalinformation.pdf) discusses frequency and temperature dependence of ripple-current capability and the role of heating in useful life. A data-sheet ripple-current number belongs to its specified conditions rather than acting as a universal limit independent of context. Likewise, a quoted ESR should not automatically be assumed constant for every frequency and temperature. Actual device documentation provides the relevant definitions, test frequencies, correction factors, and operating boundaries for that series. A microfarad value, a voltage marking, and one headline ripple-current number do not alone describe every aspect of the intended operating condition.

## Separate temperature rise from power dissipation

Even a credible estimate of internal loss in watts is not yet a temperature calculation. Temperature depends on how heat is transferred to the surroundings, the ambient environment, construction, mounting, and operating history. For example, an illustrative 0.5 A RMS current and 0.08 Ω fixed ESR give 0.02 W in the loss model, because 0.5 squared is 0.25 and 0.25 times 0.08 is 0.02. That arithmetic is straightforward. It does not tell you an internal temperature rise without a suitable thermal model and justified parameters. 

## Avoid mixing reservoir and regulator capacitors

A reservoir capacitor after a bridge and a capacitor at a regulator output may have different roles, and the same part can behave differently in each place. The regulator capacitor may participate in a feedback system, so its properties can affect behaviour beyond the simple charge-storage picture used here. [Analog Devices' explanation of LDO bypass-capacitor choices](https://www.analog.com/en/resources/analog-dialogue/articles/why-bypass-capacitor-choice-matters.html) discusses how output capacitance and ESR can relate to regulator stability and transient response. That is a separate analysis from estimating bridge reservoir ripple, with its own data and its own failure modes. Consequently, a broad instruction such as "always use the lowest ESR" skips the circuit-specific question. The relevant specifications must match the actual device and location. A calculator designed around an ideal reservoir capacitor should not imply that it has also verified a downstream regulator's capacitor requirements, because it has not seen the regulator at all.

## Know what the site's ripple output excludes

The [AC to DC calculator](/ac-to-dc-calculator/) reports the charge-balance estimate I/(2fC) for its filtered bridge mode. It does not ask for ESR and does not calculate capacitor RMS current. Its output therefore should be read as approximate charge-storage ripple under the stated assumptions, and nothing more. The calculator also rejects ripple above 20% of available peak as a chosen guardrail for its small-ripple model. Passing that check does not establish acceptable heating, life, voltage rating, or transient performance. Those topics are outside the model even when the displayed ripple is small. 

## Build a clear component-analysis record

Record capacitance and its relevant tolerance, the voltage-ripple convention, the assumed or modelled capacitor-current waveform, the RMS calculation, and the ESR conditions used for loss estimation. Keep manufacturer operating limits and thermal assumptions in separate fields rather than burying them in one result. For an educational comparison, explicitly mark hypothetical numbers as hypothetical. For an actual component assessment, use the correct series documentation and operating conditions. The distinction prevents an illustrative example from being mistaken for a component recommendation. The central habit is simple: stored charge explains one part of voltage ripple; series loss explains another part and contributes heating; a ripple-current specification describes permitted operation under stated conditions. Each contributes useful information, but none is a substitute for the others.

## Ask a more precise question when comparing capacitors

If two hypothetical capacitors have the same nominal capacitance but different ESR, the ideal charge-balance model predicts the same storage-related discharge swing when all other assumptions are fixed. The resistive contribution and modelled losses can differ. This does not make either component universally preferable, because actual suitability also depends on operating limits and the circuit's behaviour. Conversely, two components with the same quoted ESR at one test frequency need not have the same capacitance or the same data over every relevant condition. Treating one shared number as a complete equivalence discards information that may matter to the application. A useful comparison table therefore has separate columns for capacitance, ESR definition and conditions, ripple-current rating and conditions, voltage limits, and the evidence supporting thermal assessment. 

## Frequently asked questions

<details data-schema-faq>
<summary>Does a bigger capacitor always reduce ripple?</summary>
<p>It reduces the charge-storage part: doubling capacitance from 1,000 µF to 2,000 µF halves the 1 V example ripple to 0.5 V. It does not change the ESR contribution, which depends on current and resistance, not capacitance.</p>
</details>

<details data-schema-faq>
<summary>Why does ripple current matter if the ripple voltage is small?</summary>
<p>Because heating depends on RMS current squared, not on voltage ripple. A 1 A pulse for one tenth of a cycle averages 0.1 A but has an RMS of about 0.316 A, giving ten times the resistive heating of a steady 0.1 A.</p>
</details>

<details data-schema-faq>
<summary>Does the AC to DC calculator check capacitor heating?</summary>
<p>No. It reports the charge-balance estimate I/(2fC) and rejects ripple above 20% of peak. It does not ask for ESR and does not calculate RMS ripple current or temperature.</p>
</details>
