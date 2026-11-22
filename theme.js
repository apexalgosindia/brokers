/* Light / dark mode. Remembers the choice; falls back to the visitor's device setting. */
(function(){
  var k='theme',r=document.documentElement,t=null;
  try{t=localStorage.getItem(k)}catch(e){}
  if(!t)t=(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light';
  r.setAttribute('data-theme',t);
  document.addEventListener('DOMContentLoaded',function(){
    var b=document.getElementById('mode');if(!b)return;
    function paint(){var d=r.getAttribute('data-theme')==='dark';b.textContent=d?'☀ Light':'☾ Dark';b.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode')}
    b.addEventListener('click',function(){var n=r.getAttribute('data-theme')==='dark'?'light':'dark';r.setAttribute('data-theme',n);try{localStorage.setItem(k,n)}catch(e){}paint()});
    paint();
  });
})();
