/* Belle & Beau shared footer and phone menu. Used on every page. */
(function () {
  function addFooter() {
    if (document.querySelector('footer.site-footer')) return;
    var html = `
<style>
.site-footer{background:#000;color:#BFB9AD;padding:56px 4vw 26px;border-top:1px solid #222;font-family:'DM Sans',sans-serif}
.site-footer .ft-top{display:grid;grid-template-columns:1.3fr repeat(4,1fr);gap:36px;max-width:1280px;margin:0 auto}
.site-footer h4{font-size:12px;text-transform:uppercase;letter-spacing:.16em;color:#D4B16A;margin:0 0 16px;padding-bottom:8px;border-bottom:1px solid #2A2A2A;font-weight:600}
.site-footer ul{list-style:none;padding:0;margin:0}
.site-footer li{margin-bottom:9px;font-size:13px;line-height:1.5}
.site-footer a{color:#BFB9AD;font-size:13px;text-decoration:none;transition:color .2s}
.site-footer a:hover{color:#D4B16A}
.site-footer .ft-logo{max-width:180px;height:auto;display:block}
.site-footer .ft-desc{font-size:12px;line-height:1.7;color:#8f897f;margin:14px 0 0;max-width:260px}
.site-footer .ft-social{display:flex;gap:12px;margin-top:20px}
.site-footer .ft-social a{width:38px;height:38px;display:grid;place-items:center;border:1px solid #444;border-radius:50%;color:#AAA}
.site-footer .ft-social a:hover{border-color:#D4B16A;color:#D4B16A}
.site-footer .ft-social svg{width:18px;height:18px;fill:currentColor}
.site-footer .ft-gift{color:#e9c46a!important}
.site-footer .ft-bottom{display:flex;justify-content:space-between;align-items:center;max-width:1280px;margin:34px auto 0;padding-top:20px;border-top:1px solid #222;font-size:11px;color:#777;flex-wrap:wrap;gap:8px}
.site-footer .ft-bottom a{color:#D4B16A;font-size:11px;font-weight:600}
@media(max-width:960px){.site-footer .ft-top{grid-template-columns:repeat(2,1fr)}}
@media(max-width:520px){.site-footer .ft-top{grid-template-columns:1fr}}
</style>
<footer class="site-footer" id="contact">
  <div class="ft-top">
    <div>
      <a href="index.html"><img src="belle-beau-body-lab-logo-gold.webp" alt="Belle & Beau Body Lab" class="ft-logo" width="180" height="84"></a>
      <p class="ft-desc">Belle & Beau Body Lab is an inclusive body contouring and aesthetics studio offering personalised, practitioner-led care in Calne, Wiltshire.</p>
      <div class="ft-social">
        <a href="tel:+447778997092" aria-label="Call Belle &amp; Beau on 07778 997092"><svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.6a1 1 0 01-.25 1z"/></svg></a>
        <a href="https://wa.me/447778997092" target="_blank" rel="noopener" aria-label="Message Belle &amp; Beau on WhatsApp"><svg viewBox="0 0 24 24"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.8a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 01-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88a9.88 9.88 0 019.88 9.89c0 5.45-4.44 9.88-9.89 9.88M20.46 3.49A11.82 11.82 0 0012.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 005.68 1.45c6.56 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.48-8.42z"/></svg></a>
        <a href="https://www.instagram.com/belleandbeauaesthetic/" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 4.9a4.9 4.9 0 1 0 0 9.8 4.9 4.9 0 0 0 0-9.8zm0 8.1a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm5.1-9.4a1.2 1.2 0 1 0 0 2.3 1.2 1.2 0 0 0 0-2.3z"/></svg></a>
        <a href="https://www.facebook.com/profile.php?id=61572413162577" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3V2z"/></svg></a>
      </div>
    </div>
    <div>
      <h4 aria-level="2">Studio</h4>
      <ul>
        <li><a href="index.html#pricing">Treatments & Pricing</a></li>
        <li><a href="index.html#laser">Laser Hair Removal</a></li>
        <li><a href="index.html#body-contouring">Body Contouring</a></li>
        <li><a href="index.html#owner">Meet the Owner</a></li>
        <li><a href="index.html#reviews">Leave a Review</a></li>
      </ul>
    </div>
    <div>
      <h4 aria-level="2">Learn & Shop</h4>
      <ul>
        <li><a href="academy.html">Academy Courses</a></li>
        <li><a href="academy.html#waitlist">Academy Waitlist</a></li>
        <li><a href="boutique.html">Boutique</a></li>
        <li><a href="blog-new-year-same-you.html">Blog: New year, same you</a></li>
        <li><a href="glow.html" class="ft-gift">Free Glow Ritual Guide</a></li>
      </ul>
    </div>
    <div>
      <h4 aria-level="2">Professional</h4>
      <ul>
        <li><a href="professional.html#equipment">Professional Equipment</a></li>
        <li><a href="professional.html#business">Business Support</a></li>
        <li><a href="professional.html#blog">Professionals' Blog</a></li>
        <li><a href="portal.html">Private Portal</a></li>
      </ul>
    </div>
    <div>
      <h4 aria-level="2">Find Us</h4>
      <ul>
        <li>The Hideaway<br>8 Phelps Parade, Calne</li>
        <li><a href="body-contouring-chester.html" class="ft-gift">Chester, coming spring 2027</a></li>
        <li><a href="tel:+447778997092">07778 997092</a> · <a href="https://wa.me/447778997092" target="_blank" rel="noopener">WhatsApp</a></li>
        <li><a href="mailto:hello@belleandbeauaesthetic.com">hello@belleandbeauaesthetic.com</a></li>
        <li><a href="https://www.fresha.com/en-GB/a/the-hideaway-beauty-calne-uk-8-phelps-parade-bqr1c6o4/booking?offerItems=sv%3A30336251" target="_blank" rel="noopener">Book a consultation</a></li>
      </ul>
    </div>
  </div>
  <div class="ft-bottom">
    <span>© ${new Date().getFullYear()} Belle & Beau Aesthetic Ltd (17402375) · <a href="privacy.html">Privacy</a> · <a href="terms.html">Terms</a> · <a href="accessibility.html">Accessibility</a></span>
    <span>Secured, designed &amp; hosted by <a href="https://ezedigital.co.uk" target="_blank" rel="noopener">Eze Digital</a></span>
  </div>
</footer>`;
    document.body.insertAdjacentHTML('beforeend', html);
    if (location.hash === '#contact') document.getElementById('contact').scrollIntoView();
  }

  function phoneMenu() {
    var btn = document.querySelector('.site-menu'), links = document.getElementById('siteLinks');
    if (!btn || !links) return;
    function set(open) { btn.setAttribute('aria-expanded', open); links.classList.toggle('open', open); }
    btn.addEventListener('click', function () { set(btn.getAttribute('aria-expanded') !== 'true'); });
    links.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  }

  function treatmentsMenu() {
    document.querySelectorAll('.nav-drop').forEach(function (d) {
      var b = d.querySelector('.nav-drop-btn');
      function set(o) { b.setAttribute('aria-expanded', o); d.classList.toggle('open', o); }
      b.addEventListener('click', function (e) { e.stopPropagation(); set(b.getAttribute('aria-expanded') !== 'true'); });
      d.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
      document.addEventListener('click', function (e) { if (!d.contains(e.target)) set(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
    });
    function openHash() {
      var id = decodeURIComponent(location.hash.slice(1)); if (!id) return;
      var el = document.getElementById(id);
      if (el && el.tagName === 'DETAILS') { el.open = true; setTimeout(function () { el.scrollIntoView(); }, 0); }
    }
    window.addEventListener('hashchange', openHash); openHash();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { addFooter(); phoneMenu(); treatmentsMenu(); });
  } else { addFooter(); phoneMenu(); treatmentsMenu(); }
})();
