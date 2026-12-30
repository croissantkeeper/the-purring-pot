// 《猫猫小食堂》的全部图画，函数返回 SVG 片段，美术稿和游戏共用。
// 墨色、米白、毛色取自主页上的小猫
const C={ink:'#2a2723',paper:'#f3eee0',cream:'#f8ebe0',seal:'#ae8f6c',eye:'#e2eff1',caramel:'#cf9f70',deep:'#a97c52',sage:'#a8b39a',pink:'#e3b9a9',night:'#62707b',wood:'#e4d3b6',wood2:'#cdb48f',rice:'#fdfaf1',nori:'#4a544a',egg:'#ecc977',salmon:'#df9f86',red:'#b9695a'}
const L=`stroke="${C.ink}" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"`
const T=`stroke="${C.ink}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"`
let uid=0
// 五官：x 是两眼到中线的距离
function face(cx,y,x,mood='平常',nose=true){
 const l=cx-x,r=cx+x,dot=(a,s=4)=>`<ellipse cx="${a}" cy="${y}" rx="${s*.9}" ry="${s}" fill="${C.ink}"/>`
 const arc=(a,d,w=8)=>`<path d="M${a-w} ${y+d*2} Q${a} ${y-d*5} ${a+w} ${y+d*2}" ${T}/>`
 const eyes={平常:dot(l)+dot(r),开心:arc(l,1)+arc(r,1),困:arc(l,-1)+arc(r,-1),
  专注:dot(l)+dot(r)+`<path d="M${l-8} ${y-12}l13 4M${r+8} ${y-12}l-13 4" ${T}/>`,
  惊讶:[l,r].map(a=>`<circle cx="${a}" cy="${y}" r="6.500" fill="#fff" ${T.replace('fill="none"','')}/><circle cx="${a}" cy="${y}" r="2" fill="${C.ink}"/>`).join(''),
  微妙:`<path d="M${l-8} ${y}h15M${r-7} ${y}h15" ${T}/><path d="M${r+20} ${y-24}q7 9 0 12q-7-3 0-12z" fill="#cfe0e4" ${T.replace('fill="none"','')}/>`}[mood]
 const my=y+(nose?13:9),mouth={平常:`<path d="M${cx-8} ${my}q4 6 8 0q4 6 8 0" ${T}/>`,专注:`<path d="M${cx-4} ${my+3}h8" ${T}/>`,
  开心:`<path d="M${cx-8} ${my}q8 15 16 0z" fill="${C.red}" ${T.replace('fill="none"','')}/>`,困:`<path d="M${cx-4} ${my+2}q4 3 8 0" ${T}/>`,
  惊讶:`<ellipse cx="${cx}" cy="${my+4}" rx="4" ry="5" fill="${C.red}" ${T.replace('fill="none"','')}/>`,微妙:`<path d="M${cx-10} ${my+4}q3-5 7 0t7 0t6-1" ${T}/>`}[mood]
 return `<ellipse cx="${l-13}" cy="${y+12}" rx="9" ry="5.500" fill="${C.pink}" opacity=".75"/><ellipse cx="${r+13}" cy="${y+12}" rx="9" ry="5.500" fill="${C.pink}" opacity=".75"/>`+eyes+(nose?`<path d="M${cx-4} ${y+7}h8l-4 5z" fill="${C.ink}" stroke="${C.ink}" stroke-width="1.500" stroke-linejoin="round"/>`:'')+mouth
}
const body=(d,fill,inner='')=>{const i='k'+uid++;return `<clipPath id="${i}"><path d="${d}"/></clipPath><path d="${d}" fill="${fill}"/><g clip-path="url(#${i})">${inner}</g><path d="${d}" fill="none" ${L}/>`}
const zzz=(x,y)=>`<g ${T}><path d="M${x} ${y}h9l-9 10h9"/><path d="M${x+15} ${y-20}h13l-13 14h13"/></g>`

// 店长：照主页上的小猫画（原型是のべ子漫画里的暹罗猫小豆泥，属同人致敬）。画幅 240×250，脚底在 y=238
const soft='<filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3"/></filter>'
function azuki(mood='平常',pose='站'){
 const hd='M57 62C39 67 30 80 30 96C30 122 62 138 105 138S181 122 181 96C181 80 172 67 154 62C150 42 139 19 127 13C118 9 115 22 113 61H98C95 22 93 9 84 13C72 19 61 42 57 62z',S=`stroke="${C.ink}"`
 const ball=(dx,dy,q)=>`<g fill="${C.eye}" ${S}><circle cx="76" cy="92" r="21"/><circle cx="135" cy="92" r="21"/></g><g fill="#140c10"><circle cx="${76+dx}" cy="${92+dy}" r="${q}"/><circle cx="${135+dx}" cy="${92+dy}" r="${q}"/></g>`
 const shut=(a,b)=>`<path d="M58 ${a}Q76 ${b} 94 ${a}M117 ${a}Q135 ${b} 153 ${a}" fill="none" ${S} stroke-width="3.600"/>`
 const eyes={平常:ball(0,-4,17.5),开心:shut(98,76),困:shut(90,108),惊讶:ball(0,0,5),
  专注:ball(0,3,16)+`<path d="M50 74Q78 76 101 90L99 66H54zM110 90Q133 76 161 74L157 66H112z" fill="${C.cream}"/><path d="M54 75Q78 77 98 89M113 89Q133 77 157 75" fill="none" ${S} stroke-width="3.400"/>`}[mood]
 // 手臂从肩膀弯到爪子，两头都收圆，不留断口
 const arm=(x0,y0,qx,qy,x,y)=>`<g fill="none" stroke-linecap="round"><path d="M${x0} ${y0}Q${qx} ${qy} ${x} ${y}" ${S} stroke-width="25"/><path d="M${x0} ${y0}Q${qx} ${qy} ${x} ${y}" stroke="${C.cream}" stroke-width="19"/></g><circle cx="${x}" cy="${y}" r="12.500" fill="${C.seal}" ${S}/><path d="M${x-4} ${y-11}v6M${x+4} ${y-11}v6" fill="none" ${S} stroke-width="2.200"/>`
 let hold=''
 if(pose==='舀汤')hold=`<path d="M188 168L186 84" ${S} stroke-width="8"/><path d="M188 168L186 84" stroke="${C.wood2}" stroke-width="3.500"/><path d="M174 74q14 24 30 0z" fill="${C.wood2}" ${S}/>`+arm(158,164,180,186,187,162)+arm(60,164,46,188,72,194)
 if(pose==='端菜')hold=`<g transform="translate(108 180)">${dish('味噌汤',.62)}</g>`+arm(60,164,42,184,70,190)+arm(158,164,180,184,146,190)
 if(pose==='切菜')hold=`<g transform="translate(166 178) rotate(8)"><path d="M-6-6h50q0 20-14 20h-36z" fill="#edf0ec" ${S}/><path d="M-32-6h26v9h-26z" fill="${C.wood2}" ${S}/></g>`+arm(158,164,184,170,146,176)+arm(60,164,44,186,76,196)
 return `<g transform="translate(14 8)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M168 174C190 160 199 140 200 108C201 90 222 91 223 108C226 146 208 176 172 192z" fill="${C.seal}" ${S}/>
 <path d="M71 130C69 158 47 160 46 188C46 206 54 216 64 222H160C172 212 177 202 176 188C175 162 155 164 151 130z" fill="${C.cream}" ${S}/>
 <path d="M70 143Q111 156 152 143Q158 176 164 214H59Q64 176 70 143z" fill="${C.sage}" ${S}/><path d="M90 178h42v11q0 12-12 12h-18q-12 0-12-12z" fill="#bcc5af" ${S} stroke-width="2.200"/><path d="M101 189q8-8 16 0q-8 8-16 0zM117 189l7-5v10z" fill="${C.cream}" ${S} stroke-width="1.800"/>
 <g fill="${C.seal}" ${S}><path d="M58 221C58 209 84 209 85 221C85 229 58 229 58 221zM138 221C139 209 166 209 166 221C166 229 138 229 138 221z"/><path d="M84 219C84 206 111 206 112 219C112 231 84 231 84 219z"/><path d="M112 219C113 206 139 206 140 219C140 231 112 231 112 219z"/></g><path d="M94 221v6M102 221v6M122 221v6M130 221v6" fill="none" ${S} stroke-width="2.200"/>
 <path d="${hd}" fill="${C.cream}"/><path d="M58 59C62 42 72 19 84 13C93 9 95 22 98 59Q80 70 58 61zM113 59C115 22 118 9 127 13C139 19 149 42 153 61Q131 70 113 59z" fill="${C.seal}"/><ellipse cx="105" cy="95" rx="21" ry="19" fill="${C.seal}" filter="url(#soft)"/><path d="${hd}" fill="none" ${S}/>
 ${eyes}<path d="M31 58L37 66M41 52L44 61M180 58L174 66M170 52L167 61M90 46V57M85 50L88 57M121 46V57M126 50L123 57" fill="none" ${S} stroke-width="2.400"/>${hold}</g>`+(mood==='困'?zzz(204,50):'')
}

