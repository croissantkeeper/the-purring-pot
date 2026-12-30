// 三种结局的大画面，800×600。says 是三位客人的告别 {水獭:[中文,英文],…}；买过的装饰（deco）会出现在画里
const breakUp=(t,n)=>{ // 长句折成两行：中文在逗号后折，英文按词
 if(/[一-鿿]/.test(t)){const i=t.indexOf('，');return t.length>9&&i>0?[t.slice(0,i+1),t.slice(i+1)]:[t]}
 const out=[''];for(const w of t.split(' ')){const l=out[out.length-1];l&&(l+' '+w).length>n?out.push(w):out[out.length-1]=l?l+' '+w:w}return out}
// 头顶的话：(x,y) 是尾巴尖，框会自己往画里收；窄屏上画缩得小，字就写大一点
function talk(x,y,line){
 const big=innerWidth<560
 return ['zh','en'].map((c,i)=>{const ls=breakUp(line[i],17),fs=(i?22:24)+(big?i?3:4:0),lh=fs+(i?5:7),w=Math.max(...ls.map(l=>l.length))*(i?fs*.555:fs)+(big?24:32),h=ls.length*lh+18,cx=Math.min(792-w/2,Math.max(8+w/2,x)),t=y-14-h,d=Math.max(cx-w/2+22,Math.min(cx+w/2-22,x))
  return `<g class="${c}"><path d="M${cx-w/2+16} ${t}H${cx+w/2-16}q16 0 16 16V${t+h-16}q0 16-16 16H${d+9}L${x} ${y}L${d-9} ${t+h}H${cx-w/2+16}q-16 0-16-16V${t+16}q0-16 16-16z" fill="#fffaf1" ${L}/>${ls.map((l,j)=>`<text x="${cx}" y="${t+9+lh*(j+1)-(i?7:8)}" text-anchor="middle" font-size="${fs}" fill="${C.ink}">${l}</text>`).join('')}</g>`}).join('')}
