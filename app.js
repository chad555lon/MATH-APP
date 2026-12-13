const $=s=>document.querySelector(s),main=$('main'),modal=$('dialog')
const paths={
Today:'M3 10 12 3l9 7v10H15v-7H9v7H3Z',
Courses:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
Progress:'M4 20v-6m7 6V4m7 16V9',
settings:'M4 7h6m4 0h6M4 17h10m4 0h2M14 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
arrow:'M4 12h16m-7-7 7 7-7 7',next:'M9 6l6 6-6 6',close:'M6 6l12 12M6 18 18 6',
time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
fire:'M12 22C2 22 3 12 7 8q0 4 2 4Q13 8 11 2c12 8 11 20 1 20Z',
0:'M3 18h18M6 21V3M3 5q9 25 18 0',
1:'M2 14q5-18 10-3t10-3',
2:'M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3M8 8h.2M12 12h.2M16 16h.2',
3:'M4 20V11h3v9zM11 20V4h3v16zM18 20V8h3v12z',
check:'M4 12l5 5 11-11',edit:'M4 20l1-5L17 3l4 4L9 19zM14 6l4 4',
mix:'M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3'}
function icon(k){return `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`}
function surface(){
 let s='<svg class="art" viewBox="0 0 400 300" aria-hidden="true"><g stroke="#428967" fill="none" stroke-width=".85">'
 const point=(x,y)=>[212+83*x-49*y,213+20*x+37*y-59*(x*x+y*y)]
 for(let i=-15;i<=15;i++)for(let flip of [true,false]){
 let p=[]
 for(let j=-30;j<=30;j++){
 let u=i/10,v=j/20
 if(u*u+v*v<=2.56)p.push(point(...(flip?[u,v]:[v,u])))
 }
 s+='<polyline points="'+p.join(' ')+'"/>'
 }
 const rim=Array.from({length:121},(_,i)=>point(1.6*Math.cos(i*Math.PI/60),1.6*Math.sin(i*Math.PI/60)))
 return s+'<polyline points="'+rim.join(' ')+'"/><path d="M42 172L380 254M84 310L353 107M212 271V9" stroke="#195740"/><g fill="#13533e"><circle cx="212" cy="213" r="5"/><circle cx="295" cy="174" r="4"/><circle cx="129" cy="134" r="4"/></g></g><g font-family="Georgia" font-size="17" font-style="italic" fill="#18533b"><text x="380" y="245">x</text><text x="358" y="106">y</text><text x="221" y="19">z</text></g></svg>'
}
const day=(n=0)=>{let d=new Date();d.setDate(d.getDate()+n);return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')}
let data=JSON.parse(localStorage.getItem('forma')||'null')||{goal:30,days:{},skills:{}},page='Today',track=0,session
function save(){localStorage.setItem('forma',JSON.stringify(data))}
const skill=t=>data.skills[t.id]||{},done=t=>!!skill(t).level,due=t=>done(t)&&skill(t).due<=Date.now()
const groups=c=>topics.filter(t=>t.track===c)
function queue(){
 let list=topics.filter(due).sort((a,b)=>skill(a).due-skill(b).due)
 for(let i=0;i<10;i++)for(let c of [0,2,3,1]){
 let t=groups(c)[i];if(t&&!done(t))list.push(t)
 }
 return list.length?list:topics.slice().sort((a,b)=>skill(a).due-skill(b).due)
}
function row(t){return `<button class="row" onclick="lesson(${t.id})"><span class="tile t${t.track}">${icon(t.track)}</span><span class="grow"><b>${t.name}</b><small>${courses[t.track]} · ${due(t)?'Review due':done(t)?'Completed':skill(t).score?'In progress':'New lesson'}</small></span>${done(t)&&!due(t)?icon('check'):'<small class="duration">5 min</small>'}${icon('next')}</button>`}
function render(){
 let streak=0,i=data.days[day()]?0:1
 while(data.days[day(-i++)])streak++
 $('header').innerHTML=`<div class="bar"><button class="brand" onclick="go('Today')"><img src="192.png" alt="">Forma</button><nav>${['Today','Courses','Progress'].map(p=>`<button class="${page===p?'active':''}" onclick="go('${p}')">${icon(p)}${p}</button>`).join('')}</nav><span class="streak">${icon('fire')}${streak} day${streak===1?'':'s'}</span><button aria-label="Settings" onclick="settings()">${icon('settings')}</button></div>`
 if(page==='Today'){
 let [t,...rest]=queue(),xp=data.days[day()]||0,offset=(new Date().getDay()+6)%7
 main.innerHTML=`<div class="heading"><h1>Today</h1><span>${new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}</span></div>
 <div class="dashboard"><section><article class="hero">${surface()}<div class="front"><label><i></i>${due(t)?'Review due':done(t)?'Practice':'Up next'}</label><h2>${t.name}</h2><div class="meta">${courses[t.track]} <em>·</em> ${icon('time')} 5 min <em>·</em> 30 XP</div><button class="primary" onclick="lesson(${t.id})">${done(t)?'Start review':skill(t).score?'Continue lesson':'Start lesson'} ${icon('arrow')}</button></div></article>
 <div class="heading sub"><h3>Study queue</h3><button onclick="go('Courses')">All courses ${icon('next')}</button></div><article>${rest.slice(0,3).map(row).join('')||'<p>All caught up for today.</p>'}</article></section>
 <aside><article class="pad"><div class="heading"><h3>Daily goal</h3><button aria-label="Edit daily goal" onclick="settings()">${icon('edit')}</button></div>
 <div class="ring" style="--p:${Math.min(100,xp/data.goal*100)}%"><div><strong>${xp}</strong><small>of ${data.goal} XP</small></div></div>
 <div class="week">${[...'MTWTFSS'].map((l,j)=>`<div class="${j===offset?'current':''}">${l}<span class="${data.days[day(j-offset)]>=data.goal?'hit':''}">${data.days[day(j-offset)]>=data.goal?icon('check'):''}</span></div>`).join('')}</div></article>
 <article class="pad practice"><span class="tile">${icon('mix')}</span><h3>Mixed practice</h3><p>Try 5 questions across your courses.</p><button class="outline" onclick="mix()">Start practice ${icon('arrow')}</button></article></aside></div>`
 }else if(page==='Courses'){
 main.innerHTML='<h1>Courses</h1><div class="tabs">'+courses.map((c,i)=>`<button class="${i===track?'active':''}" onclick="track=${i};render()">${icon(i)}${c}</button>`).join('')+'</div><article>'+groups(track).map(row).join('')+'</article>'
 }else{
 main.innerHTML=`<h1>Progress</h1><article class="pad"><h3>${topics.filter(done).length} of ${topics.length} lessons complete</h3><p>${Object.values(data.days).reduce((a,b)=>a+b,0)} XP earned · ${topics.filter(due).length} reviews due</p>${courses.map((c,i)=>`<button class="row" onclick="track=${i};go('Courses')"><span class="tile t${i}">${icon(i)}</span><div class="grow">${c}<progress max="${groups(i).length}" value="${groups(i).filter(done).length}"></progress></div>${groups(i).filter(done).length}/${groups(i).length}${icon('next')}</button>`).join('')}</article><h3 class="sub">Reviews</h3><article>${topics.filter(due).map(row).join('')||'<p>Nothing due. Your first review is one day after completing a lesson.</p>'}</article>`
 }
}
function go(p){session=null;page=p;render();window.scrollTo(0,0)}
function settings(){
 modal.innerHTML=`<div class="heading"><h3>Settings</h3><button aria-label="Close" onclick="modal.close()">${icon('close')}</button></div><p>Daily XP goal</p><select aria-label="Daily XP goal">${[30,60,90,120,150].map(n=>`<option ${data.goal===n?'selected':''} value="${n}">${n} XP</option>`).join('')}</select><p>Each correct answer earns 10 XP. Progress is saved on this device.</p><b>Transfer progress</b><p>Export a backup and import it on another device.</p><div class="backup"><button onclick="backup()">Export</button><button onclick="this.nextElementSibling.click()">Import</button><input hidden type="file" accept=".json" onchange="restore(this)"></div><b>Install on iPhone</b><p>Open the hosted app in Safari, tap Share, then Add to Home Screen. Enable Open as Web App if shown.</p><button class="primary" onclick="data.goal=Number($('select').value);save();modal.close();render()">Save settings</button>`
 modal.showModal()
}
function card(t,body){
 main.innerHTML=`<article class="study pad"><div class="heading"><label>${courses[t.track]}</label><button aria-label="Exit" onclick="go(page)">${icon('close')}</button></div><h2>${t.name}</h2>${body}</article>`
 window.scrollTo(0,0)
}
function lesson(id){
 let t=topics[id]
 session={list:[t],index:0,score:skill(t).score||0,used:new Set([t.sample[0]]),earned:0}
 card(t,`<p>${t.rule}</p><div class="example"><label>Worked example</label><h3>${t.sample[0]}</h3><p>${t.sample[2]}</p></div><p>Get 3 correct to finish. Enter a fraction or round to 3 decimal places.</p><button class="primary" onclick="question()">Start questions ${icon('arrow')}</button>`)
}
function mix(){
 let pool=topics.filter(done)
 if(pool.length<5)pool=topics.slice()
 let list=Array.from({length:5},()=>pool.splice(Math.floor(Math.random()*pool.length),1)[0])
 session={list,index:0,score:0,used:new Set(),earned:0,mixed:true}
 question()
}
function question(){
 let s=session,t=s.list[s.index],pool=[]
 for(let a=2;a<=8;a++)for(let b=a+1;b<=13;b++){
 let q=t.generate(a,b);if(!s.used.has(q[0]))pool.push(q)
 }
 if(!pool.length){s.used.clear();return question()}
 s.q=pool[Math.floor(Math.random()*pool.length)];s.used.add(s.q[0])
 card(t,`<p>${s.mixed?'Mixed practice · '+(s.index+1)+' of 5':s.score+' of 3 correct'}</p><h3>${s.q[0]}</h3><form><input required autocomplete="off" aria-label="Your answer" placeholder="Your answer"><small>Fraction or decimal to 3 places</small><button class="primary">Check answer</button></form><details><summary>Show hint</summary><p>${t.rule}</p></details><div id="feedback"></div>`)
 $('form').onsubmit=e=>{e.preventDefault();answer(t)}
}
function answer(t){
 let input=$('input'),v=input.value.trim().replace('−','-').replace(',','.'),parts=v.split('/').map(Number),n=parts[0]/(parts[1]??1)
 if(!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:\s*\/\s*\d+)?$/.test(v)||!Number.isFinite(n)){
 input.setCustomValidity('Enter a number or a fraction such as 2/3.');input.reportValidity();input.oninput=()=>input.setCustomValidity('');return
 }
 let s=session,ok=Math.abs(n-s.q[1])<=.0005000001
 input.disabled=true;$('form button').remove();$('details').remove()
 if(ok){s.score++;s.earned+=10;data.days[day()]=(data.days[day()]||0)+10}
 if(s.mixed)s.index++
 let finished=s.mixed?s.index===5:s.score===3
 let rec=data.skills[t.id]??={}
 if(!s.mixed){
 rec.score=s.score
 if(finished){rec.score=0;rec.level=Math.min(5,(rec.level||0)+1);rec.due=Date.now()+[0,1,3,7,14,30][rec.level]*86400000}
 }else if(!ok&&rec.level)rec.due=Date.now()
 save()
 $('#feedback').innerHTML=`<div class="example ${ok?'':'wrong'}"><b>${ok?'Correct · +10 XP':'Answer ≈ '+Number(s.q[1].toFixed(3))}</b><p>${s.q[2]}</p></div>${finished?'<h3>'+(s.mixed?s.score+' of 5 correct':'Lesson complete')+' · +'+s.earned+' XP</h3>':''}<button class="primary" onclick="${finished?"go(page)":"question()"}">${finished?'Done':'Next question'} ${icon('arrow')}</button>`
 $('#feedback button').focus()
}
render()
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js')


