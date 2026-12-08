/* Decorative binary rain, generated locally without network requests. */
(() => {
  const canvas = document.querySelector('.imber-field');
  if (!canvas) return;
  const context = canvas.getContext('2d');
  if (!context) return;
  const hero = canvas.closest('.imber-hero');
  const button = hero.querySelector('.imber-motion');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = preference.matches;
  let visible = true;
  let frame = null;
  let width = 1, height = 1, previous = 0;
  let streams = [];
  let snowflakes = [];
  let gust = null;
  let untilGust = 2500;
  const gustDuration = 4000;
  const spacing = 22;
  let lightning = null;
  let untilLightning = 5000;
  const flashDuration = 700;
  let cloudBase = 150;
  let cloudX = 0, cloudY = 0, cloudWidth = 300, cloudHeight = 130;
  function resize() {
    lightning = null;
    gust = null;
    width = hero.clientWidth;
    height = hero.clientHeight;
    const heroRect = hero.getBoundingClientRect();
    const title = hero.querySelector('h1');
    const dotRect = title.querySelector('.imber-wordmark-dot').getBoundingClientRect();
    const titleRect = title.getBoundingClientRect();
    const gap = width < 640 ? 10 : 40;
    cloudX = dotRect.right - heroRect.left + gap;
    cloudWidth = Math.min(340, Math.max(40, width - cloudX - (width < 640 ? 12 : 48)));
    cloudHeight = cloudWidth * .45;
    cloudY = titleRect.top - heroRect.top + Math.max(0, (titleRect.height - cloudHeight) / 2);
    cloudBase = cloudY + cloudHeight;
    const scale = Math.min(devicePixelRatio || 1, 2);
    canvas.width = width * scale;
    canvas.height = height * scale;
    context.setTransform(scale, 0, 0, scale, 0, 0);
    streams = Array.from({length: Math.max(1, Math.floor(cloudWidth * .76 / (width < 640 ? 18 : 28)))}, (_, column) => ({
      x: cloudX + cloudWidth * .12 + column * (width < 640 ? 18 : 28),
      y: cloudBase + Math.random() * (height - cloudBase),
      speed: .8 + Math.random() * 1.5,
      digits: Array.from({length: 8 + Math.floor(Math.random() * 13)}, () => Math.random() < .5 ? '0' : '1'),
    }));
    snowflakes = Array.from({length: Math.max(3, Math.floor(cloudWidth / 30))}, () => ({
      x: cloudX + cloudWidth * (.2 + Math.random() * .6),
      y: cloudBase + 18 + Math.random() * Math.max(1, height - cloudBase - 36),
      radius: 11 + Math.random() * 3,
      bits: Array.from({length: 12}, () => Math.random() < .5 ? '0' : '1'),
      speed: .35 + Math.random() * .45,
      phase: Math.random() * Math.PI * 2,
      angle: Math.random() * Math.PI / 3,
    }));
    draw(0);
  }
  function drawSnowflakes(step) {
    snowflakes.forEach(flake => {
      flake.y += flake.speed * step;
      flake.phase += step * .012;
      flake.angle += step * .003;
      if (flake.y - flake.radius > height) flake.y = cloudBase + flake.radius + 5;
      context.save();
      context.translate(flake.x + Math.sin(flake.phase) * Math.min(10, cloudWidth * .06), flake.y);
      context.rotate(flake.angle);
      context.fillStyle = '#70baff';
      context.globalAlpha = .85;
      context.font = '5px ui-monospace, SFMono-Regular, Menlo, monospace';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.shadowColor = '#389dff';
      context.shadowBlur = 4;
      // Two binary digits on each of exactly six arms, 60 degrees apart.
      for (let branch = 0; branch < 6; branch++) {
        const angle = branch * Math.PI / 3;
        for (let bit = 0; bit < 2; bit++) {
          const distance = flake.radius * (bit === 0 ? .55 : 1);
          context.fillText(flake.bits[branch * 2 + bit],
            Math.cos(angle) * distance, Math.sin(angle) * distance);
        }
      }
      context.restore();
    });
  }
  function drawWind(step) {
    if (preference.matches) return;
    const milliseconds = step * 16.67;
    if (gust) {
      gust.age += milliseconds;
      if (gust.age >= gustDuration) gust = null;
    } else if (milliseconds > 0) {
      untilGust -= milliseconds;
      if (untilGust <= 0) {
        gust = {
          age: 0,
          y: cloudBase + 80 + Math.random() * Math.max(1, (height - cloudBase - 180) * .5),
          phase: Math.random() * Math.PI * 2,
          bits: Array.from({length: 48}, () => Math.random() < .5 ? '0' : '1'),
        };
        untilGust = 9000 + Math.random() * 7000;
      }
    }
    if (!gust) return;
    const progress = gust.age / gustDuration;
    const span = Math.min(330, width * .65);
    const count = Math.max(8, Math.floor(span / 13));
    const head = -span + progress * (width + span * 2);
    context.save();
    context.font = '10px ui-monospace, SFMono-Regular, Menlo, monospace';
    context.fillStyle = '#b7d8ff';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.shadowColor = '#8bc8ff';
    context.shadowBlur = 4;
    // One drifting ribbon: the entire trail travels left to right and flexes.
    for (let bit = 0; bit < count; bit++) {
      const t = bit / (count - 1);
      const x = head - t * span;
      if (x < -12 || x > width + 12) continue;
      const y = gust.y
        + Math.sin(x / 130 - progress * 4 + gust.phase) * 20
        + Math.sin(t * Math.PI + progress * 3) * 12;
      context.globalAlpha = Math.sin(progress * Math.PI) * .6
        * Math.pow(1 - t, .6);
      context.fillText(gust.bits[bit], x, y);
    }
    context.restore();
  }
  function advanceLightning(milliseconds) {
    if (preference.matches || milliseconds === 0) return;
    if (lightning) {
      lightning.age += milliseconds;
      if (lightning.age >= flashDuration) lightning = null;
    } else {
      untilLightning -= milliseconds;
      if (untilLightning <= 0) {
        const length = Math.min(340, (height - cloudBase) * .7);
        const points = Array.from({length: 6}, (_, index) => ({
          x: cloudX + cloudWidth * (.3 + Math.random() * .4),
          y: cloudBase + 8 + index * length / 5,
        }));
        const digits = [];
        for (let index = 1; index < points.length; index++) {
          const from = points[index - 1], to = points[index];
          const count = Math.max(1, Math.ceil((to.y - from.y) / 15));
          for (let part = 0; part < count; part++) {
            const fraction = part / count;
            digits.push({x: from.x + (to.x - from.x) * fraction,
              y: from.y + (to.y - from.y) * fraction,
              digit: Math.random() < .5 ? '0' : '1'});
          }
        }
        lightning = {age: 0, digits};
        untilLightning = 8000 + Math.random() * 6000;
      }
    }
  }
  function lightningIntensity() {
    return lightning ? Math.sin(Math.PI * lightning.age / flashDuration) : 0;
  }
  function drawLightning() {
    if (!lightning) return;
    context.save();
    context.globalAlpha = lightningIntensity();
    context.font = 'bold 17px ui-monospace, SFMono-Regular, Menlo, monospace';
    context.fillStyle = '#ffe779';
    context.shadowColor = '#ffd447';
    context.shadowBlur = 13;
    lightning.digits.forEach(bit => context.fillText(bit.digit, bit.x, bit.y));
    context.restore();
  }
  function drawCloud() {
    context.save();
    // Compact cloud beside the wordmark; the rain shares its footprint.
    context.translate(cloudX, cloudY);
    context.scale(cloudWidth / 300, cloudHeight / 130);
    context.beginPath();
    context.moveTo(45, 130);
    context.bezierCurveTo(0, 130, 0, 65, 46, 65);
    context.bezierCurveTo(43, 15, 115, 0, 142, 38);
    context.bezierCurveTo(173, -10, 243, 12, 244, 63);
    context.bezierCurveTo(303, 52, 320, 130, 257, 130);
    context.closePath();
    const fill = context.createLinearGradient(0, 0, 0, 130);
    fill.addColorStop(0, 'rgba(47,103,110,.5)');
    fill.addColorStop(1, 'rgba(16,47,56,.88)');
    context.fillStyle = fill;
    context.shadowColor = 'rgba(117,245,218,.35)';
    context.shadowBlur = 18;
    context.fill();
    context.strokeStyle = lightning ? `rgba(255,231,121,${.48 + lightningIntensity() * .4})` : 'rgba(117,245,218,.48)';
    context.lineWidth = 1.2;
    context.stroke();
    context.restore();
  }
  function draw(step) {
    advanceLightning(step * 16.67);
    context.clearRect(0, 0, width, height);
    context.font = '16px ui-monospace, SFMono-Regular, Menlo, monospace';
    context.textAlign = 'center';
    context.textBaseline = 'top';
    streams.forEach(stream => {
      stream.y += stream.speed * step;
      if (stream.y - stream.digits.length * spacing > height) {
        stream.y = cloudBase;
        stream.digits = stream.digits.map(() => Math.random() < .5 ? '0' : '1');
      }
      // Keep the copy legible; the brightest rain falls on the right.
      const intensity = .12 + .55 * Math.pow(stream.x / width, 2);
      stream.digits.forEach((digit, index) => {
        const y = stream.y - index * spacing;
        if (y < cloudBase + 5 || y > height) return;
        const fade = Math.pow(1 - index / stream.digits.length, 1.5);
        context.fillStyle = index === 0
          ? `rgba(212,255,237,${intensity})`
          : `rgba(94,245,177,${intensity * fade})`;
        context.fillText(digit, stream.x, y);
      });
    });
    drawSnowflakes(step);
    drawWind(step);
    drawLightning();
    drawCloud();
  }

  function tick(time) {
    draw(Math.min((time - previous) / 16.67, 2));
    previous = time;
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    button.textContent = paused ? 'Play animation' : 'Pause animation';
    if (!paused && visible && !document.hidden) {
      previous = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  button.hidden = false;
  button.addEventListener('click', () => { paused = !paused; sync(); });
  preference.addEventListener('change', () => {
    paused = preference.matches;
    lightning = null;
    gust = null;
    draw(0);
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  new ResizeObserver(resize).observe(hero);
  new IntersectionObserver(entries => { visible = entries[0].isIntersecting; sync(); }).observe(hero);
  resize();
  sync();
})();
