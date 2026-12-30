// 客人的口味。w：-1 松／温／嫩，0 刚好，1 紧／烫／焦香。每句台词都是［中文，英文］
const grades={饭团:[['松','Fluffy'],['刚好','Comfy'],['紧','Firm']],味噌汤:[['温','Warm'],['热','Hot'],['烫','Steamy']],玉子烧:[['嫩','Wobbly'],['正好','Golden'],['焦香','Toasty']],盐烤鱼:[['嫩','Juicy'],['正好','Golden'],['焦香','Crispy']],
 茶泡饭:[['茶少','Splash'],['正好','Cosy'],['茶多','Pond']],
 炸虾:[['弹嫩','Bouncy'],['金黄','Golden'],['酥脆','Crunchy']],
 咖喱饭:[['甜口','Sweet'],['微辣','Mild'],['辣','Spicy']],
 布丁:[['清甜','Pale'],['琥珀','Amber'],['微苦','Dark']],
 鲷鱼烧:[['松软','Soft'],['金黄','Golden'],['香脆','Crispy']]}
const tastes={
 水獭:{
  饭团:{w:0,hint:['普普通通的那种饭团，我最安心。','A plain old rice ball is my happy place.']},
  味噌汤:{w:-1,hint:['我的舌头有点怕烫。','I’ve got a bit of a baby tongue. Not too hot!']},
  玉子烧:{w:0,hint:['太嫩太焦都不要，中间就好。','Not too wobbly, not too brown. The middle bit!']},
  盐烤鱼:{w:1,hint:['鱼皮要能听见咔嚓一声。','I want the skin to go crunch!']},
  茶泡饭:{w:1,hint:['茶多倒点，我想咕嘟咕嘟喝。','Lots of tea, please. I like to glug it.']},
  炸虾:{w:-1,hint:['虾刚熟就好，弹弹的。','Only just done, please. Nice and bouncy.']},
  咖喱饭:{w:0,hint:['有一点点辣，不用多。','A tiny tingle, no more.']},
  布丁:{w:1,hint:['焦糖要带一点点苦。','Dark caramel, please. A tiny bit bitter.']},
  鲷鱼烧:{w:0,hint:['烤得金黄金黄的小鱼，最好了。','A golden little fishy is the best.']}},
 长颈鹿:{
  饭团:{w:1,hint:['上次的饭团，走到半路就散了。','My last one went to pieces halfway home.']},
  味噌汤:{w:0,hint:['不烫嘴，也别放凉了。','No burnt tongues, no chilly soup, please.']},
  玉子烧:{w:-1,hint:['喜欢筷子一碰就晃的那种。','One little poke and it should jiggle.']},
  盐烤鱼:{w:0,hint:['鱼就照平常那样烤吧。','Just do the fish the way you always do.']},
  茶泡饭:{w:-1,hint:['茶少一点，米饭还想嚼一嚼。','Just a splash. I still want to chew the rice.']},
  炸虾:{w:1,hint:['我想听见咔哧咔哧的声音。','I want it to go crunch, crunch, crunch.']},
  咖喱饭:{w:-1,hint:['我吃不了辣，甜甜的就好。','I can’t do spicy. Nice and sweet, please.']},
  布丁:{w:0,hint:['焦糖要琥珀色的，透亮透亮。','Caramel the colour of amber, please.']},
  鲷鱼烧:{w:1,hint:['鱼尾巴要脆脆的。','I want a crispy little tail.']}},
 猫头鹰:{
  饭团:{w:-1,hint:['饭团嘛，一碰就松开的最好。','One tiny peck and it should tumble apart.']},
  味噌汤:{w:1,hint:['要冒着大热气的那种。','The sort that puffs big clouds of steam.']},
  玉子烧:{w:1,hint:['边上带点焦色的，香。','Toasty brown edges, please. They smell so good.']},
  盐烤鱼:{w:-1,hint:['鱼肉要多汁，别烤干了。','Nice and juicy, please. No dry fishies.']},
  茶泡饭:{w:0,hint:['茶刚没过米饭，就很好。','Just enough tea to tuck the rice in.']},
  炸虾:{w:0,hint:['炸到金黄，就刚刚好。','Golden is just right for me.']},
  咖喱饭:{w:1,hint:['要辣到羽毛都竖起来。','So spicy my feathers stand up!']},
  布丁:{w:-1,hint:['焦糖淡淡的，别发苦。','Light caramel, please. Nothing bitter.']},
  鲷鱼烧:{w:-1,hint:['软乎乎的，像刚睡醒。','Soft and squishy, like a morning nap.']}}}
