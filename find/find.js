(function(){"use strict";
var F=window.FIND,T=F.t,D=F.d,K="mt_find",$=function(i){return document.getElementById(i)},S;
try{S=JSON.parse(localStorage.getItem(K)||"{}")||{}}catch(e){S={}}
if(!Array.isArray(S.al))S.al=[];
function save(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
function f(s,n){return s.replace("{0}",n)}
function num(v){try{return v.toLocaleString(F.l,{minimumFractionDigits:1,maximumFractionDigits:1})}catch(e){return v.toFixed(1)}}
function rnd(a){return function(){a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function today(){var d=new Date();return Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2027,0,2))/864e5)}
function mod(a,n){return(a%n+n)%n}
function src(i){return"../../find/i/"+i+".webp"}
var dn=today(),mode=0,step=0,P=null,t0=0,pen=0,miss=0,on=false,tick=0,cnt=0,end=0,total=60,hid=0,hint=0,seen={},G=$("g");
function puz(st,r,q){var p,a,b,k="",n=[5,5,6][st];if(st===1){a=b=D.b[mod(q,D.b.length)];k="fsht".charAt(Math.floor(r()*4))}else{p=D[st?"c":"a"];p=p[mod(q,p.length)];if(r()<.5){a=p[0];b=p[1]}else{a=p[1];b=p[0]}}return{n:n,a:a,b:b,k:k,i:Math.floor(r()*n*n)}}
function daily(st){return puz(st,rnd((dn+500)*97+st*31+7),dn+st*17)}
function load(i){return new Promise(function(ok){var m=new Image();m.onload=m.onerror=function(){ok()};m.src=src(i)})}
function show(id){["p0","p1","p2","p3"].forEach(function(x){$(x).hidden=x!==id});document.body.classList.toggle("on",id==="p1");$("pc").hidden=id==="p3";$("ov").className="ov";$("bad").className="";if(id==="p1"){var y=$("p1").getBoundingClientRect().top+window.pageYOffset-8;window.scrollTo(0,y<90?0:y)}}
function draw(){G.style.setProperty("--n",P.n);G.className="g";G.innerHTML="";for(var i=0;i<P.n*P.n;i++){var b=document.createElement("button"),m=new Image();b.type="button";b.setAttribute("aria-label",i+1);m.alt="";m.draggable=false;m.src=src(i===P.i?P.b:P.a);if(i===P.i&&P.k)m.className="k"+P.k;b.appendChild(m);b.onclick=tap.bind(null,i,b);G.appendChild(b)}}
function go(p,first){P=p;on=false;hint=0;var w=$("ov");$("hd").textContent=mode?f(T.cnt,cnt):f(T.st,step+1);$("hd").className=mode?"c":"";Promise.all([load(p.a),load(p.b)]).then(function(){draw();if(mode){if(first){t0=performance.now();end=t0+total*1e3}on=true;return}w.firstChild.textContent=f(T.st,step+1);w.style.paddingTop=w.style.paddingBottom=0;G.classList.add("wait");w.className="ov go";setTimeout(function(){w.className="ov";G.classList.remove("wait");pen=0;t0=performance.now();on=true},950)})}
function clock(){if(!on)return;var n=performance.now();if(mode){var l=Math.max(0,end-n)/1e3;$("tm").textContent=f(T.sec,num(l));$("fill").style.width=l/total*100+"%";if(l<=0)over()}else{var s=(n-t0)/1e3;$("tm").textContent=f(T.sec,num(s+pen));if(hint<1&&s>20){hint=1;dim(2)}else if(hint<2&&s>35){hint=2;dim(4)}}}
function dim(k){var n=P.n,x=P.i%n,y=Math.floor(P.i/n),h=n/2;[].forEach.call(G.children,function(b,i){var a=i%n,c=Math.floor(i/n),in1=(a<h)===(x<h),in2=(c<h)===(y<h);if(!in1||k>2&&!in2)b.classList.add("dm")})}
function tap(i,b){if(!on||b.classList.contains("no"))return;if(i!==P.i){b.classList.add("no");miss++;var e=$("bad");e.className="";void e.offsetWidth;e.textContent=(mode?"−":"+")+f(T.sec,3);e.className="go";if(mode)end-=3e3;else pen+=3;return}
on=false;var id=D.am[P.b],nw=S.al.indexOf(id)<0;if(nw){S.al.push(id);save()}b.classList.add("ok");G.classList.add("fin");stars(b);
if(mode){cnt++;$("hd").textContent=f(T.cnt,cnt);var stop=performance.now();setTimeout(function(){end+=performance.now()-stop;go(any())},420);return}
var s=(performance.now()-t0)/1e3+pen;$("tm").textContent=f(T.sec,num(s));S.r.push([Math.round(s*10)/10,P.b,P.k,nw?1:0]);S.m=(S.m||0)+miss;miss=0;step++;if(step>2&&S.last!==dn){S.st=S.last===dn-1?(S.st||0)+1:1;S.last=dn}save();var w=$("ov");w.firstChild.textContent=T.f;w.style.paddingTop=w.style.paddingBottom=0;w.style[Math.floor(P.i/P.n)<P.n/2?"paddingTop":"paddingBottom"]="56%";w.className="ov go";setTimeout(function(){if(step>2)result();else go(daily(step))},1150)}
function stars(b){var r=b.getBoundingClientRect(),o=G.getBoundingClientRect();for(var i=0;i<7;i++){var s=document.createElement("span"),a=(i/7+.03)*6.283;s.className="sp";s.textContent="✦";s.style.left=r.left-o.left+r.width/2+"px";s.style.top=r.top-o.top+r.height/2+"px";s.style.setProperty("--x",Math.cos(a)*r.width*.95+"px");s.style.setProperty("--y",Math.sin(a)*r.width*.95-r.width*.2+"px");G.appendChild(s)}}
function any(){var st=cnt<3?Math.floor(Math.random()*2):Math.floor(Math.random()*3),L=st===1?D.b:D[st?"c":"a"],q;do{q=Math.floor(Math.random()*L.length)}while(seen[st+"-"+q]&&Object.keys(seen).length<150);seen[st+"-"+q]=1;var p=puz(st,Math.random,q);p.n=cnt<2?3:cnt<6?4:cnt<12?5:6;p.i=Math.floor(Math.random()*p.n*p.n);return p}
function start(){dn=today();mode=0;miss=0;if(S.d!==dn){S.d=dn;S.r=[];S.m=0;save()}step=S.r.length;$("bar").hidden=true;if(step>2){result();return}show("p1");go(daily(step))}
function prac(){mode=1;cnt=0;miss=0;seen={};$("bar").hidden=false;$("fill").style.width="100%";$("tm").textContent=f(T.sec,num(total));show("p1");go(any(),true)}
function over(){on=false;var b=G.children[P.i];if(b)b.classList.add("ok");G.classList.add("fin");var best=!S.bs||cnt>S.bs;if(best){S.bs=cnt;save()}setTimeout(function(){$("pn").textContent=f(T.prr,cnt);$("pb").textContent=f(T.best,S.bs);show("p3");book();top0("p3")},1100)}
function top0(id){var y=$(id).getBoundingClientRect().top+window.pageYOffset-12;window.scrollTo(0,Math.max(0,y<120?0:y))}
function sum(){return S.r.reduce(function(a,x){return a+x[0]},0)}
function result(){var h="";$("rs").innerHTML="";S.r.forEach(function(x,i){var d=document.createElement("div"),m=new Image(),p=document.createElement("i"),b=document.createElement("b"),c=document.createElement("span");m.src=src(x[1]);m.alt="";if(x[2])m.className="k"+x[2];p.appendChild(m);if(x[3]){var n=document.createElement("em");n.textContent="NEW";p.appendChild(n)}b.textContent=f(T.sec,num(x[0]));c.textContent=f(T.st,i+1);d.appendChild(c);d.appendChild(p);d.appendChild(b);$("rs").appendChild(d)});$("tt").textContent=f(T.sec,num(sum()));$("ms").textContent=S.m?f(T.mi,S.m):T.mi0;$("dy").hidden=!(S.st>1);$("dy").textContent=f(T.day,S.st);show("p2");book();top0("p2")}
function book(){$("an").textContent=S.al.length+" / "+D.ar.length;var b=$("ab");if(!b.firstChild){if(!$("al").open)return;D.ar.forEach(function(i){var m=new Image();m.loading="lazy";m.width=208;m.height=208;m.alt="";m.src=src(i);b.appendChild(m)})}[].forEach.call(b.children,function(m,i){m.className=S.al.indexOf(i)<0?"q":""})}
function share(btn,x){var u=location.href.split(/[?#]/)[0].replace(/index\.html$/,""),t=btn.textContent;function ok(){btn.textContent=T.ok;setTimeout(function(){btn.textContent=t},1800)}function old(){var a=document.createElement("textarea");a.value=x+"\n"+u;a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();try{document.execCommand("copy");ok()}catch(e){}document.body.removeChild(a)}
if(navigator.share&&/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent))navigator.share({text:x+"\n"+u}).catch(function(){});else if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(x+"\n"+u).then(ok,old);else old()}
function date(){var d=new Date();try{return d.toLocaleDateString(F.l,{month:"long",day:"numeric"})}catch(e){return d.getMonth()+1+"/"+d.getDate()}}
$("go").onclick=start;$("pg").onclick=prac;$("pa").onclick=prac;$("bk").onclick=start;
$("sh").onclick=function(){share(this,T.t+" · "+date()+"\n"+S.r.map(function(x){return x[0]<6?"🟩":x[0]<15?"🟨":"🟧"}).join("")+" "+f(T.sec,num(sum()))+" · "+(S.m?f(T.mi,S.m):T.mi0))};
$("ps").onclick=function(){share(this,T.t+"\n"+T.pr+": "+f(T.prr,cnt))};
$("al").ontoggle=book;
document.addEventListener("visibilitychange",function(){if(document.hidden)hid=performance.now();else if(hid){var d=performance.now()-hid;hid=0;if(on&&!mode)t0+=d;if(on&&mode)end+=d}});
setInterval(clock,100);
$("dt").textContent=date();book();
if(S.d===dn&&S.r&&S.r.length>2){step=3;result();window.scrollTo(0,0)}
})();
