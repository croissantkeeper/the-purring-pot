// 《猫猫小食堂》：七晚一轮，一晚三单，三位客人各点一道。手艺给 1–2 条小鱼干，合口味再加 1 条。
const $=q=>document.querySelector(q),paused=()=>!!$('#book').innerHTML
// 店里的等待：暂停时不走表；退出或重开（run 变了）就永远不再往下走
const wait=ms=>new Promise(r=>{const id=run;let left=ms,last=performance.now();const t=setInterval(()=>{const now=performance.now();if(id!==run)return clearInterval(t);if(!paused())left-=now-last;last=now;if(left<=0){clearInterval(t);r()}},30)})
const pickOne=a=>a[Math.random()*a.length|0],clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
$('#filters').innerHTML=wobble+soft

// ---------- 存档 ----------
const KEY='maomao-canteen',save=(()=>{const s={fish:0,nights:0,best:0,fails:[],mute:false,lang:'',know:[],own:[],use:[],day:0,week:1,weekSum:0,mood:0,mix:null,plus:[],last:{},first:null};try{Object.assign(s,JSON.parse(localStorage[KEY]||'{}'));
 // 菜谱现在每晚免费学一道，以前花钱买的退回 10 条小鱼干
 if(s.own.includes('盐烤鱼')){s.own=s.own.filter(k=>k!=='盐烤鱼');s.use=s.use.filter(k=>k!=='盐烤鱼');s.fish+=10}delete s.fresh
 // first：最近几晚谁第一个来。旧存档没记，就看昨晚的新菜是谁吃的
 s.first??=Object.keys(s.last).filter(g=>s.day>1&&s.last[g]===['','盐烤鱼','茶泡饭','炸虾','咖喱饭','布丁','鲷鱼烧'][s.day-1])
 // 旧存档是一晚六单，分数折半
 if(!s.v){s.best=Math.round(s.best/2);s.weekSum=Math.round(s.weekSum/2);s.v=2}}catch{}return s})()
const store=()=>{try{localStorage[KEY]=JSON.stringify(save)}catch{}}

// ---------- 声音 ----------
let audio
function beep(freqs,len=.12,type='sine',vol=.12){
 if(save.mute)return
 try{audio||=new(window.AudioContext||webkitAudioContext)();audio.resume()
 freqs.forEach((f,i)=>{const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+i*len*.8;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+len)})}catch{}}
const sfx={pick:()=>beep([520],.09,'triangle'),no:()=>beep([190],.14,'triangle'),chop:()=>beep([300,150],.05,'square',.05),good:()=>beep([660,880],.11),soso:()=>beep([440],.12),serve:()=>beep([523,659,784],.14),bad:()=>beep([330,262],.18,'triangle')}

// ---------- 菜 ----------
const menu={
 饭团:{need:['米饭','三文鱼','海苔'],steps:['备料','捏','摆盘']},
 味噌汤:{need:['豆腐','味噌','大葱'],steps:['备料','切','煮']},
 玉子烧:{need:['鸡蛋','萝卜'],steps:['备料','打蛋','煎']},
 盐烤鱼:{need:['鲜鱼','萝卜'],steps:['备料','切','烤']},
 茶泡饭:{need:['米饭','大葱','热茶'],steps:['备料','切','倒茶']},
 炸虾:{need:['鲜虾','面粉','鸡蛋'],steps:['备料','裹粉','炸']},
 咖喱饭:{need:['米饭','土豆','胡萝卜'],steps:['备料','切','加辣']},
 布丁:{need:['鸡蛋','牛奶','白糖'],steps:['备料','打蛋','熬糖']},
 鲷鱼烧:{need:['面粉','鸡蛋','红豆'],steps:['备料','打糊','烤']}}
// 第一晚三道老菜，之后每晚学一道新的；第二周起是当晚的招牌菜
const specials=['','盐烤鱼','茶泡饭','炸虾','咖喱饭','布丁','鲷鱼烧']
const chops={味噌汤:'大葱',茶泡饭:'大葱',盐烤鱼:'萝卜',咖喱饭:'胡萝卜'} // 第二步是切的菜，其余是打
// 图鉴按“菜名＋状态”记
const fails={'饭团歪了':'站不稳饭团','味噌汤没熟':'淡淡温水汤','味噌汤糊了':'深不见底汤','玉子烧没熟':'流心过头烧','玉子烧糊了':'炭香玉子烧','盐烤鱼没熟':'还想游走的鱼','盐烤鱼糊了':'一片夜色烤鱼','茶泡饭没熟':'干巴巴茶泡饭','茶泡饭糊了':'米饭游泳池','炸虾没熟':'湿外套炸虾','炸虾糊了':'可疑的小树枝','咖喱饭没熟':'忘了咖喱的咖喱','咖喱饭糊了':'喷火咖喱','布丁没熟':'冒汗布丁','布丁糊了':'黑帽子布丁','鲷鱼烧没熟':'软塌塌小鱼','鲷鱼烧糊了':'小黑鱼烧'}
const dishes=()=>Object.keys(menu).filter(k=>{const i=specials.indexOf(k);return i<1||save.week>1||i<save.day+(night?1:0)})
const pantry=()=>[...new Set(dishes().flatMap(d=>menu[d].need))] // 只摆学过的菜用得上的
const pic=(s,w=170,h=130,cls='')=>svg(w,h,at(w/2,h/2+8,1,s),cls),fishPic=on=>pic(things.小鱼干,84,56,on?'':'no'),stars=n=>`<span class="stars" role="img" aria-label="${n} 条小鱼干">${[1,2,3].map(i=>fishPic(i<=n)).join('')}</span>`

// ---------- 客人 ----------
// stay：能醒着等多少秒。水獭最容易困，猫头鹰是夜猫子
const guests=[
 {name:'水獭',stay:45,eager:['新菜？我想尝尝！','Something new? Ooh, me first!'],art:otter,k:1.04,up:34,head:42,
  hi:[['外面好冷，还是这里舒服。','Brrr! It’s so snuggly in here.'],['我闻着味儿就过来了。','My nose brought me here.'],['今天忙到忘了吃晚饭。','I was so busy I forgot all about dinner!']],doze:['……就眯一小会儿……','…just a teeny snooze…'],
  good:[['啊，活过来了。','Ahh, my tummy is singing.'],['可以再来一碗吗？','More? Please? Pretty please?']],mid:[['挺好的，暖和。','Mmm, warm right down to my toes.'],['嗯，是家里的味道。','Aww, it tastes like home.']],bad:[['……我慢慢吃。','…I’ll take teeny tiny bites.'],['有水吗？','Um… may I have some water?']]},
 {name:'长颈鹿',stay:75,eager:['听说有新菜？给我来一份。','Did someone say new dish? One for me!'],art:giraffe,k:1,up:50,head:-86,
  hi:[['晚上好，还有位子吗？','Evening! Is there room for a tall one?'],['差点又撞到灯笼。','Phew, I nearly bonked the lantern again.'],['下班了，先吃点东西。','All done for today. Tummy time!']],doze:['……脖子先睡着了……','…my neck nodded off first…'],
  good:[['明天还来。','Same time tomorrow? I’ll be here!'],['好吃到眼镜都起雾了。','So yummy my glasses went all foggy.']],mid:[['不错，吃得很舒服。','Ooh, that hit the spot.'],['刚好填饱肚子。','One happy, round tummy.']],bad:[['嗯……很有个性。','Well… it’s got personality!'],['这一口咽下去，路有点长。','This bite has a long, long way to go.']]},
 {name:'猫头鹰',stay:110,eager:['新菜？那可得尝一尝。','A new dish? I simply must try it.'],art:owl,k:1,up:8,head:36,
  hi:[['夜还长，先垫一垫。','It’s a long night. Nibbles first!'],['这个点，刚好是我的早饭。','Good morning! Well, for me.']],doze:['……我没睡，只是闭着眼……','…not sleeping, just long blinking…'],
  good:[['好吃到想转一圈头。','So good my head might twirl right round!'],['今晚不白飞这一趟。','Worth every single flap.']],mid:[['不错，安静的好味道。','Mmm. A hushed little yum.'],['咕，可以。','Hoo-hoo. Not bad at all.']],bad:[['咕……咕？','Hoo… hoo?'],['我看见了，但我不说。','I saw that. Your secret’s safe with me.']]}]
// 猫不会拿东西：店长一直坐着，只换表情
const chef={mood:'平常'}
let wide=true,busy=false,night=0,tally=[],orders=0

