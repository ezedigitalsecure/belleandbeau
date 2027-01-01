const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.12}):null;
    document.querySelectorAll('.reveal').forEach(el=>io?io.observe(el):el.classList.add('on'));
    const sel=document.getElementById('pInterest');
    document.querySelectorAll('.js-enquire').forEach(a=>a.addEventListener('click',()=>{const o=[...sel.options].find(o=>o.text===a.dataset.interest);if(o)sel.value=o.text;}));
    const form=document.getElementById('proForm'),status=document.getElementById('proStatus'),err=document.getElementById('formError');
    form.addEventListener('submit',e=>{
      e.preventDefault();
      if(form.website.value) return;
      const ok=form.name.value.trim()&&/\S+@\S+\.\S+/.test(form.email.value)&&sel.value&&form.consent.checked;
      if(!ok){err.hidden=false;return}
      err.hidden=true;
      const data=Object.fromEntries(new FormData(form));
      data._subject='Professional enquiry: '+data.interest;
      data._template='table';
      fetch('https://formsubmit.co/ajax/hello@belleandbeauaesthetic.com',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data)})
        .finally(()=>{[...form.children].forEach(c=>{if(c!==status)c.style.display='none'});status.classList.add('show')});
    });
