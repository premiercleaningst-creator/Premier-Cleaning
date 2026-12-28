function toggleMenu(){var l=document.querySelector('.nav-links'),o=l.classList.toggle('open');document.querySelector('.nav-hamburger').setAttribute('aria-expanded',o);}
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href^="tel:"],a[href^="sms:"]');
  if(a&&window.gtag)gtag('event',a.getAttribute('href').indexOf('tel:')===0?'click_call':'click_text',{page_path:location.pathname});
});
(function(){
  var r=document.getElementById('rg');
  if(r)r.addEventListener('input',function(){document.querySelector('.bw').style.clipPath='inset(0 '+(100-r.value)+'% 0 0)';document.querySelector('.hd').style.left=r.value+'%';});
  var f=document.getElementById('quoteForm');if(!f)return;
  var note=document.getElementById('qNote'),busy=false,shown=null;
  function msg(){var o=[f.dataset.intro];new FormData(f).forEach(function(v,k){if(v&&typeof v==='string'&&k.charAt(0)!=='_')o.push(k+': '+v);});return o.join('\n');}
  function openText(){location.href='sms:+12034914779?&body='+encodeURIComponent(msg());}
  document.getElementById('qText').addEventListener('click',function(){if(!f.reportValidity())return;note.textContent=f.dataset.app;openText();});
  f.addEventListener('submit',async function(e){
    e.preventDefault();if(busy)return;
    var b=document.getElementById('qBtn'),fs=document.getElementById('qfiles').files,total=0,i;
    for(i=0;i<fs.length;i++)total+=fs[i].size;
    if(fs.length>4||total>5*1024*1024){note.textContent=f.dataset.big;return;}
    busy=true;b.disabled=true;b.textContent=f.dataset.sending;
    try{
      var r=await fetch('https://forms.fixmytechct.com/quote',{method:'POST',body:new FormData(f)}),j=await r.json();
      if(!r.ok||!j.ok||j.mailed===false)throw new Error('send');
      if(window.gtag)gtag('event','generate_lead',{method:'quote_form'});
      f.reset();b.textContent=f.dataset.sent;b.style.background='#22c55e';note.textContent=f.dataset.done;
    }catch(x){b.disabled=false;b.textContent=f.dataset.label;note.textContent=f.dataset.fail;}
    busy=false;
  });
})();