function layout(){
 wide=innerWidth/innerHeight>1;const W=wide?1200:800,H=wide?500:600,xs=wide?[190,480,745,1030]:[108,312,500,692]
 const shop=$('#shop');shop.style.aspectRatio=`${W}/${H}`
 shop.innerHTML=svg(W,H,room(W,H),'room')+[chef,...guests].map((g,i)=>{
  const k=(g.k||1.12)*(wide?1:.86),up=(i?g.up:14)*(wide?1:.86);g.x=xs[i]
  // 脚底低于台面 75，up 是坐得多高
  g.top=(H+75*(wide?1:.86)-up-(238-(g.head??17))*k)/H*100
  return `<div class="who${(i?g.here:!$('#cover').innerHTML)?'':' away'}" data-i="${i}" style="left:${xs[i]/W*100}%;width:${250*k/W*100}%;bottom:${(up-75*(wide?1:.86)-12*k)/H*100}%"><div class="in"></div></div>`}).join('')
 ;[chef,...guests].forEach((g,i)=>{g.el=shop.querySelector(`[data-i="${i}"]`);g.W=W;look(g,g.mood);if(i)bubbleFor(g)})
}
function look(g,mood='平常'){
 g.mood=mood
 g.el.firstChild.innerHTML=svg(250,250,g===chef?azuki(mood):g.art(mood))
}
const hop=g=>{g.el.classList.remove('hop');void g.el.offsetWidth;g.el.classList.add('hop');setTimeout(()=>g.el.classList.remove('hop'),520)}
const place=(el,g,dy=0)=>{el.style.left=clamp(g.x/g.W*100,11,89)+'%';el.style.top=g.top-dy+'%';$('#shop').append(el)}
// 困意条：在点菜框上方，小月亮后面一条细条，慢慢填满就睡着了
const napW=g=>60*clamp((g.tired||0)/g.stay,0,1)
const napBar=g=>`<g transform="translate(53 12)"><rect x="-47" y="-11" width="94" height="22" rx="11" fill="${C.cream}" stroke="${C.ink}" stroke-width="2"/><path d="M-34-7a7.500 7.500 0 1 0 6 12a7 7 0 0 1-6-12z" fill="${C.egg}" stroke="${C.ink}" stroke-width="2" stroke-linejoin="round"/><rect x="-22" y="-4" width="60" height="8" rx="4" fill="${C.paper}" stroke="${C.ink}" stroke-width="1.600"/><rect class="nap" x="-22" y="-4" width="${napW(g)}" height="8" rx="4" fill="${C.night}"/></g>`
// 醒着等的时间：暂停时不算，正在给这位做菜时也不算
setInterval(()=>{
 if(!night||paused())return
 for(const g of guests){
  if(!g.order||!g.here||g.mine||g.mood==='困')continue
  g.tired+=.25;g.bubble?.querySelector('.nap').setAttribute('width',napW(g))
  if(g.tired>=g.stay){look(g,'困');say(g,g.doze)}else if(g.tired>=g.stay*.75&&g.mood!=='犯困')look(g,'犯困')
 }
},250)
function bubbleFor(g){
 g.bubble?.remove();g.bubble=null
 if(!g.order||!g.here)return
 const b=g.bubble=document.createElement('button');b.className='order';b.style.width=(wide?8.8:14)+'%';b.disabled=busy
 b.setAttribute('aria-label',en()?`Cook ${words[g.order]} for ${words[g.name]}`:`给${g.name}做${g.order}`);b.innerHTML=svg(106,130,napBar(g)+bubble(53,82,dish(g.order,.56)));b.onclick=()=>cook(g);place(b,g,1)
}
function say(g,text,ms=3400,pic=''){
 g.said?.remove();const p=g.said=document.createElement('div');p.className='line';p.innerHTML=pic+tr(...text);place(p,g,g.bubble?(wide?28.5:23.5):2)
 // 贴边时往里收，别被裁掉
 const s=$('#shop'),l=p.offsetLeft-p.offsetWidth/2,dx=Math.max(0,4-l)-Math.max(0,l+p.offsetWidth-s.clientWidth+4),dy=Math.max(0,4-p.offsetTop+p.offsetHeight)
 p.style.marginLeft=dx+'px';p.style.marginTop=dy+'px';setTimeout(()=>p.remove(),ms)
}
const lock=v=>{busy=v;guests.forEach(g=>g.bubble&&(g.bubble.disabled=v))}
const en=()=>save.lang==='en'
function speak(l){save.lang=l;const d=document.documentElement;d.dataset.lang=l;d.lang=en()?'en':'zh-CN';document.title=en()?'The Purring Pot':'猫猫小食堂';$('#note').setAttribute('aria-label',en()?'Little book of regulars':'熟客小本子');$('#lang').textContent=en()?'中文':'EN';$('#lang').setAttribute('aria-label',en()?'切换到中文':'Switch to English')}
$('#lang').onclick=()=>{speak(en()?'zh':'en');store();hud();guests.forEach(bubbleFor)}
function hud(){$('#fish').innerHTML=fishPic(1)+` × ${save.fish}`;$('#count').innerHTML=night?tr(`第 ${save.day+1} / 7 晚 · ${orders} / 3 单`,`Night ${save.day+1} of 7 · ${orders} / 3`):'';document.body.dataset.night=night?1:'';$('#mute').innerHTML=svg(40,40,`<path d="M6 15h7l9-8v26l-9-8H6z" fill="${C.cream}" ${L}/>`+(save.mute?`<path d="M28 15l8 10M36 15l-8 10" ${T}/>`:`<path d="M28 14q5 6 0 12M33 10q8 10 0 20" ${T}/>`));$('#mute').setAttribute('aria-label',en()?(save.mute?'Sound on':'Sound off'):save.mute?'打开声音':'关掉声音')}
$('#note').innerHTML=svg(40,40,`<path d="M8 6h22q4 0 4 4v24H12q-4 0-4-4z" fill="${C.cream}" ${L}/><path d="M8 30q0-4 4-4h22M15 6v20" ${T}/><path d="M21 14h7M21 19h5" ${T}/>`)
$('#note').onclick=()=>$('#book').innerHTML?shut():book()
$('#mute').onclick=()=>{save.mute=!save.mute;store();hud();sfx.pick()}

// ---------- 一晚 ----------
let run=0
let lead='' // 今晚第一个来的客人
async function open(){
 const id=++run;if(save.day>=7){save.day=0;save.week++;save.weekSum=0;save.mood=0}
 $('#cover').className='';shut();chef.el.classList.remove('away');night=1;tally=[];orders=0;$('#cover').innerHTML='';lock(false);hud();look(chef,'平常');idle()
 tonight=specials[save.day];guests.forEach(g=>{g.here=false;g.order=''});layout()
 // 第一位客人点今晚的新菜；其他人各点各的，不重样，也不点自己昨晚吃过的。一半机会点小本子里记过的
 const line=[...guests].sort(()=>Math.random()-.5),used=new Set([tonight])
 // 第一位轮流来：越久没打头阵的越靠前，昨晚刚吃过这道菜的让给下一位
 line.sort((a,b)=>save.first.indexOf(a.name)-save.first.indexOf(b.name))
 if(tonight&&save.last[line[0].name]===tonight)line.unshift(...line.splice(1,1))
 lead=line[0].name;line.push(...line.splice(1).sort(()=>Math.random()-.5))
 line.forEach((g,i)=>{
  const free=dishes().filter(d=>!used.has(d)),ok=free.filter(d=>d!==save.last[g.name]),old=ok.filter(d=>save.know.includes(g.name+d)),d=!i&&tonight||pickOne(old.length&&Math.random()<.5?old:ok.length?ok:free)
  g.todo=[d];used.add(d)})
 if(tonight){
  await wait(500);look(chef,'开心');hop(chef);sfx.serve()
  say(chef,save.week>1?[`今晚的招牌菜：${tonight}！`,`Tonight’s special: ${words[tonight]}!`]:[`今晚有新菜：${tonight}！`,`New tonight: ${words[tonight]}!`],4600,pic(dish(tonight),170,130))
  await wait(2600);look(chef,'平常')}
 for(const g of line){await wait(700);come(g,id,tonight&&g===line[0]);await wait(6500)}
}
function come(g,id,eager){g.here=true;look(g);g.el.classList.remove('away');sfx.pick();wait(700).then(()=>{ask(g,id,true);say(g,!eager?pickOne(g.hi):save.week>1?['招牌菜？给我来一份！','The special? Yes, please!']:g.eager)})}
// 每位客人的口味：第一次玩是写好的那套，从头开始后是洗过牌的 save.mix
const likes=(g,d)=>save.mix?.[g.name+d]??tastes[g.name][d].w
const hintOf=(g,d)=>likes(g,d)===tastes[g.name][d].w?tastes[g.name][d].hint:plainHints[d][likes(g,d)+1]
// 每道菜的三种口味正好分给三位客人，换一组跟上回不同的排法
function shuffleTastes(){
 const mix={};for(const d of Object.keys(menu)){const old=guests.map(g=>likes(g,d)).join();let w;do w=[-1,0,1].sort(()=>Math.random()-.5);while(w.join()===old);guests.forEach((g,i)=>mix[g.name+d]=w[i])}
 return mix
}
// 从头开始：只留语言和声音，其余清空
function restart(){
 const mix=shuffleTastes();Object.assign(save,{fish:0,nights:0,best:0,fails:[],know:[],own:[],use:[],day:0,week:1,weekSum:0,mood:0,mix,plus:[],last:{},first:[]});store();dress();open()
}
// 点菜时漏一句口风。记住以后只说“老样子”，第三晚起偶尔想换口味
function ask(g,id,first){
 g.order=g.todo.shift();const usual=likes(g,g.order),known=save.know.includes(g.name+g.order);g.want=usual;g.tired=0;g.mine=false;g.usual=true
 if(!known)g.clue=hintOf(g,g.order)
 else if((save.day>=2||save.week>1)&&Math.random()<.45){g.usual=false;g.want=pickOne([-1,0,1].filter(w=>w!==usual));g.clue=odd[g.order][g.want+1]}
 else g.clue=pickOne(same)
 look(g);bubbleFor(g);const o=g.token={},hint=()=>{if(id===run&&g.token===o&&g.order&&!busy)say(g,g.clue,5000)}
 first?wait(3700).then(hint):hint()
}
const idle=()=>{$('#bench').innerHTML=`<p class="idle">${tr('点客人头上的气泡，开始做菜','Tap a bubble and let’s get cooking!')}${save.nights?'':`<br><span class="hint">${tr('趁客人还醒着端上去，多得 1 条小鱼干','Still awake when you serve? 1 bonus fishy!')}</span>`}</p>`}

