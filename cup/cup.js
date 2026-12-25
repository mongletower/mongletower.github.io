// 몬스터 월드컵 (고른 결과는 어디에도 보내지 않음) · 자료 = window.CUP (d-<언어>.js)
(function(){
var C=window.CUP,M=C.m,G=C.g,T=C.t,BY={},cur=[],win=[],lost=[],p=0,back=[],busy=0,size=32,file=null,url="",timer=0;
M.forEach(function(m){BY[m[0]]=m});
function $(i){return document.getElementById(i)}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function pic(k){return "../../cup/m/"+k+".webp"}
function bg(k){return "../../cup/bg/"+k.slice(0,2)+".webp"}
function f2(s,a){return s.replace(/\{(\w)\}/g,function(_,x){return a[x]})}
function num(n){return String(n).replace(/\B(?=(\d{3})+$)/g,",")}
function meet(k){var n=+k.slice(0,2);return f2(T.meet,{r:G[n-1],a:num((n-1)*500+1),b:num(n*500)})}
function mix(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function draw(n){var cap=Math.max(1,n/16),c={},o=[];mix(M.slice()).some(function(m){c[m[1]]=c[m[1]]||0;if(c[m[1]]<cap){c[m[1]]++;o.push(m[0])}return o.length===n});return o}
function show(i){["p0","p1","p2"].forEach(function(x){$(x).hidden=x!==i});document.body.className=i==="p0"?"":i==="p2"?"on end":"on"}
function top0(){var t=$("cup").getBoundingClientRect().top;if(t<0||t>120)window.scrollBy(0,t-8)}
function pre(){for(var i=2*p+2;i<2*p+6&&i<cur.length;i++){(new Image()).src=pic(cur[i]);(new Image()).src=bg(cur[i])}}
function card(b,k){var m=BY[k];b.className="cd";b.style.backgroundImage="url("+bg(k)+")";b.querySelector("img").src=pic(k);b.querySelector("b").textContent=m[2];b.querySelector("small").textContent=G[m[1]]+(m[3]?" · "+T.boss:"");b.setAttribute("aria-label",m[2])}
function pair(){
 var n=cur.length,done=size-n+p;card($("a"),cur[2*p]);card($("b"),cur[2*p+1]);
 $("rd").textContent=T.rd[n];$("ct").textContent=n>2?(p+1)+" / "+n/2:"";$("fill").style.width=done/(size-1)*100+"%";
 $("un").disabled=!back.length;
 var v=$("vs");v.classList.remove("in");void v.offsetWidth;v.classList.add("in");
 var o=$("ov");clearTimeout(timer);o.className="ov";if(p===0){o.firstChild.textContent=T.rd[n];void o.offsetWidth;o.className="ov go";timer=setTimeout(function(){o.className="ov"},1100)}
 pre()
}
function pick(s){
 if(busy||$("p1").hidden)return;busy=1;var w=cur[2*p+s],l=cur[2*p+1-s];back.push([cur,win.slice(),lost.slice(),p]);
 $(s?"b":"a").classList.add("y");$(s?"a":"b").classList.add("n");$("ov").className="ov";win.push(w);lost.push(l);p++;
 setTimeout(function(){busy=0;if(2*p>=cur.length){cur=win;win=[];p=0;if(cur.length===1){done(cur[0]);return}}pair()},430)
}
function start(n){size=n;cur=draw(n);win=[];lost=[];p=0;back=[];busy=0;show("p1");try{history.pushState({c:1},"")}catch(e){}pair();top0()}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
var FT=(C.l==="ja"?'"Hiragino Sans","Yu Gothic UI",Meiryo,':"")+'system-ui,-apple-system,"Apple SD Gothic Neo","Malgun Gothic","Hiragino Sans","Yu Gothic UI","Noto Sans KR","Noto Sans JP",sans-serif';
function fit(x,s,w,z,b){do{x.font=b+" "+z+"px "+FT;z-=2}while(x.measureText(s).width>w&&z>20);return z}
function paint(k,then){
 var c=document.createElement("canvas"),x=c.getContext("2d"),W=900,H=1125,a=new Image(),b=new Image(),g=new Image(),n=3;c.width=W;c.height=H;
 function ok(){if(--n)return;try{
  x.imageSmoothingQuality="high";x.drawImage(a,0,0,W,H);
  var r=x.createRadialGradient(W/2,520,60,W/2,520,520);r.addColorStop(0,"rgba(255,255,255,.72)");r.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=r;x.fillRect(0,0,W,H);
  x.save();x.shadowColor="rgba(70,40,100,.35)";x.shadowBlur=26;x.shadowOffsetY=12;x.drawImage(b,W/2-330,196,660,660);x.restore();
  x.textAlign="center";x.textBaseline="middle";
  fit(x,T.card,620,46,800);var w=x.measureText(T.card).width+92;x.fillStyle="#fff";rr(x,(W-w)/2,58,w,88,44);x.fill();x.fillStyle="#cf3f86";x.fillText(T.card,W/2,104);
  var mx=720,my=770;x.fillStyle="#fff";[-1,1].forEach(function(s){x.beginPath();x.moveTo(mx+s*4,my);x.lineTo(mx+s*66,my);x.lineTo(mx+s*78,my+122);x.lineTo(mx+s*42,my+100);x.lineTo(mx+s*12,my+128);x.closePath();x.fill()});
  x.fillStyle="#f05a96";[-1,1].forEach(function(s){x.beginPath();x.moveTo(mx+s*10,my);x.lineTo(mx+s*56,my);x.lineTo(mx+s*66,my+106);x.lineTo(mx+s*40,my+88);x.lineTo(mx+s*18,my+110);x.closePath();x.fill()});
  [[76,"#fff"],[66,"#ffc436"],[52,"#ffde76"]].forEach(function(q){x.fillStyle=q[1];x.beginPath();x.arc(mx,my,q[0],0,7);x.fill()});x.fillStyle="#b2600c";x.font="800 78px "+FT;x.fillText("1",mx,my+4);
  x.fillStyle="#fff";rr(x,50,882,W-100,178,40);x.fill();x.fillStyle="#cf3f86";fit(x,BY[k][2],W-170,66,800);x.fillText(BY[k][2],W/2,944);x.fillStyle="#6d5686";fit(x,meet(k),W-170,32,700);x.fillText(meet(k),W/2,1014);
  var lh=84,lw=g.width*lh/g.height;x.save();x.shadowColor="rgba(60,30,90,.5)";x.shadowBlur=10;x.drawImage(g,28,24,lw,lh);x.restore();
  x.lineWidth=7;x.strokeStyle="rgba(60,26,100,.62)";x.lineJoin="round";x.fillStyle="#fff";x.font="700 30px "+FT;x.strokeText("mongletower.github.io",W/2,1093);x.fillText("mongletower.github.io",W/2,1093);
  c.toBlob(function(z){then(z)},"image/jpeg",.9)}catch(e){then(null)}}
 [a,b,g].forEach(function(i){i.onload=ok;i.onerror=function(){then(null)}});a.src=bg(k);b.src=pic(k);g.src=C.logo
}
function done(k){
 var m=BY[k],q=lost.slice(-3),u=C.url+k+".html",t=f2(T.txt,{n:m[2]});url=u;show("p2");$("fill").style.width="100%";
 $("wn").textContent=m[2];$("wr").textContent=meet(k)+(m[3]?" · "+T.boss:"");
 var i=$("pic");i.src="../../cup/c/"+k+".jpg";i.alt=m[2];i.className="pc";$("sv").removeAttribute("href");$("sv").hidden=$("hold").hidden=true;
 paint(k,function(z){if(!z)return;var o=URL.createObjectURL(z);i.src=o;i.className="pc big";var s=$("sv");s.href=o;s.download="mongle-monster-"+k+".jpg";s.hidden=$("hold").hidden=false});
 var w=$("tp");w.innerHTML="";[[q[2],T.two],[q[1],T.semi],[q[0],T.semi]].forEach(function(e){if(!e[0])return;var d=el("div"),j=el("img");j.src=pic(e[0]);j.alt="";j.width=j.height=448;j.style.backgroundImage="url("+bg(e[0])+")";d.appendChild(el("small","",e[1]));d.appendChild(j);d.appendChild(el("b","",BY[e[0]][2]));w.appendChild(d)});
 $("lx").href="https://x.com/intent/post?text="+encodeURIComponent(t+"\n"+T.tag)+"&url="+encodeURIComponent(u);
 $("lt").href=C.l==="ja"?"https://social-plugins.line.me/lineit/share?url="+encodeURIComponent(u):"https://www.threads.net/intent/post?text="+encodeURIComponent(t+" "+u);
 $("sg").onclick=function(){if(navigator.share)navigator.share({text:t,url:u}).catch(function(){});else copy()};
 top0()
}
function copy(){var c=$("cp"),o=function(){c.textContent=T.copied;setTimeout(function(){c.textContent=T.copy},2200)};
 function old(){var t=document.createElement("textarea");t.value=url;t.style.position="fixed";t.style.opacity=0;document.body.appendChild(t);t.select();try{document.execCommand("copy")}catch(e){}document.body.removeChild(t);o()}
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(url).then(o,old);else old()}
[].forEach.call(document.querySelectorAll(".sz button"),function(b){b.onclick=function(){size=+b.getAttribute("data-n");[].forEach.call(document.querySelectorAll(".sz button"),function(x){x.setAttribute("aria-pressed",x===b)});$("go").textContent=f2(T.go,{0:T.sz[size]})}});
$("go").onclick=function(){start(size)};
$("a").onclick=function(){pick(0)};$("b").onclick=function(){pick(1)};
$("un").onclick=function(){if(busy||!back.length)return;var s=back.pop();cur=s[0];win=s[1];lost=s[2];p=s[3];pair()};
$("qt").onclick=function(){try{history.back()}catch(e){show("p0")}setTimeout(function(){if($("p0").hidden){show("p0");top0()}},250)};
$("ag").onclick=function(){start(size)};$("cp").onclick=copy;
document.addEventListener("keydown",function(e){if($("p1").hidden)return;if(e.key==="ArrowLeft")pick(0);else if(e.key==="ArrowRight")pick(1)});
window.addEventListener("popstate",function(){if($("p0").hidden){show("p0");top0()}});
window.__cup={state:function(){return{cur:cur.length,p:p,size:size,win:win.length,lost:lost.length}}}
})();
