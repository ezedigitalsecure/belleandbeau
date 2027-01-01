{
  const $=id=>document.getElementById(id), KEY='bleu-order';
  let order=[];
  try{order=JSON.parse(localStorage.getItem(KEY))||[]}catch(e){}
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(order))}catch(e){}};
  const money=n=>'£'+n.toLocaleString('en-GB');
  const count=()=>order.reduce((n,l)=>n+l.qty,0), sum=()=>order.reduce((n,l)=>n+(l.price||0)*l.qty,0);

  function draw(){
    const ul=$('lines'); ul.textContent='';
    order.forEach((l,i)=>{
      const li=document.createElement('li'), name=document.createElement('div'), q=document.createElement('div'), p=document.createElement('b');
      name.textContent=l.name; if(l.opt){const s=document.createElement('small');s.textContent=l.opt;name.append(s)}
      q.className='b-qty';
      const step=(label,txt,d)=>{const b=document.createElement('button');b.type='button';b.textContent=txt;b.setAttribute('aria-label',label+' '+l.name);b.onclick=()=>{l.qty+=d;if(l.qty<1)order.splice(i,1);save();draw()};return b};
      const n=document.createElement('span'); n.textContent=l.qty;
      q.append(step(l.qty>1?'One fewer':'Remove','−',-1),n,step('One more','+',1));
      p.textContent=l.price?money(l.price*l.qty):'';
      li.append(name,q,p); ul.append(li);
    });
    const c=count(), t=sum();
    $('empty').hidden=c>0; $('total').hidden=!t; $('total').textContent='Total '+money(t)+', before any delivery';
    $('bar').hidden=!c||barOff; $('barText').textContent=c+(c===1?' item':' items')+(t?', '+money(t):'');
  }

  // size and finish choices
  document.querySelectorAll('.b-sizes').forEach(g=>g.addEventListener('click',e=>{
    const b=e.target.closest('button'); if(!b) return;
    const box=g.closest('[data-name]'), img=box.querySelector('img');
    g.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
    box.dataset.opt=b.dataset.size; box.dataset.price=b.dataset.price;
    box.querySelector('.b-price').textContent=money(+b.dataset.price);
    const src=img.getAttribute('data-'+b.dataset.size); if(src) img.src=src;
  }));
  // add Calm Sanctuary to a diffuser
  document.querySelectorAll('[data-bundle]').forEach(c=>c.querySelector('input').addEventListener('change',e=>{
    c.dataset.opt=e.target.checked?'with Calm Sanctuary':''; c.dataset.price=+c.dataset.price+(e.target.checked?10:-10);
    c.querySelector('.b-price').textContent=money(+c.dataset.price);
  }));
  document.querySelectorAll('[data-add]').forEach(b=>{const was=b.textContent;b.addEventListener('click',()=>{
    const d=b.closest('[data-name]').dataset, l=order.find(x=>x.name===d.name&&x.opt===(d.opt||''));
    l?l.qty++:order.push({name:d.name,opt:d.opt||'',price:+d.price||0,qty:1});
    save();draw(); b.textContent='Added'; setTimeout(()=>b.textContent=was,1400);
  })});
  // hide the bar while the order itself is on screen
  let barOff=false;
  new IntersectionObserver(es=>{barOff=es[0].isIntersecting;draw()},{threshold:.1}).observe($('reserve'));
  draw();

  const form=$('reserveForm'), err=$('formError'), fail=t=>{err.textContent=t;err.hidden=false};
  form.addEventListener('submit',async e=>{
    e.preventDefault(); if(form.website.value) return; err.hidden=true;
    if(!order.length) return fail('Your order is empty. Add something from the collection first.');
    if(!form.elements.name.value.trim()) return fail('Please add your name.');
    if(!/\S+@\S+\.\S+/.test(form.email.value)) return fail('Please check your email address.');
    if(!form.consent.checked) return fail('Please tick the box so we can contact you about your order.');
    const data=Object.fromEntries(new FormData(form)); delete data.website;
    data.order=order.map(l=>l.qty+' x '+l.name+(l.opt?' ('+l.opt+')':'')+(l.price?' '+money(l.price*l.qty):'')).join('\n');
    data.total=money(sum())+' before delivery'; data._subject='Bleu Boutique order'; data._template='table';
    const btn=form.querySelector('[type=submit]'); btn.disabled=true; btn.textContent='Sending…';
    try{
      const r=await fetch('https://formsubmit.co/ajax/hello@belleandbeauaesthetic.com',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data)});
      const j=await r.json(); if(!r.ok||String(j.success)!=='true') throw 0;
      form.hidden=true; $('reserveStatus').hidden=false; order=[]; save(); draw();
    }catch(x){fail("That didn't send. Please try again, or email your order to hello@belleandbeauaesthetic.com.")}
    btn.disabled=false; btn.textContent='Send my order';
  });
}