// 备选的原创主角：奶油色圆猫，耳朵、尾巴尖是焦糖色。画幅 240×250，脚底在 y=238
function cat(mood='平常',pose='站'){
 const d='M50 122C46 96 49 72 55 57C56 41 58 27 65 25C73 24 88 39 97 49C111 45 129 45 143 49C152 39 167 24 175 25C182 27 184 41 185 57C191 72 194 96 190 122C201 150 207 180 203 206C200 230 185 238 160 238L80 238C55 238 40 230 37 206C33 180 39 150 50 122Z'
 const paw=(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-13 22C-15 4-12-15 0-15S15 4 13 22" fill="${C.cream}" ${L}/><path d="M-4-14v6M4-14v6" ${T}/></g>`
 const tail=`<path d="M190 218C222 222 232 196 222 176C216 164 204 170 208 180" fill="none" stroke="${C.ink}" stroke-width="21" stroke-linecap="round"/><path d="M190 218C222 222 232 196 222 176C216 164 204 170 208 180" fill="none" stroke="${C.cream}" stroke-width="15" stroke-linecap="round"/><path d="M226 187C225 180 223 178 221 175C216 166 205 171 208 180" fill="none" stroke="${C.caramel}" stroke-width="15" stroke-linecap="round"/>`
 const ears=`<path d="M40 60Q70 60 92 34L60 10zM200 60Q170 60 148 34L180 10z" fill="${C.caramel}"/><path d="M66 38q9 6 15 12M174 38q-9 6-15 12" stroke="${C.pink}" stroke-width="7" stroke-linecap="round"/>`
 const apron=`<path d="M66 158Q120 172 174 158L184 240H56z" fill="${C.sage}"/><path d="M66 158Q120 172 174 158M66 158L56 240M174 158L184 240" ${T}/><path d="M94 194h52v14q0 14-14 14h-24q-14 0-14-14z" fill="#bccaae" ${T.replace('fill="none"','')}/><path d="M106 208q10-10 20 0q-10 10-20 0zM126 208l8-6v12z" fill="${C.cream}" ${T.replace('fill="none"','')}/>`
 const cloth=`<path d="M88 57Q120 20 152 57Q120 44 88 57z" fill="${C.sage}" ${L}/><path d="M112 41l3 5M122 40l1 5M131 43l-1 5" stroke="${C.cream}" stroke-width="2.500" stroke-linecap="round"/>`
 const whisk=`<path d="M58 104l-19-4M58 113l-19 3M182 104l19-4M182 113l19 3" ${T}/>`
 let hold=''
 if(pose==='站')hold=`<path d="M96 238q0-13 12-13t12 13M120 238q0-13 12-13t12 13" fill="${C.cream}" ${L}/>`
 if(pose==='舀汤')hold=`<path d="M206 152L192 82" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/><path d="M206 152L192 82" stroke="${C.wood2}" stroke-width="3.500" stroke-linecap="round"/><path d="M174 74q14 24 32-6z" fill="${C.wood2}" ${L}/>`+paw(202,162,14)+paw(66,178,-24)
 if(pose==='端菜')hold=`<g transform="translate(120 184)">${dish('味噌汤',.62)}</g>`+paw(66,200,24)+paw(174,200,-24)
 if(pose==='切菜')hold=`<g transform="translate(186 160) rotate(6)"><path d="M-6-6h52q0 20-14 20h-38z" fill="#eef0ec" ${L}/><path d="M-32-6h26v9h-26z" fill="${C.wood2}" ${L}/></g>`+paw(166,176,34)+paw(82,204,10)
 return tail+body(d,C.cream,ears+(mood==='惊讶'?'':'')+apron)+cloth+whisk+face(120,100,29,mood)+hold+(mood==='困'?zzz(196,46):'')
}

// 客人共用的豆豆眼（店长是大圆眼，见 azuki）：dx 是两眼到中线的距离，k 是大小
function gaze(cx,y,dx,mood,k=1){
 const S=`stroke="${C.ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`,both=f=>f(cx-dx,-1)+f(cx+dx,1),dot=x=>`<circle cx="${x}" cy="${y}" r="${5.4*k}" fill="${C.ink}" stroke="none"/>`,w=8.5*k
 // 犯困：眼皮耷拉一半
 return both({平常:dot,犯困:x=>`<path d="M${x-6.500*k} ${y}a${6.500*k} ${6.500*k} 0 0 0 ${13*k} 0z" fill="${C.ink}" stroke="none"/><path d="M${x-w} ${y}h${2*w}" fill="none" ${S}/>`,开心:x=>`<path d="M${x-w} ${y+3}q${w} ${-11*k} ${2*w} 0" fill="none" ${S}/>`,困:x=>`<path d="M${x-w} ${y-1}q${w} ${9*k} ${2*w} 0" fill="none" ${S}/>`,微妙:x=>`<path d="M${x-w} ${y}h${2*w}" fill="none" ${S}/>`,
  专注:(x,e)=>dot(x)+`<path d="M${x-e*11*k} ${y-9*k}L${x+e*9*k} ${y-14*k}" fill="none" ${S}/>`,
  惊讶:x=>`<circle cx="${x}" cy="${y}" r="${9*k}" fill="#fffdf8" ${S}/><circle cx="${x}" cy="${y}" r="${2.6*k}" fill="${C.ink}" stroke="none"/>`}[mood])
}
// 客人的脚底中点在 (120,238)
const sweat=(x,y)=>`<path d="M${x} ${y}q8 11 0 15q-8-4 0-15z" fill="#cfe0e4" stroke="${C.ink}" stroke-width="2.200"/>`
const extra=(mood,x,y)=>mood==='困'?zzz(x,y):mood==='微妙'?sweat(x-6,y):''
const wrap=s=>`<g stroke="${C.ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${s}</g>`
const patch=(d,fill,inner)=>{const i='k'+uid++;return `<clipPath id="${i}"><path d="${d}"/></clipPath><path d="${d}" fill="${fill}" stroke="none"/><g clip-path="url(#${i})" stroke="none">${inner}</g><path d="${d}" fill="none"/>`}
const lips=(mood,x,y)=>mood==='开心'?`<path d="M${x-8} ${y}q8 14 16 0z" fill="${C.red}" stroke-width="2.200"/>`:mood==='犯困'?`<ellipse cx="${x}" cy="${y+5}" rx="7" ry="8" fill="${C.red}" stroke-width="2.200"/>`:mood==='微妙'?`<path d="M${x-9} ${y+4}q3-5 6 0t6 0t6-1" fill="none" stroke-width="2.200"/>`:`<path d="M${x-8} ${y}q4 6 8 0q4 6 8 0" fill="none" stroke-width="2.200"/>`

// 射电天文学家，水獭：头和身子连成一块，一只爪子托着嘴想事情
function otter(mood='平常'){
 const f='#a08d7d',m='#f3e8da'
 const d='M120 42C158 42 181 66 184 100C187 128 202 152 202 200C202 228 188 238 160 238H80C52 238 38 228 38 200C38 152 53 128 56 100C59 66 82 42 120 42z'
 const mouth=mood==='开心'?`<path d="M106 112q7 7 14 0q7 7 14 0" fill="none" stroke-width="2.600"/><path d="M113 116q7 13 14 0" fill="${C.red}" stroke-width="2.400"/>`:mood==='犯困'?`<ellipse cx="120" cy="121" rx="9" ry="10" fill="${C.red}" stroke-width="2.400"/>`:mood==='微妙'?`<path d="M107 116q4-5 8 0t8 0t9-1" fill="none" stroke-width="2.600"/>`:`<path d="M106 112q7 8 14 0q7 8 14 0" fill="none" stroke-width="2.600"/>`
 return wrap(`<path d="M184 208C208 204 224 216 236 235C216 245 194 242 174 236z" fill="${f}"/><circle cx="66" cy="68" r="11" fill="${f}"/><circle cx="174" cy="68" r="11" fill="${f}"/>`+
 patch(d,f,`<path d="M120 97C146 95 161 108 157 124C152 144 166 178 162 206C160 226 142 236 120 236S80 226 78 206C74 178 88 144 83 124C79 108 94 95 120 97z" fill="${m}" filter="url(#soft)"/>`)+
 `<path d="M74 238C72 224 106 224 106 238zM134 238C134 224 168 224 166 238z" fill="${f}"/><path d="M85 232v5M94 232v5M146 232v5M155 232v5" fill="none" stroke-width="2.200"/>`+
 // 左手搭在肚子上，右手托着嘴
 `<path d="M58 160C52 186 62 206 84 205C96 204 98 190 87 187C79 185 77 176 79 166" fill="${f}"/>`+
 `<path d="M186 158C194 186 174 204 156 192C143 183 135 170 131 158C124 146 124 132 132 128C141 124 147 130 150 139C153 150 158 158 166 163" fill="${f}"/><path d="M133 135l5 6M140 131l4 7" stroke-width="2.200" fill="none"/>`+
 gaze(120,92,32,mood)+`<path d="M112 101Q120 96 128 101Q127 108 120 109Q113 108 112 101z" fill="${C.ink}"/>`+mouth+
 `<path d="M72 104l-22-4M73 112l-21 4M168 104l22-4M167 112l21 4" fill="none" stroke-width="2"/>`)+extra(mood,194,54)
}

// 统计学家，男性长颈鹿：圆框眼镜，连帽衫上印着一条正态曲线，耳后夹支铅笔
function giraffe(mood='平常'){
 const f='#ecd6a9',m='#f8ebe0',s=C.seal
 const hd='M120-58C157-58 181-39 181-9C181 24 155 43 120 43S59 24 59-9C59-39 83-58 120-58z'
 const brow=mood==='微妙'?'M74-41l20 3M166-41l-20 3':'M74-38q10-7 20-3M166-38q-10-7-20-3'
 return wrap(
 // 尾巴、鬃毛
 `<path d="M176 212C198 208 204 196 202 180" fill="none"/><path d="M202 184C192 172 200 160 206 152C214 164 214 176 202 184z" fill="${s}"/>`+
 `<path d="M142 20q15 5 11 17q11 5 6 17q10 5 5 17q10 5 4 17q10 6 4 17q9 7 2 17q8 7 1 18l-33 6z" fill="${s}"/>`+
 patch('M96 20C96 70 94 116 88 146C70 164 58 182 56 206C55 226 68 238 84 238H156C172 238 185 226 184 206C182 182 170 164 152 146C146 116 144 70 144 20z',f,
 `<g fill="${s}"><path d="M92 50l16-5l7 12l-10 12l-15-3zM126 42l20-4v22l-12 4l-11-10zM118 72l14-2l9 10l-8 13l-15-3l-5-9zM88 78l14 1l5 13l-9 11l-14-3zM66 186l16-10l12 9l-3 17l-16 6l-18-8zM150 168l18 2l16 22l-14 11l-17-7l-8-15zM108 160l16-3l9 11l-7 13l-16 1l-9-11zM50 220l18 0l6 24h-26zM166 214l22 2v24l-20 0z"/></g><ellipse cx="120" cy="224" rx="27" ry="28" fill="${m}" filter="url(#soft)"/>`)+
 `<path d="M80 238C78 223 111 223 111 238zM129 238C129 223 162 223 160 238z" fill="${s}"/><path d="M95.500 228v9M144.500 228v9" stroke-width="2.200"/>`+
 // 连帽衫：帽子堆在脖子后面，两根抽绳，一个大口袋
 `<path d="M92 128C70 130 62 146 72 158H168C178 146 170 130 148 128z" fill="#c07f69"/><path d="M96 124H144L146 152H94z" fill="${f}" stroke="none"/><path d="M95.500 126L93 150M144.500 126L147 150" fill="none"/>`+
 patch('M84 148C66 166 54 184 53 206C52 224 60 232 74 232H166C180 232 188 224 187 206C186 184 174 166 156 148Q120 178 84 148z',C.salmon,`<path d="M40 224H200V240H40z" fill="#c07f69"/>`)+
 `<path d="M92 129C76 134 72 148 84 156C96 166 108 170 120 170C132 170 144 166 156 156C168 148 164 134 148 129C150 144 138 154 120 154C102 154 90 144 92 129z" fill="${C.salmon}"/>`+
 `<path d="M108 168l-2 17M132 168l2 17" fill="none" stroke-width="5.500"/><path d="M108 168l-2 15M132 168l2 15" fill="none" stroke="${m}" stroke-width="2.600"/>`+
 `<path d="M84 205C102 205 104 188 120 188S138 205 156 205" fill="none" stroke="${m}" stroke-width="3.400"/><path d="M82 210H158" fill="none" stroke="${m}" stroke-width="2" stroke-dasharray="1 5"/>`+
 `<path d="M56 223Q120 229 184 223M68 182Q62 200 66 218M172 182Q178 200 174 218" fill="none" stroke-width="2.200"/>`+
 `<path d="M80 238C78 226 111 226 111 238zM129 238C129 226 162 226 160 238z" fill="${s}"/>`+
 `<path d="M100-50L97-72M140-50L143-72" stroke-width="13"/><path d="M100-48L97-72M140-48L143-72" stroke="${f}" stroke-width="7.500"/><ellipse cx="97" cy="-77" rx="10" ry="9" fill="${s}"/><ellipse cx="143" cy="-77" rx="10" ry="9" fill="${s}"/>`+
 `<path d="M68-34C52-48 32-48 24-38C32-24 50-18 65-20zM172-34C188-48 208-48 216-38C208-24 190-18 175-20z" fill="${f}"/><path d="M36-37q12-1 23 7M204-37q-12-1-23 7" fill="none" stroke="${C.pink}" stroke-width="5"/>`+
 patch(hd,f,`<path d="M106-58h28q2 16-14 20q-16-4-14-20z" fill="${s}"/><ellipse cx="120" cy="33" rx="46" ry="23" fill="${m}" filter="url(#soft)"/>`)+gaze(120,-14,30,mood)+
 `<g fill="none" stroke-width="2.400"><circle cx="90" cy="-14" r="18"/><circle cx="150" cy="-14" r="18"/><path d="M108-16q12-7 24 0M72-16l-11-3M168-16l11-3"/></g><path d="${brow}" fill="none" stroke="${s}" stroke-width="5"/><path d="M170-46L205-62L208-56L174-39z" fill="${C.egg}"/><path d="M205-62L216-64L208-56z" fill="${m}"/>`+
 `<g fill="${s}" stroke="none"><ellipse cx="111" cy="16" rx="2.600" ry="2"/><ellipse cx="129" cy="16" rx="2.600" ry="2"/></g>`+lips(mood,120,23))+(mood==='微妙'?sweat(56,-66):extra(mood,222,-72))
}

function owl(mood='平常'){
 const f='#b59d86',m='#f5e8d8',s='#94775d'
 const d='M50 82C44 62 45 44 54 36C68 48 88 56 120 56S172 48 186 36C195 44 196 62 190 82C204 112 208 152 199 188C190 224 160 238 120 238S50 224 41 188C32 152 36 112 50 82z'
 return wrap(`<path d="M96 234v10M88 247l8-5l8 5M144 234v10M136 247l8-5l8 5" fill="none"/>`+
 patch(d,f,`<path d="M40 30L78 56L58 82zM200 30L162 56L182 82z" fill="${s}"/><ellipse cx="120" cy="202" rx="52" ry="48" fill="${m}" filter="url(#soft)"/><path d="M84 104m-37 0a37 37 0 1 0 74 0a37 37 0 1 0-74 0M156 104m-37 0a37 37 0 1 0 74 0a37 37 0 1 0-74 0" fill="${m}"/>`)+
 `<path d="M98 182q5 7 10 0M132 182q5 7 10 0M115 196q5 7 10 0M98 210q5 7 10 0M132 210q5 7 10 0" fill="none" stroke="${s}" stroke-width="2.600"/>`+
 `<path d="M44 142C30 168 36 204 56 218C70 200 70 168 58 144zM196 142C210 168 204 204 184 218C170 200 170 168 182 144z" fill="${s}"/><path d="M45 186q7 5 14 1M195 186q-7 5-14 1" fill="none" stroke-width="2.200"/>`+
 gaze(120,102,31,mood,1.1)+`<path d="M111 114Q120 107 129 114Q127 ${mood==='开心'||mood==='犯困'?134:128} 120 ${mood==='开心'||mood==='犯困'?138:131}Q113 128 111 114z" fill="${C.egg}"/>`+
 // 领结
 `<path d="M118 154L95 144Q90 155 95 167L118 158zM122 154L145 144Q150 155 145 167L122 158z" fill="${C.red}"/><circle cx="120" cy="156" r="6" fill="${C.red}"/>`+
 `<path d="M112 72l4 8M120 69v10M128 72l-4 8" fill="none" stroke-width="2.200"/>`)+extra(mood,204,52)
}

// 炸虾和鲷鱼烧单独画，下锅的时候也用。f 是外皮颜色，s 是花纹颜色
const shrimp=(f=C.egg,s=C.deep)=>`<path d="M-34 10L-54 0Q-50 12-58 20Q-46 24-36 20z" fill="${C.salmon}" ${L}/><path d="M-38 14Q-46 2-32-4Q-32-16-18-14Q-10-24 2-17Q14-22 22-12Q36-12 38 2Q50 8 40 18Q30 26 20 18Q8 24-2 18Q-14 28-24 20Q-36 24-38 14z" fill="${f}" ${L}/><path d="M-22 2q5-5 9 0M0-4q5-5 9 0M-6 10q5-4 9 0M20 4q5-4 9 0" fill="none" stroke="${s}" stroke-width="2.500" stroke-linecap="round"/>`
const taiyaki=(f=C.egg,s=C.deep)=>`<path d="M-48 2Q-42-28-6-29Q20-28 32-11L48-27Q60-24 53-2Q61 18 51 26L32 11Q20 29-8 29Q-42 28-48 2z" fill="${f}" ${L}/><path d="M-22-20q12 20 0 40M-10-10q9 5 0 10M-10 5q9 5 0 10M4-17q9 5 0 10M4-2q9 5 0 10M4 11q8 4 0 9M17-9q8 5 0 10M17 5q7 4 0 8M42-14l8-5M42 0h9M42 13l7 5" fill="none" stroke="${s}" stroke-width="2.600" stroke-linecap="round"/><circle cx="-33" cy="-5" r="3.200" fill="${C.ink}"/><path d="M-46 6q6 3 10 0" ${T}/>`
// 菜品，中心在 (0,0)，宽约 130
const steam=(x=0,y=-46)=>`<path d="M${x-16} ${y}q-7-9 0-17t0-16M${x+2} ${y-4}q-7-9 0-17t0-16M${x+20} ${y}q-7-9 0-17t0-16" ${T} opacity=".45"/>`
const plate=(w=66,y=34,f='#f3efe4')=>`<path d="M${-w} ${y}Q0 ${y-14} ${w} ${y}Q${w-12} ${y+17} 0 ${y+17}T${-w} ${y}z" fill="${f}" ${L}/><path d="M${-w+16} ${y+3}Q0 ${y+12} ${w-16} ${y+3}" stroke="${C.night}" stroke-width="2.500" fill="none" opacity=".5"/>`
const riceball=(f=C.rice,n=C.nori)=>`<path d="M-9-39Q0-50 9-39L45 20Q51 36 34 37H-34Q-51 36-45 20z" fill="${f}" ${L}/><path d="M-17 6Q0 2 17 6V37H-17z" fill="${n}" ${L}/>`
function dish(name,k=1,state='刚好'){
 const burnt=state==='糊了',raw=state==='没熟',tilt=state==='歪了'
 const all={
 饭团:()=>plate()+`<g transform="translate(-24 ${tilt?4:-2}) rotate(${tilt?-24:0}) scale(.86)">${riceball(burnt?'#a58c74':C.rice)}</g><g transform="translate(26 4) rotate(${tilt?17:0}) scale(.86)">${riceball(burnt?'#a58c74':C.rice)}<circle cx="0" cy="-20" r="6" fill="${C.salmon}" ${T.replace('fill="none"','')}/></g>`+(burnt||tilt?'':`<path d="M-36-4l3 3M-14-12l3-2M14-2l3 3M42 4l-3 3" stroke="#d9cfbd" stroke-width="2.500" stroke-linecap="round"/>`),
 味噌汤:()=>`<path d="M-58-8Q-52 44-20 44H20Q52 44 58-8z" fill="${deco.has('青花碗')?'#eef1ee':burnt?'#6b5a50':C.red}" ${L}/><path d="M-22 44h44l-4 10h-36z" fill="${deco.has('青花碗')?'#eef1ee':C.red}" ${L}/>${deco.has('青花碗')?`<path d="M-50 14Q0 34 50 14" stroke="#6484a3" stroke-width="3" fill="none"/><g fill="none" stroke="#6484a3" stroke-width="3" stroke-linecap="round"><path d="M-34 34q6-12 12 0M-6 37q6-12 12 0M22 34q6-12 12 0"/></g>`:''}<ellipse cy="-8" rx="58" ry="19" fill="${burnt?'#77604f':raw?'#efe6cf':'#e6bf86'}" ${L}/><path d="M-32-14l16-5l12 6l-15 6zM8-4l15-6l13 5l-14 7z" fill="${C.rice}" ${T.replace('fill="none"','')}/><path d="M-10-2q8-7 14 0t-8 4zM12-18q9-5 14 0t-10 4z" fill="${C.nori}"/><g fill="none" stroke="#8fa878" stroke-width="3"><circle cx="-34" cy="-2" r="3.500"/><circle cx="0" cy="-19" r="3.500"/><circle cx="40" cy="-8" r="3.500"/></g>`+(raw?'':steam(0,-34)),
 玉子烧:()=>{const f=burnt?'#8e6f55':raw?'#fbe9ae':C.egg,s=burnt?'#6c5343':C.deep
  const slice=x=>`<g transform="translate(${x} 4)"><path d="M-17-22Q-19-28-11-29L11-29Q18-28 18-21V17Q18 25 10 25H-10Q-18 25-17 16z" fill="${f}" ${L}/><path d="M8 15C-12 18-13-14 2-15C15-15 14 5 3 5C-5 4-4-6 2-6" stroke="${s}" stroke-width="2.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`
  return plate(74,32)+slice(-44)+slice(-4)+slice(36)+`<path d="M58 28q4-14 14-10q8 6 2 14z" fill="${C.rice}" ${T.replace('fill="none"','')}/>`+(burnt||raw?'':steam(-4,-34))},
 盐烤鱼:()=>{const f=burnt?'#6f5c4e':raw?'#cbd6d6':'#d3b482',s=burnt?'#4c3f37':raw?'#a9b9ba':C.deep
  return plate(74,32)+`<path d="M-62 8Q-34-26 20-8L46-26Q42-2 52 18L22 10Q-26 32-62 8z" fill="${f}" ${L}/><path d="M-62 8Q-30 14 22 2Q-10 28-62 8z" fill="#fff6e6" opacity="${burnt?.15:.6}"/><path d="M-22-10l8 24M-4-12l8 24M12-9l7 17" stroke="${s}" stroke-width="4" stroke-linecap="round"/><path d="M-40-6q6 9 0 20" ${T}/><circle cx="-48" cy="4" r="3" fill="${C.ink}"/><path d="M50 32q4-16 15-12q9 6 3 14z" fill="${C.rice}" ${small}/>`+(burnt||raw?'':steam(-4,-34))},
 茶泡饭:()=>`<path d="M-56-6Q-50 42-20 42H20Q50 42 56-6z" fill="${deco.has('青花碗')?'#eef1ee':'#8fa3a8'}" ${L}/><path d="M-48 14Q0 34 48 14" stroke="${deco.has('青花碗')?'#6484a3':'#dfe6e6'}" stroke-width="3" fill="none"/><ellipse cy="-6" rx="56" ry="18" fill="${raw?'#e9e2d0':'#c6c98f'}" ${L}/><path d="M-38-6Q-34-26-14-27Q0-36 14-28Q34-26 38-6Q0 ${burnt?-4:6}-38-6z" fill="${C.rice}" ${small} ${burnt?'transform="translate(0 6) scale(.62 .6)"':''}/>${burnt?`<g fill="${C.rice}" ${small}><ellipse cx="-38" cy="-4" rx="5" ry="3"/><ellipse cx="34" cy="-10" rx="5" ry="3"/><ellipse cx="40" cy="2" rx="5" ry="3"/></g><path d="M-58 0q-8 12 0 20M58 2q8 10 0 18" stroke="#c6c98f" stroke-width="6" fill="none" stroke-linecap="round"/>`:''}<path d="M-12-30l7 13M-2-33l3 14M10-31l-3 13" stroke="${C.nori}" stroke-width="5" stroke-linecap="round"/><circle cx="20" cy="-16" r="5" fill="${C.salmon}" ${small}/><circle cx="-24" cy="-14" r="3.500" fill="none" stroke="#8fa878" stroke-width="3"/>`+(raw?'':steam(-2,-42)),
 炸虾:()=>{const f=burnt?'#6b5446':raw?'#f7ecc6':C.egg,c=burnt?'#46362d':raw?'#dfce9a':C.deep
  return plate(74,32)+at(-8,-16,.86,shrimp(f,c))+at(4,8,.95,shrimp(f,c))+`<path d="M50 28q4-14 14-10q8 6 2 14z" fill="${C.sage}" ${small}/>`+(raw?`<path d="M-30 24q0 8 4 8M10 28q0 8 4 8" stroke="#f7ecc6" stroke-width="5" stroke-linecap="round"/>`:burnt?'':steam(0,-40))},
 咖喱饭:()=>plate(76,30,'#f8f4ea')+`<path d="M-58 22Q-62-10-36-18Q-22-30-6-20Q12-14 8 24Q-24 34-58 22z" fill="${C.rice}" ${L}/><path d="M-6-8Q10-22 34-16Q62-8 60 18Q56 30 24 32Q-14 34-18 20Q-6 14-6-8z" fill="${burnt?'#a8402a':raw?'#efdcae':'#c98d47'}" ${L}/><path d="M12-2l13-4l7 9l-11 7l-11-4z" fill="#f3dd9a" ${small}/><path d="M34 8l11-3l4 8l-10 6l-8-4z" fill="#e39a5c" ${small}/><path d="M6 16l9-2l4 6l-9 5l-6-3z" fill="#e39a5c" ${small}/><path d="M-44-4l4 2M-30-14l4 2M-24 4l4-1M-40 12l4 1" stroke="#d9cfbd" stroke-width="2.500" stroke-linecap="round"/>`+(burnt?`<path d="M14-24q-7-10 2-18q1 8 6 9q2-9 9-13q0 10 5 13q3-4 4-8q7 10 1 17z" fill="${C.salmon}" stroke="${C.red}" stroke-width="2.500"/>`:raw?'':steam(8,-32)),
 布丁:()=>{const c=burnt?'#3d302a':raw?'#f6e6bd':'#8f5a33',w=raw?6:0
  return plate(66,34)+`<path d="M-30-24H30L${43+w} 26Q0 40 ${-43-w} 26z" fill="#f4d98f" ${L}/><path d="M-30-24Q0-34 30-24L36-4Q28 8 20-1Q12 10 4 0Q-6 12-14 0Q-22 8-36-4z" fill="${c}" ${L}/><path d="M-13-27q-3-13 13-15q15 2 12 15q-12 6-25 0z" fill="#fffdf6" ${small}/><circle cx="1" cy="-46" r="7.500" fill="${C.red}" ${small}/><path d="M2-53q3-9 11-10" ${T}/>`+(raw?`<path d="M-30 6q-4 8 0 10q4-2 0-10M26 4q-4 8 0 10q4-2 0-10" fill="#cfe0e4" ${small}/>`:'')},
 鲷鱼烧:()=>{const f=burnt?'#6b5446':raw?'#f7ecc6':'#e0b066',c=burnt?'#46362d':raw?'#dfce9a':C.deep
  return plate(74,34)+`<g transform="translate(12 -16) rotate(-14) scale(.8)">${taiyaki(f,c)}</g><g transform="translate(-8 8) scale(.92 ${raw?.72:.92})">${taiyaki(f,c)}</g>`+(burnt||raw?'':steam(0,-46))}
 }
 return `<g transform="scale(${k})">${all[name]()}${plus.has(name)?toppings[name]:''}</g>`
}
const small=T.replace('fill="none"','')
// 升级配方时多出来的配料，叠在菜上
const toppings={
 饭团:`<g fill="#f0cf5e" ${small}><circle cx="-52" cy="33" r="8"/><circle cx="-40" cy="39" r="8"/><circle cx="-27" cy="42" r="8"/></g><path d="M-55 33h6M-43 39h6M-30 42h6" stroke="#c9a53c" stroke-width="2" stroke-linecap="round"/>`,
 味噌汤:[[-24,-20,-14],[24,-14,12]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-16 6Q-20-14 0-18Q20-14 16 6Q0 12-16 6z" fill="#d9cbb8" ${L}/><path d="M0 7V-12M-8 7L-10-7M8 7L10-7" ${T} opacity=".6"/></g>`).join(''),
 玉子烧:`<g fill="none" stroke="#8fa878" stroke-width="3.500"><circle cx="-46" cy="-28" r="3.500"/><circle cx="-34" cy="-23" r="3.500"/><circle cx="-6" cy="-28" r="3.500"/><circle cx="6" cy="-23" r="3.500"/><circle cx="33" cy="-28" r="3.500"/><circle cx="45" cy="-23" r="3.500"/></g>`,
 盐烤鱼:`<g transform="translate(-44 34) rotate(-14)"><path d="M-18 0A18 18 0 0 1 18 0z" fill="#f5dc6b" ${L}/><path d="M-12-1A12 12 0 0 1 12-1z" fill="#fdf3b8"/><path d="M0-1V-12M0-1L-8-9M0-1L8-9" stroke="#e6c74f" stroke-width="2" stroke-linecap="round"/></g>`,
 茶泡饭:`<path d="M-9-29Q-11-43 2-43Q15-42 13-29Q9-20 1-20T-9-29z" fill="#c4544e" ${L}/><path d="M-3-35q5 5 0 10M5-38q4 6 1 12" ${T} opacity=".6"/>`,
 炸虾:`<path d="M-66 24Q-64 44-46 44T-26 24z" fill="${C.cream}" ${L}/><ellipse cx="-46" cy="24" rx="20" ry="7" fill="#8f5a33" ${L}/>`,
 咖喱饭:`<path d="M-56-6Q-62-20-46-24Q-38-34-24-27Q-10-28-10-15Q-6-2-22 0Q-34 8-44 1Q-54 2-56-6z" fill="#fffdf6" ${L}/><circle cx="-33" cy="-13" r="9" fill="${C.egg}" ${L}/>`,
 布丁:[[-54,24,-16],[52,24,14]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-12-8Q0-16 12-8Q14 6 0 15Q-14 6-12-8z" fill="#cf5f55" ${L}/><path d="M-9-9L0-15L9-9L3-7L0-3L-3-7z" fill="${C.sage}" ${small}/><path d="M-4 1h1M4 2h1M0 7h1" stroke="${C.egg}" stroke-width="2.500" stroke-linecap="round"/></g>`).join(''),
 鲷鱼烧:`<g transform="translate(54 14)"><circle cy="0" r="17" fill="#fffdf6" ${L}/><path d="M-17 4q5 9 9 2q4 9 9 2q4 8 8 1q5 4 8-5" fill="#fffdf6" ${T}/><path d="M-8-8q8-7 16-1" stroke="#e9dcc4" stroke-width="3" fill="none" stroke-linecap="round"/></g>`}
// 食材与器具，中心 (0,0)，约 80 见方
const things={
 热茶:`<path d="M26-4Q46-10 44 8Q42 22 24 20" fill="none" stroke="${C.ink}" stroke-width="9"/><path d="M26-4Q46-10 44 8Q42 22 24 20" fill="none" stroke="#8fa3a8" stroke-width="4"/><path d="M-24 2L-46-14L-38-20L-20-10z" fill="#8fa3a8" ${L}/><path d="M-28 6Q-28-16 0-16T28 6Q30 30 14 30H-14Q-30 30-28 6z" fill="#8fa3a8" ${L}/><path d="M-16-15Q0-24 16-15" fill="#a9b9bb" ${L}/><circle cy="-23" r="5" fill="#a9b9bb" ${L}/><path d="M-10 10q10-10 20 0q-10 10-20 0z" fill="${C.sage}" ${small}/>`,
 鲜虾:`<path d="M30 16Q40 20 38 32Q28 32 24 24Q14 30 8 24Q18 18 22 12z" fill="${C.salmon}" ${L}/><path d="M-34-4Q-24-26 4-24Q32-20 32 4Q32 16 22 18Q20 2 2-2Q-18-4-34-4z" fill="#eeb9a2" ${L}/><path d="M-6-24Q0-12-4-3M10-22Q12-10 8-1M24-14Q20-4 17 6" ${T}/><circle cx="-20" cy="-10" r="2.600" fill="${C.ink}"/><path d="M-34-4Q-46 0-40 14M-32-6Q-48-14-44-28M-12-2l-4 10M-2-1l-2 10M8 2l0 9" ${T}/>`,
 面粉:`<path d="M-26-20Q-30-28-22-30H22Q30-28 26-20Q34 6 28 30Q0 36-28 30Q-34 6-26-20z" fill="#fffdf6" ${L}/><path d="M-26-20Q0-13 26-20" ${T}/><path d="M0 22V-4M0 4q-9-1-10-9q9 0 10 9q1-9 10-9q-1 8-10 9M0 14q-9-1-10-9q9 0 10 9q1-9 10-9q-1 8-10 9" fill="${C.egg}" ${small}/>`,
 土豆:`<path d="M-32 6Q-34-18-10-21Q18-28 30-8Q40 14 18 24Q-24 32-32 6z" fill="#dcb878" ${L}/><path d="M-14-8q4 3 7 0M10 6q4 3 7 0M-8 12q3 2 5 0M8-12q3 2 5 0" ${T}/>`,
 胡萝卜:`<path d="M-34 26Q-20-10 6-18Q22-14 20 2Q6 22-26 32Q-36 34-34 26z" fill="#e39a5c" ${L}/><path d="M8-18Q2-34 14-36Q18-28 15-20Q24-36 34-28Q28-18 19-13Q34-14 34-4Q26-1 19-5z" fill="${C.sage}" ${L}/><path d="M-18 6l9 4M-4-6l8 4M-10 20l-6-4" ${T}/>`,
 牛奶:`<path d="M-20-8L-12-26H12L20-8V32H-20z" fill="#fffdf6" ${L}/><path d="M-20-8H20M-12-26V-34H12V-26" fill="#fffdf6" ${L}/><path d="M-20 6H20V24H-20z" fill="#a9c0c8" ${small}/><path d="M0 9Q8 17 0 21Q-8 17 0 9z" fill="#fffdf6" ${small}/>`,
 白糖:`<path d="M-26-10H26L22 28Q0 34-22 28z" fill="#dfe6e6" ${L}/><path d="M-26-10Q-18-26-4-24Q8-32 16-20Q26-20 26-10Q0-2-26-10z" fill="#fffefa" ${L}/><path d="M10-18L32-36" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/><path d="M10-18L32-36" stroke="${C.wood2}" stroke-width="3" stroke-linecap="round"/><path d="M-10-16h1M2-20h1M-2-12h1" stroke="${C.wood2}" stroke-width="3" stroke-linecap="round"/>`,
 红豆:`<path d="M-34-2Q-30 28-12 28H12Q30 28 34-2z" fill="${C.cream}" ${L}/><ellipse cy="-3" rx="34" ry="11" fill="#7d4038" ${L}/><g fill="#96534a" ${small}><ellipse cx="-16" cy="-7" rx="7" ry="5"/><ellipse cx="0" cy="-11" rx="7" ry="5"/><ellipse cx="15" cy="-7" rx="7" ry="5"/><ellipse cx="-6" cy="-1" rx="7" ry="5"/><ellipse cx="9" cy="1" rx="7" ry="5"/></g>`,
 米饭:`<path d="M-36-2Q-30 32-12 32H12Q30 32 36-2z" fill="#dfe6e6" ${L}/><path d="M-36-2Q-34-20-20-20Q-14-34 2-31Q18-33 21-20Q36-18 36-2Q0 8-36-2z" fill="${C.rice}" ${L}/><path d="M-16-12l4 2M0-20l4-1M14-10l-4 2M-4-6l4 1" stroke="#d9cfbd" stroke-width="2.500" stroke-linecap="round"/>`,
 三文鱼:`<path d="M-36 10Q-34-20 0-23Q34-24 36-6Q38 16 8 20Q-22 26-36 10z" fill="${C.salmon}" ${L}/><path d="M-20 12Q-18-8-6-15M-2 14Q0-8 12-17M17 10Q18-4 27-12" stroke="#fbdccb" stroke-width="4" fill="none" stroke-linecap="round"/>`,
 海苔:`<path d="M-27-24L22-29L29 22L-20 28z" fill="${C.nori}" ${L}/><path d="M-14-12l28-3M-12 2l30-3M-10 15l22-2" stroke="#73836f" stroke-width="2.500" stroke-linecap="round"/>`,
 豆腐:`<path d="M-32-8L2-24L33-10L-2 8z" fill="#fffefa" ${L}/><path d="M-32-8V16L-2 32V8zM33-10V14L-2 32V8z" fill="#f4ecdc" ${L}/>`,
 味噌:`<path d="M-30-6h60l-5 34q-25 8-50 0z" fill="${C.wood2}" ${L}/><path d="M-30-6Q-20-20-2-17Q8-24 14-16Q27-15 30-6Q0 4-30-6z" fill="#c08a58" ${L}/><path d="M-27 10Q0 18 27 10" ${T}/>`,
 大葱:`<path d="M-32 26L10-10L18-2L-24 34z" fill="#fffefa" ${L}/><path d="M10-10L22-34L27-18L38-22L18-2z" fill="${C.sage}" ${L}/><path d="M-36 30l-5 5M-31 33l-3 7" ${T}/>`,
 鸡蛋:`<g transform="translate(-13 4) rotate(-10)"><path d="M0-27C14-27 22-4 22 7S13 25 0 25S-22 18-22 7S-14-27 0-27z" fill="#f6dcc0" ${L}/></g><g transform="translate(17 8) rotate(12)"><path d="M0-24C12-24 19-4 19 6S11 22 0 22S-19 16-19 6S-12-24 0-24z" fill="#fff6e6" ${L}/></g>`,
 萝卜:`<path d="M-30 20Q-22-14 4-22L20-6Q12 18-22 28Q-34 32-30 20z" fill="#fffefa" ${L}/><path d="M6-20Q2-36 14-38Q16-28 13-20Q22-36 32-28Q26-18 18-14Q34-16 34-6Q26-2 18-7z" fill="${C.sage}" ${L}/><path d="M-20 6l8 3M-8-8l6 3" ${T}/>`,
 鲜鱼:`<path d="M-40 4Q-18-24 16-6L34-20Q30 0 36 18L16 8Q-14 26-40 4z" fill="#a9c0c8" ${L}/><path d="M-40 4Q-14 10 16 2Q-8 22-40 4z" fill="#edf1ee"/><path d="M-22-6q6 8 0 18M-4-6q5 6 0 6M6-5q5 6 0 6" ${T}/><circle cx="-29" cy="0" r="2.600" fill="${C.ink}"/>`,
 小鱼干:`<path d="M-34 2Q-12-19 16-2L34-14Q29 2 35 16L16 5Q-12 21-34 2z" fill="#c9d3d3" ${L}/><circle cx="-20" cy="0" r="2.500" fill="${C.ink}"/><path d="M-8-7q5 8 0 16M2-5q4 6 0 12" ${T}/>`,
 汤锅:`<path d="M-48-6h96v26q0 18-18 18h-60q-18 0-18-18z" fill="${C.night}" ${L}/><path d="M-48 4h-12v10h12M48 4h12v10h-12" fill="${C.night}" ${L}/><ellipse cy="-8" rx="50" ry="13" fill="#e6bf86" ${L}/><path d="M-20-9l10-4l9 4l-10 5z" fill="${C.rice}" ${small}/><path d="M12-8q8-6 14 0" stroke="${C.nori}" stroke-width="4" stroke-linecap="round" fill="none"/>`,
 玉子锅:`<path d="M46 2l50-10q7 0 7 6t-6 7l-50 9z" fill="${C.wood2}" ${L}/><path d="M-50-20L38-24L50 18L-44 24z" fill="${C.night}" ${L}/><path d="M-40-13L31-17L40 11L-35 16z" fill="${C.egg}" ${L}/><path d="M-26-4q8-5 14 0M6 4q7-5 13 0" ${T} opacity=".6"/>`,
 砧板:`<path d="M-66-14Q-66-24-56-24H56Q66-24 66-14V20Q66 30 56 30H-56Q-66 30-66 20z" fill="${C.wood}" ${L}/><circle cx="52" cy="3" r="5" fill="${C.paper}" ${small}/><path d="M-50-8h70M-46 6h46M-50 18h84" stroke="${C.wood2}" stroke-width="3" stroke-linecap="round"/>`
}
const at=(x,y,k,s)=>`<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`
// 角色按脚底中点摆放
const stand=(x,y,k,s)=>at(x-120*k,y-238*k,k,s)
// 气泡的尾巴默认朝下，side 为真时朝左
function bubble(x,y,s,side){return `<g transform="translate(${x} ${y})"><path d="M-48-38Q-50-52-34-52H34Q50-52 48-38V18Q50 32 34 32H${side?'-34Q-50 32-48 18V6L-63 0L-48-10z':'9L-2 46L-7 32H-34Q-50 32-48 18z'}" fill="${C.cream}" ${L}/>${s}</g>`}

// 装饰：金鱼缸（底边中点在 0,0）、猫猫灯笼、青花碗
const fishbowl=`<path d="M-24 0Q-42-16-36-34Q-32-46-20-50H20Q32-46 36-34Q42-16 24 0z" fill="#dcebec" ${L}/><path d="M-36-32Q0-24 36-32Q40-14 24-2H-24Q-40-14-36-32z" fill="#a9cbd2" opacity=".75"/><path d="M-16-16Q-4-28 10-18L22-26Q20-16 24-8L10-14Q-4-6-16-16z" fill="${C.red}" ${small}/><circle cx="-8" cy="-18" r="1.800" fill="${C.ink}"/><path d="M-26-6q3-8-1-14" stroke="#7d9a72" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cy="-50" rx="20" ry="4" fill="none" ${L}/>`
const catLamp=x=>`<path d="M${x-36} 102l2-32l22 14zM${x+36} 102l-2-32l-22 14z" fill="#f3d58d" ${L}/><path d="M${x-42} 128q0-46 42-46t42 46t-42 44t-42-44z" fill="#f3d58d" ${L}/><path d="M${x-24} 124q7 7 14 0M${x+10} 124q7 7 14 0M${x-7} 136q3 5 7 0q4 5 7 0M${x-46} 134l12 2M${x+46} 134l-12 2" ${T}/>`
// 店面的墙，W 宽 H 高，下沿接台面。窄屏不放架子
const deco=new Set() // 摆出来的装饰，由游戏填
const plus=new Set() // 加过配料的菜
let tonight='' // 今晚的新菜，会多挂一块菜牌
const newPlates={盐烤鱼:['焼き魚','Sizzly Fish'],茶泡饭:['お茶漬け','Tea Rice'],炸虾:['えび天','Fried Shrimpies'],咖喱饭:['カレー','Cosy Curry'],布丁:['プリン','Wobble Pudding'],鲷鱼烧:['たい焼き','Fishy Cakes']}
function room(W=1200,H=500){
 const y=H-170,cloth=deco.has('蓝门帘')?'#66788a':C.sage
 let s=`<rect width="${W}" height="${H}" fill="#eee4d0"/><rect y="${y}" width="${W}" height="170" fill="#e2d2b7"/><path d="M0 ${y}H${W}" stroke="${C.wood2}" stroke-width="3"/>`
 for(let x=60;x<W;x+=75)s+=`<path d="M${x} ${y+4}V${H}" stroke="${C.wood2}" stroke-width="2.500"/>`
 // 窗外的夜
 s+=`<g transform="translate(${W/2-600} 0)">`+`<rect x="462" y="112" width="276" height="176" rx="12" fill="${C.night}" ${L}/><circle cx="668" cy="164" r="24" fill="#fbeec4"/><circle cx="658" cy="158" r="21" fill="${C.night}"/><g fill="#fbeec4"><circle cx="500" cy="146" r="2.500"/><circle cx="556" cy="170" r="2"/><circle cx="586" cy="136" r="2.500"/><circle cx="712" cy="210" r="2"/><circle cx="626" cy="196" r="2"/></g><path d="M464 288V248L500 226L536 248V262H574V236H622V256L656 232L694 256V268H736V288z" fill="#4c5a68"/><path d="M490 254h11v11h-11zM590 250h9v10h-9zM608 250h9v10h-9zM668 262h10v10h-10z" fill="${C.egg}"/><path d="M600 112V288M462 200H738" ${L}/><path d="M448 290H752" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/><path d="M448 290H752" stroke="${C.wood}" stroke-width="4" stroke-linecap="round"/>`+'</g>'
 if(deco.has('雪夜'))s+=`<g transform="translate(${W/2-600} 0)"><path d="M464 252V246L500 224L536 246V252L500 231zM536 262v-5h38v5zM574 239v-6h48v6zM622 259v-6L656 229L694 253V259L656 236zM694 271v-6h42v6z" fill="#f6f5ef" stroke="#f6f5ef" stroke-width="3" stroke-linejoin="round"/><g fill="#f6f5ef">${[...Array(22)].map((_,i)=>`<circle cx="${474+((i*.618)%1*252|0)}" cy="${124+((i*.755)%1*150|0)}" r="${2+i%3}"/>`).join('')}</g><path d="M600 112V288M462 200H738" ${L}/></g>`
 if(deco.has('金鱼缸'))s+=`<g transform="translate(${W/2} 286)">${fishbowl}</g>`
 // 门帘
 s+=`<path d="M0 26H${W}" stroke="${C.ink}" stroke-width="10"/><path d="M0 26H${W}" stroke="${C.wood2}" stroke-width="5"/>`
 // 门帘上是小图标：小鱼、猫爪、饭团、汤碗、玉子烧
 const mark=`fill="${C.cream}" stroke="${C.cream}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`,cutout=`fill="none" stroke="${cloth}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`
 ;[`<path d="M-26 1Q-6-17 14-1L27-10Q23 2 28 12L14 3Q-6 19-26 1z" ${mark}/><circle cx="-14" cy="-1" r="2.600" fill="${cloth}"/><path d="M-3-6q4 7 0 14" ${cutout}/>`,
  `<g ${mark}><path d="M0 0C10 0 17 9 15 15C12 21 6 16 0 16S-12 21-15 15C-17 9-10 0 0 0z"/><ellipse cx="-18" cy="-3" rx="4.500" ry="6"/><ellipse cx="-7" cy="-13" rx="4.500" ry="6.500"/><ellipse cx="7" cy="-13" rx="4.500" ry="6.500"/><ellipse cx="18" cy="-3" rx="4.500" ry="6"/></g>`,
  `<path d="M-5-19Q0-24 5-19L25 13Q28 21 19 21H-19Q-28 21-25 13z" ${mark}/><path d="M-9 20V5H9V20z" fill="${cloth}"/>`,
  `<path d="M-26-2H26Q23 19 9 19H-9Q-23 19-26-2zM-8 20H8V23H-8z" ${mark}/><path d="M-9-9q-5-5 0-10M1-9q-5-5 0-10M11-9q-5-5 0-10" ${cutout.replace(cloth,C.cream)}/>`,
  `<path d="M-24-13Q-24-17-19-17H19Q24-17 24-12V12Q24 17 19 17H-19Q-24 17-24 12z" ${mark}/><path d="M12 11C-12 14-16-11 1-11C15-11 13 5 3 5C-5 4-3-5 3-4" ${cutout}/>`].forEach((c,i)=>{const x=W/2-305+i*124;s+=`<path d="M${x} 28h118q-3 34 1 66q-30 8-60 2t-60-1q4-32 1-67z" fill="${cloth}" ${L}/><g transform="translate(${x+59} 62) scale(1.080)">${c}</g>`})
 // 灯笼
 for(const x of W<1000?[46,W-46]:[150,1054])s+=`<ellipse cx="${x}" cy="130" rx="105" ry="95" fill="#fbe6b0" opacity=".45"/><path d="M${x} 28v44" ${L}/>${deco.has('猫灯笼')?catLamp(x):`<path d="M${x-40} 126q0-46 40-46t40 46t-40 46t-40-46z" fill="${C.salmon}" ${L}/><path d="M${x-37} 108Q${x} 118 ${x+37} 108M${x-40} 128Q${x} 138 ${x+40} 128M${x-34} 148Q${x} 158 ${x+34} 148" ${T} opacity=".55"/>`}<path d="M${x-18} 80h36M${x-18} 172h36" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/><path d="M${x} 176v18M${x-5} 194h10" ${T}/>`
 // 菜牌：中文版是竖牌，英文横着写，所以换成一整块木牌
 const plates=[['饭团','おにぎり','Rice Balls'],['味噌汤','みそ汁','Miso Soup'],['玉子烧','玉子焼き','Eggy Roll']];if(tonight)plates.push([tonight,...newPlates[tonight]])
 const four=plates.length>3,nar=W<1000,pk=four?(nar?.82:.92):1,gap=four?(nar?40:50):nar?52:60,x0=nar?(four?113:124):four?272:293
 const left=x0-23*pk,wide=(plates.length-1)*gap+46*pk
 s+=`<g class="zh">`+plates.map(([t,ja],i)=>{const col=(t,x,size,g)=>[...t].map((c,j)=>`<text x="${x}" y="${52-t.length*g/2+(j+1)*g-size*.1}" text-anchor="middle" font-size="${size}" fill="${C.ink}">${c}</text>`).join('')
  return `<g transform="translate(${x0+i*gap} 142) scale(${pk})"><path d="M-23 0h46v104h-46z" fill="${C.cream}" ${L}/><path d="M0-8v8" ${L}/>${col(t,-6,21,27)}${col(ja,14,11,14)}</g>`}).join('')+`</g><g class="en" transform="translate(${left} 138)"><path d="M24-20L${wide/2} -34L${wide-24} -20V0H24z" fill="none" ${T.replace('fill="none"','')}/><rect y="-4" width="${wide}" height="112" rx="8" fill="${C.cream}" ${L}/><text x="${wide/2}" y="17" text-anchor="middle" font-size="17" font-weight="700" fill="${C.red}">Nibbles</text>${plates.map((t,i)=>`<text x="${wide/2}" y="${four?37+i*20.500:46+i*25}" text-anchor="middle" font-size="${four?19:21}" fill="${C.ink}">${t[2]}</text>`).join('')}</g>`
 if(W<1000)return s
 // 架子
 s+=`<path d="M822 262H1150" stroke="${C.ink}" stroke-width="13" stroke-linecap="round"/><path d="M822 262H1150" stroke="${C.wood}" stroke-width="7" stroke-linecap="round"/>`+
 `<path d="M850 254v-34q0-8 8-8h26q8 0 8 8v34z" fill="${C.cream}" ${L}/><path d="M856 204h30v8h-30z" fill="${C.wood2}" ${L}/><path d="M861 236q9-9 17 0q-8 9-17 0z" fill="${C.sage}" ${small}/>`+
 `<path d="M916 254q-9-22 3-30h34q12 8 3 30z" fill="#dfe6e6" ${L}/><path d="M936 224q-14-14-10-30q14 8 10 30q0-22 16-28q4 18-16 28" fill="${C.sage}" ${L}/>`+
 [0,1,2].map(i=>`<path d="M1056 ${254-i*15}q-34 0-36-15h72q-2 15-36 15z" fill="${[C.cream,C.pink,'#dfe6e6'][i]}" ${L}/>`).join('')
 return s
}
// 美术稿里的整张店面，1200×750
function scene(host=azuki){
 const seat=575,top=500
 let s=room()
 // 人物都坐在台子后面
 s+=stand(200,seat-14,1.12,host('平常','舀汤'))+stand(505,seat-34,1.04,otter())+stand(752,seat-50,1,giraffe())+stand(1072,seat-8,1,owl('开心'))
 // 台面
 s+=`<path d="M-10 ${top}H1210V760H-10z" fill="${C.wood}" ${L}/><path d="M-10 ${top+30}H1210" stroke="${C.wood2}" stroke-width="4"/><path d="M80 590h200M330 700h180M700 720h240M960 560h150" stroke="${C.wood2}" stroke-width="3" stroke-linecap="round"/>`
 s+=bubble(505,270,dish('饭团',.56))+bubble(924,330,at(0,-8,1,dish('玉子烧',.52)),true)
 s+=at(1072,526,.62,dish('味噌汤'))
 // 工作区
 s+=`<path d="M92 676h210v26H92z" fill="#8c8379" ${L}/><path d="M126 676q-6-14 4-24q2 10 9 12q3-14 14-20q0 14 8 18q5-6 6-12q12 14 5 26zM206 676q-6-14 4-24q2 10 9 12q3-14 14-20q0 14 8 18q5-6 6-12q12 14 5 26z" fill="${C.salmon}" stroke="${C.red}" stroke-width="2.500"/>`+at(196,612,1.3,things.汤锅)+at(196,560,1,steam(0,14))
 s+=at(500,630,1.75,things.砧板)+at(462,626,.9,things.豆腐)+at(540,628,.85,things.大葱)
 ;['米饭','三文鱼','海苔','味噌','鸡蛋'].forEach((n,i)=>{const x=718+(i%3)*150,y=612+(i>2?88:0);s+=`<path d="M${x-58} ${y+10}Q${x} ${y-4} ${x+58} ${y+10}Q${x+46} ${y+42} ${x} ${y+42}T${x-58} ${y+10}z" fill="#f3efe4" ${L}/>`+at(x,y,.92,things[n])})
 s+=`<g transform="translate(1100 700)"><path d="M-72-26Q-74-36-62-36H62Q74-36 72-26V22Q74 34 62 34H-62Q-74 34-72 22z" fill="${C.cream}" ${L}/>${at(-36,-1,.72,things.小鱼干)}<text x="26" y="11" text-anchor="middle" font-size="32" fill="${C.ink}">× 12</text></g>`
 return s
}
// 让线条带一点手抖
const wobble=`<filter id="hand" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4"/></filter>`
const svg=(w,h,s,cls='')=>`<svg class="${cls}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="MaliNum,YouYuan,'Yuanti SC','Hiragino Maru Gothic ProN',sans-serif"><defs>${uid++?'':''}</defs><g filter="url(#hand)">${s}</g></svg>`
