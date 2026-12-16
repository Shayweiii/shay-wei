(() => {
  const media = gsap.matchMedia();
  function mount() {
    const stage = document.querySelector('.muse-stage');
    if (!stage) return;
    const note = stage.querySelector('.muse-notes');
    const phones = stage.querySelectorAll('.muse-phone');
    const [home, player] = stage.querySelectorAll('video');
    const play = stage.querySelector('.muse-duet-play');
    const meters = stage.querySelector('.muse-meters');

    media.add('(prefers-reduced-motion: no-preference)', () => {
      // Two complementary clips share one centre line. Only the original is read aloud.
      function split(selector) {
        const page = stage.querySelector(selector);
        const copy = page.cloneNode(true);
        copy.classList.add('muse-copy');
        copy.setAttribute('aria-hidden', 'true');
        copy.inert = true;
        page.after(copy);
        return [page, copy];
      }
      const intro = split('.muse-hero');
      const outro = split('.muse-manifesto');
      stage.classList.add('has-stereo');

      const bars = Array.from({ length: 45 }, (_, i) => {
        const bar = meters.appendChild(document.createElement('i'));
        const envelope = Math.sin(Math.PI * i / 44) ** .82;
        bar.style.opacity = .28 + .72 * envelope;
        return { bar, envelope };
      });
      let amplitude = 0;
      function wave(time) {
        bars.forEach(({ bar, envelope }, i) => {
          const signal = Math.abs(Math.sin(.51 * i + time * 3.3) * .54 + Math.cos(i * .22 - time * 4.8) * .46);
          bar.style.transform = 'scaleX(' + (.009 + amplitude * envelope * (.18 + .82 * signal)) + ')';
        });
      }

      let visible = false;
      function sync() {
        if (player.readyState >= 2 && Math.abs(player.currentTime - home.currentTime) > .12) {
          player.currentTime = home.currentTime;
        }
      }
      function pause() {
        home.pause();
        player.pause();
      }
      function update() {
        play.hidden = true;
        if (!visible || document.hidden) return pause();
        Promise.all([home.play(), player.play()]).catch(error => {
          if (error.name === 'AbortError' || !visible || document.hidden) return;
          pause();
          if (error.name === 'NotAllowedError') play.hidden = false;
        });
      }
      play.addEventListener('click', update);
      home.addEventListener('timeupdate', sync);
      document.addEventListener('visibilitychange', update);

      const ease = gsap.parseEase('power2.inOut');
      const sine = gsap.parseEase('sine.inOut');
      const clamp = gsap.utils.clamp(0, 1);
      const shift = (el, y) => { el.style.transform = 'translate3d(0,' + y + 'px,0)'; };
      let width, height, noteWidth;
      function render({ progress }) {
        // Use screen heights for the two passes, with a full screen to read the pair.
        const distance = progress * 3.1;
        const enter = distance / 1.1;
        const exit = (distance - 1.95) / 1.1;
        const rise = ease(clamp((enter - .05) / .76));
        const release = ease(clamp((exit - .05) / .83));
        const drift = rise + release;
        phones.forEach((phone, i) => {
          const side = i ? 1 : -1;
          shift(intro[i], side * height * rise);
          shift(phone, side * height * (drift - 1) * 1.08);
          shift(outro[i], side * height * (release - 1));
        });

        const burst = Math.sin(rise * Math.PI) + Math.sin(release * Math.PI);
        const level = sine(clamp((enter - .01) / .27)) * (1 - sine(clamp((exit - .71) / .25)));
        meters.style.opacity = level;
        if (!!amplitude !== !!level) {
          if (level) gsap.ticker.add(wave);
          else gsap.ticker.remove(wave);
        }
        amplitude = (.132 + .50 * burst) * level;

        const x = -.1 * width * Math.sin(drift * Math.PI);
        const y = .74 * noteWidth - .39 * height + (height - 1.23 * noteWidth) * rise - release * height * 1.04;
        const angle = (height > width ? 12 : 18) - 9 * burst;
        note.style.transform = `translate3d(calc(-50% + ${x}px),calc(-50% + ${y}px),0) rotate(${angle}deg)`;

        const inView = drift > .13 && drift < 1.87;
        if (visible !== inView) {
          visible = inView;
          update();
        }
      }
      function measure(trigger) {
        width = stage.clientWidth;
        height = stage.clientHeight;
        noteWidth = note.offsetWidth;
        render(trigger);
      }
      ScrollTrigger.create({
        trigger: stage, pin: true, start: 'top top', end: () => '+=' + stage.clientHeight * 3.1,
        refreshPriority: 1, onRefresh: measure, onUpdate: render
      });
      ScrollTrigger.refresh();

      return () => {
        visible = false;
        play.removeEventListener('click', update);
        document.removeEventListener('visibilitychange', update);
        home.removeEventListener('timeupdate', sync);
        pause();
        play.hidden = true;
        gsap.ticker.remove(wave);
        meters.replaceChildren();
        stage.classList.remove('has-stereo');
        intro[1].remove();
        outro[1].remove();
        for (const el of [intro[0], outro[0], ...phones, note]) el.style.removeProperty('transform');
      };
    });
  }
  // Install only after the case router has created the scroll engine and cleared old pins.
  barba.hooks.leave(() => media.revert());
  if (window.portfolioScroll) mount();
  else barba.hooks.afterEnter(mount);
})();
