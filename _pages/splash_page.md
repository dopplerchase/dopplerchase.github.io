---
title: "Atmospheric science & AI"
layout: splash
permalink: /
author_profile: false
excerpt: "Understanding storms. Improving forecasts. Atmospheric science and AI with Randy Chase."
header:
  og_image: /assets/images/GreatLakesSnow.jpg
---

<section class="weather-hero" aria-labelledby="home-heading">
  <img class="weather-hero__image" src="{{ '/assets/images/GreatLakesSnow.jpg' | relative_url }}" alt="" fetchpriority="high" width="2634" height="1314">
  <div class="weather-hero__content">
    <p class="eyebrow">Randy Chase · Atmospheric science &amp; AI</p>
    <h1 id="home-heading">Understanding storms.<br>Improving forecasts.</h1>
    <p class="weather-hero__intro">I connect radar and satellite observations with machine learning to understand our atmosphere and predict what comes next.</p>
    <div class="hero-actions">
      <a class="btn btn--primary" href="{{ '/research-background/' | relative_url }}">Explore the research <span aria-hidden="true">↗</span></a>
      <a class="hero-link" href="{{ '/chase-lab/' | relative_url }}">Meet the Chase Lab <span aria-hidden="true">→</span></a>
    </div>
  </div>
  <p class="weather-hero__caption">From above / Lake-effect snow over the Great Lakes · MODIS</p>
</section>

<aside class="lab-announcement" aria-label="Chase Lab announcement">
  <p><span class="eyebrow">Next chapter</span><strong>The Chase Lab at Ohio State</strong><span>Launching January 2027</span></p>
  <a href="{{ '/chase-lab/#prospective-students' | relative_url }}">Information for prospective students <span aria-hidden="true">→</span></a>
</aside>

<section class="home-section" aria-labelledby="research-heading">
  <div class="section-heading">
    <div><p class="eyebrow">Observations to understanding</p><h2 id="research-heading">A closer look at the atmosphere.</h2></div>
    <p>From the structure of a snowflake to the evolution of a storm, my work connects atmospheric physics with new tools for prediction.</p>
  </div>
  <div class="research-grid">
    <article class="research-card">
      <a class="research-card__image" href="{{ '/research-background/#tomorrowio-sky-1-and-ai-forecasting' | relative_url }}" aria-label="Explore AI forecasting"><img src="{{ '/assets/images/GreatLakesSnow.jpg' | relative_url }}" alt="Cloud streets and snow across the Great Lakes" loading="lazy" width="2634" height="1314"></a>
      <div class="research-card__body"><p class="eyebrow">01 / Prediction</p><h3>AI for weather</h3><p>Connecting atmospheric observations with machine learning to improve weather forecasts.</p><a href="{{ '/research-background/#tomorrowio-sky-1-and-ai-forecasting' | relative_url }}">Explore AI forecasting <span aria-hidden="true">→</span></a></div>
    </article>
    <article class="research-card">
      <a class="research-card__image research-card__image--figure" href="{{ '/research-background/#incus-radar-observations-of-convection' | relative_url }}" aria-label="Explore radar research"><img src="{{ '/assets/images/Chase2024_Example.png' | relative_url }}" alt="Research figure comparing radar observations of a storm" loading="lazy"></a>
      <div class="research-card__body"><p class="eyebrow">02 / Observation</p><h3>Inside the storm</h3><p>Using airborne and satellite radar to reveal the structure of storms and precipitation.</p><a href="{{ '/research-background/#incus-radar-observations-of-convection' | relative_url }}">Explore radar research <span aria-hidden="true">→</span></a></div>
    </article>
    <article class="research-card">
      <a class="research-card__image" href="{{ '/chase-lab/' | relative_url }}" aria-label="Discover the Chase Lab"><img src="{{ '/assets/images/skyler-example.jpeg' | relative_url }}" alt="Example SKYLER mobile radar system, representative of the lab’s planned SPARROW platform" loading="lazy"></a>
      <div class="research-card__body"><p class="eyebrow">03 / Discovery</p><h3>The Chase Lab</h3><p>Building the next chapter: adaptive radar observations, AI forecasting, and hands-on science.</p><a href="{{ '/chase-lab/' | relative_url }}">Discover the lab <span aria-hidden="true">→</span></a></div>
    </article>
  </div>
</section>

<section class="satellite-panel" aria-labelledby="satellite-heading" data-satellite-panel>
  <div class="satellite-panel__copy">
    <p class="eyebrow">GOES-19 · GeoColor</p>
    <h2 id="satellite-heading">Earth from above.</h2>
    <p>A changing view of clouds, storms, and the day–night boundary across the Western Hemisphere.</p>
    <p class="satellite-status" data-satellite-status role="status">Loading a recent satellite observation…</p>
    <p class="satellite-panel__note">Targets an observation at least 20 minutes old to allow for processing. Checks every 10 minutes while visible, trying older frames if needed.</p>
    <a href="https://www.star.nesdis.noaa.gov/GOES/fulldisk.php?sat=G19">Explore imagery at NOAA STAR ↗</a>
    <a href="https://slider-archive.cira.colostate.edu/data/downloadable_imagery/2026/10/25/goes-19/full_disk/geocolor/geocolor_20261025130021.png">Original CIRA frame · Oct. 25, 2026, 13:00 UTC (150 MB) ↗</a>
    <p class="satellite-panel__credit">Imagery: NOAA/NESDIS/STAR · GeoColor: CIRA</p>
    <noscript><p>This panel requires JavaScript. Use the NOAA STAR link to view current imagery.</p></noscript>
  </div>
  <figure>
    <a href="https://cdn.star.nesdis.noaa.gov/GOES19/ABI/FD/GEOCOLOR/1808x1808.jpg" data-satellite-link aria-label="Open the displayed GOES-19 satellite image">
      <img hidden data-satellite-image alt="GOES-19 GeoColor full-disk view of Earth" width="1808" height="1808" loading="lazy" decoding="async">
    </a>
    <figcaption>GOES-East / Western Hemisphere</figcaption>
  </figure>
</section>
<script src="{{ '/assets/js/satellite.js' | relative_url }}" defer></script>

<section class="home-bio" aria-labelledby="bio-heading">
  <img src="{{ '/assets/images/chase_head.jpg' | relative_url }}" alt="Randy Chase" loading="lazy" width="180" height="180">
  <div><p class="eyebrow">Scientist. Educator. Weather weenie.</p><h2 id="bio-heading">Hi, I’m Randy.</h2><p>I’m an atmospheric data scientist at Tomorrow.io, joining Ohio State’s Department of Geography in January 2027. My curiosity about weather started with lake-effect snow in western New York. Today, it takes me from radar observations to AI-powered forecasts.</p><div class="bio-links"><a href="{{ '/about/' | relative_url }}">More about me →</a><a href="{{ '/teaching/' | relative_url }}">Teaching &amp; resources →</a><a href="{{ '/assets/docs/RandyChase_CV_long.pdf' | relative_url }}">View my CV →</a></div></div>
</section>
