// 文字：中文、英文都写进页面，由 <html data-lang> 决定显示哪种，切换不用重画。日文只留在墙上的菜牌里（见 art.js）
const tr=(zh,en)=>`<span class="zh">${zh}</span><span class="en">${en}</span>`
const words={
 米饭:'Rice',三文鱼:'Salmon',海苔:'Nori',豆腐:'Tofu',味噌:'Miso',大葱:'Leek',鸡蛋:'Eggs',萝卜:'Daikon',
 饭团:'Rice Balls',味噌汤:'Miso Soup',玉子烧:'Eggy Roll',盐烤鱼:'Sizzly Fish',鲜鱼:'Fresh Fish',热茶:'Hot Tea',鲜虾:'Shrimp',面粉:'Flour',土豆:'Potato',胡萝卜:'Carrot',牛奶:'Milk',白糖:'Sugar',红豆:'Red Beans',
 茶泡饭:'Tea Rice',炸虾:'Fried Shrimpies',咖喱饭:'Cosy Curry',布丁:'Wobble Pudding',鲷鱼烧:'Fishy Cakes',倒茶:'Pour',裹粉:'Dip',炸:'Fry',加辣:'Spice',熬糖:'Caramel',打糊:'Mix',
 腌萝卜:'Pickled Radish',蛤蜊:'Clams',葱花:'Spring Onion',柠檬:'Lemon',梅干:'Pickled Plum',蘸酱:'Dipping Sauce',荷包蛋:'Fried Egg',草莓:'Strawberries',冰淇淋:'Ice Cream',
 干巴巴茶泡饭:'Tea Rice, Hold the Tea',米饭游泳池:'Rice Swimming Pool',湿外套炸虾:'Shrimp in a Soggy Coat',可疑的小树枝:'Suspicious Little Twigs',忘了咖喱的咖喱:'Curry That Forgot the Curry',喷火咖喱:'Dragon-Breath Curry',冒汗布丁:'Sweaty Pudding',黑帽子布丁:'Pudding in a Black Hat',软塌塌小鱼:'Floppy Little Fishies',小黑鱼烧:'Sooty Little Fishies',打蛋:'Whisk',烤:'Grill',
 备料:'Gather',捏:'Squish',摆盘:'Dress Up',切:'Chop',煮:'Bubble',煎:'Sizzle',
 水獭:'Otter',长颈鹿:'Giraffe',猫头鹰:'Owl',
 站不稳饭团:'Tipsy-Topsy Rice Balls',淡淡温水汤:'Soup That Forgot to Be Soup',深不见底汤:'Mystery Swamp Soup',流心过头烧:'Runaway Eggy Puddle',炭香玉子烧:'Eggy Lump of Coal',还想游走的鱼:'Fish That Might Swim Off',一片夜色烤鱼:'Fish the Colour of Midnight',
 青花碗:'Little Blue Bowls',猫灯笼:'Kitty Lanterns',蓝门帘:'Midnight Curtain',雪夜:'Snowy Night',金鱼缸:'Goldfish Friend'}
const word=k=>tr(k,words[k])
