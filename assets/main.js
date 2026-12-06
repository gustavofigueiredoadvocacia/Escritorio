(function(){document.documentElement.classList.add('js');var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
var els=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});els.forEach(function(e){io.observe(e)})}else{els.forEach(function(e){e.classList.add('in')})}
var f=document.getElementById('cform');
if(f)f.addEventListener('submit',function(ev){ev.preventDefault();var d=new FormData(f);
if(!f.reportValidity())return;
var t='Olá, Dr. Gustavo. Meu nome é '+d.get('nome')+' ('+d.get('tel')+'). Área de interesse: '+d.get('area')+'. '+(d.get('msg')||'');
window.open('https://wa.me/5565999741347?text='+encodeURIComponent(t),'_blank','noopener')});
})();
