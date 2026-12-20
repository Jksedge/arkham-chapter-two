const $=s=>document.querySelector(s), id=s=>$('#'+s)
const paths={save:'M6 3h12v18l-6-4-6 4z',user:'M4 21v-2a8 6 0 0 1 16 0v2zM12 3a4 4 0 1 0 .01 0Z',search:'M17 17l5 5M10.5 3a7.5 7.5 0 1 0 .01 0Z',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',list:'M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13',x:'M5 5l14 14M19 5 5 19'}
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(i=>i.outerHTML=icon(i.dataset.i))
const gallery=id('gallery'), q=id('query'), dialog=$('dialog'), sort=id('sort')
let saved=new Set(),only=false,type='All cards',visible=[],queue=[],current,back=false
let deck,cards,bookmarkKey
const types=['All cards','Asset','Event','Skill','Weakness']
const roster=id('investigators')
const rule=$('footer a')
for(const [i,order] of orders.entries()){
 const hero=library[order[0]], button=document.createElement('button')
 const [first,last]=hero.name.split(' ')
 button.innerHTML=`<span class="portrait ${hero.faction_name}" style="--x:${[24,25,18,19,35][i]}%"></span><span>${first}<span class="surname"> ${last}</span><small class="${hero.faction_name}">${hero.faction_name}</small></span>`
 button.firstChild.style.backgroundImage='url("'+hero.src+'")'
 button.setAttribute('aria-label',hero.name)
 button.onclick=()=>choose(i)
 roster.append(button)
}
function choose(i){
 deck=orders[i].map(n=>library[n])
 cards=deck.slice(1)
 const hero=deck[0]
 displayGuide(hero)
 document.title=hero.name+' • Arkham Horror'
 $('h1').textContent=hero.name
 $('.subtitle').textContent=hero.subname
 $('.hero').classList.toggle('other',i!==1)
 $('.hero').style.setProperty('--y',[0.2,0,33.4,66.6,99.8][i]+'%')
 Array.from(roster.children).forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 rule.hash='page='+(25+i)
 rule.textContent='Starter deck, p. '+(25+i)
 bookmarkKey=i===1?'joeBookmarks':'arkhamBookmarks'+hero.code
 saved=new Set()
 try{
  localStorage.arkhamInvestigator=String(i)
  saved=new Set(JSON.parse(localStorage.getItem(bookmarkKey)||'[]').map(key=>key.replace(/-2$/,'')))
 }catch{}
 reset()
}
const sum=rows=>rows.reduce((total,c)=>total+c.n,0)
for(const t of types){
 const b=document.createElement('button')
 b.dataset.type=t
 b.onclick=()=>{type=t;render()}
 $('nav').insertBefore(b,sort)
}
function render(){
 id('total').textContent=saved.size
 id('saved').classList.toggle('on',only)
 id('heading').textContent=only?'Saved cards':'Deck cards'
 const term=q.value.trim().toLowerCase().replaceAll('’',"'")
 const base=cards.filter(c=>(!only||saved.has(c.code))&&[c.name,c.subname,c.traits,c.slot,c.faction_name,c.text,c.type,c.subtype_name,'#'+c.position].join(' ').toLowerCase().includes(term))
 document.querySelectorAll('nav button').forEach((b,i)=>{
 const t=types[i],count=sum(base.filter(c=>!i||c.type===t))
 b.innerHTML=(i===0?t:i===4?'Weaknesses':t+'s')+' <span>'+count+'</span>'
 b.classList.toggle('active',type===t)
 b.setAttribute('aria-pressed',type===t)
 })
 visible=base.filter(c=>type===types[0]||type===c.type)
 if(sort.selectedIndex)visible.sort([null,(a,b)=>a.name.localeCompare(b.name),(a,b)=>(a.cost??99)-(b.cost??99),(a,b)=>a.position-b.position][sort.selectedIndex])
 const total=sum(visible)
 id('count').textContent=total+(total===1?' card':' cards')+' · '+visible.length+(visible.length===1?' image':' images')
 id('empty').hidden=!!visible.length
 $('#empty h3').textContent=only&&!saved.size?'Use the bookmark on a card to save it here.':'No matching cards'
 gallery.replaceChildren()
 for(const c of visible){
 const el=document.createElement('article')
 el.innerHTML=`<button class="tile"><img class="face" alt="" src="${c.src}"><span class="caption">${c.name}<span class="kind"><span class="${c.faction_name}">${c.faction_name}</span> &nbsp;·&nbsp; ${c.type} &nbsp;·&nbsp; ×${c.n}</span></span></button><button class="pin">${icon('save')}</button>`
 el.firstChild.onclick=()=>openCards(visible,c)
 const pin=el.lastChild
 pin.classList.toggle('on',saved.has(c.code))
 pin.setAttribute('aria-label',(saved.has(c.code)?'Unsave ':'Save ')+c.name)
 pin.onclick=()=>toggle(c)
 gallery.append(el)
 }
}
function toggle(c){
 saved.has(c.code)?saved.delete(c.code):saved.add(c.code)
 try{localStorage.setItem(bookmarkKey,JSON.stringify([...saved]))}catch{}
 render()
 id('mark').classList.toggle('on',saved.has(c.code))
}
function reset(keep=false){if(!keep)only=false;q.value='';type=types[0];render()}
id('reset').onclick=()=>reset()
id('saved').onclick=()=>{only=!only;reset(true);$('.tools').scrollIntoView({block:'nearest'})}
q.oninput=sort.onchange=render
for(const mode of ['grid','list'])id(mode).onclick=()=>{
 gallery.classList.toggle('list',mode==='list')
 for(const btn of $('.switch').children)btn.classList.toggle('active',btn.id===mode)
}
const format=t=>(t||'').replace(/\[\[(.*?)\]\]/g,'<b>$1</b>').replace(/\[(.*?)\]/g,(_,s)=>'<b>'+s[0].toUpperCase()+s.slice(1).replace('_',' ')+'</b>')
function openCards(arr,c){
 queue=arr;current=c;back=false;show()
 dialog.showModal()
}
function show(){
 const c=current,isHero=c===deck[0]
 dialog.classList.remove('big')
 dialog.scrollTop=0
 $('.detail').scrollLeft=0
 id('number').textContent=isHero?'Investigator':(queue.indexOf(c)+1)+' / '+queue.length
 for(const k of ['prev','next','mark'])id(k).style.display=isHero?'none':''
 id('flip').style.display=isHero?'':'none'
 id('mark').classList.toggle('on',saved.has(c.code))
 id('mark').setAttribute('aria-pressed',saved.has(c.code))
 id('scan').src=back?c.reverse:c.src
 id('scan').alt=c.name+(back?' reverse':'')
 const fields=['cost','slot','enemy_fight','enemy_evade','enemy_damage','enemy_horror','health','sanity','skill_willpower','skill_intellect','skill_combat','skill_agility','skill_wild','xp']
 const facts=fields.filter(k=>c[k]!=null).map(k=>'<span>'+k.replace(/^(skill|enemy)_/,'').replace('xp','XP').replace(/^./,x=>x.toUpperCase())+' '+c[k]+'</span>').join('')
 const flavor=back?c.back_flavor:c.flavor
 $('section').innerHTML=`<div class="small eyebrow row">Core Set #${c.position}</div><h2>${c.name}</h2>${c.subname||''}<p>${c.faction_name} · ${c.type_name} ${c.subtype_name?' · '+c.subtype_name:''}<br><i>${c.traits||''}</i></p>${facts&&!back?'<div class="facts row">'+facts+'</div>':''}<p>${format(back?c.back_text:c.text)}</p>${flavor?'<p><i>'+flavor+'</i></p>':''}<div class="muted">${isHero?'':c.n+(c.n===1?' copy':' copies')+' · '}Art by ${c.illustrator}</div><br><a href="${c.url}" target="_blank">ArkhamDB ↗</a>`
}
function move(n){if(queue.length>1){current=queue[(queue.indexOf(current)+n+queue.length)%queue.length];show()}}
id('investigator').onclick=()=>openCards([deck[0]],deck[0])
id('prev').onclick=()=>move(-1)
id('next').onclick=()=>move(1)
id('close').onclick=()=>dialog.close()
id('mark').onclick=()=>{toggle(current);id('mark').setAttribute('aria-pressed',saved.has(current.code))}
id('flip').onclick=()=>{back=!back;show()}
$('.zoom').onclick=()=>{dialog.classList.toggle('big');$('.detail').scrollLeft=0}
dialog.onkeydown=e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)}
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
let start
dialog.ontouchstart=e=>start=e.touches[0]
dialog.ontouchend=e=>{
 const t=e.changedTouches[0],dx=t.clientX-start.clientX
 if(!dialog.classList.contains('big')&&Math.abs(dx)>65&&Math.abs(dx)>Math.abs(t.clientY-start.clientY)*2)move(dx<0?1:-1)
}
let initial=1
try{if(orders[localStorage.arkhamInvestigator]) initial=Number(localStorage.arkhamInvestigator)}catch{}
choose(initial)


