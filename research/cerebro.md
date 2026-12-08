---
title: "CEReBrO: Compact Encoder for Representations of Brain Oscillations Using Efficient Alternating Attention"
date: 2026-12-07
venue: "IEEE JBHI"
authors: "Glenn Anta Bucagu, Thorir Mar Ingolfsson, Alexandru Dimofte, Xiaying Wang, Andrea Cossettini, Luca Benini, Yawei Li"
summary: "Compact self-supervised EEG foundation models (3.6M–85M parameters) using raw waveform patching and efficient alternating attention."
paper: "https://ieeexplore.ieee.org/document/11174397"
math: true
---

Foundation models have transformed language and vision, yet brain signals have remained stubbornly hard to crack: most EEG foundation models scale into hundreds of millions of parameters, rely on private datasets, and still struggle to capture the true structure of neural recordings.

## The Semester Project
When Glenn Anta Bucagu and I began working on this direction with (then postdoc, now professor) Yawei Li, (then PhD student, now postdoc) Thorir Mar Ingolfsson, and Xiaying Wang, we were starting largely from a blank slate. working through a long series of ablations to understand what actually makes self-supervised EEG modeling work without throwing massive compute at the problem.

That work led to **CEReBrO** (*Compact Encoder for Representations of Brain Oscillations*), a family of compact, open, self-supervised EEG foundation models ranging from 3.6M to 85M parameters.

If you haven't worked with EEG before, it's a way of measuring brainwaves. As you can see in the cute picture below that Gemini Neon did for this write-up, it is a headset with electrodes that is placed on your scalp. Each electrode acts as a separate channel and measures electrical brain activity as a continuous, oscillating voltage waveform (typically sampled at a few hundred hertz). While this is great as a non-invasive method, it unfortunately also mixes the very subtle neural rhythms with a lot of noise and artifacts like eye blinks or muscle movement. To make matters worse for modeling, not all EEG headsets are the same: they can have anywhere from 16 to 256 channels, each with different spatial configurations, depending on the application. Any general-purpose EEG model has to jointly make sense of the temporal patterns *within* each channel **and** the spatial correlations *across* them, even as the channel configuration changes.

<figure>
  <img src="/research/cerebro/eeg-headset-sketch.png" alt="Editorial sketch of a scalp EEG electrode cap recording multi-channel brainwave signals">
  <figcaption>A scalp EEG headset captures multi-channel time-series waveforms simultaneously across electrodes positioned over different regions of the head.</figcaption>
</figure>

## How CEReBrO Works

We pre-trained CEReBrO solely on publicly available scalp EEG recordings, totaling about 20,000 hours, across diverse channel configurations. Our experiments on input types consistently showed that raw waveforms outperform spectrograms for modeling EEG signals. More importantly: no complicated tokenizer needed, just raw waveform patches with temporal and spatial encodings rather than simple positional embeddings. Further, our architecture experiments led to *alternating attention*: a conceptually simple mechanism that dramatically cuts memory usage compared to standard self-attention while better fitting EEG data by jointly capturing intra-channel temporal dynamics and inter-channel spatial correlations.

<figure>
  <img src="/research/cerebro/architecture.png" alt="Overview of the CEReBrO architecture and masked pre-training framework">
  <figcaption>(a) Overview of the CEReBrO architecture with per-channel waveform patching and alternating intra-/inter-channel attention. (b) Self-supervised masked reconstruction pre-training framework.</figcaption>
</figure>

Compared to standard self-attention, alternating attention delivers up to a **2× speedup** and **6× lower memory usage** without sacrificing accuracy.

<figure>
  <img src="/research/cerebro/memory-runtime-reduction.png" alt="Forward pass GPU memory usage and runtime vs. sequence length for alternating attention and standard self-attention">
  <figcaption>Forward pass GPU memory usage (a) and runtime (b) vs. sequence length for alternating attention vs. standard self-attention across the three CEReBrO model sizes ($N_{\text{tokens}} = 64$, $N_{\text{channels}} \in [1, 64]$).</figcaption>
</figure>

Evaluated across public downstream benchmarks, CEReBrO sets new state-of-the-art results on emotion and seizure detection and remains competitive on anomaly classification and gait prediction. This demonstrates that small, open, and edge-friendly EEG foundation models can match or surpass much larger architectures.

<figure>
  <img src="/research/cerebro/sota-benchmarks.png" alt="Comparison of CEReBrO with prior self-supervised EEG models on anomaly classification, seizure detection, and emotion classification">
  <figcaption>Comparison of CEReBrO with prior self-supervised EEG models on (a) anomaly classification (TUAB), (b) seizure detection (Neonate), and (c) emotion classification (SEED).</figcaption>
</figure>

## The Road to Publication

This is where the semester project ends, and the long road to publication begins.

The story of CEReBrO was in many ways a story about questioning assumptions, and the biggest assumption we made after finalizing our [pre-print](https://arxiv.org/abs/2501.10885) was that we could publish at CVPR. Needlesly to say, after being demolished by the reviewers, our worldview switched quite dramatically. In the months to follow, CEReBrO was almost completely re-invented throughout the uncredited equivalent of another semester project. Eventually I dropped out of the project to focus on my courses, and then fully on AI Safety, while Glenn kept pushing as part of his Master's thesis, and now his PhD.

On the 8th of September 2026, Glenn and Thorir had good news and bad news. The good news: the paper has never been better, and the reviewers seemed to agree. Their only concern was a lack of some critical references. This is it! Nearly 2 years after its conception, CEReBrO would soon be published! 🥳

The bad news? They saw the email too late, past the deadline. Obviously this project must be cursed. Pandemonium was sure to follow.

Luckily, it was not that dramatic. Glenn and Thorir had explained the issue to the journal and they agreed to extend our reply deadline.

Finally, on the 16th of November 2026, Glenn sent me the following message:

<figure>
  <img src="/research/cerebro/acceptance-message.jpg" alt="WhatsApp message from Glenn announcing that the CEReBrO paper was accepted at IEEE Journal of Biomedical and Health Informatics">
</figure>

After a long and arduous road, CEReBrO is now published in *IEEE Journal of Biomedical and Health Informatics*! Rightly so, Glenn and Thorir are now first authors after pushing for so long on this paper. I'm incredibly proud of them and grateful to have been part of the early stages of this project.

[Read the full paper here](https://ieeexplore.ieee.org/document/11174397).