function backup(){
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([JSON.stringify({forma:1,data})],{type:'application/json'}))
 link.download='forma-'+day()+'.json'
 link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
async function restore(input){
 if(!input.files.length)return
 try{
 const file=input.files[0]
 if(file.size>1000000)throw Error()
 const {forma,data:source}=JSON.parse(await file.text())
 if(forma!==1||![30,60,90,120,150].includes(source.goal))throw Error()
 const next={goal:source.goal,days:{},skills:{}}
 for(const [key,value] of Object.entries(source.days)){
 if(!/^\d{4}-\d{1,2}-\d{1,2}$/.test(key)||!Number.isSafeInteger(value)||value<0)throw Error()
 next.days[key]=value
 }
 for(const [key,r] of Object.entries(source.skills)){
 if(!/^\d+$/.test(key)||!topics[key]||![0,1,2].includes(r.score??0)||![0,1,2,3,4,5].includes(r.level??0)||!Number.isSafeInteger(r.due??0))throw Error()
 next.skills[key]={level:r.level??0,score:r.score??0,due:r.due??0}
 }
 if(confirm('Replace progress on this device with this backup?')){
 localStorage.setItem('forma',JSON.stringify(next));data=next;session=null;modal.close();render()
 }
 }catch{alert('Could not read this backup. Choose a Forma JSON export.')}
 input.value=''
}