async function cook(g){
 if(busy||!g.order)return
 lock(true);g.said?.remove();g.mine=true;if(g.mood==='犯困')look(g);const name=g.order,m=menu[name],scores=[];let state='刚好',got=0;sfx.pick()
 const head=(i,title)=>`<div class="steps">${m.steps.map((s,n)=>`<i class="${n<i?'ok':n===i?'now':''}">${word(s)}</i>`).join('')}</div><h2>${title}</h2><p class="hint">${tr(`${g.name}：「${g.clue[0]}」`,`${words[g.name]}: “${g.clue[1]}”`)}</p>`
 look(chef,'平常');scores.push(await choose(m.need,t=>head(0,t)))
 if(name==='饭团'){
  look(chef,'专注');const k=await knead(t=>head(1,t));scores.push(k.score);got=k.got;look(chef,'平常');const p=await arrange(t=>head(2,t));scores.push(p)
  if((k.score+p)/2<.5)state='歪了'
 }else{
  if(chops[name]){look(chef,'专注');scores.push(await cut(chops[name],t=>head(1,t)))}else scores.push(await stir(name,t=>head(1,t)))
  look(chef,'平常');const h=await heat(name,t=>head(2,t));scores.push(h.score);state=h.state;got=h.got
 }
 const avg=scores.reduce((a,b)=>a+b)/scores.length,match=state==='刚好'&&got===g.want,n=state!=='刚好'?1:(avg>=.65?2:1)+(match?1:0),fresh=match&&g.usual&&!save.know.includes(g.name+name),key=name+state,flop=fails[key],bonus=state==='刚好'&&save.plus.includes(name)?2:0
 if(fresh)save.know.push(g.name+name)
 if(flop&&!save.fails.includes(key))save.fails.push(key)
 look(chef,state==='糊了'?'惊讶':'开心');state==='刚好'?sfx.serve():sfx.bad()
 $('#bench').innerHTML=`<div class="done">${pic(dish(name,1,state),170,130)}<div><h2>${word(flop||name)}</h2>${stars(n)}<p class="hint">${state!=='刚好'?tr('嗯……端出去看看吧','Uh-oh… well, let’s see what they think'):(([z,e])=>match?tr(`${z}，正合口味！${fresh?'记进小本子了':''}`,`${e}! Yep, that’s the one!${fresh?' Into the little book it goes.':''}`):tr(`做成了${z}的，好像不太对口味`,`${e}… hmm, was that what they wanted?`))(grades[name][got+1])}</p><p class="hint nod">${g.mood==='困'?tr('客人睡着了，端过去会醒的','Zzz… one whiff of dinner will wake them'):`${tr('客人还醒着','Still bright-eyed')} ${fishPic(1)} +1`}</p>${bonus?`<p class="hint nod">${word(extras[name].t)} ${fishPic(1)} +${bonus}</p>`:''}</div></div><button class="go main">${tr('端给'+g.name,`Here You Go, ${words[g.name]}!`)}</button>`
 await tap($('#bench .go'));serve(g,name,state,n,match,got,bonus)
}
async function serve(g,name,state,n,match,got,bonus){
 const want=g.want,last=orders+1===guests.length
 const id=run,awake=g.mood!=='困';g.order='';g.token=null;bubbleFor(g);tally.push({name,state,n,g});orders++;save.fish+=n+(awake?1:0)+bonus;store();hud()
 look(g,state!=='刚好'?'微妙':match?'开心':'平常');hop(g);state!=='刚好'?sfx.soso():sfx.good();say(g,state!=='刚好'?pickOne(g.bad):!match?off[name][want>got?1:0]:pickOne(n===3?g.good:g.mid),4200)
 look(chef,'平常');last?$('#bench').innerHTML='':idle();lock(false)
 // 最后一单：听完一句话就打烊
 await wait(last?1700:4400);if(id!==run)return
 if(g.todo.length)return ask(g,id)
 g.el.classList.add('away');g.here=false
 if(last)close()
}
function close(){
 save.first=[...save.first.filter(n=>n!==lead),lead]
 // 氛围：摆着几件装饰就多几条小鱼干，再挑一位客人夸其中一件
 const n=save.use.length,cosy=n?{n,g:pickOne(guests),k:pickOne(save.use)}:null;save.fish+=n;save.mood+=n
 const sum=tally.reduce((a,t)=>a+t.n,0),best=sum>save.best;tally.forEach(t=>save.last[t.g.name]=t.name);save.nights++;save.day++;save.weekSum+=sum;save.best=Math.max(save.best,sum);night=0;store();hud();look(chef,'困');chef.el.classList.add('away');sfx.serve()
 $('#bench').innerHTML='';closing(sum,best&&save.nights>1,cosy)
}
function closing(sum,record,cosy){
 const last=save.day>=7
 $('#cover').innerHTML=`<div class="card night">${svg(250,250,azuki('困'))}<h2>${tr(`第 ${save.day} 晚，打烊啦`,`Night ${save.day}: all tucked in`)}</h2><p>${tr(`今晚的评价：${sum} / 9${record?'，新纪录！':''}`,`Tonight: ${sum} / 9${record?' · Best night ever!':''}`)}</p>${cosy?`<p class="cosy">${tr('店里的氛围','Cosy points')} +${cosy.n} ${fishPic(1)}<br><small>${tr(`${cosy.g.name}：「${admire[cosy.k][0]}」`,`${words[cosy.g.name]}: “${admire[cosy.k][1]}”`)}</small></p>`:''}
 <div class="bill">${tally.map(t=>`<div>${svg(170,130,at(85,73,1,dish(t.name,1,t.state)),'d')}<br>${stars(t.n)}</div>`).join('')}</div>
 <h3>${tr('添置点东西','Treats for the shop')} · ${fishPic(1)} ${save.fish}</h3><p class="sub">${tr('加点料吧！每次端上去都会多得 2 条小鱼干哟！','Add a yummy extra! You’ll get 2 bonus fishies every time you serve it!')}</p><div class="shopping">${dishes().map(topping).join('')}</div><p class="sub">${tr('把小店打扮起来吧！每摆一件，每晚都会多得 1 条小鱼干哟！','Dress up the shop! Each treasure on display brings 1 bonus fishy every night!')}</p><div class="shopping">${goods.map(shelf).join('')}</div>
 <div class="foot"><button class="go main">${last?tr('看看这一周','What a Week! Let’s See'):tr(`第 ${save.day+1} 晚，开店`,`On to Night ${save.day+1}`)}</button></div>${last?'':`<button class="quit">${tr('今天先到这儿，回开屏','Nap time! Back to the front door')}</button>`}</div>`
 $('#cover .go').onclick=last?ending:open;if(!last)$('#cover .quit').onclick=title
 $('#cover .card').onclick=e=>{const b=e.target.closest('.shopping button');if(!b)return
  const x=extras[b.dataset.k],k=b.dataset.k,price=x?x.price:goods.find(x=>x.k===k).price,top=$('#cover').scrollTop
  if(x){if(save.plus.includes(k))return;if(save.fish<price)return sfx.no();save.fish-=price;save.plus.push(k);sfx.serve()}else
  if(!save.own.includes(k)){if(save.fish<price)return sfx.no();save.fish-=price;save.own.push(k);save.use.push(k);sfx.serve()}
  else{save.use=save.use.includes(k)?save.use.filter(x=>x!==k):[...save.use,k];sfx.pick()}
  store();dress();hud();closing(sum,record,cosy);$('#cover').scrollTop=top;$(`.shopping [data-k="${k}"]`).focus({preventScroll:true})}
}
// 小鱼干能换的东西：给学会的菜加配料，还有五样装饰（可以随时收起来）
const extras={饭团:{t:'腌萝卜',price:8},味噌汤:{t:'蛤蜊',price:8},玉子烧:{t:'葱花',price:8},盐烤鱼:{t:'柠檬',price:10},茶泡饭:{t:'梅干',price:10},炸虾:{t:'蘸酱',price:12},咖喱饭:{t:'荷包蛋',price:12},布丁:{t:'草莓',price:14},鲷鱼烧:{t:'冰淇淋',price:14}}
const topping=k=>{const {t,price}=extras[k],has=save.plus.includes(k);plus.add(k);const art=at(60,48,.72,dish(k));has||plus.delete(k)
 return `<button data-k="${k}" class="${has?'on':save.fish<price?'far':''}">${svg(120,92,art)}<b>${tr(k+'加'+t,words[k]+' + '+words[t])}</b><span class="tag">${has?tr('加上了','Added!'):`${fishPic(1)} ${price}`}</span></button>`}
