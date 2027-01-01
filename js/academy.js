const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('on'); observer.unobserve(entry.target); }
      });
    }, { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    const form = document.getElementById('academyWaitlistForm');
    const status = document.getElementById('waitlistStatus');
    if(form){
      form.addEventListener('submit', e => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form));
        data._subject = 'Academy Waitlist Signup';
        fetch('https://formsubmit.co/ajax/hello@belleandbeauaesthetic.com', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(data)
        }).finally(() => {
          form.style.display = 'none';
          status.classList.add('show');
        });
      });
    }