const pawMark=(x,y,r,k=1,c='#d9b98a')=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})" fill="${c}"><path d="M0 0C10 0 17 9 15 15C12 21 6 16 0 16S-12 21-15 15C-17 9-10 0 0 0z"/><ellipse cx="-18" cy="-3" rx="4.500" ry="6"/><ellipse cx="-7" cy="-13" rx="4.500" ry="6.500"/><ellipse cx="7" cy="-13" rx="4.500" ry="6.500"/><ellipse cx="18" cy="-3" rx="4.500" ry="6"/></g>`
const birdMark=(x,y,r,k=1,c='#d9b98a')=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${k})" d="M0 12V-14M0 4L-12-8M0 4L12-8" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`
const hoofMark=(x,y,r,k=1,c='#d9b98a')=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${k})" d="M-2-13Q-13-8-11 9Q-6 13-2 9zM2-13Q13-8 11 9Q6 13 2 9z" fill="${c}"/>`
const roll=(x,y,r,k=.6)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${riceball()}</g>`

// 一、巷子里的深夜名店：店门外，大家围着一锅热汤
function endingFamous(says){
 const snow=deco.has('雪夜'),cloth=deco.has('蓝门帘')?'#66788a':C.sage,sky='#46525f'
 let s=`<rect width="800" height="600" fill="${sky}"/><circle cx="706" cy="56" r="27" fill="#fbeec4"/><circle cx="695" cy="49" r="23" fill="${sky}"/>`
 s+=`<g fill="#fbeec4">${[...Array(16)].map((_,i)=>`<circle cx="${24+((i*.618)%1)*640}" cy="${10+((i*.755)%1)*58}" r="${1.6+i%3*.6}"/>`).join('')}</g>`
 // 两边的邻居
 s+=`<path d="M-10 410V210L40 168L104 214V410zM700 410V206L764 160L820 200V410z" fill="#37424e" stroke="${C.ink}" stroke-width="2.800"/><path d="M14 236h20v22h-20zM752 226h20v22h-20z" fill="${C.egg}" ${small}/>`
 // 店：墙、亮着的门、屋檐
 s+=`<rect x="70" y="120" width="660" height="300" fill="#c9ad84" ${L}/>`+[...Array(5)].map((_,i)=>`<path d="M74 ${168+i*48}H726" stroke="#b39770" stroke-width="2.500"/>`).join('')
 s+=`<rect x="236" y="126" width="330" height="294" fill="#f9e2a4" ${L}/><path d="M238 252H564" stroke="#e2bf78" stroke-width="6"/>`+[270,318,484,530].map((x,i)=>`<path d="M${x-15} 232h30q-2 17-15 17t-15-17z" fill="${[C.cream,C.pink,'#dfe6e6',C.cream][i]}" ${small}/>`).join('')
 for(const x of [92,590])s+=`<rect x="${x}" y="222" width="120" height="104" rx="6" fill="#f9e2a4" ${L}/><path d="M${x+60} 222v104M${x} 274h120" ${L}/>`
 s+=`<path d="M22 128Q70 108 106 44H694Q730 108 778 128z" fill="#5c6873" ${L}/>`+[0,1,2].map(r=>`<path d="${[...Array(24-r*2)].map((_,i)=>`M${70+r*14+i*28.500} ${108-r*22}q14 13 28 0`).join('')}" fill="none" stroke="#3f4a55" stroke-width="2.500"/>`).join('')+`<path d="M18 128H782" stroke="${C.ink}" stroke-width="13" stroke-linecap="round"/><path d="M18 128H782" stroke="${C.wood2}" stroke-width="7" stroke-linecap="round"/>`
 // 屋顶上的小鱼招牌
 if(snow)s+=`<path d="M104 46Q400 30 696 46Q704 62 690 64Q664 54 640 66Q610 56 584 64Q556 56 530 66Q500 58 474 62H330Q300 56 270 66Q244 56 214 64Q184 56 160 66Q132 56 110 64Q96 60 104 46z" fill="#f6f5ef" ${small}/>`
 s+=`<rect x="330" y="26" width="142" height="66" rx="12" fill="${C.wood}" ${L}/>`+at(401,59,1.35,things.小鱼干)
 if(snow)s+=`<path d="M334 28Q400 14 470 28Q474 38 460 38Q400 32 344 38Q330 38 334 28z" fill="#f6f5ef" ${small}/>`
 // 门帘
 s+=[0,1,2].map(i=>`<path d="M${240+i*108} 134h105q-3 30 1 58q-26 8-53 2t-54-1q4-28 1-59z" fill="${cloth}" ${L}/>`+(i===1?at(401,160,1.05,`<path d="M-26-2H26Q23 19 9 19H-9Q-23 19-26-2zM-8 20H8V23H-8z" fill="${C.cream}"/><path d="M-9-9q-5-5 0-10M1-9q-5-5 0-10M11-9q-5-5 0-10" fill="none" stroke="${C.cream}" stroke-width="3" stroke-linecap="round"/>`):pawMark(292+i*108,160,0,1,C.cream))).join('')
 // 街面和门口的光
 s+=`<rect x="-5" y="410" width="810" height="195" fill="#7d7a78" ${L}/><ellipse cx="400" cy="490" rx="395" ry="98" fill="#f3d58d" opacity=".5"/><ellipse cx="400" cy="480" rx="270" ry="66" fill="#fbe6b0" opacity=".6"/>`
 // 灯笼
 for(const x of [48,752])s+=`<circle cx="${x}" cy="190" r="86" fill="#fbe6b0" opacity=".32"/><g transform="translate(0 58)"><path d="M${x} 74v8" ${L}/>${deco.has('猫灯笼')?catLamp(x):`<path d="M${x-40} 126q0-46 40-46t40 46t-40 46t-40-46z" fill="${C.salmon}" ${L}/><path d="M${x-37} 108Q${x} 118 ${x+37} 108M${x-40} 128Q${x} 138 ${x+40} 128M${x-34} 148Q${x} 158 ${x+34} 148" ${T} opacity=".55"/>`}<path d="M${x-18} 80h36M${x-18} 172h36" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/><path d="M${x} 176v16" ${T}/></g>`
 // 从巷子两头来的脚印
 const c='#5f5c5b';s+=[0,1,2,3].map(i=>pawMark(26+i*46,592-i*11+(i%2?9:-9),62,.62,c)).join('')+[0,1,2,3].map(i=>birdMark(776-i*42,560+(i%2?10:-8)+i*4,-70,.85,c)).join('')+[0,1,2,3].map(i=>hoofMark(330+i*52,588+(i%2?6:-6),84,.8,c)).join('')
 // 人和锅
 const shade=(x,y,w)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="11" fill="${C.ink}" opacity=".18"/>`
 s+=shade(290,484,66)+stand(290,484,.82,giraffe('开心'))+shade(430,482,82)+stand(424,484,.92,azuki('开心'))+shade(140,512,82)+stand(135,512,.92,otter('开心'))+shade(640,508,82)+stand(640,508,.92,owl('开心'))
 if(deco.has('金鱼缸'))s+=`<path d="M728 470h56v40h-56z" fill="${C.wood2}" ${L}/><path d="M728 484h56" ${T}/>`+at(756,470,.95,fishbowl)
 s+=`<path d="M360 556h140l-12 22H372z" fill="#8c8379" ${L}/><path transform="translate(-6 38)" d="M392 520q-6-14 4-22q2 9 9 11q3-13 13-19q0 13 8 17q5-6 6-11q11 13 5 24z" fill="${C.salmon}" stroke="${C.red}" stroke-width="2.500"/><path transform="translate(44 38)" d="M392 520q-6-14 4-22q2 9 9 11q3-13 13-19q0 13 8 17q5-6 6-11q11 13 5 24z" fill="${C.salmon}" stroke="${C.red}" stroke-width="2.500"/>`+at(430,484,1.4,things.汤锅)+at(430,448,1.25,steam(0,8))
 s+=at(226,530,.5,dish('味噌汤'))+at(560,538,.5,dish('味噌汤'))+at(305,542,.55,dish('饭团'))
 if(snow)s+=`<g fill="#f6f5ef">${[...Array(46)].map((_,i)=>`<circle cx="${((i*.618)%1)*800|0}" cy="${((i*.755)%1)*590|0}" r="${1.8+i%3}" opacity=".9"/>`).join('')}</g>`
 return s+talk(140,322,says.水獭)+talk(290,212,says.长颈鹿)+talk(645,310,says.猫头鹰)
}

