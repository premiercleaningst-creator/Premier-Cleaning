function toggleMenu(){var l=document.querySelector('.nav-links'),o=l.classList.toggle('open');document.querySelector('.nav-hamburger').setAttribute('aria-expanded',o);}
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href^="tel:"],a[href^="sms:"]');
  if(a&&window.gtag)gtag('event',a.getAttribute('href').indexOf('tel:')===0?'click_call':'click_text',{page_path:location.pathname});
});
(function(){
  var r=document.getElementById('rg');
  if(r)r.addEventListener('input',function(){document.querySelector('.bw').style.clipPath='inset(0 '+(100-r.value)+'% 0 0)';document.querySelector('.hd').style.left=r.value+'%';});
  var f=document.getElementById('quoteForm');if(!f)return;
  function msg(){var o=[f.dataset.intro];new FormData(f).forEach(function(v,k){if(v)o.push(k+': '+v);});return o.join('\n');}
  f.addEventListener('submit',function(e){
    e.preventDefault();var email=e.submitter&&e.submitter.value==='email',m=encodeURIComponent(msg());
    if(window.gtag)gtag('event','quote_form_open',{method:email?'email':'text'});
    document.getElementById('qNote').textContent=f.dataset.done;
    location.href=email?'mailto:info@premiercleaningctllc.com?subject='+encodeURIComponent(f.dataset.subject)+'&body='+m:'sms:+12034914779?&body='+m;
  });
})();
