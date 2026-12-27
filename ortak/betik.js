(function(){
  var K=document.body.dataset.ad+'-v1',d={},adimlar=[].slice.call(document.querySelectorAll('.adim')),k=[].slice.call(document.querySelectorAll('.yap input'));
  try{d=JSON.parse(localStorage.getItem(K))||{}}catch(e){}
  function ciz(){
    var biten=0,n=0;
    adimlar.forEach(function(a,i){
      var c=[].slice.call(a.querySelectorAll('.yap input')),t=c.filter(function(x){return x.checked}).length;n+=t;
      if(t===c.length)biten++;
      document.querySelectorAll('.durum li i')[i].style.width=t/c.length*100+'%';
      var l=document.querySelectorAll('.dosyalar li')[i];if(l)l.classList.toggle('tamam',t===c.length);
    });
    document.querySelectorAll('.yuz svg').forEach(function(s,i){s.classList.toggle('d',i<Math.max(1,Math.round(n/k.length*100)))});
    document.getElementById('sayac').textContent=biten===5?document.body.dataset.bitti:biten+' / 5 adım bitti';
  }
  k.forEach(function(c){var i=c.id;c.checked=!!d[i];c.addEventListener('change',function(){d[i]=c.checked;try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}ciz()})});
  ciz();
  document.querySelectorAll('.kod').forEach(function(b){
    var t=b.querySelector('pre').textContent,u=document.createElement('button');u.type='button';u.textContent='Kopyala';b.appendChild(u);
    function oldu(ok){u.textContent=ok?'Kopyalandı':'Kopyalanamadı, basılı tutup seç';u.classList.toggle('tamam',ok);setTimeout(function(){u.textContent='Kopyala';u.classList.remove('tamam')},1800)}
    function eski(){var a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity=0;document.body.appendChild(a);a.select();var ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();oldu(ok)}
    u.addEventListener('click',function(){if(navigator.clipboard&&isSecureContext)navigator.clipboard.writeText(t).then(function(){oldu(true)},eski);else eski()});
  });
  addEventListener('beforeprint',function(){document.querySelectorAll('details').forEach(function(x){x.open=true})});
})();
