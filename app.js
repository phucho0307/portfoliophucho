const esc=s=>s.replaceAll('<','&lt;')
const paths={
list:'M3 5h3v3H3z M10 6.5h11 M3 11h3v3H3z M10 12.5h11 M3 17h3v3H3z M10 18.5h11',
pin:'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13z M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
home:'M3 11 12 3l9 8M5 10v11h5v-7h4v7h5V10',
camera:'M2 7h5l2-3h6l2 3h5v13H2z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
coffee:'M3 9h14v6a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6zM17 10h2a3 3 0 0 1 0 6h-2M6 2v3m4-3v3m4-3v3',
print:'M6 8V3h12v5M6 17H2V8h20v9h-4M6 13h12v8H6zM17 11h1',
robot:'M5 8h14q2 0 2 2v9H3v-9q0-2 2-2M12 8V3m-2 0h4M8 12v3m8-3v3M1 12v4m22-4v4',
film:'M2 4h20v16H2zM7 4v16M17 4v16M2 9h5m10 0h5M2 15h5m10 0h5M7 12h10',
pause:'M9 6v12m6-12v12',play:'M7 4l12 8-12 8z',close:'M5 5l14 14M5 19 19 5',
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
leaf:'M3 21 16 8M6 18Q-2 5 21 3q0 22-15 15',
walk:'M15 4a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0M5 12l3-4 4-1 4 5h3M12 7l-2 7 5 3 1 5M10 14l-2 4-4 3'}
function icon(k,size=21){return '<svg aria-hidden="true" style="width:'+size+'px;height:'+size+'px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'}
const exp=cv.experience,proj=cv.projects,items=[...exp,...proj],icons=['home','camera','coffee','print','robot','film'],names=['Home',...exp.map(e=>e.name),'Projects','Contact'],ids=['home',...exp.map(e=>e.id),'projects','contact']
const $=s=>document.querySelector(s),paper=$('#paper'),main=$('main'),copy=$('#copy'),ticket=$('#ticket'),pause=$('#pause')
const contact='<a href="mailto:'+cv.contact.email+'">'+cv.contact.email+'</a>'
let paused=matchMedia('(prefers-reduced-motion:reduce)').matches,active=0
ticket.innerHTML=icons.map((k,i)=>'<button aria-label="'+names[i]+'" data-go="'+i+'">'+icon(k)+'</button>').join('')
const bullets=e=>'<ul>'+e.details.map(d=>'<li>'+esc(d)+'</li>').join('')+'</ul>'
const education='<p>Knox College · BS in Computer Science<br>Galesburg, IL · May 2028 · GPA 3.93/4.0</p>'
const skills='<h3>Technical skills</h3>'+Object.entries(cv.skills).map(([k,v])=>'<p><strong>'+k+'</strong> · '+v.join(', ')+'</p>').join('')
const rows=arr=>arr.map(e=>'<button class="row" data-open="'+e.id+'"><span>'+e.name+'</span><b>'+esc(e.metric)+'</b><small>'+(e.date||e.event||'Full-stack')+' · '+e.label+'</small></button>').join('')
function details(key){
 if(key==='index')return '<div class="eyebrow">Work index</div><h2 id="title">Phuc Ho</h2>'+education+contact+'<h3>Experience</h3>'+rows(exp)+'<h3>Projects</h3>'+rows(proj)+skills+'<button class="dark" id="printBtn">Print résumé</button>'
 let e=items.find(x=>x.id===key),i=items.indexOf(e),project=i>=4
 return (project?'<div class="eyebrow">'+(e.event||'Personal project')+'</div>':'')+'<h2 id="title">'+e.name+'</h2>'+(project?'':'<p>'+(e.division?e.division+'<br>':'')+e.role+'<br>'+e.date+' · '+e.place+'</p>')+'<p>'+e.summary+'</p>'+(project?'<div class="demo"><small>INTERACTIVE ILLUSTRATION</small><p id="line">'+(i===4?'Mưa vừa tạnh.':'A player submits a wildlife photo.')+'</p><button data-demo="'+i+'">'+(i===4?'Play collaboration demo':'Trace a lookup')+'</button></div>':'')+bullets(e)+'<div class="tags">'+e.stack.join(' · ')+'</div>'+(project?'<button class="dark" data-open="'+proj[5-i].id+'">Explore '+proj[5-i].name+'</button>':'<button class="dark" data-go="'+(i+1)+'">Visit shop</button>')
}
let timer,opened
function openPaper(key){
 clearInterval(timer);opened=key
 paper.innerHTML='<div class="paperhead">'+(key==='index'?'<button data-close>Return to street</button>':'<button data-open="index">'+icon('list',17)+' Work index</button>')+'<button aria-label="Close" data-close>'+icon('close')+'</button></div><article>'+details(key)+'</article>'
 if(!paper.open)paper.showModal()
 paper.scrollTop=0;paper.querySelector('[aria-label=Close]').focus({preventScroll:true})
 document.documentElement.style.overflow='hidden'
}
paper.onclose=()=>{clearInterval(timer);document.documentElement.style.overflow='';opened=null}
$('#print').innerHTML='<h2>Phuc Ho</h2>'+contact+education+items.map(e=>'<h3>'+e.name+' · '+(e.date||e.event||'Project')+'</h3>'+(e.role||'')+bullets(e)).join('')+skills
document.addEventListener('click',async ev=>{

 let b=ev.target.closest('button')
 if(!b){if(ev.target===paper)paper.close();return}
 let d=b.dataset
 if(d.go!==undefined)go(+d.go)
 if(d.open)openPaper(d.open)
 if(d.close!==undefined)paper.close()
 if(b===pause){paused=!paused;mode();dirty=true}
 if(b.id==='printBtn'){paper.close();setTimeout(()=>window.print(),100)}
 if(b.id==='email'){try{await navigator.clipboard.writeText(cv.contact.email);b.textContent='Copied'}catch{let r=document.createRange();r.selectNodeContents(copy.querySelector('a'));getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Email selected'}}
 if(d.demo){
 clearInterval(timer);let lines=d.demo==='4'?['<span style="color:#ffa789">An ▏</span>Mưa vừa tạnh.','Mưa vừa tạnh. <span style="color:#85dbbc">Mai ▏</span>Đèn trong hẻm','Mưa vừa tạnh. Đèn trong hẻm lần lượt sáng lên.','✓ Both edits merged into one draft.']:['Photo → Gemini vision','Species search → pgvector + BM25','Rerank candidates → cross-check GBIF and IUCN','✓ Return a structured species record.']
 let ix=0;const next=()=>{$('#line').innerHTML=lines[ix++];if(ix===lines.length){clearInterval(timer);b.textContent='Replay'}}
 b.textContent='Restart';timer=setInterval(next,1300);next()
 }
})
const stops=[0,1.4,11.4,21.4,31.4,43,45],keys=new Set(),seen=new Set()
let start=false,render,failed=false,target=0,distance=0,look=0,tilt=0,sway=0,shift=0,inside=0,enter=0,dirty=true,prev=0,clock=0,drag=null,auto=false
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),blend=(a,b,t)=>a+(b-a)*t
function letterArt(i){
 const sheet=document.createElement('canvas'),c=sheet.getContext('2d')
 sheet.width=920;sheet.height=1220
 const e=exp[i],ink='#19363a',red='#af3921'
 const bg=c.createLinearGradient(0,0,880,1220);bg.addColorStop(0,'#ffdf9d');bg.addColorStop(.25,'#ffefcb');bg.addColorStop(.8,'#fff5d7');bg.addColorStop(1,'#fad48a')
 c.fillStyle=bg;c.fillRect(0,0,920,1220)
 for(let j=0;j<26000;j++){c.fillStyle='rgba(92,55,16,.055)';c.fillRect(Math.random()*920,Math.random()*1220,Math.random()*5,2)}
 const line=(x,y,w,h,color=ink)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 const text=(s,y,font,col=ink)=>{c.fillStyle=col;c.font=font;c.textAlign='center';c.fillText(s,460,y,790)}
 c.strokeStyle='#b08145';c.lineWidth=3;c.strokeRect(25,25,870,1170)
 c.strokeStyle='#fffcda';c.lineWidth=13;c.strokeRect(6,6,908,1208)
 text('P H U C   H O    /    E X P E R I E N C E',118,'bold 32px monospace')
 line(70,159,780,6);line(70,171,780,2)
 text(e.name,305,'bold 105px Georgia')
 text('Software Engineer Intern',392,'italic 57px Georgia')
 text(e.date,466,'bold 39px monospace',red)
 line(70,515,780,3)
 for(let j=0;j<8;j++)line(83,588+j*43,[735,690,746,420,0,418,370,312][j],13,'#88705488')
 c.save();c.translate(681,864);c.rotate(-.2);c.strokeStyle=red;c.lineWidth=9
 for(let r of [113,95]){c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.stroke()}
 c.translate(-62,-62);c.scale(5.2,5.2);c.lineWidth=1.55;c.lineJoin='round';c.stroke(new Path2D(paths[icons[i+1]]));c.restore()
 line(70,1030,780,3)
 text('OPEN FILE',1135,'bold 71px monospace',red)
 return sheet
}
function mode(){pause.innerHTML=icon(paused?'play':'pause',18);pause.setAttribute('aria-label',paused?'Resume motion':'Reduce motion');pause.title=pause.ariaLabel}
mode()
function show(){
 const n=active,e=exp[n-1]
 $('#steps').hidden=!start||!!enter
 $('#ahead').disabled=n===6&&!hold
 $('#back').disabled=n===0&&!hold
 if(matchMedia('(pointer:coarse)').matches)$('#steps span').textContent='Hold the arrows to walk'
 const letter=$('#letter')
 letter.hidden=true;letter.removeAttribute('style')
 if(enter&&e){
  letter.dataset.open=e.id
  letter.setAttribute('aria-label','Open '+e.name+' experience')
  if(failed){letter.hidden=false;letter.style.backgroundImage='url('+letterArt(n-1).toDataURL()+')'}
 }
 main.className=(!start?'home ':'')+(enter?'inside ':'')+(n===5?'cinema':'')
 const btn=(id,name)=>'<button class="primary" data-go="'+id+'">'+name+'</button>'
 const actions=s=>'<div class="actions">'+s+'</div>'
 const tag=(s,k='pin')=>'<div class="eyebrow">'+icon(k,17)+s+'</div>'
 if(!start)copy.innerHTML=tag('Quận 1 · Sài Gòn')+'<h1>Phuc Ho<em>.</em></h1><p class="sub">Software Engineer</p>'+actions(btn(1,icon('walk',20)+'Walk the street')+'<span class="hint">Hold <kbd>↑</kbd> <kbd>↓</kbd> to walk</span>')
 else if(n===5)copy.innerHTML=tag('Rạp Bờ Sông','film')+'<h2>Selected projects</h2><div class="projects">'+proj.map((a,i)=>'<button data-open="'+a.id+'">'+icon(i?'leaf':'book')+'<span><strong>'+a.name+'</strong><small>'+a.metric+'</small></span></button>').join('')+'</div>'
 else if(n===6)copy.innerHTML=tag('Saigon after rain')+'<h2>Let’s talk.</h2><p>'+contact+'</p>'+actions('<button id="email" class="primary">Copy email</button><button class="link" data-go="0">Back home</button>')
 else if(n===0)copy.innerHTML=tag('Quận 1 · Sài Gòn')+'<h2>Phuc Ho</h2>'+actions(btn(1,'Visit first shop'))
 else if(enter)copy.innerHTML=tag(e.name,icons[n])+'<h2>'+e.metric.replace('<','&lt;')+'</h2><p>'+e.label+'</p>'+actions('<button class="pill" id="exit">Exit shop</button>')
 else copy.innerHTML=tag(e.shop,icons[n])+'<h2>'+e.name+'</h2><p>Software Engineer Intern<span class="dates">'+e.date+'</span></p>'+actions('<button class="primary" id="enter">'+(n===1?'Enter Observable Space':'Enter shop')+'</button><button class="link" data-go="'+(n+1)+'">'+(n===4?'View projects':'Next shop')+'</button>')
 Array.from(ticket.children).forEach((b,i)=>{b.classList.toggle('current',i===Math.min(n,5));b.classList.toggle('visited',seen.has(i));if(i===n)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')})
 let still=$('#still')
 if(failed&&start){
 still.style.backgroundImage='url('+(n>=5?'cinema':n?'shops':'pov')+'.webp)'
 still.style.backgroundSize=n&&n<5?'200% 200%':'cover';still.style.backgroundPosition=n&&n<5?((n-1)%2*100)+'% '+(Math.floor((n-1)/2)*100)+'%':'center'
 }else if(!start)still.removeAttribute('style')
 still.style.opacity=start&&render?'0':'1'
}
let arrival=false,face=0,guard=0
function go(n){
 const fromHome=!start
 arrival=n===1
 if(fromHome&&n===1){guard=performance.now()+850;face=1}
 if(!n)face=0
 if(paper.open)paper.close()
 start=n!==0;active=n;target=stops[n];look=tilt=shift=enter=0;auto=true
 if(!start){hold=null;keys.clear()}
 if(!start||inside>.02||Math.abs(distance-target)>12||paused){inside=0;distance=target}
 if(n>0&&n<5)seen.add(n)
 history.replaceState(null,'','#'+ids[n]);show();dirty=true
}
function toggle(){
 if(!active||active>4)return
 enter=1-enter;target=stops[active];shift=look=tilt=0;auto=true;dirty=true;show()
}
function walkBy(step,manual=false){
 if(paper.open||!step)return
 if(enter){if(step<0)toggle();return}
 if(!start&&step<0)return
 if(!start){go(1);return}
 if(!manual&&arrival&&performance.now()<guard)return
 arrival=false
 auto=false;target=clamp(target+step,0,45)
 if(target===0&&distance<.5){go(0);return}
 dirty=true
}
let hold=null
for(const [id,dir] of [['ahead',1],['back',-1]]){
 const button=document.getElementById(id)
 button.onpointerdown=e=>{
  if(e.button!==0||hold)return
  button.setPointerCapture(e.pointerId)
  hold={id:e.pointerId,dir}
  walkBy(.24*dir,true)
 }
 button.onlostpointercapture=button.onpointercancel=button.onpointerup=e=>{
  if(hold?.id===e.pointerId)hold=null
 }
 button.onclick=e=>{if(e.detail===0)walkBy(.35*dir,true)}
 button.oncontextmenu=e=>e.preventDefault()
}
$('#info').onclick=()=>{$('#help').hidden=!$('#help').hidden}
if(matchMedia('(pointer:coarse)').matches)$('#help').textContent='Hold ↑ / ↓ or swipe up and down to walk. Drag sideways to look around. Tap a shop or the icons below to explore.'
document.addEventListener('click',e=>{
 if(e.target.closest('#enter,#exit'))toggle()
 if(!e.target.closest('#info'))$('#help').hidden=true
})
window.addEventListener('wheel',e=>{if(!paper.open)walkBy(clamp(e.deltaY*(e.deltaMode? .27:.012),-1.8,1.8))},{passive:true})
window.addEventListener('keydown',e=>{
 if(paper.open||e.ctrlKey||e.metaKey||e.altKey)return
 let k=e.key.toLowerCase()
 if(k==='escape'){if(enter)toggle();else $('#help').hidden=true}
 if(k==='e'&&!e.repeat){if(start)toggle();else go(1)}
 if(['w','s','a','d','arrowleft','arrowright','arrowup','arrowdown'].includes(k)){
  e.preventDefault()
  if(!e.repeat&&!keys.has(k)&&(k==='arrowup'||k==='arrowdown'))walkBy(k==='arrowup'?.24:-.24,true)
  keys.add(k)
 }
})
window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
window.addEventListener('blur',()=>{keys.clear();hold=null;drag=null})
main.addEventListener('pointerdown',e=>{
 if(e.target.closest('button,a')||paper.open)return
 drag={x:e.clientX,y:e.clientY,amount:0};main.setPointerCapture(e.pointerId)
})
main.addEventListener('pointermove',e=>{
 if(!drag)return
 let dx=e.clientX-drag.x,dy=e.clientY-drag.y
 drag.amount+=Math.abs(dx)+Math.abs(dy);drag.x=e.clientX;drag.y=e.clientY
 if(e.pointerType==='touch'&&Math.abs(dy)>Math.abs(dx)&&!enter)walkBy(-dy*.027)
 else{
 if(!start&&drag.amount>7)go(1)
 look=clamp(look-dx*.004,enter?-.22:-1.65,enter?.22:1.65);tilt=clamp(tilt+dy*.003,enter?-.18:-.53,enter?.47:.58);dirty=true
 }
})
main.addEventListener('pointerup',e=>{
 if(drag&&drag.amount<6){if(!start)go(1);else if(active>0&&active<5){if(!enter)toggle()}}
 drag=null
})
main.onpointercancel=()=>drag=null
let last=0
function update(t){
 requestAnimationFrame(update)
 if(paper.open||document.hidden){last=t;keys.clear();hold=null;return}
 if(t-last<15)return
 let dt=Math.min(.06,(t-last)/1000);last=t
 if(!paused)clock+=dt
 const held=(a,b)=>Number(keys.has(a)||keys.has(b))
 let fw=clamp(held('w','arrowup')-held('s','arrowdown')+(hold?.dir||0),-1,1),side=held('d','arrowright')-held('a','arrowleft')
 if(fw)walkBy(fw*dt*3.6,true)
 if(side&&start&&!enter){shift=clamp(shift+side*dt*1.6,-.54,.55);dirty=true}
 if(!start)return
 let amt=paused?1:1-Math.exp(-dt*(auto?4:9))
 let was=distance
 distance=blend(distance,target,amt);inside=blend(inside,enter,paused?1:1-Math.exp(-dt*4.7))
 if(Math.abs(distance-target)<.006){distance=target;auto=false}
 if(Math.abs(inside-enter)<.004)inside=enter
 if(!auto&&!enter&&distance===0){go(0);return}
 if(!auto&&!enter&&inside<.02&&distance>.01){
 let next=distance<.05?0:distance<7?1:distance<17?2:distance<27?3:distance<37?4:distance<44.4?5:6
 if(active!==next){active=next;history.replaceState(null,'','#'+ids[next]);if(next<5)seen.add(next);show()}
 }
 if(!render)return
 const facing=arrival?1:0
 const oldFace=face
 face=blend(face,facing,paused?1:1-Math.exp(-dt*5))
 if(Math.abs(face-facing)<.002)face=facing
 let moving=oldFace!==face||Math.abs(distance-was)>.001||inside!==enter||dirty
 if(!moving&&(paused||t-prev<41))return
 dirty=false;prev=t
 let n=Math.min(4,Math.max(1,active)),z=5+10*(n-1)
 const k=clamp((inside-.16)/.84,0,1),entry=k*k*(3-2*k)
 const x=blend(shift,4.19,entry),depth=blend(distance,z,1-(1-inside)**4)
 const front=clamp((distance-37)/5,0,1)
 const angle=.055+(innerWidth<innerHeight?.31:.16)*Math.exp(-((distance-z+2.75)**2)/5)
 const yaw=blend(blend(blend(angle,innerWidth<innerHeight?.54:.445,face),innerWidth<innerHeight?.31:.065,front),Math.PI/2,Math.min(1,inside*1.42))+look
 const bob=paused?0:Math.min(.017,Math.abs(distance-was)*.4)*Math.sin(distance*7.6)
 const desk=clamp((entry-.36)/.64,0,1)
 const pitch=blend(-.058+.151*front,innerWidth<innerHeight?-.746:-.628,desk)+tilt
 render(x,1.59+bob,-depth,yaw,pitch,paused?0:clock,active-1,enter&&inside>.92)
}
addEventListener('resize',()=>dirty=true)
function route(){let k=location.hash.slice(1),idx=ids.indexOf(k);if(idx>=0)go(idx);else if(k==='index'||items.some(a=>a.id===k.split('/').pop())){let id=k.split('/').pop();go(id==='index'?0:Math.min(5,items.findIndex(a=>a.id===id)+1));openPaper(id)}else show()}
route();window.addEventListener('hashchange',route);requestAnimationFrame(update)
$('#letter').onfocus=()=>{look=tilt=0;dirty=true}
function fallback(){render=null;failed=true;show()}
$('#city').addEventListener('webglcontextlost',fallback)
import('./street.js').then(m=>m.build($('#city'))).then(fn=>{render=fn;dirty=true;show()}).catch(e=>{console.error(e);fallback()})
