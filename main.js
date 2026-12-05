(function(){
  var h=document.querySelector('.site-header'),b=document.querySelector('.menu-toggle');
  if(!h||!b)return;
  b.addEventListener('click',function(){
    var o=h.classList.toggle('nav-open');
    b.setAttribute('aria-expanded',o?'true':'false');
    b.setAttribute('aria-label',o?'Close menu':'Open menu');
  });
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'&&h.classList.contains('nav-open')){h.classList.remove('nav-open');b.setAttribute('aria-expanded','false');b.focus();}
  });
})();
