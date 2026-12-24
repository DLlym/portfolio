const $=s=>document.querySelector(s), main=$('main'),box=$('#light'),mailBox=$('#mail');

const range=(k,a,b)=>Array.from({length:b-a+1},(_,i)=>k+(a+i));
const works=[
 ['glidejoy','乐滑','滑雪 App · UI/UX','a4',range('a',4,22),'从出发前查询雪场、预约跟拍，到雪道上的滑行记录，再到滑行后的社区分享，乐滑把一次滑雪出行串联在五个功能分区里。冰雪蓝与原创小狐狸形象贯穿各个界面。'],
 ['gulefu','古乐赋','传统乐器 · 微信小程序','b1',range('b',1,38),'一件传统乐器听起来是什么样？从翻阅图鉴、试听音色到模拟弹奏，初学者可以跟着节拍练习曲目，也可以在传习课堂里寻找线下活动。'],
 ['zijing','紫晶·智驾','智能座舱 · HMI','a24',range('a',24,35),'围绕昼夜驾驶场景，梳理中控屏与仪表盘的信息层级。导航、音乐播放与车辆状态各有固定的位置，方便驾驶者快速找到当下需要的信息。'],
 ['banshanjian','半山间','民宿品牌 · 视觉识别','a37',range('a',37,44),'“一半山野，一半烟火。”将山峦轮廓与建筑空间提炼成几何标识，以黑色和明黄为主色，延展到民宿导视、办公用品与文创物料。'],
 ['plant','超能植愈','品牌官网 · Web','plant',['a46'],'从鸢尾、玫瑰等植物中提取色彩与形态，用柔和的光影和绿色基调串起品牌故事、植物成分与产品展示。'],
 ['advertising','广告设计','视觉广告 · 平面设计','ad1',['ad1','ad2'],'围绕视觉传播与广告表现展开的平面设计作品，以版式、图像和视觉节奏组织信息，呈现完整的广告设计方案。']
].map(([id,name,type,cover,pages,desc])=>({id,name,type,cover,pages,desc}));
let current=0,frame=0,origin='gallery';
const image=k=>`images/${k}${k.startsWith('ad')?'.jpg':'.webp'}`,num=i=>String(i+1).padStart(2,'0');
function icon(key){return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[key].map(([tag,attr])=>`<${tag} ${Object.entries(attr).map(([k,v])=>`${k}="${v}"`).join(' ')}/>`).join('')}</svg>`}
document.querySelectorAll('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon));
let loop,observer,first=true,finishIntro;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),clamp=x=>Math.max(0,Math.min(1,x)),english=['Glidejoy','Gulefu','Zijing','Banshanjian','Botanical'];
const roll=word=>`<span class="roll"><span>${word}　${word}　</span><span aria-hidden="true">${word}　${word}　</span></span>`;
// The source is a continuous take. Extend off-screen exits before the next pass.
const period=12.4;
function floatingCard([key,front]){
 return `<div class="sheet ${front?'near':'far'}"><i class="halo"></i><div class="print"><img class="art" src="${image('depth/'+key)}" alt="" draggable="false"></div></div>`;
}
function pose(keys,t){
 let i=0;
 while(i<keys.length-2&&t>keys[i+1][0])i++;
 const a=keys[Math.max(0,i-1)],b=keys[i],c=keys[i+1],d=keys[Math.min(keys.length-1,i+2)];
 const dt=c[0]-b[0],u=(t-b[0])/dt,v=1-u;
 return b.map((value,k)=>value*v*v*(1+2*u)+c[k]*u*u*(1+2*v)+dt*u*v*(v*(c[k]-a[k])/(c[0]-a[0])-u*(d[k]-value)/(d[0]-b[0])));
}
function shift(d){const total=works.length;current=(current+d+total)%total;const w=works[current];document.querySelectorAll('.panel').forEach((el,i)=>{const n=(i-current+total+2)%total-2;el.dataset.pos=n;el.tabIndex=n? -1:0;el.style.setProperty('--n',n);el.style.setProperty('--abs',Math.abs(n));el.style.zIndex=3-Math.abs(n)});$('.caption a').href='#'+w.id;$('.caption a').innerHTML=`<strong>${w.name} ${icon('ArrowUpRight')}</strong><small>${num(current)} / ${String(works.length).padStart(2,'0')}　${w.type}</small>`}
function home(route){
 const existing=!!$('.hero'),play=first&&!location.hash&&!reduced.matches;first=false;
 const jump=()=>{const target=document.querySelector('[data-section="'+(['index','gallery','contact'].includes(route)?route:'home')+'"]');if(target)target.scrollIntoView({behavior:existing&&!reduced.matches?'smooth':'instant'})};
 if(existing){jump();return}
 observer?.disconnect();document.body.classList.add('landing');
 main.innerHTML=`<div class="runway" data-section="home"><section class="hero">
 <h1 lang="en"><span>Designed<br>already</span><span>Now make<br>it (move)</span></h1>
 <div class="flight" aria-hidden="true">${paths.map(floatingCard).join('')}</div>
 <div class="micro"><span>侯涛，视觉传达设计师。<br>关注界面、品牌与数字体验。</span><span>从滑雪出行到传统乐器，<br>探索不同场景下的交互设计。</span><a href="#gallery">向下滚动，浏览作品 ↓</a></div>
 </section></div>
 <section class="gallery" data-section="gallery"><div class="stage"><h2>Selected works<span> (${String(works.length).padStart(2,'0')})</span></h2><div class="rack">${works.map(w=>`<button class="panel" aria-label="${w.name}"><img src="${image(w.cover)}" draggable="false" alt="${w.name}"></button>`).join('')}</div><div class="caption"><button class="round" aria-label="上一个项目">${icon('ArrowLeft')}</button><a aria-live="polite"></a><button class="round" aria-label="下一个项目">${icon('ArrowRight')}</button></div></div></section>
 <section class="directory" data-section="index"><h2>Index <sup>作品索引</sup></h2>${works.map((w,i)=>`<a class="entry" href="#${w.id}"><small>${num(i)}</small><strong>${w.name}</strong><span>${w.type}</span><img loading="lazy" src="${image(w.cover)}" alt="">${icon('ArrowUpRight')}</a>`).join('')}</section>
 <section class="reach" data-section="contact"><h2>Let’s make<br>something<br>(${roll('together')})</h2><p>欢迎联系我，聊聊你的设计想法。</p><div><a class="pill" href="mailto:dl20060107@qq.com">发送邮件 ${icon('ArrowUpRight')}</a><button class="pill pale">复制邮箱 ${icon('Copy')}</button></div><output aria-live="polite"></output></section>
 <footer><div><h2>从一个想法<br>开始。</h2><a href="mailto:dl20060107@qq.com">dl20060107@qq.com ↗</a></div><div><small>作品</small>${works.map(w=>`<a href="#${w.id}">${w.name}</a>`).join('')}</div><div><small>导航</small><a href="#about">关于我</a><a href="#index">作品索引</a><a href="#home">返回顶部 ↑</a></div><div class="signature"><div class="sig"><i></i><i></i></div>Hou Tao</div><div class="credit">© 2026 侯涛　 /　 Portfolio</div></footer>`;
 shift(0);$('.reach button').onclick=async()=>{try{await navigator.clipboard.writeText('dl20060107@qq.com');$('.reach output').textContent='已复制 dl20060107@qq.com'}catch{$('.reach output').textContent='dl20060107@qq.com'}};
 const rack=$('.rack');let x=null,drag=false;
 rack.onpointerdown=e=>{x=e.clientX;drag=false;e.target.setPointerCapture(e.pointerId)};rack.onpointercancel=()=>x=null;
 rack.onpointerup=e=>{if(x!==null&&Math.abs(x-e.clientX)>28){drag=true;shift(Math.sign(x-e.clientX))}x=null};
 rack.onclick=e=>{const btn=e.target.closest('button');if(!btn||drag&&e.detail)return;let n=+btn.dataset.pos;if(n)shift(n);else {origin='gallery';location.hash=works[current].id}};
 $('.caption a').onclick=()=>origin='gallery';document.querySelectorAll('.entry').forEach(a=>{
  a.onclick=()=>origin='index';
  a.onpointermove=e=>{if(innerWidth>760&&!reduced.matches)a.querySelector('img').style.left=Math.max(25,Math.min(59,e.clientX/innerWidth*100-10))+'%'};
 });
 document.querySelectorAll('.caption button').forEach((b,i)=>b.onclick=()=>shift(i?1:-1));
 const hero=$('.hero'),cards=[...$('.flight').children],titles=$('.hero h1'),micro=$('.micro'),gallery=$('.gallery'),foot=$('footer');
 const layers=cards.map((card,i)=>({card,keys:paths[i][2],print:card.querySelector('.print'),halo:card.querySelector('.halo'),spring:{x:0,y:0,vx:0,vy:0,press:0}}));
 // Apply a local spring offset without modifying the recorded flight paths.
 const pointer={x:0,y:0,at:-Infinity};let previousFrame=0;
 hero.onpointermove=e=>{
   if(reduced.matches||loading||!e.isPrimary)return;
   pointer.x=e.clientX;pointer.y=e.clientY;pointer.at=performance.now();
 };
 hero.onpointerdown=e=>{if(e.pointerType==='touch'&&!e.target.closest('a'))hero.onpointermove(e)};
 hero.onpointerleave=hero.onpointercancel=()=>{pointer.at=-Infinity};
 function springStep(s,x,y,radius,power,dt,i){
   const rx=x-pointer.x,ry=y-pointer.y,d=Math.hypot(rx,ry);
   const u=clamp(1-d/radius),weight=power*u*u*(3-2*u);
   const amount=weight*radius*.33;
   const targetX=amount*(rx/Math.max(30,d)+.13*Math.cos(i*2.4));
   const targetY=amount*(ry/Math.max(30,d)+.13*Math.sin(i*2.4));
   const steps=Math.ceil(dt*120)||1,h=dt/steps;
   for(let k=0;k<steps;k++){
     s.vx+=((targetX-s.x)*460-s.vx*29)*h;
     s.vy+=((targetY-s.y)*460-s.vy*29)*h;
     s.x+=s.vx*h;s.y+=s.vy*h;
   }
   s.press+=(weight-s.press)*(1-Math.exp(-dt*17));
 }
 let timer,prev=0;
 window.onscroll=()=>{const y=scrollY;clearTimeout(timer);timer=setTimeout(()=>document.body.classList.remove("hidebar"),380);if(Math.abs(y-prev)>5){document.body.classList.toggle('hidebar',y>prev&&y>100);prev=y}document.body.classList.toggle('darkbar',foot.getBoundingClientRect().top<70)};
 const loader=$('.loader'),start=performance.now();let loading=play,born=start;
 function end(){born=performance.now();loading=false;loader.hidden=true;document.body.classList.remove('loading');main.inert=$('header').inert=false;window.removeEventListener('keydown',escape)}
 function escape(e){if(e.key==='Escape')end()}
 finishIntro=end;if(play){loader.hidden=false;document.body.classList.add('loading');main.inert=$('header').inert=true;loader.querySelector('button').onclick=end;window.addEventListener('keydown',escape)}
 const mark=loader.querySelector('.sig'),pct=loader.querySelector('span'),dest=$('.brand .sig');
 function draw(now){
 const t=(now-start)/1000,w=innerWidth,h=innerHeight,still=reduced.matches;
 if(loading){const k=clamp((t-2.42)/.68),l=k*k*(3-2*k),r=dest.getBoundingClientRect();pct.textContent=Math.round(100*clamp(t/2.37))+'%';pct.style.opacity=1-k*5;mark.style.transform=`translate(-50%,-50%) translate(${(r.left+r.width/2-w/2)*l}px,${(r.top+r.height/2-h/2)*l}px) scale(${1-l*(1-r.width/72)})`;if(k===1||still)end()}
 if(!loading&&scrollY<gallery.offsetTop){
 const p=still?0:clamp(scrollY/Math.max(1,gallery.offsetTop-h)),q=p*p*(3-2*p);
 const elapsed=Math.max(0,(now-born)/1000),time=still?2:Math.max(0,elapsed-.9)+q*1.2;
 const intro=still?1:1-(1-clamp(elapsed/.78))**3;
 titles.style.transform=`translateY(${-q*32}vh)`;titles.style.opacity=1-clamp(p*2);micro.style.opacity=1-clamp(p*3);
 const height=hero.clientHeight,unit=Math.min(w/960,height/489),portrait=w/height<.94;
 const dt=Math.max(0,Math.min(.05,(now-previousFrame)/1000));previousFrame=now;
 const radius=portrait?Math.min(230,w*.48):Math.min(340,Math.max(165,Math.min(w*.21,height*.38)));
 const power=still?0:(1-clamp((now-pointer.at-100)/235))*(1-clamp(p*3))*intro;
 layers.forEach(({card,keys,print,halo,spring},i)=>{
   const start=keys[0][0],end=keys[keys.length-1][0];
   const local=time<start?time:start+((time-start)%period);
   const tail=Math.max(0,local-277/30);
   const t=local+.42*tail*tail;
   if(t<start||t>=end){card.hidden=true;spring.x=spring.y=spring.vx=spring.vy=spring.press=0;return}
   card.hidden=false;
   const [,x,y,width,len,roll,opacity]=pose(keys,t);
   const alpha=clamp(opacity/100)*intro*(1-clamp((p-.36)/.58));
   const dx=(x-50)*w/100,dy=(y-50)*height/100;
   const scale=unit*(portrait?1.58:1)*(1+q*.27);
   const tilt=Math.sin(i*4.2+t*.86),fold=Math.cos(i*1.6+t*.72);
   const textZone=portrait?Math.max(clamp((.32-y/100)*14),clamp((y/100-.69)*10)):0;
   card.style.opacity=alpha*(1-.74*textZone);
   const px=dx*(1+q*.38),py=dy*(1+q*.38)-q*height*.19;
   if(!still&&(power||spring.press>.0001||Math.abs(spring.x)+Math.abs(spring.y)>.01)){
     springStep(spring,w/2+px,height/2+py,radius,power,dt,i);
   }else spring.x=spring.y=spring.vx=spring.vy=spring.press=0;
   const bend=spring.x/radius,press=spring.press;
   card.style.transform=`translate(-50%,-50%) translate3d(${px+spring.x}px,${py+spring.y}px,0) scale(${scale})`;
   print.style.transform=`perspective(520px) rotateZ(${roll+bend*23}deg) rotateY(${tilt*19-bend*37}deg) rotateX(${fold*16+spring.y/radius*30}deg) skewX(${tilt*5}deg) scale(${width/80*(1-.21*press)},${len/102*(1+.065*press)})`;
   print.style.setProperty('--warm',`${Math.sin(i*2.1+t*1.7)*100}%`);
   halo.style.transform=`rotate(${Math.atan2(dy,dx)}rad) scale(${.52+.32*fold},${len/110})`;
 });}
 loop=requestAnimationFrame(draw)}
 observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}));document.querySelectorAll('.entry,.reach h2,.signature,.stage h2').forEach(el=>{el.classList.add('reveal');observer.observe(el)});
 jump();window.onscroll();loop=requestAnimationFrame(draw);
}
function render(){
 if(finishIntro&&document.body.classList.contains("loading"))finishIntro();box.close();mailBox.close();main.onwheel=null;
 const route=location.hash.slice(1)||'home',i=works.findIndex(w=>w.id===route);
 document.body.classList.remove('hidebar','darkbar');
 if(i>=0||route==="about")first=false;
 if(i<0&&route!=='about'){home(route);return}
 cancelAnimationFrame(loop);observer?.disconnect();window.onscroll=null;document.body.classList.remove('landing');
 if(route==='about'){
  main.innerHTML=`<article class="about"><div class="about-top"><div><small>ABOUT ME / 侯涛</small><h1>设计，让体验自然发生。</h1><p>视觉传达设计本科生，湖南常德。关注人与产品的连接，享受把复杂需求梳理成清晰、温暖体验的过程。</p><button>联系我 ${icon('ArrowUpRight')}</button></div><img class="portrait" src="images/portrait.png" alt="侯涛个人照片"></div><section class="resume-section"><small>EDUCATION / 教育背景</small><h2>湖南应用技术学院</h2><p>视觉传达设计 · 本科　2023.09—2027.06<br>主修 UI、网页、品牌、版式与 IP 设计　·　GPA 3.8 / 5.0</p></section><section class="resume-section"><small>SELECTED PROJECTS / 项目经验</small><div class="resume-row"><span>2026.09.10—2026.12.05</span><div><h2>「古乐赋」传统乐器微信小程序</h2><p>面向传统乐器初学者，设计乐器图鉴、音色试听和模拟弹奏界面。将节拍练习与传习课堂串联起来，帮助用户从认识乐器过渡到动手练习。</p></div></div><div class="resume-row"><span>2026.04—05</span><div><h2>「乐滑」滑雪 App</h2><p>独立负责全流程界面设计。规划 5 个功能 Tab 与 20+ 个界面，串联内容社区、雪场服务、滑行记录和滑雪约拍流程。</p></div></div><div class="resume-row"><span>2025.10—12</span><div><h2>「半山间」民宿品牌视觉</h2><p>从品牌定位到视觉识别系统独立完成。设计标志、中英文字体、色彩和 IP 形象，延展办公、导视、文创物料 20 余项，并制作 101 页 VIS 手册。</p></div></div><div class="resume-row"><span>2024.07—09</span><div><h2>返家乡 · 送法入乡</h2><p>担任宣传组长，参与乡村普法宣传，发放 300 余份手册，入户走访 56 户，并负责海报、素材整理与拍摄剪辑。</p></div></div></section><section class="resume-section"><small>TOOLS / 设计工具</small><div class="tags">${['Figma','MasterGo','Illustrator','Photoshop','Codex','Cemini'].map(x=>`<span>${x}</span>`).join('')}</div></section><section class="resume-section"><small>RECOGNITION / 获奖记录</small><p>2024 学院写生一等奖 · 送法入乡优秀志愿者 · 东方设计学院奖<br>2025 湖南省大学生市场调查与分析大赛校级三等奖</p></section><section class="resume-section resume-download"><small>RESUME / 文本简历</small><h2>完整文本简历</h2><p>查看完整的个人经历、项目经验、技能与获奖信息。</p><a class="pill" href="files/%E4%BE%AF%E6%B6%9B%E7%AE%80%E5%8E%86.pdf" target="_blank" rel="noopener">查看完整简历 ${icon('ArrowUpRight')}</a></section></article>`;
  $('article button').onclick=contactMe;
 }else{
  current=i;const w=works[i],next=works[(i+1)%works.length];
  main.innerHTML=`<div class="wrap"><a href="#${origin}">${icon('ArrowLeft')} 返回${origin==='index'?'总览':'展厅'}</a><div class="intro"><small>${w.type}</small><h1>${w.name}</h1><p>${w.desc}</p></div>${w.id==='gulefu'?`<section class="film-room"><div class="film-head"><div><small>WATCH THE PROJECT</small><h2>项目演示</h2><p>从乐器图鉴到互动练习，看看古乐赋如何让传统乐器变得更容易亲近。</p></div><span>01 — FILM</span></div><video controls playsinline preload="none" poster="${image('b36')}" aria-label="古乐赋项目演示"><source src="videos/gulefu-project.mp4" type="video/mp4"></video><div class="film-head second"><div><small>INTERACTION WALKTHROUGH</small><h2>交互体验演示</h2><p>跟随操作演示，体验页面跳转与核心功能。</p></div><span>02 — PLAY</span></div><video controls playsinline preload="none" poster="${image('b3')}" aria-label="古乐赋交互视频"><source src="videos/gulefu-interaction.mp4" type="video/mp4"></video></section>`:''}<div class="pages">${w.pages.map((k,j)=>`<button title="放大查看"><img loading="${j?'lazy':'eager'}" width="2160" height="${k==='a46'?10537:k==='b18'?2984:k==='ad1'?9142:k==='ad2'?5615:k.startsWith('b')?1528:1216}" style="height:auto" src="${image(k)}" alt="${w.name} · ${num(j)}"></button>`).join('')}</div><a class="next" href="#${next.id}">下一项 · ${next.name} ${icon('ArrowRight')}</a></div>`;
  document.querySelectorAll('.pages button').forEach((b,j)=>b.onclick=()=>{box.showModal();show(j)});
 }
 const root=main.firstElementChild;root?.classList.add('page-enter');
 const revealTargets=main.querySelectorAll('.tile,.film-head,.film-room video,.pages button,.resume-section,.about-top,article>small');
 if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver'in window){observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:0,rootMargin:'0px 0px -5% 0px'});revealTargets.forEach(e=>{e.classList.add('reveal');observer.observe(e)})}else revealTargets.forEach(e=>e.classList.add('visible'));
 window.scrollTo(0,0);document.querySelectorAll('video').forEach(v=>v.onplay=()=>document.querySelectorAll('video').forEach(o=>{if(o!==v)o.pause()}));
}
function show(j){
 const w=works[current],n=w.pages.length;frame=(j+n)%n;
 $('.viewer img').src=image(w.pages[frame]);$('.viewer img').alt=w.name+num(frame);$('.tools span').textContent=`${num(frame)} / ${n}`;
 document.querySelectorAll('[data-move]').forEach(b=>b.style.display=n===1?'none':'');
 zoom(false);
}
const viewer=$('.viewer'),photo=viewer.querySelector('img');let swipe=null,lastTouch=-Infinity;
function zoom(big,e){
 const r=photo.getBoundingClientRect();
 const x=e&&r.width?clamp((e.clientX-r.left)/r.width):.5,y=e&&r.height?clamp((e.clientY-r.top)/r.height):.5;
 viewer.classList.toggle('big',big);$('#zoom').innerHTML=icon(big?'ZoomOut':'ZoomIn');
 viewer.scrollTo(big?photo.clientWidth*x-viewer.clientWidth/2:0,big?photo.clientHeight*y-viewer.clientHeight/2:0);
}
viewer.onpointerdown=e=>{

 if(!e.isPrimary||e.pointerType==='mouse'){swipe=null;return}
 swipe=[e.clientX,e.clientY];
};
viewer.onpointercancel=()=>{swipe=null};
viewer.onpointerup=e=>{
 if(!swipe)return;
 const dx=swipe[0]-e.clientX,dy=swipe[1]-e.clientY;swipe=null;
 lastTouch=performance.now();
 if(!viewer.classList.contains('big')&&Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)*1.4)show(frame+Math.sign(dx));
 else if(e.target===photo&&Math.hypot(dx,dy)<10)zoom(!viewer.classList.contains('big'),e);
};
$('#zoom').onclick=()=>zoom(!viewer.classList.contains('big'));
photo.onclick=e=>{if(performance.now()-lastTouch>550)zoom(!viewer.classList.contains('big'),e)};
document.querySelectorAll('[data-move]').forEach(b=>b.onclick=()=>show(frame+Number(b.dataset.move)));
function contactMe(){$('output').textContent='';mailBox.showModal()}

$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('#mail a').textContent.trim());$('output').textContent='邮箱已复制'}catch{$('output').textContent='请手动选择邮箱地址复制'}};
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
window.onkeydown=e=>{const d=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0;if(!d||mailBox.open)return;if(box.open)show(frame+d);else if($('.stage')&&Math.abs($('.stage').getBoundingClientRect().top)<innerHeight*.5)shift(d)};
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.hash&&a.hash===location.hash&&$('.hero')){e.preventDefault();home(a.hash.slice(1))}});
history.scrollRestoration='manual';window.onhashchange=render;render();