// 二、街坊常来的小店：店里面，挤在吧台边吃饭
function endingCosy(says){
 const grain=[[92,116,20],[150,112,-30],[104,128,70],[141,130,10],[160,122,50]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="3" transform="rotate(${r} ${x} ${y})" fill="${C.rice}" stroke="${C.ink}" stroke-width="1.500"/>`).join('')
 let s=room(800,460)
 s+=stand(118,512,1.02,azuki('开心'))+stand(322,516,1.02,otter('开心')+grain)+stand(486,506,.9,giraffe('开心'))
 s+=`<g transform="rotate(-15 650 516)">${stand(650,516,.95,owl('困'))}</g>`
 // 吧台
 s+=`<path d="M-10 440H810V610H-10z" fill="${C.wood}" ${L}/><path d="M-10 462H810" stroke="${C.wood2}" stroke-width="4"/><path d="M40 588h130M330 592h120M620 586h140" stroke="${C.wood2}" stroke-width="3" stroke-linecap="round"/>`
 s+=at(96,520,.8,dish('玉子烧'))+at(268,512,.88,dish('饭团'))+at(438,526,.92,dish('味噌汤'))+at(592,520,.85,dish('鲷鱼烧'))
 // 吃空的碗摞在一边
 s+=[0,1,2,3].map(i=>`<path d="M${712+(i%2?3:-2)} ${552-i*17}q-36 0-39-17h78q-3 17-39 17z" fill="${[C.cream,C.pink,'#dfe6e6',C.cream][i]}" ${L}/>`).join('')
 s+=`<g fill="${C.rice}" stroke="${C.ink}" stroke-width="1.500"><ellipse cx="350" cy="548" rx="5" ry="3"/><ellipse cx="366" cy="538" rx="5" ry="3" transform="rotate(40 366 538)"/><ellipse cx="338" cy="534" rx="5" ry="3" transform="rotate(-30 338 534)"/></g>`
 return s+talk(312,310,says.水獭)+talk(486,200,says.长颈鹿)+talk(672,300,says.猫头鹰)
}

// 三、很有个性的小店：厨房翻车现场，客人却在笑
function endingWonky(says){
 let s=`<rect width="800" height="600" fill="#eee4d0"/>`
 for(let r=0;r<8;r++)for(let i=-1;i<11;i++)s+=`<rect x="${i*80+(r%2?40:0)+3}" y="${r*48+3}" width="74" height="42" rx="5" fill="${(r*7+i*3)%5===0?'#e3dcc9':'#f3ebda'}"/>`
 // 歪掉的架子
 s+=`<g transform="rotate(9 300 130)"><path d="M210 130H396" stroke="${C.ink}" stroke-width="13" stroke-linecap="round"/><path d="M210 130H396" stroke="${C.wood}" stroke-width="7" stroke-linecap="round"/><path d="M226 122q-3-28 6-32h30q9 4 6 32z" fill="${C.cream}" ${L}/><path d="M230 82h34v9h-34z" fill="${C.wood2}" ${L}/>${deco.has('金鱼缸')?at(325,122,.9,fishbowl):`<path d="M300 122q-34 0-36-0M290 122q-9-20 3-28h32q12 8 3 28z" fill="#dfe6e6" ${L}/>`}</g><path d="M398 184q24 8 20 38" ${T} stroke-dasharray="5 7"/><g transform="translate(414 246) rotate(38)"><path d="M-26-10h52q-3 20-26 20t-26-20z" fill="${C.pink}" ${L}/></g>`
 // 地板
 s+=`<path d="M-10 388H810V610H-10z" fill="#dcc7a2" ${L}/><path d="M-10 452H810M-10 526H810M120 388v64M420 388v64M690 388v64M250 452v74M590 452v74M90 526v84M460 526v84M730 526v84" stroke="${C.wood2}" stroke-width="2.800"/>`
 // 灶、冒黑烟的锅
 s+=`<rect x="18" y="312" width="204" height="150" rx="8" fill="#a59a8c" ${L}/><path d="M18 336H222" ${L}/><rect x="48" y="358" width="144" height="82" rx="8" fill="#6d655c" ${L}/><path d="M62 432q-8-24 8-36q2 14 12 16q2-22 18-30q0 20 12 24q6-8 6-18q18 18 10 44z" fill="${C.salmon}" stroke="${C.red}" stroke-width="2.500"/><g fill="${C.wood2}" ${small}><circle cx="52" cy="324" r="6"/><circle cx="120" cy="324" r="6"/><circle cx="188" cy="324" r="6"/></g>`
 s+=at(118,278,1.5,things.汤锅.replace('#e6bf86','#4d423a').replace(C.rice,'#776659'))+`<path d="M52 272q-6 18-2 40q8 8 10-6q-2-18 2-30zM178 274q10 12 6 34q-8 8-10-4z" fill="#5a4d44" ${small}/><g transform="translate(212 268) rotate(-28)"><ellipse rx="62" ry="13" fill="${C.night}" ${L}/><circle cy="-14" r="8" fill="${C.wood2}" ${L}/></g>`
 s+=`<g fill="#5e5853" stroke="${C.ink}" stroke-width="2.800" stroke-linejoin="round"><path d="M92 250C60 238 66 204 92 200C62 186 54 148 84 134C54 122 34 88 60 62C48 28 88 2 118 20C146-4 194 12 190 46C216 66 204 104 176 108C196 128 184 162 160 166C176 190 164 232 138 236C136 252 108 260 92 250z"/></g><g fill="none" stroke="#8a827b" stroke-width="4" stroke-linecap="round"><path d="M92 62q14-20 32-6q12 12-2 22M126 118q20-4 22 14M100 160q14-12 26 0M112 212q12-8 20 4"/></g>`
 s+=`<g fill="#5e5853" opacity=".35"><ellipse cx="236" cy="200" rx="14" ry="10"/><ellipse cx="256" cy="232" rx="7" ry="5"/><ellipse cx="22" cy="190" rx="12" ry="16"/></g>`
 // 出餐台后面的客人
 s+=stand(498,342,.74,giraffe('开心'))+stand(684,344,.8,owl('开心'))
 s+=`<path d="M430 292H810V400H430z" fill="${C.wood}" ${L}/><path d="M418 286H810V308H418z" fill="${C.wood2}" ${L}/><path d="M470 326v56M530 326v56M590 326v56M650 326v56M710 326v56M770 326v56" stroke="${C.wood2}" stroke-width="3" stroke-linecap="round"/>`+at(598,268,.55,dish('玉子烧',1,'糊了'))
 // 地上：汤、饭粒、滚来滚去的饭团
 s+=`<path d="M196 548Q176 530 206 524Q216 508 238 518Q268 512 266 532Q284 548 254 554Q232 568 216 554z" fill="#fffdf6" ${L}/><circle cx="230" cy="536" r="13" fill="${C.egg}" ${L}/><path d="M282 566q-12-20 6-26l6 7l7-6l5 8q12 8 2 20q-14 8-26-3z" fill="#f6dcc0" ${L}/>`
 s+=`<path d="M560 456q40-22 70 4M520 584q34-16 58-2" ${T} stroke-dasharray="4 8"/>`+roll(72,524,-32,.72)+roll(546,474,68,.62)+roll(500,566,-100,.66)
 s+=`<g fill="${C.rice}" stroke="${C.ink}" stroke-width="1.500">${[[130,560],[150,574],[112,580],[470,498],[486,512],[596,574],[612,566],[578,588],[40,572],[330,580]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="3" transform="rotate(${i*47} ${x} ${y})"/>`).join('')}</g>`
 // 店长一脸无辜：脸上蹭了灰，头上顶着饭团
 s+=stand(376,566,1.06,azuki('平常')+`<g fill="#5e5853" opacity=".55" stroke="none"><ellipse cx="62" cy="126" rx="11" ry="6" transform="rotate(-20 62 126)"/><ellipse cx="172" cy="122" rx="9" ry="6" transform="rotate(25 172 122)"/></g><g transform="translate(119 48) rotate(-9) scale(.62)">${riceball()}</g>`)
 s+=stand(686,580,.86,otter('开心'))
 return s+talk(686,404,says.水獭)+talk(498,106,says.长颈鹿)+talk(690,186,says.猫头鹰)
}
const endingArt=(kind,says)=>[endingFamous,endingCosy,endingWonky][kind](says)
