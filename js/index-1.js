const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('on');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    /* ============================================================
       ALL BOOKING LINKS NOW GO TO FRESHA - NO EXCEPTIONS
       ============================================================ */
    const FRESHA = "https://www.fresha.com/en-GB/a/the-hideaway-beauty-calne-uk-8-phelps-parade-bqr1c6o4/booking";

    // Anti-wrinkle dropdown buttons → Fresha
    document.querySelectorAll('.anti-choice').forEach(card => {
      const select = card.querySelector('.anti-addon-select');
      const button = card.querySelector('.anti-book-btn');
      button.disabled = true;
      select.addEventListener('change', () => {
        const choice = select.value.trim();
        const heading = card.querySelector('h4').textContent.trim();
        button.disabled = !choice;
        button.textContent = choice ? `Book ${heading} · ${choice}` : 'Choose an option to continue';
      });
      button.addEventListener('click', () => {
        if (button.disabled) return;
        window.open(FRESHA, '_blank', 'noopener,noreferrer');
      });
    });

    // All [data-book] buttons/links → consultation on The Hideaway's Fresha
    const CONSULT = "https://www.fresha.com/en-GB/a/the-hideaway-beauty-calne-uk-8-phelps-parade-bqr1c6o4/booking?offerItems=sv%3A30336251";
    document.querySelectorAll('[data-book]').forEach(el => {
      if (el.tagName === 'A') {
        el.href = CONSULT;
        el.target = '_blank';
        el.rel = 'noopener noreferrer';
      } else {
        el.addEventListener('click', () => window.open(CONSULT, '_blank', 'noopener,noreferrer'));
      }
    });
