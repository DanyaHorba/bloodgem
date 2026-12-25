// РЕПЛІКИ ДРУЗІВ. Рядок: [хто, 'українською', 'англійською'], 'b' каже цей персонаж, 'h' герой.
// Сєва завжди говорить російською, без перекладу: тому в його рядках лише один текст.
// (с) справжня фраза з чату друзів, решту придумано в тому ж дусі.
// before / any / after: набори розмов, гра бере їх по черзі без повтору. before лише до повернення кубка, after лише потім, any завжди.
// ask: ['запитання', 'англійською', [відповідь], коли], де коли: 1 до повернення кубка, 2 потім, порожньо завжди.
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
   ['b','Усі з нього пили. Але тільки Сєва пішов разом із ним.','Everyone drank from it. Only Sieva left with it.']],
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
   ['Що це за кубок?','What is this goblet?',[
    ['b','Головний скарб табору. За що він, уже ніхто не пам’ятає.','The camp’s greatest treasure. Nobody remembers what it was for.'],
    ['b','Сєва каже, що за нього. Тому й носить із собою.','Sieva says it was for him. That’s why he carries it around.']]],
   ['Що то за камінь біля вогню?','What’s that stone by the fire?',[
    ['b','Камінь шляхів. Він пам’ятає місця, де ти вже був, і може туди закинути.','A waystone. It remembers the places you’ve been and can drop you there.'],
    ['b','Прокидається, коли пройдеш ці ліси до кінця. Сєва його вже будив. Не допомогло.','It wakes once you’ve made it through these woods. Sieva tried waking it. Didn’t help.']]]],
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
   ['Куди пішов Сєва?','Where did Sieva go?',[
    ['b','Туди, де дзенькало. Потім гупнуло. Потім стало тихо.','Toward the clinking. Then there was a thud. Then it went quiet.'],
    ['b','От де стало тихо, там і шукай.','Look where it went quiet.']],1],
   ['Як ти його терпиш?','How do you put up with him?',[
    ['b','Він раз на день каже щось розумне. Головне, не проспати.','Once a day he says something smart. The trick is not to sleep through it.']]]],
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
   ['Чому ти сам його не знайшов?','Why didn’t you find him yourself?',[
    ['b','Знайшов. Двічі. Він щоразу пропонував мені сісти.','I did. Twice. Each time he offered me a seat.']],1],
   ['Що порадиш у дорогу?','Any advice for the road?',[
    ['b','Не стій на місці, коли на тебе хтось біжить. І не пий того, що дає Сєва.','Don’t stand still when something runs at you. And don’t drink what Sieva hands you.']]]],
  more:[['b','Слухаю.','I’m listening.']],
  chat:[['Готуйтеся до дикого пінга.','Get ready for wild ping.'],['Ахахах, оце м’ясо буде.','Ahahah, this is gonna be a massacre.'],['Я все бачу.','I see everything.'],['Сєва, ліворуч дерево. Друге ліворуч.','Sieva, tree on your left. Your other left.',2]]}, // (с) перші дві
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
  ask:[
   ['Навіщо ти взяв кубок?','Why did you take the goblet?',[
    ['b','Из горла пить некультурно.']]],
   ['Ти взагалі буваєш тверезий?','Are you ever sober?',[
    ['b','Был один раз. Мне не понравилось.'],
    ['b','Все вокруг стояли ровно. Жуть.']]]],
  more:[['b','Наливай. То есть спрашивай.']],
  follow:[['О, блять, тут я сразу ливну.'],['Медленнее, за мной дерево идёт.'],['Далеко ещё? А теперь?'],['Я держу кубок. Кубок держит меня.'],['Вас же двое было?'],['Этот куст я уже видел. Привет, куст.']], // (с) перша
  shout:[['Ну чисто бухаем.'],['Вот литрасик расслабляет с чипсиками.'],['АГА, НАЕБАТЬ МЕНЯ ХОТЕЛ!'],['Лимонад тоже не самый худший вариант будет.'],['Лучшие места хочу занять.'], // (с) ці п'ять
   ['Я не падаю, я ложусь.'],['Кто качает костёр?'],['Пенёк, ты меня уважаешь?'],['Ещё по одной, и я трезвый.'],['Собака, скажи им, что я нормальный.']]}};
