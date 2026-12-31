// РЕПЛІКИ ДРУЗІВ. Рядок: [хто, 'українською', 'англійською'], 'b' каже цей персонаж, 'h' герой.
// Сєва завжди говорить російською, без перекладу: тому в його рядках лише один текст.
// (с) справжня фраза з чату друзів, решту придумано в тому ж дусі.
// before / any / after: набори розмов, гра бере їх по черзі без повтору. before лише до повернення кубка, after лише потім, any завжди.
// ask: ['запитання', 'англійською', варіанти відповіді, [коли]]: 1 до повернення кубка, 2 потім, порожньо завжди. У Сєви свої часи, дивись нижче.
// more: що каже, коли до нього звертаються вдруге поспіль.
// chat, shout, follow: короткі вигуки над головою, [текст, англійською, коли].
const DZL={
 frdan:{ // Данило, розробник
  start:[
   ['b','Я айтішнік, але я не сплю.','I’m an IT guy, but I don’t sleep.'], // (с)
   ['h','І що ж тебе тримає?','So what keeps you up?'],
   ['b','Сєва. Він поцупив наш кубок і зник у лісі.','Sieva. He swiped our goblet and vanished into the woods.'],
   ['b','Іди за порожніми пляшками. Де остання, там і він.','Follow the empty bottles. Where the last one lies, so does he.']],
  before:[
   [['b','Вибачте, а мені ще довго чекати?','Excuse me, how much longer do I have to wait?'], // (с)
    ['b','Кубок сам не прийде. Хоча з Сєвою він якось пішов.','The goblet won’t walk back by itself. Though it did walk off with Sieva.']],
   [['b','Я йшов на біста, але помер.','I was going for the beast, but I died.'], // (с)
    ['b','Тому по Сєву йдеш ти.','That’s why you’re the one going after Sieva.']],
   [['b','Якщо в лісі хтось хропе, не бійся. То не ведмідь.','If something snores in the woods, don’t be scared. It’s not a bear.']]],
  lead:[['b','Знайшов? Веди його сюди, до вогню. І тримай за комір.','Found him? Bring him here, to the fire. And hold him by the collar.']],
  done:[
   ['b','Кубок! Цілий! Тільки пахне так, що очі сльозяться.','The goblet! In one piece! It just smells so bad my eyes are watering.'],
   ['h','Він із нього пив.','He drank from it.'],
   ['b','Чую. Тепер відмивати всім табором.','I can smell that. Now the whole camp gets to scrub it.']],
  any:[
   [['b','Просто хочу гру, щоб всі грали.','I just want a game that everyone plays.']], // (с)
   [['b','Я В ЦЮ ГРУ БЛЯХА БІЛЬШЕ НІКОЛИ НЕ ЗАЙДУ.','I AM NEVER LOGGING INTO THIS DAMN GAME AGAIN.'], // (с)
    ['h','Ти ж її сам зробив.','You made it yourself.'],
    ['b','Отож.','Exactly.']],
   [['b','Блять, 3 локації сам робив, нафіга.','Fuck, I made 3 locations by myself, what for.'], // (с)
    ['h','Мене в них тричі вбили.','I got killed in them three times.'],
    ['b','О. Значить, недарма.','Oh. Not for nothing, then.']],
   [['b','Я полежати хочу.','I want to lie down.'], // (с)
    ['b','Але хтось один у цьому таборі має стояти рівно.','But somebody in this camp has to stand up straight.']],
   [['b','Знайшов ваду у світі? То не вада, то Сєва.','Found a glitch in the world? That’s not a glitch, that’s Sieva.']],
   [['b','Учора посадив одну ялинку. Зранку зник міст.','Yesterday I planted one fir tree. In the morning a bridge was gone.']]],
  after:[
   [['b','Кубок стоїть, Сєва лежить. Нарешті все на своїх місцях.','The goblet is standing, Sieva is lying down. Everything’s finally in its place.']]],
  ask:[
   ['Що це за кубок?','What is this goblet?',[[
    ['b','Головний скарб табору. За що він, уже ніхто не пам’ятає.','The camp’s greatest treasure. Nobody remembers what it was for.'],
    ['b','Сєва каже, що за нього. Тому й носить із собою.','Sieva says it was for him. That’s why he carries it around.']]]],
   ['Що то за камінь біля вогню?','What’s that stone by the fire?',[[
    ['b','Камінь шляхів. Він пам’ятає місця, де ти вже був, і може туди закинути.','A waystone. It remembers the places you’ve been and can drop you there.'],
    ['b','Прокидається, коли пройдеш ці ліси до кінця. Сєва його вже будив. Не допомогло.','It wakes once you’ve made it through these woods. Sieva tried waking it. Didn’t help.']]]],
   ['Чому Сєва вічно десь окремо?','Why is Sieva always off on his own?',[[
    ['b','Чого Сєва ізгой?','Why is Sieva an outcast?'], // (с)
    ['b','Та ні. Він щоразу йде до нас. Просто падає раніше, ніж доходить.','He isn’t. He’s always on his way to us. He just falls over before he gets here.']]]],
   ['Сєва хоч розуміє, що накоїв?','Does Sieva even know what he did?',{1:[[
    ['b','Він нічого не знає.','He knows nothing.'], // (с)
    ['h','А коли протверезіє?','And when he sobers up?'],
    ['b','Перевірити ще не вдалося.','We haven’t had a chance to check.']]],2:[[
    ['b','Він нічого не знає.','He knows nothing.'],
    ['b','Зранку спитав, хто вкрав кубок, і пішов шукати злодія.','This morning he asked who stole the goblet and went off to find the thief.']]]}],
   ['То це ти зробив увесь цей світ?','So you made this whole world?',[[
    ['b','Кожне дерево. Деякі двічі, бо перші росли догори корінням.','Every tree. Some of them twice, the first ones grew upside down.'],
    ['h','І ти тут усіх контролюєш?','And you control everyone in it?'],
    ['b','Хахаха, контролюєш всіх.','Hahaha, control everyone.'], // (с)
    ['b','Учора вовк з’їв мій чобіт. Контролюю, ага.','Yesterday a wolf ate my boot. Sure, I’m in control.']]]],
   ['Що чути з лісу?','Any news from the woods?',[[
    ['b','Я нічого не чую і не можу говорити.','I hear nothing and I cannot speak.'], // (с)
    ['h','Ти ж щойно сказав.','You just did.'],
    ['b','От бачиш, уже якась вада.','See, there’s a bug already.']]]],
   ['Коли ти востаннє спав?','When did you last sleep?',[[
    ['b','А який сьогодні день?','What day is it?'],
    ['h','Не знаю.','I don’t know.'],
    ['b','І я не знаю. Значить, давно.','Neither do I. So, a while ago.']]]],
   ['Як тобі живеться з братом?','How’s life with your brother?',[[
    ['b','Дмитро каже, що нічого не робив. І це правда. Дрова рубав я.','Dmytro says he didn’t do anything. And it’s true. I chopped the wood.']]]],
   ['Як вижити в бою?','How do I survive a fight?',[[
    ['b','Дивись під ноги. Якщо земля світиться, стань деінде.','Watch the ground. If it glows, stand somewhere else.'],
    ['h','А якщо не встигну?','And if I’m too slow?'],
    ['b','Тоді пий флягу. Тільки не ту, що дає Сєва.','Then drink your flask. Just not the one Sieva gives you.']]]],
   ['Що там далі?','What lies ahead?',[[
    ['b','Знаю, але не скажу.','I know, but I won’t tell.'],
    ['h','Хоч натякни.','Give me a hint.'],
    ['b','Буде важче. Потім ще важче. А потім Сєва попросить у тебе монету.','It gets harder. Then harder still. And then Sieva asks you for a coin.']]]]],
  more:[['b','Питай, поки не заснув.','Ask while I’m still awake.']],
  chat:[['Ще одна правка, і спати.','One more fix, then sleep.'],['Хто знову чіпав вогонь?','Who touched the fire again?'],['Не рубай ялинку, я її сам ставив.','Don’t chop that fir, I put it there myself.'],['Кубок на місці? На місці.','Is the goblet there? It’s there.',2]]},
 frdim:{ // Дмитро, брат
  before:[
   [['b','Вигнали Короля Сєву. Це кінець його битви, але не війни.','King Sieva has been cast out. It’s the end of his battle, but not of the war.'], // (с)
    ['b','А кубок він забрав як трофей.','And he took the goblet as a trophy.']],
   [['b','Я нічого не робив.','I didn’t do anything.'], // (с)
    ['h','Я ще нічого й не питав.','I haven’t even asked yet.'],
    ['b','То про всяк випадок. Кубок узяв Сєва.','Just in case. Sieva took the goblet.']],
   [['b','Нічого не забудь.','Don’t forget anything.'], // (с)
    ['b','Кубок і Сєву. Саме в такому порядку.','The goblet and Sieva. In that order.']]],
  any:[
   [['b','Золото не витрачай.','Don’t spend your gold.'], // (с)
    ['b','Інакше будеш гномом.','Or you’ll end up a gnome.']], // (с)
   [['b','Не треба нічого розуміти.','You don’t need to understand anything.'], // (с)
    ['b','Просто сядь біля вогню. Тут усі так роблять.','Just sit by the fire. That’s what everyone does here.']],
   [['b','Го через 10-15 хв.','Let’s go in 10-15 min.'], // (с)
    ['h','Ти це казав ще вранці.','You said that this morning.'],
    ['b','Бачиш, уже майже.','See, almost there.']],
   [['b','Нічого страшного.','No big deal.'], // (с)
    ['h','Там у лісі вовки завбільшки з теля.','There are wolves the size of calves in those woods.'],
    ['b','Ну то й обійди.','So walk around them.']]],
  after:[
   [['b','Сєва, ти крутий, не слухай нікого.','Sieva, you’re awesome, don’t listen to anyone.'], // (с)
    ['b','Тільки кубок постав.','Just put the goblet down.']],
   [['b','Одним оком стежу за кубком, другим за Сєвою. Уже голова крутиться.','One eye on the goblet, the other on Sieva. My head’s spinning.']]],
  ask:[
   ['Куди пішов Сєва?','Where did Sieva go?',[[
    ['b','Туди, де дзенькало. Потім гупнуло. Потім стало тихо.','Toward the clinking. Then there was a thud. Then it went quiet.'],
    ['b','От де стало тихо, там і шукай.','Look where it went quiet.']]],[1]],
   ['Сєва не втече знову?','Won’t Sieva run off again?',[[
    ['b','Утече. Але тепер я прив’язав до кубка дзвіночок.','He will. But now I’ve tied a little bell to the goblet.'],
    ['h','Не бачу дзвіночка.','I don’t see a bell.'],
    ['b','...Сєва!','...Sieva!']]],[2]],
   ['Як ти його терпиш?','How do you put up with him?',[[
    ['b','Він раз на день каже щось розумне. Головне, не проспати.','Once a day he says something smart. The trick is not to sleep through it.']]]],
   ['Тільки не наливай Сєві більше.','Just don’t pour Sieva any more.',[[
    ['b','Обіцяю цього не робити.','I promise not to do that.'], // (с)
    ['h','А що ти сховав за спину?','What’s that behind your back?'],
    ['b','Воду. Для краси.','Water. For decoration.']]]],
   ['Що це за тварюки в лісі?','What are those beasts in the woods?',[[
    ['b','Вас поглинути хочуть.','They want to devour you.'], // (с)
    ['h','А вас чому не чіпають?','Why don’t they touch you?'],
    ['b','Понюхали Сєву й вирішили, що ми вже зіпсовані.','They sniffed Sieva and decided we’d all gone bad.']]]],
   ['Що кажуть зорі?','What do the stars say?',[[
    ['b','Астрологи об’явили неділю мук.','Astrologers proclaim the week of torment.'], // (с)
    ['h','І довго вона триватиме?','How long will it last?'],
    ['b','До наступної неділі. А тоді об’являть ще одну.','Until next week. Then they’ll proclaim another.']]]],
   ['Про ваш табір щось розповідають?','Do people tell stories about your camp?',[[
    ['b','Ходять легенди.','Legends walk around.'], // (с)
    ['h','Які?','Which ones?'],
    ['b','Не знаю. Вони не зупиняються.','No idea. They don’t stop to chat.']]]],
   ['Коли ви вирушаєте далі?','When are you moving on?',[[
    ['b','Го сьогодні.','Let’s go today.'], // (с)
    ['h','Справді?','Really?'],
    ['b','Ні. Але ж гарно прозвучало.','No. But it sounded great.']]]],
   ['Що ти вариш?','What are you cooking?',[[
    ['b','Кашу.','Porridge.'],
    ['h','Вона ворушиться.','It’s moving.'],
    ['b','Значить, свіжа.','Then it’s fresh.']]]],
   ['Як бити сильного ворога?','How do I fight a strong enemy?',[[
    ['b','Удар. Відійди. Знову вдар.','Hit it. Step back. Hit it again.'],
    ['h','І це все?','That’s all?'],
    ['b','Можеш іще крикнути. Йому байдуже, а тобі приємно.','You can yell, too. It won’t care, but you’ll enjoy it.']]]],
   ['Що скажеш про Данила?','What can you say about Danylo?',[[
    ['b','Він три дні дивився на одну ялинку. Потім посунув її на крок і сказав: готово.','He stared at one fir tree for three days. Then he moved it one step and said: done.']]]]],
  more:[['b','Ну, питай.','Go on, ask.']],
  chat:[['Хто доїв кашу?','Who finished the porridge?'],['Золото порахував? Порахуй ще раз.','Counted your gold? Count it again.'],['Сєва, постав кубок.','Sieva, put the goblet down.',2],['Щось без Сєви тихо.','It’s quiet without Sieva.',1]]},
 frvov:{ // Вова
  before:[
   [['b','Знайдіть глибоку печеру і киньте туди Сєву.','Find a deep cave and throw Sieva in it.'], // (с)
    ['h','А кубок?','And the goblet?'],
    ['b','А кубок сюди.','The goblet goes here.']],
   [['b','Тільки ти можеш перемогти Злого Сєву.','Only you can defeat Evil Sieva.'], // (с)
    ['h','А є ще добрий?','Is there a good one?'],
    ['b','Є. До обіду.','There is. Before noon.']],
   [['b','Душіть його, якщо побачите.','Strangle him if you see him.'], // (с)
    ['b','В обіймах. Він цього найбільше боїться.','With hugs. That’s what he fears most.']]],
  any:[
   [['b','Все, що є в грі, його боїться.','Everything in this game is afraid of him.'], // (с)
    ['b','Раз він дихнув на вовка. Вовк тепер не п’є.','He once breathed on a wolf. The wolf doesn’t drink anymore.']],
   [['b','Оце так дійсно проспав пів життя.','Wow, I really slept through half my life.']], // (с)
   [['b','Не хочу спішити, давно не грав.','I don’t want to rush, I haven’t played in a while.'], // (с)
    ['b','Ти йди перший. Я звідси гарно бачу.','You go first. I can see just fine from here.']],
   [['b','Окуляри не знімаю. Без них Сєв двоє.','I never take my glasses off. Without them there are two Sievas.']]],
  after:[
   [['b','Сєва, пивко, все стабільно.','Sieva, a beer, all stable.'], // (с)
    ['h','А кубок?','And the goblet?'],
    ['b','Кубок теж стабільно. Поки я дивлюся.','The goblet’s stable too. As long as I’m watching.']]],
  ask:[
   ['Чому ти сам його не знайшов?','Why didn’t you find him yourself?',[[
    ['b','Знайшов. Двічі. Він щоразу пропонував мені сісти.','I did. Twice. Each time he offered me a seat.']]],[1]],
   ['Кубок уже відмили?','Has the goblet been washed?',[[
    ['b','Все вже давно наче.','All done ages ago, I think.'], // (с)
    ['b','Але п’ю я однаково з кухля.','I still drink from my mug, though.']]],[2]],
   ['Що порадиш у дорогу?','Any advice for the road?',[[
    ['b','Не стій на місці, коли на тебе хтось біжить. І не пий того, що дає Сєва.','Don’t stand still when something runs at you. And don’t drink what Sieva hands you.']]]],
   ['Хто це так виє вночі?','Who howls like that at night?',[[
    ['b','Його тупо всі ненавидять.','Everybody just hates him.'], // (с)
    ['h','Вовк?','A wolf?'],
    ['b','Якби ж. Дмитро співає.','If only. It’s Dmytro singing.']]]],
   ['Крамарям у таборах можна вірити?','Can I trust the camp merchants?',[[
    ['b','Їм треба твої гроші.','They want your money.'], // (с)
    ['h','А тобі що треба?','And what do you want?'],
    ['b','Тиша. Вона дорожча.','Silence. It costs more.']]]],
   ['Коли тут стане безпечно?','When will it be safe here?',[[
    ['b','Працюємо над цим.','We’re working on it.'], // (с)
    ['h','Ви ж просто сидите.','You’re just sitting there.'],
    ['b','Це найважча частина роботи.','That’s the hardest part of the job.']]]],
   ['Що в тебе в наплічнику?','What’s in your backpack?',[[
    ['b','Усе потрібне.','Everything I need.'],
    ['h','Наприклад?','Such as?'],
    ['b','Ще один наплічник. Менший.','Another backpack. A smaller one.']]]],
   ['Ти добре бачиш у цих окулярах?','Can you see well in those glasses?',[[
    ['b','До того пагорба бачу все.','I see everything up to that hill.'],
    ['h','А за пагорбом?','And past the hill?'],
    ['b','А за пагорбом хай самі розбираються.','Past the hill they can sort it out themselves.']]]],
   ['Хто з вас найміцніший?','Who’s the toughest of you?',[[
    ['b','Сєва.','Sieva.'],
    ['h','Серйозно?','Seriously?'],
    ['b','Він тричі впав на один камінь. Камінь тріснув.','He fell on the same rock three times. The rock cracked.']]]],
   ['Чому ти завжди такий спокійний?','Why are you always so calm?',[[
    ['b','Один раз я похвилювався. Не допомогло.','I got nervous once. It didn’t help.']]]],
   ['А якщо ворогів забагато?','What if there are too many enemies?',[[
    ['b','Відійди туди, де вузько. Там вони заважають одне одному.','Back up to a narrow spot. They get in each other’s way there.'],
    ['h','А якщо й там забагато?','And if there are still too many?'],
    ['b','Тоді клич Сєву. Дихне, і стане вільніше.','Then call Sieva. One breath and you’ll have more room.']]]]],
  more:[['b','Слухаю.','I’m listening.']],
  chat:[['Готуйтеся до дикого пінга.','Get ready for wild ping.'],['Ахахах, оце м’ясо буде.','Ahahah, this is gonna be a massacre.'],['Я все бачу.','I see everything.'],['Сєва, ліворуч дерево. Друге ліворуч.','Sieva, tree on your left. Your other left.',2]]}, // (с) перші дві
 frden:{ // Денис: перевіряє, оріг чи паль, вічно сонний і вічно «через 5 хвилин». (с) його власні слова, їх дав Даня
  before:[
   [['b','Ну крч, Сєва взяв кубок.','So basically, Sieva took the goblet.'], // (с) ну крч
    ['b','Єдина не паль на весь табір, і ту пропили.','The only thing in this camp that wasn’t fake, and it got drunk away.']]],
  any:[
   [['b','Шо випало?','What dropped?'], // (с)
    ['h','Сокира.','An axe.'],
    ['b','Покажи. Так. Ага. Це паль.','Show me. Right. Yeah. It’s a fake.'], // (с)
    ['h','Вона щойно зарубала боса.','It just chopped down a boss.'],
    ['b','Верхня паль.','A top-tier fake.']], // (с)
   [['b','Вийду через 2 хв.','Coming out in 2 min.'], // (с)
    ['h','Ти вже стоїш надворі.','You’re already standing outside.'],
    ['b','Це я ще не вийшов.','That’s me not having come out yet.']],
   [['b','Розбуди мене по обіді. А краще ввечері. А краще не буди.','Wake me up after lunch. Better in the evening. Better yet, don’t.'], // (с)
    ['h','Ти ж зараз не спиш.','You’re not even asleep.'],
    ['b','Неізвесно.','Unknown.']], // (с)
   [['b','Мені впадлу.','Can’t be bothered.'], // (с)
    ['h','Я ж мовчу.','I didn’t say anything.'],
    ['b','Ну крч, це наперед.','Well, that’s in advance.']],
   [['b','Сорок дві скрині й сім босів.','Forty-two chests and seven bosses.'], // (с) його рахунок
    ['h','І що випало?','And what dropped?'],
    ['b','Сорок дев’ять палок. Жиза.','Forty-nine sticks. Story of my life.']], // (с) жиза
   [['b','Красава.','Legend.'], // (с)
    ['h','За що?','What for?'],
    ['b','Та байдуже. Просто красава.','Whatever. Just a legend.']]], // (с) та байдуже
  after:[
   [['b','Кубок повернувся? Дай гляну.','The goblet’s back? Let me see.'],
    ['b','Подряпина та сама. Пляма та сама. Оріг, бро.','Same scratch. Same stain. It’s the original, bro.']],
   [['b','Сєва каже, що він такий один.','Sieva says he’s one of a kind.'],
    ['b','Я перевірив. Реально оріг. Таких більше не роблять.','I checked. He really is original. They don’t make them anymore.']]],
  ask:[
   ['Глянеш мою зброю?','Will you check my weapon?',[[
    ['b','Давай. Ага. Ага. Ппц.','Hand it over. Uh-huh. Uh-huh. Oh man.'], // (с) ппц
    ['h','Що таке?','What is it?'],
    ['b','Він виглядає як пальоний.','It looks fake.'], // (с)
    ['h','Його кував коваль. При мені.','The smith forged it. Right in front of me.'],
    ['b','То й коваль пальоний.','Then the smith’s fake too.']],[
    ['b','Знову? Ну і що, це круто?','Again? So what, is that cool?'], // (с)
    ['h','Він палає.','It’s on fire.'],
    ['b','Оріг не палає. Оріг гріє.','The original doesn’t burn. The original keeps you warm.']]]],
   ['Як відрізнити добру річ?','How do I spot a good item?',[[
    ['b','Подивись, щоб вона не була засрана.','Make sure it isn’t covered in crap.'], // (с)
    ['h','І це все?','That’s all?'],
    ['b','І щоб бос плакав, коли віддавав.','And that the boss cried when he gave it up.']]]],
   ['Скільки б ти дав за мій плащ?','How much would you give for my cloak?',[[
    ['b','А скільки просиш?','How much do you want?'],
    ['h','Чотириста.','Four hundred.'],
    ['b','Дорого за 400.','400’s too much.'], // (с)
    ['h','А за триста?','And three hundred?'],
    ['b','Не мій тіпаж речей.','Not my type of thing.']]]], // (с)
   ['Підеш зі мною в ліс?','Will you come to the woods with me?',[[
    ['b','Йду до тебе.','On my way to you.'], // (с)
    ['h','Ти не рухаєшся.','You’re not moving.'],
    ['b','В мене діла, я помогаю.','I’m busy, I’m helping.'], // (с)
    ['h','Кому?','Who?'],
    ['b','Вогню. Дивлюся, щоб горів.','The fire. I watch it burn.']]]],
   ['Навіщо тобі темні окуляри вночі?','Why the dark glasses at night?',[[
    ['b','Щоб не бачити, скільки навколо палі.','So I don’t see how many fakes there are around.'],
    ['h','Допомагає?','Does it help?'],
    ['b','Ні. Я її чую.','No. I can smell them.']]]],
   ['Позичиш золота?','Can you lend me some gold?',[[
    ['b','А де гроші візьмеш віддавати?','And where will you get the money to pay me back?'], // (с) а де гроші візьмеш
    ['h','З боса випадуть.','A boss will drop it.'],
    ['b','Окей бро. От випадуть, тоді й позичу.','Okay bro. When it drops, I’ll lend it to you.']]]], // (с) окей бро
   ['Ти коли-небудь висипаєшся?','Do you ever get enough sleep?',[[
    ['b','Через 5 хвилин.','In 5 minutes.'],
    ['h','Ти це вчора казав.','You said that yesterday.'],
    ['b','Так 5 хвилин іще не минуло. Точно тобі кажу.','Well, the 5 minutes aren’t up yet. I’m sure of it.']]]],
   ['Що думаєш про Сєву?','What do you think of Sieva?',[[
    ['b','Крутий чел.','Cool dude.'], // (с)
    ['h','Він тебе вчора назвав деревом.','He called you a tree yesterday.'],
    ['b','Сам такий. Але крутий.','Look who’s talking. Still cool, though.']]]]], // (с) сам такий
  more:[['b','Шо хотів? Кажи.','What did you want? Speak.']], // (с)
  chat:[['Це паль.','That’s a fake.'],['Ше не спиш? Не спи хоч до дванадцятої.','Still up? Stay up till twelve at least.'],['Через 5 хвилин, бро.','In 5 minutes, bro.'],['По фасту.','Make it fast.'],['Чіназес.','Chinazes.'],['Фігня крч.','It’s junk, basically.'],['Вона така собі.','It’s so-so.'],['Хахахха, жиза.','Hahaha, so true.']]},
 frsev:{ // Сєва: завжди напідпитку, лише алкоголь
  found:[
   ['b','Бля, я потерялся.'], // (с)
   ['h','Кубок у тебе?','Do you have the goblet?'],
   ['b','Он сам за мной пошёл. Я его не звал.'],
   ['h','Тебе чекають у таборі.','They’re waiting for you at the camp.'],
   ['b','Короче, я спать пошёл.'], // (с)
   ['h','Виспишся біля вогню.','You can sleep by the fire.'],
   ['b','Ладно, веди. Только медленно, тут земля шатается.']],
  camp:[
   [['b','Жить хорошо начали, бац, водка кончилась.']], // (с)
   [['b','Я ничего плохого не делал.'], // (с)
    ['h','А кубок?','And the goblet?'],
    ['b','Не все, оказывается, спиздили.']], // (с)
   [['b','Верните мне деньги.'], // (с)
    ['h','Які гроші?','What money?'],
    ['b','Те, что я пропил. Они были мои.']],
   [['b','Ты что, один на этих тварей ходишь?'],
    ['b','Я бы сначала обосрался, а потом умер.']], // (с)
   [['b','Я много говорить не буду.'], // (с)
    ['b','Короче, сижу я на пеньке. Нет, стой. Это пенёк сидел на мне.']],
   [['b','Скажите, какой портал, пж, потом.'], // (с)
    ['h','Камінь біля вогню.','The stone by the fire.'],
    ['b','Я в него уже стучал. Не наливают.']],
   [['b','Пока вас жду, смотрите, чего добился.'], // (с)
    ['h','Ти стоїш.','You’re standing.'],
    ['b','Вот именно!']],
   [['b','Я вообще ничего не думал, когда писал.'], // (с)
    ['h','Що писав?','Wrote what?'],
    ['b','Записку. «Кубок у меня, не ищите».']],
   [['h','Ти ж розумієш, що кубок спільний?','You do understand the goblet belongs to everyone?'],
    ['b','Так я умный, заебал.']], // (с)
   [['b','Бля, было весело, как я вышел на сцену и забыл слова.'], // (с)
    ['b','А потом забыл, где сцена.']],
   [['h','Вчора біля вогню хтось співав. Ти?','Someone was singing by the fire yesterday. You?'],
    ['b','Жалкая копия легенды.']]], // (с)
  // відповіді Сєви залежать від часу: 1 щойно знайдений у лісі, 2 вдома, але кубок ще не віддано, 3 кубок повернуто, 0 решта.
  // кілька варіантів у списку: перше запитання, друге і далі. Третє слово в рядку: що він робить (sway, drink, hic, fall, sleep, up, stand).
  ask:[
   ['Навіщо ти взяв кубок?','Why did you take the goblet?',{0:[[
    ['b','Из горла пить некультурно.','drink'],
    ['h','Міг узяти кухоль.','You could’ve taken a mug.'],
    ['b','Кружка не блестит. А этот сам на меня посмотрел.','sway'],
    ['h','Кубок?','The goblet?'],
    ['b','Ну да. Или это было ведро. Темно было.']],[
    ['b','Я его не взял. Я его выгулял.','sway'],
    ['h','Уночі? У лісі?','At night? In the woods?'],
    ['b','А когда ещё? Днём он стесняется.']]],3:[[
    ['b','Какой кубок?','sway'],
    ['h','Он той, що на ящиках.','That one, on the crates.'],
    ['b','А, этот. Мы с ним больше не разговариваем.'],
    ['h','Чому?','Why not?'],
    ['b','Он обещал молчать, где мы были. А сам звенел всю дорогу.','hic']],[
    ['b','Я ничего не брал. Он сам пошёл гулять, а я его охранял.','sway'],
    ['h','Лежачи?','Lying down?'],
    ['b','Из засады.']]]}],
   ['Скільки ти випив?','How much did you drink?',[[
    ['b','Я щас только макс банку пива.','drink'], // (с)
    ['h','Там сім порожніх пляшок.','There are seven empty bottles over there.'],
    ['b','Так это не мои. Это кустов.','sway'],
    ['h','Кущі не п’ють.','Bushes don’t drink.'],
    ['b','А чего они тогда шатаются?']],[
    ['b','Ладно, две. Но вторая была грустная.','sway'],
    ['h','І що ти зробив?','So what did you do?'],
    ['b','Утешил её третьей.','drink']],[
    ['b','Не дави на меня, я считать умею только до...','sway'],
    ['h','До скількох?','Up to what?'],
    ['b','Вот до этого места.','hic']]]],
   ['Ти взагалі буваєш тверезий?','Are you ever sober?',[[
    ['b','Был один раз. Мне не понравилось.','sway'],
    ['b','Все вокруг стояли ровно. Жуть.']],[
    ['b','Это вы, алкаши, без бухла не можете.','sway'], // (с)
    ['h','А ти можеш?','And you can?'],
    ['b','Могу. Просто повода не было проверить.','drink']]]],
   ['Може, тобі вже досить?','Maybe you’ve had enough?',[[
    ['b','Мне спать уже пора.','sway'], // (с)
    ['h','Перша розумна думка за вечір.','First smart thought all evening.'],
    ['b','Хр-р-р...','sleep'],
    ['h','Сєво?','Sieva?'],
    ['b','Я не сплю! Я землю проверял. Хорошая земля, тёплая.','up']],[
    ['b','Всё, бросаю.','sway'],
    ['h','Пити?','Drinking?'],
    ['b','Нет, считать.','drink']]]],
   ['Звідки в тебе гроші на випивку?','Where do you get money for booze?',[[
    ['b','Всё очень просто: даёшь деньги, и хопа, ты инвестор.','sway'], // (с)
    ['h','Інвестор у що?','Investor in what?'],
    ['b','В бочку.'],
    ['h','І де прибуток?','And where’s the profit?'],
    ['b','Я его выпил. Рынок, понимаешь, нестабильный.','hic']],[
    ['b','Хочешь в долю? Одна монета, и треть бочки твоя.','sway'],
    ['h','Яка третина?','Which third?'],
    ['b','Верхняя. Её уже нет.','drink']]]],
   ['Що ти робив цієї ночі?','What did you do last night?',[[
    ['b','То схватил бога за бороду.','sway'], // (с)
    ['h','Якого бога?!','Which god?!'],
    ['b','Да откуда я знаю, темно было. Может, и козла.'],
    ['h','І що він сказав?','What did he say?'],
    ['b','«Ме-е». Но так, с достоинством.','hic']],[
    ['b','Дрался с деревом.','sway'],
    ['h','Хто переміг?','Who won?'],
    ['b','Дерево. Но оно начало первое.']]]],
   ['Сходиш зі мною в бій?','Will you fight by my side?',[[
    ['b','Го форест побегаем.','stand'], // (с)
    ['h','Там вовки.','There are wolves in there.'],
    ['b','Тогда го форест полежим.','fall'],
    ['h','Вставай, герою.','Get up, hero.'],
    ['b','Я уже готов. Это боевая стойка, нижняя.','up']],[
    ['b','Я бы пошёл, но меч забыл.','sway'],
    ['h','У тебе немає меча.','You don’t own a sword.'],
    ['b','Вот настолько забыл.','drink']]]],
   ['Чому ти сам не повернувся?','Why didn’t you come back on your own?',{0:[[
    ['b','Бля, никто не подсказывает.','sway'], // (с)
    ['h','Що підказати?','Suggest what?'],
    ['b','Где лагерь. Я у совы спросил, а она только «у» да «у».'],
    ['b','Ну я и пошёл к «у».','hic']],[
    ['b','Я шёл прямо. Это лагерь свернул.','sway']]],3:[[
    ['b','Бля, никто не подсказывает.','sway'],
    ['h','Ти вже вдома.','You’re already home.'],
    ['b','Серьёзно? А я думал, это лес кончился.']],[
    ['b','Я и сейчас не уверен, что вернулся.','sway'],
    ['h','Ти в таборі.','You’re in the camp.'],
    ['b','Докажи.','hic']]]}],
   ['Боїшся каменя біля вогню?','Are you scared of the stone by the fire?',[[
    ['b','Нет, я боюсь заходить, оно всё видит.','sway'], // (с)
    ['h','То «ні» чи «боюся»?','So is that a no or a yes?'],
    ['b','Да.'],
    ['h','Це просто камінь.','It’s just a stone.'],
    ['b','Это он при тебе просто. А при мне он двоится.','hic']],[
    ['b','Я ему анекдот рассказал. Молчит. Каменное лицо.','sway'],
    ['h','Який анекдот?','What joke?'],
    ['b','Про камень. Может, обиделся.','drink']]],[2,3]],
   ['Тебе шукав увесь табір!','The whole camp was looking for you!',[[
    ['b','Ну бля, хорошего человека можно дважды поздравить.','sway'], // (с)
    ['h','Із чим?','With what?'],
    ['b','Что потерялся и что нашёлся. Два праздника!','drink']],[
    ['b','А я искал весь лагерь. Мы просто искали в разные стороны.','sway']]]],
   ['Що скажеш Данилові?','What will you tell Danylo?',{0:[[
    ['b','Ебать щас срач будет.','sway'], // (с)
    ['h','Просто віддай кубок і вибачся.','Just hand over the goblet and say sorry.'],
    ['b','А если он спросит, что внутри?'],
    ['h','А що всередині?','What’s inside?'],
    ['b','Вот именно. Уже ничего.','hic']],[
    ['b','Скажу: кубок спас я. От кражи.','sway'],
    ['h','Украв його ти.','You were the one who stole it.'],
    ['b','Потому и спас первым.']]],3:[[
    ['b','Уже всё сказал. Он молча кивнул и дёрнул глазом.','sway'],
    ['h','Ти вибачився?','Did you apologize?'],
    ['b','Перед кубком. Он тоже многое пережил.','drink']],[
    ['b','Скажу, что больше не буду.','sway'],
    ['h','Красти?','Stealing?'],
    ['b','Попадаться.','hic']]]}],
   ['Можеш пройти рівно?','Can you walk in a straight line?',[[
    ['b','Смотри и учись.','stand'],
    ['b','Оп.','fall'],
    ['h','Ти впав.','You fell.'],
    ['b','Это финал. Самая сложная часть.'],
    ['b','Аплодисменты можно.','up']],[
    ['b','Один раз показал, хватит. Искусство не повторяют.','sway']],[
    ['b','Ладно, на бис.','stand'],
    ['b','Земля опять жульничает.','fall'],
    ['h','Вона навіть не ворухнулась.','It didn’t even move.'],
    ['b','Вот это и подозрительно.','up']]]],
   ['Ти хоч пам’ятаєш, хто я?','Do you even remember who I am?',[[
    ['b','Конечно. Ты же этот, ну. С руками.','sway'],
    ['h','Руки є в усіх.','Everyone has hands.'],
    ['b','Не путай меня. Вас тут и так двое.','hic']],[
    ['b','Ты герой. Я это сразу понял, когда упал.','sway'],
    ['h','Чому саме тоді?','Why right then?'],
    ['b','А ты не упал.','drink']]],[1,3]]],
  more:[['b','Наливай. То есть спрашивай.']],
  follow:[['О, блять, тут я сразу ливну.'],['Медленнее, за мной дерево идёт.'],['Далеко ещё? А теперь?'],['Я держу кубок. Кубок держит меня.'],['Вас же двое было?'],['Этот куст я уже видел. Привет, куст.']], // (с) перша
  shout:[['Ну чисто бухаем.'],['Вот литрасик расслабляет с чипсиками.'],['АГА, НАЕБАТЬ МЕНЯ ХОТЕЛ!'],['Лимонад тоже не самый худший вариант будет.'],['Лучшие места хочу занять.'], // (с) ці п'ять
   ['Я не падаю, я ложусь.'],['Кто качает костёр?'],['Пенёк, ты меня уважаешь?'],['Ещё по одной, и я трезвый.'],['Собака, скажи им, что я нормальный.']]}};