// 从头开始时口味会洗牌，跟上面不一样的就用这些说法，按 -1、0、1 排
const plainHints={
 饭团:[['饭团别捏太使劲，松软点好。','Gentle squishes only, please.'],['饭团不松不紧，刚刚好的那种。','Not too squishy, not too squashed.'],['饭团要扎实，咬着才过瘾。','Pack it tight! I like a proper chomp.']],
 味噌汤:[['汤不用等它凉就能喝，最好。','I’d like to slurp it straight away.'],['汤热乎乎的就行。','Good old hot soup, please.'],['喝汤就要边吹边喝。','I love going “foo, foo” on every sip.']],
 玉子烧:[['玉子烧要软乎乎的。','I like my eggy roll soft as a pillow.'],['玉子烧金黄金黄的就好。','Golden all over, like a little sunbeam.'],['玉子烧煎出点颜色才好吃。','A few toasty patches make it yummier.']],
 盐烤鱼:[['鱼刚熟就好，还水灵着的。','Only just cooked, so it’s still juicy.'],['鱼烤得金黄就行，别太过。','Golden, then stop right there!'],['鱼要烤得脆脆的。','Extra, extra crispy, please.']],
 茶泡饭:[['茶倒一点点就够了。','Only a little drizzle of tea, please.'],['茶不多不少，刚刚好。','Not too much tea, not too little.'],['要像小池塘那样，多倒点茶。','Make it a little tea pond, please!']],
 炸虾:[['面衣薄薄软软的就好。','Keep the coat thin and soft, please.'],['金黄色的虾，看着就开心。','A golden shrimp is a happy shrimp.'],['炸得脆一点，越脆越好。','Crispy! The crispier the better.']],
 咖喱饭:[['咖喱要甜甜的那种。','The sweet kind of curry, please.'],['微微有点辣，最下饭。','A gentle little kick is perfect.'],['多放点辣，我不怕。','Pile on the spice. I’m very brave.']],
 布丁:[['焦糖浅浅的，甜甜的。','Pale, sweet caramel for me.'],['焦糖不深不浅，正正好。','Caramel right in the middle, please.'],['焦糖熬深一点，香。','Cook that caramel nice and dark.']],
 鲷鱼烧:[['鲷鱼烧软一点，热乎乎的。','A soft, warm little fishy, please.'],['鲷鱼烧烤到金黄就好。','A golden fishy cake, please.'],['外皮烤脆一点的鲷鱼烧。','Bake the outside crispy, please.']]}
