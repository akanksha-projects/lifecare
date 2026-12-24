(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.add('js');
$('#yr').textContent=new Date().getFullYear();
var nav=$('#nav');addEventListener('scroll',function(){nav.classList.toggle('sc',scrollY>8)},{passive:true});
var online=/^https?:/.test(location.protocol),url=location.href.split('#')[0];
['qr1','qr2'].forEach(function(id){var el=document.getElementById(id);
 if(online&&window.QRCode)new QRCode(el,{text:url,width:340,height:340,colorDark:'#1f2a37'});else el.innerHTML='<small>QR appears when the site is online</small>'});
var y=new Date().getFullYear();$$('[data-since]').forEach(function(e){e.dataset.n=y-(+e.dataset.since)});
/* reviews: real data only (or labelled demo) */
var S=window.SITE||{},demo=location.hash==='#demo';
var T=(S.testimonials||[]).filter(function(t){return t&&t.quote&&t.name});
if(!T.length&&demo){T=[{quote:'Sample text only. Real customer words will appear here.',name:'Sample name, Umaria Bazar',date:'Demo'},{quote:'Another sample line to preview the slider animation.',name:'Sample name, Sant Kabir Nagar',date:'Demo'}];$('#demo').hidden=false}
var rev=$('#rev'),empty=$('#empty');
if(T.length){empty.hidden=true;var rw=$('#rw'),rd=$('#rd'),k=0,tm;
 T.forEach(function(t,i){var s=document.createElement('div');s.className='rs'+(i?'':' on');var p=document.createElement('p');p.textContent=t.quote;var a=document.createElement('span');a.innerHTML='<b></b><i></i>';a.firstChild.textContent=t.name;a.lastChild.textContent=t.date?' · '+t.date:'';s.appendChild(p);s.appendChild(a);rw.appendChild(s);
  var b=document.createElement('button');b.setAttribute('aria-label','Review '+(i+1));if(!i)b.className='on';b.onclick=function(){go(i,true)};rd.appendChild(b)});
 function go(n,u){k=n;$$('.rs').forEach(function(e,i){e.classList.toggle('on',i==n)});$$('button',rd).forEach(function(e,i){e.classList.toggle('on',i==n)});if(u){clearInterval(tm);auto()}}
 function auto(){if(T.length>1&&!reduce)tm=setInterval(function(){go((k+1)%T.length)},7000)}auto()}
else rev.hidden=true;
if(S.reviewUrl&&/^https:\/\//.test(S.reviewUrl)){$('#rlink').hidden=false;$('#rl').href=S.reviewUrl}
/* reveal, counters, timeline */
function count(el){var t=+el.dataset.n,i=0,s=Math.max(1,Math.round(t/20));el.textContent=0;var c=setInterval(function(){i=Math.min(t,i+s);el.textContent=i;if(i>=t)clearInterval(c)},50)}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var t=e.target,sib=[].indexOf.call(t.parentNode.children,t);t.style.transitionDelay=Math.min(sib,6)*110+'ms';t.classList.add('on');$$('[data-n]',t).forEach(count);io.unobserve(t)})},{threshold:.15});
$$('.rv').forEach(function(e){io.observe(e)});
/* gentle hero parallax */
var ph=$('.ph'),tk=0;if(!reduce)addEventListener('scroll',function(){if(!tk){tk=1;requestAnimationFrame(function(){tk=0;if(scrollY<900)ph.style.translate='0 '+(scrollY*.05)+'px'})}},{passive:true});
/* lightbox with prev/next */
var d=$('#lb'),im=$('img',d),cards=$$('.dc'),cur=0;
function show(i){cur=(i+cards.length)%cards.length;var s=$('img',cards[cur]);im.src=s.src;im.alt=s.alt}
cards.forEach(function(c,i){c.onclick=function(){show(i);d.showModal()}});
$('#cl').onclick=function(){d.close()};$('#pv').onclick=function(){show(cur-1)};$('#nx').onclick=function(){show(cur+1)};
d.addEventListener('click',function(e){if(e.target===d)d.close()});
addEventListener('keydown',function(e){if(!d.open)return;if(e.key=='ArrowLeft')show(cur-1);if(e.key=='ArrowRight')show(cur+1)});
})();
