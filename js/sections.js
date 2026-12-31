(function(){
var D=window.DATA,$=function(s){return document.querySelector(s)},all=function(s){return [].slice.call(document.querySelectorAll(s))};
var img=function(n){return 'assets/'+n+'.webp'},fa=function(n){return n.toLocaleString('fa-IR')};
/* gallery: drag / swipe */
var g=$('#gal'),st=g.querySelector('.strip'),i=0,x0=null;
st.innerHTML=D.about.map(function(a){return '<img src="'+img(a[0])+'" alt="'+a[1]+'">'}).join('');
var n=D.about.length,pos=1;
st.insertBefore(st.lastChild.cloneNode(),st.firstChild);st.appendChild(st.children[1].cloneNode());
function set(p,anim){pos=p;st.style.transition=anim?'':'none';st.style.transform='translateX('+(-100*p)+'%)';g.querySelector('.cap').textContent=D.about[(p-1+n)%n][1]}
function wrap(){if(pos===0)set(n);else if(pos===n+1)set(1)}
function go(d){wrap();st.offsetWidth;set(pos+d,true)}
st.ontransitionend=wrap;
g.querySelector('.pv').onclick=function(){go(-1)};g.querySelector('.nx').onclick=function(){go(1)};
g.onpointerdown=function(e){if(!e.target.closest('button')){x0=e.clientX;g.setPointerCapture(e.pointerId)}};
g.onpointerup=function(e){if(x0!==null){var d=e.clientX-x0;if(Math.abs(d)>40)go(d<0?1:-1)}x0=null};
g.onpointercancel=function(){x0=null};set(1);
/* products */
var B=function(t){return t.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')};
var list=$('#plist'),stage=$('#stage');
list.innerHTML=D.products.map(function(p){return '<div class="pi"><button type="button" aria-expanded="false"><strong>'+p[0]+'</strong><small>'+p[1]+'</small></button><div class="fold"><div><div class="desc">'+p[3].map(function(x){return '<h4>'+x[0]+'</h4><p>'+B(x[1])+'</p>'}).join('')+'</div></div></div></div>'}).join('');
stage.innerHTML=D.products.map(function(p,k){return '<img src="'+p[2]+'" alt="'+p[0]+'" style="--l:'+(k%2?0:52)+'%;--t:'+(k>1?52:0)+'%">'}).join('');
var cards=all('.pi'),pics=all('#stage img'),cur=-1,lock=0;
function pick(n){cur=n;lock=Date.now()+500;stage.classList.toggle('sel',n>=0);cards.forEach(function(c,k){c.classList.toggle('on',k===n);c.firstChild.setAttribute('aria-expanded',k===n);pics[k].classList.toggle('on',k===n)})}
cards.forEach(function(c,k){var b=c.firstChild;
 b.onpointermove=function(e){if(e.pointerType==='mouse'&&cur!==k&&Date.now()>lock)pick(k)};
 b.onclick=function(e){if(e.pointerType!=='mouse')pick(cur===k?-1:k)};
});
list.onpointerleave=function(e){if(e.pointerType==='mouse')pick(-1)};
/* production accordion */
$('#acc').innerHTML=D.production.map(function(p,k){return '<div class="ai'+(k?' sub':'')+'"><button type="button">'+p[0]+'<i></i></button><div class="fold"><div><p>'+B(p[1])+'</p></div></div></div>'}).join('');
$('#pimg').innerHTML=D.production.map(function(p){return '<img src="'+img(p[2])+'" alt="'+p[0]+'">'}).join('');
var ais=all('.ai'),ph=all('#pimg img');
function open(n,shut){ais.forEach(function(a,k){var on=k===n&&!shut;a.classList.toggle('on',on);a.firstChild.setAttribute('aria-expanded',on);ph[k].classList.toggle('on',k===n)})}
ais.forEach(function(a,k){a.firstChild.onclick=function(){open(k,a.classList.contains('on'))}});open(0);
/* phases */
var ol=$('#phases');ol.innerHTML=D.phases.map(function(p,k){return '<li><i>'+fa(k+1)+'</i><h3><b>'+p[0]+'</b></h3><p>'+p[1]+'</p></li>'}).join('');
new IntersectionObserver(function(e){if(e[0].isIntersecting)ol.classList.add('go')},{threshold:.4}).observe(ol);
/* history chart */
var P=[[60,400],[220,365],[450,200],[620,165],[790,100],[940,50]];
var d='M60 400C110 395 165 375 220 365C330 345 385 340 450 200C500 180 560 176 620 165C695 150 715 108 790 100C855 93 885 60 940 50';
var T=[['تأسیس شرکت'],['قرارداد با خدمات','حمایتی کشاورزی'],['واردات خاک','از سوریه'],['واحد تحقیق و','توسعه برتر'],['توسعه خط تولید','محصول جدید'],['ادامه مسیر']];
var box=$('#chart');
box.innerHTML='<svg viewBox="0 0 1000 480"><defs><linearGradient id="ga" x2="0" y2="1"><stop stop-color="#35d61f" stop-opacity=".55"/><stop offset="1" stop-color="#35d61f" stop-opacity="0"/></linearGradient></defs><path d="M0 90H1000M0 225H1000M0 360H1000M0 470H1000" stroke="#ffffff22"/><path class="area" d="'+d+'V450H60Z" fill="url(#ga)"/><path class="curve" pathLength="1" d="'+d+'"/>'+D.history.map(function(h,k){var p=P[k];return '<g tabindex="0" role="button" aria-label="'+h[0]+' '+h[1]+'"><circle class="hit" cx="'+p[0]+'" cy="'+p[1]+'" r="30"/><circle class="dot" cx="'+p[0]+'" cy="'+p[1]+'" r="11"/><text x="'+p[0]+'" y="'+(p[1]+46)+'" text-anchor="middle">'+h[0]+'</text>'+T[k].map(function(t,i){return '<text class="lb" direction="rtl" x="'+p[0]+'" y="'+(p[1]-28-(T[k].length-1-i)*24)+'" text-anchor="middle">'+t+'</text>'}).join('')+'</g>'}).join('')+'</svg>';
var gs=all('#chart g[role]'),sel=-1,info=$('#hinfo');
function show(n){if(n===sel)return;sel=n;var h=D.history[n];
 info.innerHTML='<div class="hin"><span>'+h[0]+'</span><h3>'+h[1]+'</h3><p>'+h[2]+'</p><ul>'+h[3].map(function(f){return '<li><em>'+f[0]+'</em><b>'+f[1]+'</b></li>'}).join('')+'</ul></div>';}
gs.forEach(function(x,k){x.onpointerenter=x.onfocus=function(){x.classList.add('on');show(k)};x.onclick=x.onpointerenter;x.onpointerleave=x.onblur=function(){x.classList.remove('on')}});show(0);
new IntersectionObserver(function(e){if(e[0].isIntersecting)box.classList.add('go')},{threshold:.3}).observe(box);
})();