const goods=[
 {k:'青花碗',price:6,art:()=>at(60,44,.72,(()=>{const had=deco.has('青花碗');deco.add('青花碗');const d=dish('味噌汤');had||deco.delete('青花碗');return d})())},
 {k:'猫灯笼',price:8,art:()=>at(60,48,.78,`<g transform="translate(0 -122)">${catLamp(0)}</g>`)},
 {k:'蓝门帘',price:8,art:()=>[0,1].map(i=>`<path d="M${10+i*50} 14h48q-2 34 1 62q-24 8-50 1q4-32 1-63z" fill="#66788a" ${L}/>`).join('')+`<path d="M4 14h112" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/><g fill="${C.cream}" transform="translate(35 46) scale(.8)">${pawPrint}</g><g fill="${C.cream}" transform="translate(85 46) scale(.8)">${pawPrint}</g>`},
 {k:'雪夜',price:9,art:()=>`<rect x="16" y="10" width="88" height="72" rx="8" fill="${C.night}" ${L}/><path d="M17 80V62Q38 50 60 62T103 60V81z" fill="#f6f5ef"/><g fill="#f6f5ef">${[...Array(12)].map((_,i)=>`<circle cx="${24+(i*29)%74}" cy="${18+(i*17)%40}" r="${2+i%2}"/>`).join('')}</g><path d="M60 10V82" ${L}/>`},
 {k:'金鱼缸',price:9,art:()=>at(60,80,1.25,fishbowl)}]
const admire={青花碗:['这个碗真好看，汤都更香了。','What a pretty bowl! Even the soup smells better.'],猫灯笼:['灯笼上的小猫在对我笑。','The kitty lantern smiled at me!'],蓝门帘:['掀开新门帘，心情就变好了。','That new curtain makes me happy every time.'],雪夜:['外面下着雪，店里暖乎乎的。','Snow outside, toasty warm in here.'],金鱼缸:['小金鱼朝我吐泡泡了。','The goldfish blew me a bubble!']}
const shelf=({k,price,art})=>{const own=save.own.includes(k),on=save.use.includes(k),label=own?(on?tr('摆着呢','On display'):tr('收起来了','In the cupboard')):`${fishPic(1)} ${price}`
 return `<button data-k="${k}" class="${own?(on?'on':'own'):save.fish<price?'far':''}">${svg(120,92,art())}<b>${word(k)}</b><span class="tag">${label}</span></button>`}
const dress=()=>{deco.clear();save.use.forEach(k=>deco.add(k));plus.clear();save.plus.forEach(k=>plus.add(k));layout()}
const moodMax=10 // 一周里氛围最多帮结局加这么多分
// 第七晚之后：全家福、一周评价、每位客人留一句话
function ending(){
 const mood=Math.min(moodMax,save.mood),r=(save.weekSum+mood)/63,all=guests.length*dishes().length,kind=r>=.85?0:r>=.6?1:2,[z,e]=[['巷子里的深夜名店','The Yummiest Secret in the Alley'],['街坊常来的小店','Everybody’s Comfy Corner'],['很有个性的小店','One Wonderfully Wonky Kitchen']][kind]
 // 告别的话在画里：记住了两样以上口味的客人，说的是熟客那句
 const says=Object.fromEntries(guests.map(g=>[g.name,bye[g.name][save.know.filter(k=>k.startsWith(g.name)).length>=2?1:0]]))
 sfx.serve()
 $('#cover').innerHTML=`<div class="card">${svg(800,600,endingArt(kind,says),'finale')}
 <p class="over">${tr(`第 ${save.week} 周营业结束`,`Week ${save.week}, all wrapped up`)}</p><h2 class="big">${tr(z,e)}</h2>
 <p>${tr(`七晚一共 ${save.weekSum} / 63 分${mood?`，氛围加 ${mood} 分`:''}，记住了 ${save.know.length} / ${all} 种口味`,`${save.weekSum} / 63 points in seven nights${mood?`, plus ${mood} for cosiness`:''}, ${save.know.length} / ${all} favourites remembered`)}</p>
 <button class="go main">${tr('收工，去休息啦','All Done, Time to Rest')}</button><br><button class="quit more">${tr('还想再开一周','One more week, please!')}</button><p class="credit">${tr('装饰、菜谱、配料和小本子都会留着','Your decorations, recipes, extras and little book are all staying put')}</p></div>`
 $('#cover').scrollTop=0;$('#cover .go').onclick=farewell;$('#cover .more').onclick=open
}
// 收工：道晚安，告诉大家可以关掉页面了
function farewell(){
 sfx.pick();$('#cover').innerHTML=`<div class="card">${svg(250,250,azuki('困'))}<h2 class="big">${tr('晚安，辛苦啦！','Night Night, Sleepy Chef!')}</h2>
 <p>${tr('这一周谢谢你来帮忙。<br>小店都替你存好了，可以放心关掉页面啦。','Thank you for a lovely week.<br>Everything is saved, so you can close this page now.')}</p>
 <button class="quit">${tr('回开屏','Back to the front door')}</button></div>`
 $('#cover').scrollTop=0;$('#cover .quit').onclick=title
}
// 熟客小本子：随时能翻，翻着的时候手上的活会停下来等
const shut=()=>{$('#book').innerHTML='';if(busy)$('#bench .go')?.focus({preventScroll:true})}
// 暂停：手上的活、打瞌睡的钟都停住。退出的话这一晚不算，已经赚到的小鱼干留着
function pause(){
 if(!night)return
 $('#book').innerHTML=`<div class="card">${svg(250,250,azuki('困'))}<h2>${tr('歇一会儿','Paws for a Moment')}</h2><p>${tr(`第 ${save.day+1} 晚，客人都在等你，不着急`,`Night ${save.day+1}. No rush, everyone’s comfy`)}</p>
 <div class="menu"><button class="go main">${tr('继续做菜','Back to Cooking')}</button><button class="go" data-do="book">${tr('翻翻小本子','Peek in the Little Book')}</button><button class="go" data-do="lang">${tr('English','中文')}</button><button class="go" data-do="mute">${save.mute?tr('打开声音','Sound On'):tr('关掉声音','Sound Off')}</button><button class="go leave" data-do="quit">${tr('退出这一晚','Leave for Tonight')}</button></div>
 <p class="hint">${tr('退出后，这一晚下次从头开始，赚到的小鱼干会留着','Tonight starts over next time, but your fishies are yours to keep')}</p></div>`
 $('#book .menu').onclick=e=>{const b=e.target.closest('button');if(b)(({book,lang:()=>{$('#lang').click();pause()},mute:()=>{$('#mute').click();pause()},quit})[b.dataset.do]||shut)()}
 $('#book .main').focus({preventScroll:true})
}
function quit(){
 run++;night=0;busy=false;$('#bench').innerHTML=''
 guests.forEach(g=>{g.here=false;g.order='';g.token=null;g.said?.remove();bubbleFor(g);look(g);g.el.classList.add('away')})
 $('#book').innerHTML='';title()
}
$('#pause').innerHTML=svg(24,24,`<path d="M8 5v14M16 5v14" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`)+tr('暂停','Pause')
$('#pause').onclick=()=>{sfx.pick();$('#book .menu')?shut():pause()}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&night&&!paused())pause()})
function book(){
 sfx.pick();const list=dishes()
 $('#book').innerHTML=`<div class="card"><h2>${tr('熟客小本子','Little Book of Regulars')}</h2><table><tr><td></td>${guests.map(g=>`<th>${svg(250,250,g.name==='长颈鹿'?at(38,95,.65,g.art('平常')):g.art('平常'))}${word(g.name)}</th>`).join('')}</tr>
 ${list.map(d=>`<tr><th>${svg(170,130,at(85,73,1,dish(d)))}${word(d)}</th>${guests.map(g=>{const has=save.know.includes(g.name+d),t=grades[d][likes(g,d)+1];return `<td class="${has?'has':''}">${has?tr(t[0],t[1]):'？'}</td>`}).join('')}</tr>`).join('')}</table>${dex()}<button class="go">${tr('合上','Snap Shut')}</button></div>`
 $('#book .go').onclick=shut;$('#book .go').focus({preventScroll:true})
}
addEventListener('keydown',e=>{if(e.key==='Escape')paused()?shut():pause()})
const dex=()=>`<h3>${tr('失败料理图鉴','Oopsie Collection')} ${save.fails.length} / ${Object.keys(fails).length}</h3><div class="dex">${Object.entries(fails).map(([k,v])=>{const has=save.fails.includes(k),n=k.slice(0,-2);return `<div>${svg(170,130,at(85,73,1,dish(n,1,k.slice(-2))),has?'':'un')}<br>${has?word(v):'？？？'}</div>`}).join('')}</div>`
// 开屏的一串猫爪印：左右脚交替，从左下走到右上
const pawPrint=`<path d="M0 0C10 0 17 9 15 15C12 21 6 16 0 16S-12 21-15 15C-17 9-10 0 0 0z"/><ellipse cx="-18" cy="-3" rx="4.500" ry="6"/><ellipse cx="-7" cy="-13" rx="4.500" ry="6.500"/><ellipse cx="7" cy="-13" rx="4.500" ry="6.500"/><ellipse cx="18" cy="-3" rx="4.500" ry="6"/>`
const prints=[[5,93,38],[13,90,50],[18,82,38],[26,82,60],[74,17,52],[80,10,36],[87,12,44],[92,4,30]]
function title(){
 const going=save.nights||save.fish||save.know.length||save.own.length
 look(chef,'平常');hud()
 chef.el.classList.add('away')
 $('#cover').className='title';$('#cover').innerHTML=`${prints.map(([x,y,a],i)=>`<svg class="print" style="left:${x}%;top:${y}%;rotate:${a}deg;animation-delay:${.15+i*.12}s" viewBox="-26 -24 52 46" aria-hidden="true">${pawPrint}</svg>`).join('')}
 <div class="card">${svg(360,250,`<path d="M18 240H342" ${L}/>`+azuki('平常')+`<g transform="translate(290 200) scale(.82)">${dish('味噌汤')}</g>`)}<h1>${tr('猫猫小食堂','The Purring Pot')}</h1><button class="go main">${going?tr('继续营业','Back to the Kitchen'):tr('开店','Light the Lanterns')}</button>${going&&save.day<7?`<p class="week">${tr(`第 ${save.week} 周 · 第 ${save.day+1} 晚`,`Week ${save.week} · Night ${save.day+1}`)}</p>`:''}${going?`<div class="again"><button class="quit">${tr('从头开始','Start Fresh')}</button></div>`:''}
 <p class="credit">${(a=>tr(`店长的原型是 ${a} 漫画里的暹罗猫小豆泥，非商业同人致敬。`,`The chef is a non-commercial fan tribute to Azuki-san, the Siamese cat in ${a}’s comics.`))('<a href="https://ameblo.jp/nobekotoazuki/" target="_blank" rel="noopener">Nobeko</a>')}</p></div>`
 $('#cover .go').onclick=open
 if(going)$('.again .quit').onclick=()=>{
  $('.again').innerHTML=`<p>${tr('小鱼干、配料、装饰和小本子都会清空，客人的口味也会变。真的重来吗？','Your fishies, extras, decorations and little book will all go poof, and everyone will have new favourites. Start fresh?')}</p><button class="go yes">${tr('重新开张','Start Fresh')}</button><button class="go no">${tr('算了','Keep It')}</button>`
  $('.again .yes').onclick=restart;$('.again .no').onclick=title;$('.again .no').focus({preventScroll:true})}
}

