---
permalink: /chase-lab/
title: "The Chase Lab"
excerpt: "Planned research at The Ohio State University."
toc: true
toc_label: "On this page"
toc_icon: "compass"
toc_sticky: true
header:
  og_image: /assets/images/ChaseLab.png
classes: interior-page chase-lab-page
---

<div class="lab-intro" markdown="1">

![The Chase Lab logo featuring a thunderstorm, research aircraft, satellite, mobile radar, and neural network]({{ '/assets/images/ChaseLab.png' | relative_url }})
{: .chase-lab-logo}

<div markdown="1">

<p class="eyebrow">Ohio State · Launching January 2027</p>

The Chase Lab will combine **radar observations and artificial intelligence** to better understand storms and precipitation and improve weather forecasting. Our research will span AI-guided scanning with SPARROW, machine-learning data assimilation, and NASA airborne and satellite radar observations.

I will be joining the [Department of Geography](https://geography.osu.edu/people) at The Ohio State University in **January 2027**.
{: .notice--info}

</div>
</div>

## Prospective students

<div class="student-panel" markdown="1">

<p class="eyebrow">Build your next chapter</p>

Interested in joining The Chase Lab? While I do not currently have research funding to support M.S. or Ph.D. students, funding may be available through **Ohio State fellowships and teaching assistant (TA) positions**. I encourage prospective students whose interests align with the lab's research to connect with me before applying.

For current application deadlines and requirements, see the [Department of Geography's application process and checklist](https://geography.osu.edu/graduate/application-process-checklist) before applying.
{: .notice--info}

[Get in touch](mailto:{{ site.email }}){: .btn .btn--primary}

</div>

## Planned research

### 1. SPARROW: AI-guided radar observations of storms and precipitation

We will use **SPARROW**, our mobile phased-array radar (PAR), to study storms and precipitation. Rapid three-dimensional radar observations will help us follow how storms evolve and examine the structure and types of precipitation within them. The mobile platform will bring these observations into the field and create opportunities for hands-on student research.

We plan to build an **AI agent that directs SPARROW's scans**, adapting where and how often the radar samples as storms and precipitation evolve. Our goal is to use incoming observations to identify features of interest and choose the next scans guided by our research questions and the potential to reduce uncertainty.

This direction is inspired by the connected-radar framework described by Kollias et al. (2026) in [*Connected Radar: A New Paradigm for Atmospheric Observation and Experimentation*](https://doi.org/10.1175/BAMS-D-25-0307.1). SPARROW's rapid, flexible scanning will let us explore this approach in the field.

Think of a game-playing AI such as **[AlphaGo](https://doi.org/10.1038/nature16961)** (Silver et al., 2016), with a scientific objective: **What is the best next radar scan?** The evolving weather is the game environment, the observations are the agent's view of it, and each scanning decision is a move. The reward would reflect how much a scan helps answer a research question or reduces uncertainty. A successful strategy might revisit a rapidly changing storm feature more often or widen the scan to follow a developing precipitation system.

We plan to explore reinforcement learning to develop these sampling strategies. Unlike a board game, the atmosphere is only partly observed, keeps changing while the agent makes decisions, and cannot be controlled by its moves. The challenge is to learn how to spend limited radar sampling time where it yields the most useful scientific information.

High-resolution weather simulations paired with simulated radar observations could provide a **synthetic training arena**, where the agent can practice scanning different weather phenomena, compare strategies against the simulated atmospheric state, and learn before being tested with SPARROW in the field.

**Expected on campus: summer 2027.**
{: .notice--info}

<figure class="lab-research-figure">
  <img src="{{ '/assets/images/skyler-example.jpeg' | relative_url }}" alt="An example SKYLER phased-array radar mounted on the back of a truck" loading="lazy">
  <figcaption>Example SKYLER radar system, shown until a photo of Ohio State's SPARROW truck is available.</figcaption>
</figure>

Read more in the [Ohio State announcement about the Department of Geography's new mobile weather radar](https://artsandsciences.osu.edu/news/department-geography-acquire-state-art-mobile-weather-radar).

### 2. AI for weather forecasting: connecting observations to predictions

Weather forecasting is undergoing an AI revolution, with major technology companies developing models that learn atmospheric evolution from data. Google DeepMind's [GraphCast](https://deepmind.google/blog/graphcast-ai-model-for-faster-and-more-accurate-global-weather-forecasting/) and [GenCast](https://deepmind.google/blog/gencast-predicts-weather-and-the-risks-of-extreme-conditions-with-sota-accuracy/), alongside Microsoft's [Aurora](https://www.microsoft.com/en-us/research/wp-content/uploads/2024/05/Aurora__A_Foundation_Model_of_the_Atmosphere.pdf), demonstrate the potential for fast, skillful forecasts. These advances open new opportunities to connect the observations we collect with the predictions we make.

A forecast needs an accurate starting point. **Data assimilation** combines observations with a model's estimate of the atmosphere to construct that starting state. We will explore machine-learning methods that make this process more flexible and help AI forecasting systems draw on a wider range of observations.

Two promising directions are:

- **Latent Data Assimilation:** combining observations and forecasts within a compact, learned representation of the atmosphere. We will explore whether this approach can preserve relationships among atmospheric variables while improving the initial conditions for forecasts, building on [Fan et al., *Physically Consistent Global Atmospheric Data Assimilation with Machine Learning in Latent Space*](https://arxiv.org/abs/2502.02884).
- **Score-based data assimilation:** using generative diffusion models to infer plausible atmospheric states and their evolution, guided by observations. Approaches such as [Andry et al.'s *Appa: Bending Weather Dynamics with Latent Diffusion Models for Global Data Assimilation*](https://arxiv.org/abs/2504.18720) offer a starting point for exploring how to incorporate new measurements and represent uncertainty.

We are especially interested in finding new ways to incorporate **underused radar observations**, including those from the **Global Precipitation Measurement mission's Dual-Frequency Precipitation Radar (GPM-DPR)**. Our research will investigate how information about the vertical structure of precipitation can inform atmospheric analyses and subsequent forecasts. This brings together the lab's expertise in radar meteorology and AI around a central question: **Which observations help improve a forecast, and how can we use them most effectively?**

### 3. NASA radar observations: understanding storms and precipitation

NASA's airborne and spaceborne radars provide complementary views of storms and precipitation, from detailed sampling during field campaigns to observations across the globe. This research direction builds on my extensive experience with these instruments, including airborne multi-frequency radar measurements, GPM-DPR, and CloudSat.

We will use these observations to investigate how precipitation forms and evolves, how rain and ice are distributed within storms, and what radar measurements reveal about the underlying physical processes. We are particularly interested in combining measurements at different radar frequencies with in situ observations to better understand precipitation particle properties and improve estimates of those properties from radar data.

Airborne campaigns allow us to examine individual weather systems in detail, while satellite records let us explore how those findings extend across different regions and storm environments. Together, they offer opportunities to test our understanding of precipitation, evaluate weather simulations, and identify where existing retrieval methods need improvement.

This work will build on my research in [airborne triple-frequency observations during OLYMPEX](https://doi.org/10.1029/2018GL077997), [GPM-DPR and CloudSat snowfall retrievals](https://doi.org/10.1175/JAMC-D-21-0081.1), and [multi-frequency satellite radar observations of deep convection supporting INCUS](https://doi.org/10.1175/JAMC-D-24-0109.1). It will also connect with our other research directions: informing the questions we target with SPARROW and exploring how NASA radar observations can contribute to AI-based weather forecasting.

Explore my [research background](/research-background/) for more on the work behind these directions.
