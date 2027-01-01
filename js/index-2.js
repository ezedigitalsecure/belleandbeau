(function(){
  var FRESHA = "https://www.fresha.com/en-GB/a/the-hideaway-beauty-calne-uk-8-phelps-parade-bqr1c6o4/booking";
  var cards = document.querySelectorAll('#pricing .price-item, #pricing .consult-card, #pricing .combined-card');
  
  cards.forEach(function(card){
    // Skip anti-choice cards - they have their own dropdown button
    if (card.classList.contains('anti-choice')) return;
    
    // Create the "Book a consultation" label
    var label = document.createElement('span');
    label.className = 'price-book';
    var own = card.getAttribute('data-fresha');
    label.textContent = own ? 'Book now' : 'Book a consultation';
    card.appendChild(label);
    
    // Wrap the whole card in a link to Fresha
    var link = document.createElement('a');
    link.href = own || FRESHA;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.style.textDecoration = 'none';
    link.style.color = 'inherit';
    link.style.display = 'block';
    
    card.parentNode.insertBefore(link, card);
    link.appendChild(card);
  });
})();

// Pay buttons sit inside the clickable price cards: don't open the booking page as well
document.querySelectorAll('.pay-now').forEach(function(a){ a.addEventListener('click', function(e){ e.stopPropagation(); }); });