// ---------- 小步骤：每个都返回 0–1 的分 ----------
const tap=b=>new Promise(r=>{b.focus({preventScroll:true});b.onclick=()=>r()})
const setBench=h=>$('#bench').innerHTML=h
// 逐帧推进；fn 返回 true 时结束
const loop=fn=>new Promise(r=>{const id=run;let last=performance.now();const f=t=>{if(id!==run)return;const dt=paused()?0:Math.min(50,t-last)/1000;last=t;fn(dt)?r():requestAnimationFrame(f)};requestAnimationFrame(f)})
// 点画面、点按钮、按空格都算一次
function onHit(fn){const st=$('.stage'),b=$('#bench .go');st.onpointerdown=e=>{e.preventDefault();fn()};b.onpointerdown=e=>{e.preventDefault();fn()};b.onkeydown=e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();fn()}};b.focus({preventScroll:true})}
const stage=(s,label,more='')=>`<svg class="stage" viewBox="20 28 560 262" font-family="inherit"><g filter="url(#hand)" class="still"></g><g class="live">${s}</g></svg>${label?`<div class="row"><button class="go main">${label}</button>${more}</div>`:''}`
const note=(x,y,t)=>{const g=document.createElementNS('http://www.w3.org/2000/svg','text');g.setAttribute('x',x);g.setAttribute('y',y);g.setAttribute('text-anchor','middle');g.setAttribute('font-size','26');g.setAttribute('fill',C.red);g.innerHTML=t;$('.stage')?.append(g);g.animate([{transform:'translateY(0)',opacity:1},{transform:'translateY(-26px)',opacity:0}],{duration:800,fill:'forwards'});setTimeout(()=>g.remove(),800)}
const mini=(zh,en)=>`<tspan class="zh">${zh}</tspan><tspan class="en">${en}</tspan>`,praise=q=>q>.8?mini('正好！','Perfect!'):q>.45?mini('还行','Not bad'):mini('啊……','Oops…')

