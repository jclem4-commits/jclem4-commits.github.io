(function(){
  var blocs=[].slice.call(document.querySelectorAll('.langue'));
  var dispo=blocs.map(function(b){return b.dataset.lang});
  function choisir(l){
    if(dispo.indexOf(l)<0) l=dispo[0];
    blocs.forEach(function(b){b.hidden=b.dataset.lang!==l});
    document.documentElement.lang=l;
    [].forEach.call(document.querySelectorAll('[data-choix]'),function(b){b.classList.toggle('actif',b.dataset.choix===l)});
    var t=T[l]||{};
    [].forEach.call(document.querySelectorAll('[data-t]'),function(n){if(t[n.dataset.t])n.textContent=t[n.dataset.t]});
    try{localStorage.setItem('langue',l)}catch(e){}
  }
  var l;try{l=localStorage.getItem('langue')}catch(e){}
  choisir(l||((navigator.language||'fr').slice(0,2)==='fr'?'fr':'en'));
  [].forEach.call(document.querySelectorAll('[data-choix]'),function(b){b.onclick=function(){choisir(b.dataset.choix)}});
  var d=document.getElementById('zoom');
  if(d){
    [].forEach.call(document.querySelectorAll('.capture'),function(b){b.onclick=function(){d.querySelector('img').src=b.dataset.src;d.showModal()}});
    d.onclick=function(){d.close()};
  }
})();
