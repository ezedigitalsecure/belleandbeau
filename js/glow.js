const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('on'); observer.unobserve(entry.target); } });
    }, { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    const form = document.getElementById('glowForm');
    form.addEventListener('submit', e => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      if (data.website) return;
      data._subject = 'Glow Ritual download';
      data._template = 'box';
      data._autoresponse = "Hi" + (data.name ? " " + data.name : "") + ",\n\nThank you for signing up! Here is your free copy of The Glow Ritual:\n\nhttps://belleandbeauaesthetic.com/downloads/The-Glow-Ritual.pdf\n\nPop page two on your fridge and tick off what you can. These are general wellbeing tips, not medical advice. If you have a medical condition, please check with your GP first.\n\nWith love,\nNicki\nBelle & Beau Aesthetic\nbelleandbeauaesthetic.com";
      fetch('https://formsubmit.co/ajax/hello@belleandbeauaesthetic.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      }).catch(() => {}).finally(() => {
        form.style.display = 'none';
        document.getElementById('glowConsent').style.display = 'none';
        document.getElementById('glowDone').classList.add('show');
      });
    });
