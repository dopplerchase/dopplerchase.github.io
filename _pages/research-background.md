---
permalink: /research-background/
title: "Research Background"
excerpt: "Selected contributions in AI weather forecasting, satellite meteorology, and precipitation research."
toc: true
toc_label: "Selected projects"
toc_sticky: true
redirect_from:
  - /past-research/
  - /current-research/
classes: interior-page research-background-page
---

My research connects atmospheric observations with machine learning to improve weather forecasting and our understanding of precipitation. These selected projects highlight the experience I bring to [The Chase Lab](/chase-lab/) at Ohio State.

<div class="publication-links"><a href="https://scholar.google.com/citations?user=65CXtA4AAAAJ&amp;hl=en">All publications ↗</a><a href="{{ '/assets/docs/RandyChase_CV_long.pdf' | relative_url }}">Curriculum vitae (PDF) ↗</a></div>

## Tomorrow.io: Sky-1 and AI forecasting

How can satellite observations give AI weather forecasts a better starting point?
{: .research-question}

At Tomorrow.io, I work on microwave satellite observations and AI-based weather forecasting. **Sky-1** explores machine-learning approaches to data assimilation: combining observations with a model to estimate the atmospheric state and initialize AI weather forecasts.

One approach uses diffusion-style models trained on reanalysis, with observations guiding the analysis at inference time. This work explores how dense satellite coverage can support more frequently updated global forecasts.

## CSU/CIRA: satellite clouds and storms

*Research scientist, 2023–2025*

At CSU/CIRA, I worked on global cloud analysis, observations of convection, and AI weather forecasting through projects supported by the Office of Naval Research, NASA, and NOAA.

### OVERCAST: forecasting cloud evolution

Can generative AI anticipate how clouds will evolve?
{: .research-question}

For [OVERCAST](https://overcast.cira.colostate.edu/overcast-project), I developed diffusion-based methods for forecasting GOES-16 satellite imagery. The model produced skillful one-hour forecasts compared with a conventional CNN/U-Net and persistence, extending the project's focus on global 3D cloud analysis into cloud nowcasting.

<figure class="publication-figure">
  <img src="{{ '/assets/images/DiffusionForecast_6hr.gif' | relative_url }}" alt="Six-hour diffusion forecast of GOES infrared brightness temperature" loading="lazy">
  <figcaption>An example six-hour forecast, initialized with two images from the preceding 20 minutes and advanced in 10-minute steps.</figcaption>
</figure>

**Paper:** Chase et al. (2026), [How to Use Score-Based Diffusion in Earth System Science: A Satellite Nowcasting Example](https://doi.org/10.1175/AIES-D-25-0046.1).

### INCUS: radar observations of convection

What do different radar wavelengths reveal inside a thunderstorm?
{: .research-question}

My work supporting [INCUS](https://incus.colostate.edu/) examined what different radar wavelengths reveal inside thunderstorms. We combined GPM Ku/Ka-band observations with coincident CloudSat W-band measurements to assess Ka-band behavior in convection and inform the interpretation of spaceborne radar observations.

<figure class="publication-figure">
  <img src="{{ '/assets/images/Chase2024_Example.png' | relative_url }}" alt="Ku-, Ka-, and W-band radar sampling of a storm system" loading="lazy">
  <figcaption>Radar sampling of a mesoscale convective system from Chase et al. (2025).</figcaption>
</figure>

**Paper:** Chase et al. (2025), [A Multifrequency Spaceborne Radar Perspective of Deep Convection](https://doi.org/10.1175/JAMC-D-24-0109.1) ([preprint](https://arxiv.org/abs/2406.17110)).

## AI2ES: machine learning for meteorology

How can we make machine learning useful and accessible to meteorologists?
{: .research-question}

*University of Oklahoma postdoc, 2021–2023*

Working with Dr. Amy McGovern and AI2ES, I developed accessible resources on machine learning for meteorology and contributed to trustworthy-AI research for environmental science. This work built on my use of ML in precipitation research and helped shape my broader focus on AI for weather.

**Papers:**

- Chase et al. (2022), [A Machine Learning Tutorial for Operational Meteorology. Part I: Traditional Machine Learning](https://doi.org/10.1175/WAF-D-22-0070.1).
- Chase et al. (2023), [A Machine Learning Tutorial for Operational Meteorology. Part II: Neural Networks and Deep Learning](https://doi.org/10.1175/WAF-D-22-0187.1).

## Graduate research: measuring snowfall with radar

What can radar tell us about the size, density, and amount of falling snow?
{: .research-question}

*University of Illinois Urbana–Champaign, 2016–2021*

My Ph.D. research investigated why GPM radar snowfall estimates were low relative to those from CloudSat. I examined limitations in the operational retrieval, developed an alternative snowfall retrieval, and evaluated it against CloudSat observations.

**Ph.D. papers:**

- Chase et al. (2020), [Evaluation of the Microphysical Assumptions within GPM-DPR Using Ground-Based Observations of Rain and Snow](https://doi.org/10.3390/atmos11060619).
- Chase et al. (2021), [A Dual-Frequency Radar Retrieval of Two Parameters of the Snowfall Particle Size Distribution Using a Neural Network](https://doi.org/10.1175/JAMC-D-20-0177.1).
- Chase et al. (2022), [Direct Comparisons between GPM-DPR and CloudSat Snowfall Retrievals](https://doi.org/10.1175/JAMC-D-21-0081.1).

My master's research combined airborne Ku-, Ka-, and W-band radar with in situ aircraft measurements. We showed how differences between radar frequencies help distinguish snow particle size and density, including aggregates versus graupel.

<figure class="publication-figure">
  <img src="{{ '/assets/images/masters_work_fig.jpg' | relative_url }}" alt="Triple-frequency radar observations alongside in situ measurements" loading="lazy">
  <figcaption>Triple-frequency radar and in situ measurements from Chase et al. (2018).</figcaption>
</figure>

**M.S. paper:** Chase et al. (2018), [Evaluation of Triple-Frequency Radar Retrieval of Snowfall Properties Using Coincident Airborne In Situ Observations During OLYMPEX](https://doi.org/10.1029/2018GL077997).

## Early research: ozone transport in Amazon storms

How do storm downdrafts move ozone through the atmosphere?
{: .research-question}

*Undergraduate research, 2014–2015*

During a Research Experiences for Undergraduates (REU) program at Penn State with Dr. Jose Fuentes, I studied how storm downdrafts transport ozone-rich air into the Amazon boundary layer. I presented this work at the 2014 and 2015 AMS annual meetings.

For a fuller record of my work and publications, see my [CV](/assets/docs/RandyChase_CV_long.pdf) and [Google Scholar profile](https://scholar.google.com/citations?user=65CXtA4AAAAJ&hl=en).
