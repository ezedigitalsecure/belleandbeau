(function(){function openHash(){var h=location.hash;if(!h)return;var el=document.querySelector(h);if(el&&el.tagName==='DETAILS'){el.open=true;setTimeout(function(){el.scrollIntoView({behavior:'smooth',block:'start'})},60)}}
window.addEventListener('hashchange',openHash);openHash();})();
