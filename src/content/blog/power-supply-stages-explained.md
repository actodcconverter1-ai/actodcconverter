---
title: "AC to DC Power Supply Stages: From AC Input to DC Output"
slug: power-supply-stages-explained
description: Follow AC input through conversion, rectification, filtering and
  regulation, and see why isolation depends on the complete supply architecture.
image: /images/blogs/power-supply-stages-explained.webp
imageAlt: Two AC to DC conversion paths showing the different positions of the
  isolation transformer
author: AC to DC Converter editorial
pubDate: 2026-11-05
categories:
  - power-supply-concepts
tags:
  - AC to DC
  - isolation
  - power supply stages
  - rectification
seoTitle: "AC to DC Power Supply: 5 Stages & Block Diagram"
metaDescription: "Follow the five stages of a linear AC to DC supply —
  transformation, rectification, smoothing, regulation, load — and see why
  the order matters."
status: published
updatedDate: 2026-11-17
---

A conventional linear AC-to-DC supply turns mains AC into regulated DC in five stages — transformation, rectification, smoothing, regulation, then the load — while an isolated switching supply rectifies the mains first and switches energy through a high-frequency transformer. The worked example in this guide makes the difference concrete: a modelled 12 V RMS secondary, a bridge with 0.7 V per conducting diode, a 0.1 A load and a 1,000 µF capacitor give an unregulated average of 15.07 V and a valley of 14.57 V before any regulator acts. To run the numbers for the rectifier stage yourself, use the [AC to DC calculator](/ac-to-dc-calculator/).

There is no single component order that describes every supply, and that is the first thing to get straight. A conventional low-frequency transformer supply reduces and isolates the AC before rectification. An isolated offline switching supply generally rectifies the incoming AC first, then transfers switched energy through a high-frequency transformer.

## AC input to DC output: the block diagram

![Conventional and switching conversion stages, with their isolation boundaries](/images/education/conversion-stages.svg)

*The isolation transformer appears before low-voltage rectification in the conventional path and within the switching conversion stage in the isolated offline path.*

A useful block diagram identifies what enters and leaves each stage. A sine wave entering a diode bridge becomes a rectified waveform. A reservoir capacitor changes that waveform into a varying DC level. A regulator controls a later output within its operating conditions. Protection functions act alongside this signal path; they are not evidence that an exposed circuit is safe to touch.

## Stage 1: define the AC input range and frequency

Every supply design starts with the input specification: voltage range, frequency, phase configuration, and the environment in which the supply operates. A nominal AC voltage is normally an RMS value. It does not describe the instantaneous crest, and a nominal value is no guarantee that the input never changes. Mains voltage varies with place, time of day, and loading on the network, so a supply that only works at exactly its nominal input is a supply that fails in the field.

For a sine wave, peak voltage is the RMS value multiplied by the square root of two. That relationship describes the waveform, not the desired DC output. A regulated 12 V supply can accept a much higher AC input because additional conversion stages intervene between the input terminals and the load. Conversely, a transformer secondary marked 12 V AC does not automatically become regulated 12 V DC after a bridge — the peak is higher than 12 V, the diodes take their share, the capacitor ripple takes its share, and the regulator needs headroom on top.

Use the voltage at the actual rectifier input when making a [rectifier calculation](/ac-to-dc-calculator/). A mains label, a transformer primary rating, and a loaded secondary measurement are three different quantities.

## Stage 2A: the conventional transformer path

In the conventional arrangement, a transformer operating at the line frequency provides the required voltage relationship and, when it has appropriately separated windings and construction, galvanic isolation. Its secondary then feeds a rectifier. ROHM's [transformer-system explanation](https://techweb.rohm.com/product/power-ic/acdc/6/) describes this sequence and the subsequent need for rectification and stabilization: the transformer alone produces AC, and AC is not yet a DC supply.

The ideal turns relationship is Vs/Vp = Ns/Np. Real winding resistance, regulation, losses, and loading all affect the secondary voltage, so a turns ratio supplies a starting relationship rather than a complete prediction of the loaded DC rail.

## Stage 2B: the isolated switching path

An offline switching supply commonly rectifies and smooths the incoming AC on its primary side, before any transformer is involved. A controlled switching device then applies high-frequency pulses to a magnetic component. In an isolated flyback implementation, energy is transferred through coupled windings and rectified on the secondary side before output filtering. ROHM's [isolated flyback overview](https://techweb.rohm.com/product/power-ic/acdc/846/) explains this different order of conversion, and it is worth reading precisely because it contradicts the linear-supply order so directly.

The switching frequency is distinct from the incoming 50 Hz or 60 Hz line frequency — typically tens or hundreds of kilohertz rather than tens of hertz. The output behaviour depends on topology, control, load, and components; it cannot be obtained by applying a low-frequency bridge-and-capacitor approximation to every internal waveform.

