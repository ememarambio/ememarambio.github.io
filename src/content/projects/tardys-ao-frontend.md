---
title: "TARdYS Adaptive Optics Front-End Interface"
subtitle: "Partial-correction AO fiber-feeding instrument for the 6.5 m University of Tokyo Atacama Observatory"
summary: "End-to-end optical, opto-mechanical, and adaptive optics engineering of the telescope interface coupling light from TAO (5,640 m) into the 0.4″ multimode fiber of the TARdYS exoplanet spectrograph."
status: "Prototype"
period: "2023 — 2026"
affiliation: "UC Chile (AIUC) · University of Tokyo (TAO)"
order: 2
featured: true
image: "/images/projects/tao-observatory.jpg"
imageAlt: "Summit facility and 6.5 m telescope enclosure of the University of Tokyo Atacama Observatory (TAO) atop Cerro Chajnantor (5,640 m). Credit: TAO Project, The University of Tokyo."
tags:
  - "TARdYS"
  - "TAO 6.5 m"
  - "Opto-Mechanical Design"
  - "Fiber Coupling"
metrics:
  - label: "Telescope & Site"
    value: "6.5 m TAO · 5,640 m asl"
  - label: "Spectral Coverage"
    value: "Y-band (0.843–1.117 μm) · R ≈ 60,000"
  - label: "Simulated Fiber Coupling"
    value: "46.26% EE in 0.4″ core"
  - label: "Wavefront Corrector"
    value: "64-actuator DM + Tip-Tilt"
links:
  - label: "SPIE 2026 (SciX)"
    url: "https://scixplorer.org/abs/10.1117/12.3104617"
  - label: "SPIE 2026 Poster"
    url: "https://www.spiedigitallibrary.org/Proceedings/ViewPoster?urlId=10.1117%2F12.3104617"
  - label: "M.Sc. Thesis (Bibliotecas UC)"
    url: "https://doi.org/10.7764/tesisUC/ING/107417"
  - label: "Thesis Details"
    url: "/publications/2025-msc-thesis-tardys"
---

## Overview

The **TAO AIUC high-Resolution Y-band Spectrograph (TARdYS)** is a Chile–Japan collaboration between the **Center of Astro-Engineering UC (AIUC)** and the **University of Tokyo** built to detect exoplanets around cool stars via precision radial-velocity measurements on the 6.5 m **TAO** telescope atop Cerro Chajnantor (5,640 m).

To keep the spectrograph thermally and mechanically isolated, starlight is fed through a **50 μm (0.4″ on-sky)** multimode optical fiber. Under typical site seeing (~0.6″), uncorrected turbulence causes severe photon losses at the fiber entrance.

## Engineering Highlights

- **Compact Folded Optics:** Designed in Ansys Zemax OpticStudio for TAO’s space-constrained lower bent-Cassegrain focus using commercial off-the-shelf optics while proving an atmospheric dispersion corrector can be omitted across Y-band.
- **Structural & Tolerance Engineering:** Modeled an Aluminum 7075 interface frame validated via finite element analysis to hold beam alignment tolerances under telescope gravity vectors.
- **Laboratory AO Bench:** Built and tested a custom Shack-Hartmann wavefront sensor and closed-loop deformable mirror bench at AIUC, establishing NCPA calibration procedures and next-step dynamic turbulence tests.
