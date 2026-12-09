---
title: "Attention-Based Wavefront Reconstruction for ULTIMATE-Subaru"
subtitle: "Vision Transformers for multi-Shack-Hartmann adaptive optics on the 8.2 m Subaru Telescope"
summary: "Designing Vision Transformer architectures that model global spatial correlations across Shack-Hartmann wavefront sensors to improve high-order wavefront reconstruction and telemetry-assisted data reduction for ULTIMATE-Subaru."
status: "Active"
period: "2025 — Present"
affiliation: "SOKENDAI · NAOJ · Subaru Telescope"
order: 1
featured: true
image: "/images/banners/ultimate-ai.png"
imageAlt: "Subaru Telescope projecting four sodium laser guide stars toward a distant galaxy"
tags:
  - "Vision Transformers"
  - "Multi-SHWFS"
  - "ULTIMATE-Subaru"
  - "Wavefront Sensing"
metrics:
  - label: "Simulation Dataset"
    value: "3.5M phase/image pairs"
  - label: "Pupil Samplings"
    value: "8×8 to 32×32 subapertures"
  - label: "Residual Variance vs U-Net"
    value: "~1.5× lower per high-order mode"
  - label: "Funding"
    value: "JST SPRING Fellowship"
links:
  - label: "SPIE 2026 (SciX)"
    url: "https://scixplorer.org/abs/10.1117/12.3101171"
  - label: "Paper Details"
    url: "/publications/2026-spie-vit-shwfs"
  - label: "ULTIMATE-Subaru Project"
    url: "https://sites.google.com/naoj.org/ultimate-subaru/home"
---

## Research Motivation

Next-generation wide-field adaptive optics systems such as **ULTIMATE-Subaru** rely on multiple laser guide stars and high-order Shack-Hartmann wavefront sensors (SHWFS) to deliver sharp near-infrared imaging and spectroscopy across wide fields of view on the 8.2-meter Subaru Telescope. Classical linear reconstructors (such as MAP estimators) and purely local convolutional networks struggle when strong atmospheric turbulence introduces non-linear spot truncation, low-SNR noise, or spot-to-spot cross-coupling across distant regions of the telescope pupil.

## Approach

My Ph.D. research at **SOKENDAI / NAOJ** investigates **attention-based deep-learning architectures** tailored to astronomical wavefront sensing:

- **Global Pupil Reasoning:** A custom Vision Transformer (ViT) equipped with **rotary positional embeddings (RoPE)**, **register tokens**, and a **cross-attention decoder** directly relates subaperture spot distributions across the entire pupil.
- **Large-Scale Benchmarking:** Evaluated on a **3.5-million-sample** Subaru-pupil simulation suite across four sampling regimes (`8×8`, `16×16`, `20×20`, and `32×32` subapertures) against U-Net and classical MAP baselines.
- **Toward Multi-WFS Tomography & Telemetry:** Extending single-sensor ViT reconstruction toward simultaneous multi-SHWFS atmospheric tomography and AO telemetry-assisted science data reduction for ULTIMATE-Subaru.