// 已经记住口味以后
const same=[['老样子就好。','My usual, pretty please.'],['照我平常的来。','You know the one!']]
// 偶尔想换换口味，按 -1、0、1 排
const odd={
 饭团:[['今天牙有点酸，想吃软和的。','My teeth are grumpy today. Something soft?'],['今天就普通捏捏吧。','Just a regular squish today.'],['要带着路上吃，可别散了。','It’s coming on a walk with me. No crumbling!']],
 味噌汤:[['刚跑过来，想大口喝。','I ran all the way! I want to gulp it down.'],['今天的汤不挑，普通热就行。','I’m not fussy today. Regular hot is lovely.'],['手都冻僵了，想捂一捂。','My paws are little icicles. Warm me up!']],
 玉子烧:[['今天想吃像布丁那样的。','Could it be jiggly like pudding today?'],['今天不嫩不焦，正正好。','Right smack in the middle today.'],['今天想闻到一点焦香。','I’m dreaming of that toasty smell today.']],
 盐烤鱼:[['今天想吃水润一点的鱼。','I fancy a juicy, juicy fish today.'],['今天的鱼，烤到金黄就好。','Golden will do nicely today.'],['今天想连鱼骨头一起嚼。','I could crunch it up, bones and all!']],
 茶泡饭:[['今天喝过好多水了，茶少点。','I’ve had so much water today. Just a splash.'],['今天的茶，平常那么多就行。','A regular pour today.'],['今天口好渴，茶多点。','I’m so thirsty today. Pour away!']],
 炸虾:[['今天想吃软一点的虾。','Something softer today, please.'],['今天炸得平平常常就好。','Just a regular golden fry today.'],['今天想咬点脆的。','I’m in a crunchy mood today.']],
 咖喱饭:[['今天嗓子有点疼，别放辣。','My throat’s a bit sore. No spice today.'],['今天微微辣就好。','Just a little kick today.'],['今天想吃到冒汗。','I want it properly hot and spicy today.']],
 布丁:[['今天只想吃甜的。','Only sweet things today, please.'],['今天的焦糖，普通颜色就好。','Regular caramel today.'],['今天想要一点大人的苦味。','I’m feeling grown-up today. Make it bitter.']],
 鲷鱼烧:[['今天想吃软绵绵的。','Something soft and puffy today.'],['今天普通烤烤就好。','A regular golden bake today.'],['今天想从脆尾巴开始吃。','I’m starting with a crispy tail today.']]}
// 口味没对上时的提示：前一句是做过了头，后一句是还差一点
const off={
 饭团:[['捏得好结实，嚼了好久。','Oof, what a chewy little brick.'],['有点松，米粒掉了一路。','Oopsie, I’ve left a trail of rice.']],
 味噌汤:[['呼……呼……有点烫。','Foo… foo… hot, hot!'],['要是再热一点就好了。','A teeny bit hotter next time?']],
 玉子烧:[['比我想的焦一点。','Ooh, a bit too toasty for me.'],['再多煎一会儿也可以。','It could sizzle a teeny bit more.']],
 盐烤鱼:[['烤得有点干了呢。','It’s a wee bit dry, isn’t it?'],['皮再脆一点就好了。','I was hoping for more crunch.']],
 茶泡饭:[['哎呀，米饭漂起来了。','Oh dear, my rice is floating.'],['有点干，还想再来点茶。','A bit dry. More tea next time?']],
 炸虾:[['脆得掉了一身渣。','So crunchy, I’m covered in crumbs.'],['再炸脆一点就好了。','A little more crunch next time?']],
 咖喱饭:[['嘶……嘶……水……','Hah… hah… water…'],['还可以再辣一点点。','It could be a tiny bit spicier.']],
 布丁:[['有点苦，脸都皱起来了。','Bitter! It made my face scrunch.'],['焦糖再深一点会更香。','Darker caramel would be yummier.']],
 鲷鱼烧:[['皮有点硬，啃了半天。','A bit tough. I’m still nibbling.'],['尾巴再脆一点就好了。','The tail could be crispier.']]}
// 七晚结束时的告别：前一句是还不太熟，后一句是记住了两样以上口味
const bye={
 水獭:[['下周我还来躲风。','See you on the next blowy day!'],['我爱吃什么，你都记得。','You know all my favourites!']],
 长颈鹿:[['灯笼的位置，我终于记住了。','No lantern bonks for days now!'],['在这里坐着，脖子都不酸了。','My neck feels at home here.']],
 猫头鹰:[['夜里亮着灯的店，不多。','So few places leave a light on.'],['天亮以后，我会想念这里的。','I’ll daydream about this place.']]}