## Stage 3: rectification changes direction, not flatness

A half-wave diode stage passes one input polarity and blocks the other. A full-wave arrangement uses both halves of the input cycle. A standard bridge has four diodes, with two conducting in each active current path. Its load polarity remains the same while the active diode pair changes, which is the whole point of the bridge: the load never sees the input reverse.

Without an energy-storage filter, the resulting voltage is still strongly time dependent. "DC output" can refer to its nonzero average rather than a flat trace, and that wording trap catches many beginners. A bridge output that averages 15 V but falls to zero twice per cycle is not a 15 V supply in any sense a load would recognise. This is why [half-wave and full-wave comparisons](/blog/half-wave-vs-full-wave-rectifier/) must state which output quantity is being compared — average, peak, RMS, or valley — before any comparison means anything.

Diodes have current- and temperature-dependent forward behaviour. A fixed forward drop is a modelling assumption, not a universal component property. [Hammond Manufacturing's rectifier guide](https://www.hammfg.com/electronics/transformers/rectifier) separates rectifier and filter arrangements, illustrating why their voltage and current relationships are not interchangeable.

## Stage 4: smoothing stores energy between charging intervals

A reservoir capacitor charges when the available rectified voltage exceeds its terminal voltage sufficiently to supply current through the conducting path. Between charging intervals, it supplies the load and its voltage declines. More capacitance generally reduces this decline under otherwise comparable conditions, but source impedance and charging behaviour still matter — a huge capacitor fed through a weak source charges slowly and draws large peak currents.

For a simplified full-wave bridge with constant load current, small ripple, and instantaneous recharging, ripple is approximately I/(2fC). Texas Instruments' [TIDUB95 reference design, section 3.1](https://www.ti.com/lit/ug/tidub95/tidub95.pdf) explains the relationship between charge, capacitance, and the twice-line-frequency charging pattern. The factor of two is the full-wave advantage: the capacitor is topped up twice per input cycle instead of once.

That approximation does not calculate capacitor ripple-current rating, equivalent series resistance losses, inrush current, or transformer heating. The [capacitor ESR and ripple-current guide](/blog/capacitor-esr-and-ripple-current/) explains these separate limits.

## Stage 5: regulation needs operating headroom

![Rectifier and capacitor feeding a regulator and load, with headroom and stage-loss examples](/images/education/regulated-supply.svg)

*The regulator must remain within its operating range during the input valley, not just at the average voltage.*

A linear regulator controls a series pass element. Its input must remain high enough for the desired output plus the device's required dropout headroom. A switching regulator transfers energy through controlled switching and storage elements. Neither can ignore input limits, available power, transient response, stability requirements, or temperature. Regulation is not magic: it can only work with the voltage it is given, inside the range it was designed for.

Texas Instruments' [linear-regulator application report SLVA118](https://www.ti.com/lit/an/slva118/slva118.pdf) discusses dropout, quiescent current, efficiency, and thermal constraints. These are device-level operating considerations, separate from the earlier rectifier waveform average.

## A calculation across the conventional stages

Take a modelled 12 V RMS secondary, a bridge with an assumed 0.7 V drop per conducting diode, 50 Hz input, a constant 0.1 A load, and 1,000 µF. The sine crest is about 16.97 V. Subtracting two assumed diode drops gives a 15.57 V available top. Estimated ripple is 0.1/(100 × 0.001) = 1 V peak-to-peak.

The approximate average is therefore 15.07 V and the valley is 14.57 V. Those are unregulated estimates. A proposed 12 V linear output would have about 2.57 V of modelled valley headroom, before allowing for input variation and other omitted effects. Its approximate pass-element dissipation at the average input would be (15.07 − 12) × 0.1 ≈ 0.307 W, excluding quiescent-current loss.

This arithmetic tests stated assumptions; it does not validate a transformer, regulator, heatsink, enclosure, or mains installation. Check the [limits of the simple calculator](/blog/limits-of-simple-ac-to-dc-calculators/) before interpreting it as a real supply specification.

## Questions about the complete conversion path

<details data-schema-faq>
<summary>Does a bridge rectifier provide isolation?</summary>
<p>No. Diodes establish a preferred current direction. Isolation requires an appropriate isolation barrier and its supporting construction. A bridge connected to a hazardous source does not make its output safe.</p>
</details>

<details data-schema-faq>
<summary>Does a larger capacitor guarantee regulated DC?</summary>
<p>No. A capacitor reduces particular voltage variations under defined loading conditions. It does not enforce an exact output setpoint as the input or load changes.</p>
</details>

<details data-schema-faq>
<summary>Which stage determines the final output?</summary>
<p>The output specification belongs to the complete supply operating within its ratings. Follow the signal through each stage, keep its assumptions attached, and distinguish a useful educational estimate from verified equipment performance.</p>
</details>