function choose(need,head){
 return new Promise(done=>{
  let wrong=0;const left=new Set(need),list=[...need,...pantry().filter(x=>!need.includes(x)).sort(()=>Math.random()-.5)].slice(0,8).sort(()=>Math.random()-.5)
  setBench(head(tr('拿齐：'+need.join('、'),'Grab: '+need.map(n=>words[n]).join(', ')))+`<div class="tray">${list.map(n=>`<button data-n="${n}">${svg(110,86,at(55,45,1,things[n]))}<span>${word(n)}</span></button>`).join('')}</div>`)
  $('.tray').onclick=async e=>{const b=e.target.closest('button');if(!b||b.classList.contains('ok')||!left.size)return
   if(!left.delete(b.dataset.n)){wrong++;sfx.no();b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');return}
   b.classList.add('ok');sfx.pick();if(!left.size){await wait(450);done(clamp(1-wrong*.25,0,1))}}})
}

// 切：刀从左走到右，过虚线时下刀
async function cut(kind,head){
 const n=kind==='大葱'?5:4,a=130,b=470,gap=(b-a)/(n+1),lines=Array.from({length:n},(_,i)=>a+gap*(i+1)+(Math.random()-.5)*gap*.5),got=lines.map(()=>null);let x=70,stray=0,drop=0
 const food=kind==='大葱'?`<path d="M${a-10} 146H360V190H${a-10}Q${a-24} 168 ${a-10} 146z" fill="#fffefa" ${L}/><path d="M360 146L${b} 134Q${b+16} 168 ${b} 202L360 190z" fill="${C.sage}" ${L}/><path d="M${a+20} 158H330M${a+10} 176H300" stroke="#e4e0cf" stroke-width="3"/>`
  :(s=>kind==='胡萝卜'?s.replace('#fffefa','#e39a5c').replace('#d9cfbd','#c47d42'):s)(`<path d="M${b-4} 150Q${b+26} 118 ${b+50} 132Q${b+34} 144 ${b+22} 156Q${b+50} 156 ${b+52} 174Q${b+24} 180 ${b-4} 176z" fill="${C.sage}" ${L}/><path d="M${a-14} 168Q${a} 142 ${a+70} 134H${b-14}Q${b+8} 138 ${b+8} 166T${b-14} 200H${a+70}Q${a} 194 ${a-14} 168z" fill="#fffefa" ${L}/><path d="M${a+60} 150h24M${a+150} 186h28M${b-60} 148h20" stroke="#d9cfbd" stroke-width="3" stroke-linecap="round"/>`)
 setBench(head(tr('刀走到虚线上就切','Chop when the knife is on a line'))+stage(`<g class="cuts"></g><g class="knife"><path d="M-7-58H7V-20H-7z" fill="${C.wood2}" ${L}/><path d="M-13-20H13V44Q0 54-13 60z" fill="#edf0ec" ${L}/></g>`,tr('切！','Chop!')))
 $('.still').innerHTML=at(300,168,3.9,things.砧板.replaceAll('stroke-width="2.800"','stroke-width=".8"').replaceAll('stroke-width="2"','stroke-width=".6"').replace('stroke-width="3"','stroke-width="1"'))+food
 const cuts=$('.cuts'),knife=$('.knife'),draw=()=>cuts.innerHTML=lines.map((l,i)=>got[i]===null?`<path data-line="${l}" d="M${l} 126V210" stroke="${C.red}" stroke-width="3.500" stroke-dasharray="7 7"/>`:got[i]<0?'':`<path d="M${got[i]} 130V206" stroke="${C.wood}" stroke-width="8"/><path d="M${got[i]-4} 132V204M${got[i]+4} 132V204" ${T}/>`).join('')
 draw();const q=[]
 onHit(()=>{drop=1;sfx.chop();let i=-1,d=1e9;lines.forEach((l,k)=>{if(got[k]===null&&Math.abs(l-x)<d)d=Math.abs(l-x),i=k})
  if(d>30){stray++;return}got[i]=x;const v=clamp(1.15-d/26,.15,1);q.push(v);draw();note(x,112,praise(v))})
 await loop(dt=>{x+=dt*105;drop=Math.max(0,drop-dt*7);lines.forEach((l,i)=>{if(got[i]===null&&x>l+30){got[i]=-1;draw()}});knife.setAttribute('transform',`translate(${x} ${76+drop*70})`);knife.dataset.x=x;return x>b+60||got.every(g=>g!==null)})
 await wait(450);return clamp((q.reduce((s,v)=>s+v,0)-stray*.15)/n,0,1)
}

// 三段火候：左边生，右边糊，中间三格都算熟，挑客人喜欢的那格。
// 汤、茶、咖喱要按住、松手就停；鱼、虾、鲷鱼烧翻一次面；焦糖看准颜色离火；玉子烧卷三次
async function heat(name,head){
 const soup=name==='味噌汤',tea=name==='茶泡饭',curry=name==='咖喱饭',fry=name==='炸虾',cake=name==='鲷鱼烧',flan=name==='布丁',press=soup||tea||curry,fish=name==='盐烤鱼',flip=fish||fry||cake,rounds=press||flan?1:flip?2:3,X=v=>60+v*4.8,W3=16,g3=grades[name],fill=['#f3dd9a',C.sage,'#c99262'];let sum=0,sumGot=0,state='刚好'
 const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('')
 for(let r=0;r<rounds;r++){
  const lo=34+Math.random()*8,hi=lo+W3*3,mid=lo+W3*1.5,speed=press||flan?20:flip?21+r*4:24+r*4;let v=0,stop=false,hold=false,peak=0
  const label=soup?tr('按住加热','Hold to Bubble'):tea?tr('按住倒茶','Hold to Pour'):curry?tr('按住加辣','Hold to Spice'):flan?tr('离火！','Off the Heat!'):flip?(r?fry?tr('捞起来！','Scoop!'):tr('出炉！','Ding!'):tr('翻面！','Flip!')):tr('卷！','Roll!')
  setBench(head(soup?tr('按住加热，到想要的热度就松手','Hold to bubble, let go when it’s just right'):tea?tr('按住倒茶，够了就松手','Hold to pour, let go when it’s enough'):curry?tr('按住撒辣粉，够辣了就松手','Hold to sprinkle, let go when it’s spicy enough'):flan?tr('糖熬到想要的颜色就离火','Take it off at just the right colour'):flip?tr(`${fry?'炸':'烤'}到想要的火候就${r?fry?'捞起来':'出炉':'翻面'}（${r+1} / 2）`,`${r?'Scoop it off':'Flip it'} when it’s right (${r+1} / 2)`):tr(`煎到想要的火候就卷起来（${r+1} / 3）`,`Roll it when it’s just right (${r+1} / 3)`))+stage(`<g class="pan"></g>${g3.map(([z,e],i)=>`<path d="M${X(lo+i*W3)} 262H${X(lo+(i+1)*W3)}" stroke="${fill[i]}" stroke-width="34"/><text x="${X(lo+(i+.5)*W3)}" y="270" text-anchor="middle" font-size="22" fill="${C.ink}"><tspan class="zh">${z}</tspan><tspan class="en" font-size="19">${e}</tspan></text>`).join('')}<path d="M${X(97)} 262H${X(100)}" stroke="${C.red}" stroke-width="34"/><rect x="60" y="244" width="480" height="36" rx="12" fill="none" ${L}/><path class="tip" data-lo="${lo}" data-w="${W3}" d="M0 236V288" stroke="${C.ink}" stroke-width="7" stroke-linecap="round" opacity=".85"/>`,label))
  // 灶台和锅不动，只有锅里的变
  $('.still').innerHTML=tea?`<path d="M176 138Q186 232 266 232H334Q414 232 424 138z" fill="#8fa3a8" ${L}/><path d="M192 178Q300 218 408 178" stroke="#dfe6e6" stroke-width="4" fill="none"/><ellipse cx="300" cy="138" rx="124" ry="38" fill="#e9e2d0" ${L}/>`:`<path d="M190 210H410V228H190z" fill="#8c8379" ${L}/><path d="M250 210q-6-14 4-24q2 10 9 12q3-14 14-20q0 14 8 18q5-6 6-12q12 14 5 26zM310 210q-6-14 4-24q2 10 9 12q3-14 14-20q0 14 8 18q5-6 6-12q12 14 5 26z" fill="${C.salmon}" stroke="${C.red}" stroke-width="2.500"/>`+(soup||curry||fry?at(300,128,2.1,(soup?things.汤锅:things.汤锅.split('<path d="M-20-9')[0].replace('#e6bf86',fry?'#f0d78c':'#e6bf86')).replaceAll('stroke-width="2.800"','stroke-width="1.400"')):cake?`<path d="M150 62Q150 50 164 50H436Q450 50 450 62V184Q450 196 436 196H164Q150 196 150 184z" fill="${C.night}" ${L}/><path d="M166 66H434V180H166z" fill="#4e5963"/>`:fish?`<path d="M160 164H440" stroke="${C.ink}" stroke-width="11" stroke-linecap="round"/><path d="M160 164H440" stroke="#9aa3a5" stroke-width="5" stroke-linecap="round"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${188+i*32} 156v16" ${L}/>`).join('')}`:`<path d="M432 128L560 108Q574 110 570 122L436 146z" fill="${C.wood2}" ${L}/><path d="M170 60H420L444 178H150z" fill="${C.night}" ${L}/><path d="M188 74H404L424 164H172z" fill="#4e5963"/>`)
  const pan=$('.pan'),tip=$('.tip'),tone=(raw,ok,done)=>v<mid?mix(raw,ok,v/mid):v<hi?mix(ok,done,(v-mid)/(hi-mid)*.55):mix(done,'#5e493c',clamp((v-hi)/14,0,1))
  const drops=(n,x0,y0,h,c,rr)=>Array.from({length:n},(_,i)=>`<circle cx="${x0+(i*17)%30-14}" cy="${y0+((v*9+i*31)%h)}" r="${rr}" fill="${c}"/>`).join('')
  const paint=()=>{pan.innerHTML=tea?`<path d="M206 142Q212 96 256 92Q300 70 344 92Q388 96 394 142Q300 178 206 142z" fill="${C.rice}" ${L}/><path d="M276 92l12 22M300 84l4 24M326 92l-8 22" stroke="${C.nori}" stroke-width="8" stroke-linecap="round"/><clipPath id="teacup"><ellipse cx="300" cy="138" rx="122" ry="36"/><path d="M177 138Q187 231 266 231H334Q413 231 423 138z"/></clipPath><path clip-path="url(#teacup)" d="M170 ${176-v*.5}Q300 ${190-v*.5} 430 ${176-v*.5}V200H170z" fill="#c6c98f" opacity="${v>1?.92:0}"/><path d="M176 138Q186 232 266 232H334Q414 232 424 138A124 38 0 0 1 176 138z" fill="#8fa3a8" ${L}/><path d="M192 178Q300 218 408 178" stroke="#dfe6e6" stroke-width="4" fill="none"/>${v>hi?`<path d="M184 150q-6 30 6 ${40+v-hi}M414 152q8 24-4 ${36+v-hi}" stroke="#c6c98f" stroke-width="9" fill="none" stroke-linecap="round"/>`:''}${hold?`<path d="M392 74Q372 84 370 128" stroke="#c6c98f" stroke-width="9" fill="none" stroke-linecap="round"/>`:''}<g transform="translate(456 82) rotate(${hold?-24:0}) scale(1.500)">${things.热茶.replaceAll('stroke-width="2.800"','stroke-width="1.900"')}</g>`
   :curry?`<ellipse cx="300" cy="111" rx="101" ry="24" fill="${tone('#ecd9a6','#cc8f48','#b5502f')}"/><g ${T.replace('fill="none"','')}><path d="M246 106l18-7l14 9l-16 9z" fill="#f3dd9a"/><path d="M318 116l16-6l12 8l-14 8z" fill="#e39a5c"/><path d="M330 98l14-4l10 7l-13 6z" fill="#f3dd9a"/><path d="M284 122l13-4l8 6l-12 6z" fill="#e39a5c"/></g>${hold?drops(8,322,70,38,C.red,3):''}<g transform="translate(362 52) rotate(${hold?-128:-20})"><path d="M-14-18H14V22Q0 28-14 22z" fill="${C.red}" ${L}/><path d="M-14-18Q0-36 14-18z" fill="${C.wood2}" ${L}/><path d="M-5-4q10 2 10 12q-9 0-10-12z" fill="${C.cream}" ${T.replace('fill="none"','')}/></g>`
   :fry?`<ellipse cx="300" cy="111" rx="101" ry="24" fill="#f0d78c"/><g transform="translate(300 100) scale(${r?-1.700:1.700} 1.500)">${shrimp(tone('#f7ecc6',C.egg,'#c98d47'),tone('#dfce9a',C.deep,'#7a5436')).replaceAll('stroke-width="2.800"','stroke-width="1.800"')}</g>${Array.from({length:5+Math.floor(v/9)},(_,i)=>`<circle cx="${212+(i*67)%178}" cy="${104+(i*13)%22-Math.abs(Math.sin(v/3+i))*7}" r="${3+(i%3)*1.600}" fill="#fbf0c8" ${T.replace('fill="none"','')}/>`).join('')}`
   :cake?`<g transform="translate(300 124) scale(${r?-2.100:2.100} 2.100)">${taiyaki(tone('#f7ecc6','#e0b066','#a86f3c'),tone('#dfce9a',C.deep,'#6b4a33')).replaceAll('stroke-width="2.800"','stroke-width="1.500"').replaceAll('stroke-width="2.600"','stroke-width="1.700"')}</g><g transform="translate(300 66)" opacity="${v/120}">${steam(0,0)}</g>`
   :flan?`<path d="M206 128Q196 90 250 88Q300 74 350 90Q402 96 396 130Q388 158 320 154Q250 164 206 128z" fill="${tone('#fffdf2','#dc9a3f','#8f5227')}" ${L}/><path d="M232 112Q252 98 280 98" stroke="#fffdf2" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>${Array.from({length:Math.floor(v/10)},(_,i)=>`<circle cx="${240+(i*53)%128}" cy="${108+(i*17)%34}" r="${2.500+Math.abs(Math.sin(v/3+i))*4}" fill="none" stroke="#fbe6b0" stroke-width="2.500"/>`).join('')}`
   :soup?Array.from({length:Math.floor(v/9)},(_,i)=>`<circle cx="${222+(i*67)%156}" cy="${106+(i*13)%16-Math.abs(Math.sin(v/3+i))*5}" r="${3+(i%3)*2}" fill="#f4dcb0" ${T.replace('fill="none"','')}/>`).join('')+(v<lo?`<ellipse cx="300" cy="112" rx="${26*(1-v/lo)}" ry="${10*(1-v/lo)}" fill="#c08a58" ${T.replace('fill="none"','')}/>`:'')+`<g transform="translate(300 84)" opacity="${v/100}">${steam(0,0)}</g>`
   :fish?`<g transform="translate(300 128) scale(${r?-1.900:1.900} 1.900)"><path d="M-62 8Q-34-26 20-8L46-26Q42-2 52 18L22 10Q-26 32-62 8z" fill="${tone('#a9c0c8','#d8b985',C.deep)}" ${L.replace('2.800','1.700')}/><path d="M-40-6q6 9 0 20" ${T.replace('"2"','"1.300"')}/><circle cx="-48" cy="4" r="2.600" fill="${C.ink}"/><g opacity="${clamp((v-lo)/40,0,1)}" stroke="#7a5436" stroke-width="4" stroke-linecap="round"><path d="M-22-10l8 24M-4-12l8 24M12-9l7 17"/></g></g><g transform="translate(300 78)" opacity="${v/120}">${steam(0,0)}</g>`
   :`<path d="M${188+r*34} 76H402L421 162H${174+r*36}z" fill="${tone('#fdf0b8',C.egg,C.deep)}"/>`+(r?`<path d="M${182-r*2} 72h${r*30}q10 0 11 10l8 76q0 10-10 10h-${r*30+10}q-9 0-8-10l0-76q0-10 9-10z" fill="${C.egg}" ${L}/>`:'')+(v>30?`<g fill="none" stroke="${C.deep}" stroke-width="2.500" opacity="${clamp((v-30)/50,0,.7)}"><path d="M300 100q8-7 16 0M340 136q8-7 16 0M364 98q8-7 16 0M296 146q8-7 16 0"/></g>`:'')}
  let tick=0;paint();const off=press?onHold(x=>{hold=x;if(!x&&peak>=26)stop=true}):onHit(()=>stop=true)
  await loop(dt=>{if(!stop)v=press&&!hold?soup?Math.max(0,v-dt*14):v:Math.min(100,v+dt*speed);if(hold)peak=v;tip.setAttribute('transform',`translate(${X(v)} 0)`);tip.dataset.v=v;if((tick+=dt)>.07){tick=0;paint()}return stop||v>=100})
  off?.()
  const out=v<lo?v-lo:v>hi?v-hi:0,band=clamp(Math.floor((v-lo)/W3),0,2),q=out?clamp(.8-Math.abs(out)/22,0,1):1
  if(out>5)state='糊了';else if(out<-9&&state==='刚好')state='没熟'
  sum+=q;sumGot+=band-1;q>.6?sfx.good():sfx.soso();note(300,60,out>5?tea?mini('漫出来了！','It’s a flood!'):curry?mini('太辣了！','Too fiery!'):mini('糊了！','Burnt!'):out<-9?tea?mini('几乎没有茶……','Hardly any tea…'):curry?mini('没味道……','No flavour…'):flan?mini('还没化开……','Not melted yet…'):mini('还生着……','Still raw…'):mini(...g3[band]));await wait(750)
 }
 return {score:sum/rounds,state,got:Math.round(sumGot/rounds)||0}
}
// 按住与松开：手指、鼠标、空格都行
function onHold(fn){
 const ac=new AbortController(),o={signal:ac.signal},els=[$('.stage'),$('#bench .go')];let on=false
 const down=e=>{e.preventDefault();if(!on&&!$('#book').innerHTML){on=true;fn(true)}},up=()=>{if(on){on=false;fn(false)}},key=e=>e.key===' '||e.key==='Enter'
 els.forEach(el=>{el.addEventListener('pointerdown',down,o);el.addEventListener('contextmenu',e=>e.preventDefault(),o)});addEventListener('pointerup',up,o);addEventListener('pointercancel',up,o);addEventListener('blur',up,o)
 els[1].addEventListener('keydown',e=>{if(key(e))down(e)},o);addEventListener('keyup',e=>{if(key(e))up()},o);els[1].focus({preventScroll:true});return()=>ac.abort()
}

// 打蛋：在碗里画圈，转够五圈；转得太猛会溅出来。按钮也能搅
async function stir(name,head){
 const cx=300,cy=150,need=5*Math.PI*2;let turned=0,ang=0,last=null,queue=0,speed=0,spill=0,cool=0,tick=1
 setBench(head(name==='玉子烧'?tr('在碗里画圈，把蛋液打匀','Round and round! Whisk those eggs'):name==='布丁'?tr('在碗里画圈，把蛋和牛奶搅匀','Round and round! Whisk the eggs and milk'):tr('在碗里画圈，把面糊搅匀','Round and round! Mix that batter'))+stage(`<g class="egg"></g><g class="sticks"><path d="M-5-6L34-122M5-2L52-114" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/><path d="M-5-6L34-122M5-2L52-114" stroke="${C.wood2}" stroke-width="5" stroke-linecap="round"/></g><rect x="150" y="272" width="300" height="14" rx="7" fill="${C.cream}" ${T.replace('fill="none"','')}/><rect class="bar" x="152" y="274" width="0" height="10" rx="5" fill="${C.sage}"/>`,tr('搅一搅','Swirl!')))
 $('.still').innerHTML=`<path d="M150 146Q166 256 254 256H346Q434 256 450 146z" fill="#dfe6e6" ${L}/><ellipse cx="300" cy="146" rx="150" ry="58" fill="${C.cream}" ${L}/><path d="M172 190Q300 236 428 190" stroke="#8fa5b3" stroke-width="4" fill="none"/>`
 const st=$('.stage'),egg=$('.egg'),bar=$('.bar'),sticks=$('.sticks'),b=$('#bench .go'),dir=e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(st.getScreenCTM().inverse());return Math.atan2((p.y-cy)*2.4,p.x-cx)}
 const turn=d=>{turned+=Math.abs(d);ang+=d;speed+=Math.abs(d)}
 st.onpointerdown=e=>{e.preventDefault();st.setPointerCapture(e.pointerId);last=dir(e)}
 st.onpointermove=e=>{if(last===null)return;const a=dir(e);let d=a-last;d-=Math.round(d/(Math.PI*2))*Math.PI*2;last=a;if(Math.abs(d)<1.6)turn(d)}
 st.onpointerup=st.onpointercancel=()=>last=null
 b.onpointerdown=e=>{e.preventDefault();queue+=5};b.onkeydown=e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();queue+=5}};b.focus({preventScroll:true})
 const paint=()=>{const t=clamp(turned/need,0,1),y=(1-t);egg.innerHTML=`<ellipse cx="300" cy="150" rx="128" ry="44" fill="${t>.5?'#f0d27e':'#f7ecc6'}"/><g transform="translate(300 150) scale(1 .36) rotate(${ang*57.3})" fill="none" stroke="${C.egg}" stroke-linecap="round" stroke-width="${10+t*22}"><path d="M-92 0A92 92 0 0 1 ${-92+t*170} ${-t*70}M92 0A92 92 0 0 1 ${92-t*170} ${t*70}M-44 10A46 46 0 0 1 20 -40"/></g>${y>.05?[[-38,6],[36,-6]].map(([x,z])=>`<ellipse cx="${300+x*Math.cos(ang)-z*Math.sin(ang)}" cy="${150+(x*Math.sin(ang)+z*Math.cos(ang))*.36}" rx="${26*y+4}" ry="${14*y+2}" fill="#eab04f" ${T.replace('fill="none"','')}/>`).join(''):''}${Array.from({length:Math.min(spill,5)},(_,i)=>`<ellipse cx="${[120,478,96,500,140][i]}" cy="${[226,236,250,204,262][i]}" rx="12" ry="6" fill="${C.egg}" ${T.replace('fill="none"','')}/>`).join('')}`;bar.setAttribute('width',296*t)}
 await loop(dt=>{if(queue>0){const d=Math.min(queue,dt*11);queue-=d;turn(d)}
  if(dt&&(tick+=dt)>.05){if(speed/tick>26&&cool<=0){spill++;cool=.6;sfx.no();note(300,70,mini('溅出来了','Splash!'))}cool-=tick;tick=0;speed=0;paint()}
  sticks.setAttribute('transform',`translate(${cx+Math.cos(ang)*84} ${cy+Math.sin(ang)*30})`);return turned>=need})
 paint();sfx.good();note(300,60,spill?mini('打匀了','Mixed'):mini('又匀又滑！','Silky smooth!'));await wait(650);return clamp(1-spill*.15,.3,1)
}

// 捏饭团：圈缩到饭团边上时捏一下。捏 2–3 下松，4 下刚好，5–6 下紧，随时可以停手
async function knead(head){
 const paw=side=>`<g class="p${side>0?'r':'l'}"><g transform="scale(${side} 1)"><path d="M40-34C110-44 170-40 230-30V44C170 50 110 52 40 40z" fill="${C.cream}" ${L}/><path d="M64-36C24-48-2-28-2 2S24 50 64 42Q76 4 64-36z" fill="${C.seal}" ${L}/><path d="M2-14h16M-1 3h17M3 20h16" ${T}/></g></g>`
 setBench(head(tr('圈缩到饭团边上就捏，松紧合适了就停','Squish on the ring, stop when it’s just right'))+stage(`<g class="ball"></g>${paw(1)}${paw(-1)}<circle class="ring" cx="300" cy="150" r="118" fill="none" stroke="${C.red}" stroke-width="5"/><g class="dots"></g>`,tr('捏！','Squish!'),`<button class="go fin" disabled>${tr('就这样','All Done')}</button>`))
 const ball=$('.ball'),ring=$('.ring'),R=74,q=[];let press=0,r=118,pause=.4,i=0
 const G=grades.饭团,band=()=>i<4?0:i<5?1:2,dots=()=>{$('.dots').innerHTML=[0,1,2,3,4,5].map(k=>`<circle cx="${180+k*48}" cy="246" r="9" fill="${k<i?C.sage:C.cream}" ${T.replace('fill="none"','')}/>`).join('')+[[204,0],[324,1],[396,2]].map(([x,k])=>`<text x="${x}" y="280" text-anchor="middle" font-size="22" fill="${i>1&&band()===k?C.red:C.ink}"><tspan class="zh">${G[k][0]}</tspan><tspan class="en">${G[k][1]}</tspan></text>`).join('');$('.fin').disabled=i<2}
 let fin=false
 const shape=()=>{const t=Math.min(i,3)/4;dots();ball.innerHTML=i<4?`<path d="M300 ${92-t*8}C${336-t*18} ${92-t*8} ${360-t*2} ${120+t*14} ${360+t*2} ${156+t*22}C${360+t*4} ${190+t*12} ${334+t*8} 208 300 208S${240-t*4} ${190+t*12} ${240-t*2} ${156+t*22}C${240+t*2} ${120+t*14} ${264+t*18} ${92-t*8} 300 ${92-t*8}z" fill="${C.rice}" ${L}/><path d="M278 128l6 3M312 122l6-3M296 158l7 2M326 166l6-3M268 174l6 3" stroke="#d9cfbd" stroke-width="3.500" stroke-linecap="round"/>`:`<path d="M286 88Q300 72 314 88L366 184Q374 208 348 209H252Q226 208 234 184z" fill="${C.rice}" ${L}/><path d="M282 128l6 3M312 122l6-3M296 158l7 2M326 166l6-3M268 174l6 3" stroke="#d9cfbd" stroke-width="3.500" stroke-linecap="round"/>`}
 const hit=()=>{if(pause>0||fin||i>=6)return;const v=clamp(1.12-Math.abs(r-R)/30,0,1);q.push(v);press=1;i++;shape();sfx.pick();note(300,60,praise(v));r=118;pause=.55}
 shape();onHit(hit);$('.fin').onclick=()=>{fin=true;sfx.good()}
 await loop(dt=>{press=Math.max(0,press-dt*4);if(fin||i>=6);else if(pause>0)pause-=dt;else r-=dt*(42+i*7);if(r<R-28)hit()
  ring.setAttribute('r',r);ring.dataset.r=r;ring.dataset.ready=pause<=0?1:'';ring.style.opacity=pause>0||i>=6||fin?0:1;const d=112-press*44
  $('.pr').setAttribute('transform',`translate(${300+d} 158)`);$('.pl').setAttribute('transform',`translate(${300-d} 158)`);ball.setAttribute('transform',`translate(${300*press*.08} ${-150*press*.05}) scale(${1-press*.08} ${1+press*.05})`);return (i>=6||fin)&&press===0})
 await wait(350);return {score:q.reduce((a,b)=>a+b,0)/q.length,got:band()-1}
}

// 摆盘：拖到虚线处；轻点一下会自己放过去，只是没那么准
function arrange(head){
 return new Promise(done=>{
  const nori=`<path d="M-30-27H30V29H-30z" fill="${C.nori}" ${L}/>`,salmon=`<g transform="scale(.62)">${things.三文鱼}</g>`,rice=x=>`<g transform="translate(${x} 142) scale(1.700)">${riceball().split('<path d="M-17 6')[0].replace('stroke-width="2.800"','stroke-width="1.700"')}</g>`
  const items=[{s:nori,x:86,y:110,t:[232,180]},{s:nori,x:86,y:200,t:[368,180]},{s:salmon,x:514,y:150,t:[368,104]}],scores=[]
  setBench(head(tr('把海苔和三文鱼拖到虚线处','Pop the nori and salmon onto the dotted spots'))+stage(`<g class="goal" fill="none" stroke="${C.red}" stroke-width="3" stroke-dasharray="7 6"><rect x="202" y="153" width="60" height="56"/><rect x="338" y="153" width="60" height="56"/><ellipse cx="368" cy="104" rx="24" ry="15"/></g>`+items.map((it,i)=>`<g class="item" data-i="${i}" tabindex="0" role="button" aria-label="${en()?(i<2?'Nori':'Salmon'):i<2?'海苔':'三文鱼'}" style="cursor:grab" transform="translate(${it.x} ${it.y})"><rect x="-44" y="-44" width="88" height="88" fill="transparent"/>${it.s}</g>`).join('')))
  $('.still').innerHTML=`<path d="M130 214Q300 184 470 214Q440 262 300 262T130 214z" fill="#f3efe4" ${L}/><path d="M176 226Q300 254 424 226" stroke="${C.night}" stroke-width="4" fill="none" opacity=".5"/>`+rice(232)+rice(368)
  const st=$('.stage'),goals=[...st.querySelectorAll('.goal>*')],pt=e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(st.getScreenCTM().inverse());return [p.x,p.y]},free=(kind)=>items.map((it,i)=>i).filter(i=>!items[i].used&&(i<2)===kind)
  async function drop(it,i,x,y){
   const near=free(i<2).map(k=>[Math.hypot(items[k].t[0]-x,items[k].t[1]-y),k]).sort((a,b)=>a[0]-b[0])[0],el=st.querySelector(`[data-i="${i}"]`)
   if(near[0]>62){el.setAttribute('transform',`translate(${it.x} ${it.y})`);return sfx.no()}
   items[near[1]].used=true;it.set=true;el.setAttribute('transform',`translate(${x} ${y})`);el.style.cursor='default';el.removeAttribute('tabindex');goals[near[1]].remove()
   const v=clamp(1.15-near[0]/42,.1,1);scores.push(v);sfx.pick();note(x,y-44,praise(v));if(scores.length===3){await wait(650);done(scores.reduce((a,b)=>a+b)/3)}}
  const auto=(it,i)=>{const t=items[free(i<2)[0]].t;drop(it,i,t[0]+(Math.random()<.5?-1:1)*(14+Math.random()*10),t[1]+(Math.random()-.5)*16)}
  st.querySelectorAll('.item').forEach((el,i)=>{const it=items[i];let off,from
   el.onpointerdown=e=>{if(it.set)return;e.preventDefault();st.append(el);el.setPointerCapture(e.pointerId);const p=pt(e);from=p;off=[it.x-p[0],it.y-p[1]]} // 先换到最上层再捕获指针，反过来会丢
   el.onpointermove=e=>{if(!off)return;const p=pt(e);el.setAttribute('transform',`translate(${p[0]+off[0]} ${p[1]+off[1]})`)}
   el.onpointerup=e=>{if(!off)return;const p=pt(e),o=off;off=null;Math.hypot(p[0]-from[0],p[1]-from[1])<6?auto(it,i):drop(it,i,p[0]+o[0],p[1]+o[1])}
   el.onpointercancel=()=>{off=null;if(!it.set)el.setAttribute('transform',`translate(${it.x} ${it.y})`)}
   el.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&!it.set){e.preventDefault();auto(it,i)}}})
 })
}


addEventListener('resize',()=>{const w=innerWidth/innerHeight>1;if(w!==wide)layout()})
speak({zh:'zh',en:'en'}[new URLSearchParams(location.search).get('lang')]||save.lang||(/^zh/i.test(navigator.language)?'zh':'en'))
dress();title()
