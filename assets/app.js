document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded',function(){
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
    els.forEach(function(el){io.observe(el)});
  }else{els.forEach(function(el){el.classList.add('in')})}

  var fb=document.querySelectorAll('.filters button'),gi=document.querySelectorAll('.gi'),grid=document.getElementById('grid');
  fb.forEach(function(b){b.addEventListener('click',function(){
    fb.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
    var f=b.dataset.f;
    grid.classList.toggle('filtered',f!=='all');
    gi.forEach(function(g){
      var show=f==='all'||g.dataset.c===f;
      g.classList.toggle('hide',!show);
      if(show)g.classList.add('in');
    });
  })});

  var lb=document.getElementById('lb'),li=document.getElementById('lb-img'),lc=document.getElementById('lb-cap'),last=null;
  document.querySelectorAll('.shot').forEach(function(s){
    s.addEventListener('click',function(){
      var im=s.querySelector('img');
      li.src=s.dataset.full;li.alt=im.alt;
      li.width=im.getAttribute('width');li.height=im.getAttribute('height');
      lc.textContent=s.closest('figure').querySelector('figcaption').textContent;
      last=s;document.body.classList.add('lb-open');
      lb.showModal();
    });
  });
  lb.querySelector('.lb-close').addEventListener('click',function(){lb.close()});
  lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('lb-in'))lb.close()});
  lb.addEventListener('close',function(){document.body.classList.remove('lb-open');if(last)last.focus()});
});
