---
title: "Performance of attention-based deep-learning models in Shack-Hartmann wavefront sensor measurements"
authors:
  - "Matias Marambio-Jimenez"
  - "Yosuke Minowa"
  - "Yoshito Ono"
  - "Hajime Ogane"
  - "Shin Oya"
  - "Yusei Koyama"
  - "Masayuki Akiyama"
venue: "Proc. SPIE 14150, Adaptive Optics Systems X, 141505I"
venueShort: "SPIE 2026"
date: 2026-08-19
year: 2026
category: "conference"
firstAuthor: true
featured: true
doi: "10.1117/12.3101171"
image: "/images/pub/vit-shwfs-architecture.png"
imageAlt: "Custom Vision Transformer block architecture with RMSNorm, rotary positional embeddings, register tokens, and cross-attention decoder for Shack-Hartmann wavefront reconstruction"
imageFit: "contain"
summary: "Benchmarks a custom Vision Transformer (with RoPE, register tokens, and a cross-attention decoder) against U-Net and MAP linear reconstructors on 3.5 million Subaru-pupil SHWFS pairs across four subaperture samplings."
abstract: "A systematic performance evaluation of attention-based deep-learning models for wavefront reconstruction in Shack-Hartmann wavefront sensor (SHWFS) systems is presented. While deep learning has been extensively applied to pyramid and focal-plane wavefront sensing, its application to standard SHWFS configurations remains relatively underexplored. A simulation dataset consisting of 3.5 million open-loop uncorrelated turbulent phase and image pairs modeled after the Subaru Telescope pupil was generated. The dataset spans four pupil-sampling cases (8×8, 16×16, 20×20, and 32×32 subapertures) under realistic conditions. A custom Vision Transformer (ViT) which incorporates features such as rotary positional embeddings, register tokens, and a cross-attention decoder, is benchmarked against a fully convolutional U-Net and a classical Maximum A Posteriori (MAP) linear reconstructor. The results show that the ViT architecture yields the lowest overall residual phase variance across all tested subaperture configurations, demonstrating a robust capability to model global spatial correlations and spot-to-spot cross-coupling across the pupil. While the U-Net performs competitively by capturing localized features, it exhibits ~1.5 times more residual variance per mode than the ViT, which is relatively significant in high-order modes. This study represents a key step toward implementing attention-based models for high-order wavefront sensing and telemetry-assisted data reduction in next-generation instrument suites like ULTIMATE-Subaru."
keywords:
  - "Adaptive Optics"
  - "Shack-Hartmann Wavefront Sensor"
  - "Vision Transformer"
  - "ULTIMATE-Subaru"
  - "Deep Learning"
links:
  scix: "https://scixplorer.org/abs/10.1117/12.3101171"
bibtex: |
  @inproceedings{marambio2026vit_shwfs,
    author    = {Matias Marambio-Jimenez and Yosuke Minowa and Yoshito Ono and Hajime Ogane and Shin Oya and Yusei Koyama and Masayuki Akiyama},
    title     = {Performance of attention-based deep-learning models in Shack-Hartmann wavefront sensor measurements},
    booktitle = {Adaptive Optics Systems X},
    volume    = {14150},
    pages     = {141505I},
    year      = {2026},
    month     = aug,
    publisher = {SPIE},
    doi       = {10.1117/12.3101171},
    url       = {https://scixplorer.org/abs/10.1117/12.3101171}
  }
---

## Key Contributions

- **Large-Scale Subaru Pupil Benchmark:** Generated a simulation dataset of **3.5 million** open-loop uncorrelated turbulent phase and Shack-Hartmann wavefront sensor (SHWFS) image pairs spanning **8×8, 16×16, 20×20, and 32×32** subaperture configurations.
- **Custom Vision Transformer Architecture:** Designed an attention-based wavefront reconstructor incorporating **rotary positional embeddings (RoPE)**, **register tokens**, and a **cross-attention decoder** to capture global spatial correlations and spot-to-spot cross-coupling across the telescope pupil.
- **Quantitative Comparison:** Outperformed both a fully convolutional **U-Net** and a classical **Maximum A Posteriori (MAP)** linear reconstructor across all subaperture samplings — reducing per-mode residual phase variance by roughly **1.5×** compared to U-Net in high-order modes.
- **Path to ULTIMATE-Subaru:** Establishes the foundation for scaling attention-based models to multi-SHWFS tomographic wavefront sensing and telemetry-assisted data reduction for next-generation wide-field adaptive optics at the Subaru Telescope.
