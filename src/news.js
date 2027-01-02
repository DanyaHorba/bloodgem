// Усі версії гри від першого дня, найновіша зверху. Вікно й рядок у меню малює version.js.
// Видима зміна = новий блок НА САМОМУ ВЕРХУ списку, без номера й дати: {"l":[["українською","in English"]]},
// "l" потрапляє в «Недавні». Велика зміна (новий акт, нова система) має ще й "g":[["коротко","in short"]], це список «Глобальні».
// Номер і час ставить tools/build.py, старих блоків не чіпати. Писати словами гравця, без спойлерів фіналу. Далі чистий JSON.
const NEWS=[
{"n":191,"t":"2027-01-02T08:34:46Z","l":[]},
{"n":190,"t":"2027-01-02T08:34:09Z","l":[
 ["Лісник б'ється по-новому: три удари сокирою, і третій застрягає в землі. Ось тоді його й бий", "The Forester fights in a new way: three axe blows, and the third sticks in the ground. That is your moment to strike"],
 ["Він кидає сокиру через усю арену, і вона вертається назад. У другій половині бою біжить рогами вперед: стань перед каменем, і він застрягне", "He throws his axe across the arena and it flies back. In the second half he charges horns first: stand in front of a stone and he gets stuck"],
 ["Костоправ зшиває арену нитками, і вони ріжуть. Крізь натягнуту нитку можна перекотитися", "The Bonesetter stitches the arena with threads that cut. You can roll through a tight thread"],
 ["Коли Костоправ слабшає, у нього відпадають руки й повзуть до тебе самі", "When the Bonesetter weakens, his arms fall off and crawl towards you"],
 ["Після великого удару бос на мить відкритий, жовте коло під ним: шкода в півтора раза більша", "After a big blow a boss is open for a moment, with a yellow circle under him: you deal half as much again"]]},
{"n":189,"t":"2027-01-01T08:27:23Z","l":[
 ["Вороги падають по-справжньому: когось удар кидає на спину, хтось осідає на коліна й валиться долілиць, а зброя випадає з рук", "Enemies now fall for real: some are thrown onto their backs, some sink to their knees and topple face down, and weapons drop from their hands"],
 ["Лицарі в латах, крижані й дзеркальні, багряні ангели й вартові кореня теж падають і лежать, а не стискаються в клубок", "Armoured knights, ice and mirror ones, crimson angels and root wardens also fall and lie there instead of curling into a ball"],
 ["Глиняний вартовий валиться, як статуя, і розколюється", "The clay guard topples like a statue and breaks apart"],
 ["Після оновлення гра сама раз показує вікно «Що нового»", "After an update the game itself shows a “What’s new” window once"]]},
{"n":188,"t":"2026-12-31T14:05:31Z","l":[
 ["Сніг тепер падає всюди: у головному меню, у кожному таборі, на кожній дорозі й на аренах босів, а під дахом і під землею ледь-ледь", "Snow now falls everywhere: in the main menu, in every camp, on every road and in the boss arenas, and just a little indoors and underground"],
 ["Сніг, іскри феєрверка й сніжки могли не показуватися на повній графіці. Тепер їх видно", "Snow, firework sparks and snowballs could stay invisible at full graphics. Now you can see them"],
 ["Новорічне свято триває до кінця 1 січня. Квест і подарунок під ялинкою теж", "The New Year holiday lasts until the end of January 1. So do the quest and the gift under the fir tree"]]},
{"n":187,"t":"2026-12-31T13:08:46Z","l":[]},
{"n":186,"t":"2026-12-31T13:04:25Z","l":[
 ["На початку гри герой устає в лісі як жива людина: приходить до тями, спирається на руки, озирається й аж тоді підводиться", "At the start of the game the hero gets up in the forest like a real person: comes to, props up on both arms, looks around and only then rises"],
 ["Коли герой гине, у нього підгинаються коліна або його відкидає на спину, а зброя й щит падають поруч", "When the hero dies, their knees give way or they are thrown onto their back, and the weapon and shield drop beside them"],
 ["Після смерті герой підводиться біля багаття, а не просто стоїть там", "After death the hero gets up by the campfire instead of just standing there"],
 ["Сєва падає й устає по-справжньому: хитається, осідає на коліна й валиться на бік", "Sieva falls and gets up for real: sways, sinks to the knees and topples over on one side"]]},
{"n":185,"t":"2026-12-31T12:40:50Z","l":[]},
{"n":184,"t":"2026-12-31T12:38:45Z","l":[
 ["У польоті крізь портал видно всього героя, коли він висить на брилі, і того, хто тримається за нього", "While flying through the portal you can see the whole hero hanging from the slab, and the one holding on to him"]]},
{"n":183,"t":"2026-12-31T12:34:35Z","l":[
 ["Люди підводяться по-справжньому: спершу на руки, тоді на коліно й на ноги. І герой після падіння, і Сєва, коли прокидається", "People get up for real: hands first, then a knee, then their feet. Both the hero after a fall and Sieva when he wakes"],
 ["Портал тягне, а герой упирається: ноги шкребуть землю, він хапається за край, висить і зривається", "The portal pulls and the hero fights it: feet drag on the ground, he grabs the rim, hangs on and slips"],
 ["У польоті крізь портал герой б'ється об брили, відлітає від них і чіпляється за край", "While flying through the portal the hero hits slabs of rock, bounces off them and grabs their edge"],
 ["У фіналі всі падають по одному: кожен до останнього тримається за свій край", "In the finale everyone falls one by one: each holds on to their edge until the very end"]]},
{"n":182,"t":"2026-12-31T12:04:55Z","g":[["новорічний квест і шапки друзів", "a New Year quest and hats for the friends"]],"l":[
 ["Новий рік запізнився! У таборі друзів є новорічний квест: чужий сніговик, мішок подарунків без підписів, бій сніжками й опівніч під ялинкою. Нагорода легендарна, і її вид обираєш ти. Почни з Данила, коли Сєва й кубок уже вдома", "New Year is running late! There is a New Year quest in the friends' camp: a strange snowman, a sack of presents with no name tags, a snowball fight and midnight by the fir tree. The reward is legendary, and you choose its kind. Start with Danylo once Sieva and the goblet are home"],
 ["Друзі в таборі вдягли новорічні шапки", "The friends in the camp have put on New Year hats"],
 ["Друг із бенгальським вогнем заговорив: перевірить, чи твоя зброя не підробка", "The friend with the sparkler talks now: he will check whether your weapon is a fake"]]},
{"n":181,"t":"2026-12-31T11:22:34Z","g":[["новорічний табір друзів", "the friends' camp at New Year"]],"l":[
 ["З Новим роком! У таборі друзів і в першому таборі падає сніг, хати в снігу, на них гірлянди, біля вогню стоїть велика ялинка", "Happy New Year! Snow falls in the friends' camp and in the first camp, the huts are covered with snow and garlands, and a big fir tree stands by the fire"],
 ["Під ялинкою в таборі друзів лежить подарунок: кожен герой може відкрити його раз за зиму", "A gift lies under the fir in the friends' camp: each hero can open it once a winter"],
 ["У таборі друзів новий друг із бенгальським вогнем, він запускає феєрверки", "A new friend with a sparkler has come to the friends' camp, and he launches fireworks"]]},
{"n":180,"t":"2026-12-30T11:21:32Z","l":[
 ["У розділі «Сказав Даня» ще 18 смішних розмов Дані з Claude, тепер їх 68", "18 more funny talks between Danya and Claude under “Danya said”, now 68 in all"]]},
{"n":179,"t":"2026-12-30T11:18:29Z","l":[
 ["У вікні «Доля» тепер чорне небо з білими зірками, без кольорового сяйва позаду. Зірки мерехтять м'яко, а вогники на лініях більше не стрибають, коли тягнеш древо", "The Fate window now has a black sky with white stars and no coloured glow behind. The stars twinkle softly, and the sparks on the lines no longer jump when you drag the tree"]]},
{"n":178,"t":"2026-12-30T09:01:17Z","g":[["нові завдання п’ятого акту", "new quests in act five"]],"l":[
 ["У п’ятому акті чотири нові завдання: живий ключ із власним характером, дзеркала, що запам’ятовують тебе, серця босів і битва за небо", "Four new quests in act five: a living key with a mind of its own, mirrors that remember you, the bosses’ hearts and a battle for the sky"],
 ["Рішення з попередніх актів тепер мають наслідки наприкінці походу", "Decisions from earlier acts now matter at the end of the journey"],
 ["Хто зараз посеред локації, догрює її зі старим завданням, нові почнуться з наступної", "If you are in the middle of a location, you finish it with the old quest, the new ones start with the next location"]]},
{"n":177,"t":"2026-12-30T08:41:21Z","g":[["нові завдання четвертого акту", "new quests in act four"]],"l":[
 ["Четвертий акт: три зовсім нові завдання. На дні моря котиш свою кулю, у місті дражниш око, а в могилі не вір навіть знайомому голосу.", "Act four: three entirely new quests. Roll a ball of your own across the seabed, tease the eye in the city, and in the tomb do not trust even a familiar voice."]]},
{"n":176,"t":"2026-12-30T08:27:05Z","g":[["нові завдання третього акту", "new quests in act three"]],"l":[
 ["Третій акт: три зовсім нові завдання. У болоті, у саду й на корінні тепер вирішуєш ти, і кожен вибір згадають далі.", "Act three: three entirely new quests. In the swamp, the garden and the city on the root the choices are yours, and each one is remembered later."],
 ["Врятовані люди з’являються в таборі друїдів і можуть заговорити.", "The people you save turn up in the druids’ camp and have something to say."]]},
{"n":175,"t":"2026-12-30T08:09:07Z","g":[["Нові завдання другого акту: корабель, дві ночі й холодні зали", "New quests in act two: a ship, two nights and the cold halls"]],"l":[
 ["Три завдання другого акту зроблено наново: служба на кораблі, ліс, у якому дві ночі, і палац, де вирішуєш ти", "The three quests of act two are made anew: service aboard a ship, a forest with two nights in it, and a palace where the choice is yours"],
 ["Боси другого акту пам'ятають, що ти зробив до бою", "The bosses of act two remember what you did before the fight"]]},
{"n":174,"t":"2026-12-30T07:50:29Z","g":[["Нові завдання першого акту: стеження, свідок і облога", "New quests in act one: a pursuit, a witness and a siege"]],"l":[
 ["Три завдання першого акту зроблено наново: тепер треба стежити, розпитувати, вирішувати й обороняти двір", "The three quests of act one are made anew: now you follow, question, decide and defend a courtyard"],
 ["У таборі троє нових людей", "Three new people live in the camp"],
 ["Хто вже посеред локації, догриває її зі старим завданням", "If you are in the middle of a location, you finish it with its old quest"]]},
{"n":173,"t":"2026-12-30T07:05:51Z","l":[
 ["Трьом босам четвертого акту теж повернуто перші портрети", "Three bosses of act four have their first portraits back too"]]},
{"n":172,"t":"2026-12-30T07:03:36Z","g":[["Десятий герой: Монах. Б'ється голими руками, а серія ударів дедалі довша та швидша", "The tenth hero: the Monk. He fights bare-handed, and his combo grows ever longer and faster"]],"l":[
 ["Новий герой Монах: 17 умінь, обмотки, вервиця, портрет і речі", "A new hero, the Monk: 17 skills, his own wraps, prayer beads, portrait and gear"],
 ["Сім нових самоцвітів Монаха й комплект «Мовчазна обітниця»", "Seven new Monk gems and the set “The Silent Vow”"]]},
{"n":171,"t":"2026-12-30T07:00:55Z","l":[
 ["Повернулися перші, старі портрети в розмовах: у людей всіх таборів, друзів, героїв і босів", "The first, old portraits are back in the talk window: people of every camp, the friends, the heroes and the bosses"]]},
{"n":170,"t":"2026-12-30T07:00:07Z","l":[
 ["Темна сцена в кінці гри тепер іде до підсумків", "The dark scene of the ending now comes before the results"],
 ["Світ у кінці гри ламається трохи тихіше", "The world breaks a little quieter in the ending"]]},
{"n":169,"t":"2026-12-30T06:45:43Z","l":[
 ["Рівні в першому акті ростуть повільніше, ближче до Diablo 2: до короля герой доходить десь на 15 рівні, а не на 17. Рівні старих героїв лишаються, як були", "Levels in act one now come more slowly, closer to Diablo 2: the hero reaches the king at about level 15, not 17. Old heroes keep the levels they have"]]},
{"n":168,"t":"2026-12-30T06:36:43Z","g":[["Дев'ятий герой: Алхімік. Кидає колби, а калюжі вогню, кислоти й льоду змішуються й вибухають", "The ninth hero: the Alchemist. He throws flasks, and puddles of fire, acid and ice mix and explode"]],"l":[
 ["Новий герой Алхімік: 17 умінь, своя праща, реторта, портрет і речі", "A new hero, the Alchemist: 17 skills, his own sling, retort, portrait and gear"],
 ["Сім нових самоцвітів Алхіміка й комплект «Останній рецепт»", "Seven new Alchemist gems and the set “The Last Recipe”"]]},
{"n":167,"t":"2026-12-30T01:54:35Z","g":[["Комплекти речей: у кожного героя свій, по чотири частини, і цілий міняє те, як герой б'ється", "Item sets: every hero has their own, four parts each, and a whole one changes the way the hero fights"]],"l":[
 ["Комплекти речей: вісім нових, по одному на героя. Дві й три частини трохи допомагають, а всі чотири дають особливу силу. Частини зрідка лишають боси з третього акту, у Кошмарі частіше, у Пеклі найчастіше", "Item sets: eight new ones, one for each hero. Two and three parts help a little, and all four give a special power. Bosses seldom leave the parts from the third act on, more often in Nightmare and most often in Hell"],
 ["Кнопка «Комплект» у сумці показує, які частини вже є, чого бракує і які бонуси діють", "The Set button in the bag shows which parts you have, what is missing and which bonuses are active"],
 ["Золотий камінь творення тепер ще й перековує частину комплекту під рівень місця, де ти зараз", "A golden stone of making now also reforges a part of a set to the level of the place you are in"]]},
{"n":166,"t":"2026-12-30T01:03:20Z","g":[["Кожен бос має власну появу і власну смерть", "Every boss has its own entrance and its own death"]],"l":[
 ["Кожен бос виходить на арену по-своєму: перед першим боєм коротка сцена з власними звуками. Її можна пропустити кнопкою, пробілом або джойстиком, а після смерті героя вона не повторюється", "Every boss enters the arena in its own way: a short scene with its own sounds before the first fight. Skip it with the button, Space or a gamepad; it does not replay after your hero dies"],
 ["І помирає кожен бос тепер по-своєму, а не просто падає. Здобич і відлік 15 секунд лишилися, як були", "Every boss now dies in its own way instead of just falling. Loot and the 15 second countdown work as before"]]},
{"n":165,"t":"2026-12-30T00:12:54Z","g":[["Повний реліз: Vesperith 1.0. Гра вийшла з раннього доступу", "Full release: Vesperith 1.0. The game has left early access"]],"l":[
 ["Повний реліз: Vesperith 1.0. Гра вийшла з раннього доступу", "Full release: Vesperith 1.0. The game has left early access"]]},
{"n":164,"t":"2026-12-30T00:06:27Z","l":[
 ["Журнал завдань уміщується на невисокому екрані: довгий список гортається, а кнопка лишається на місці", "The quest journal fits a low screen: a long list scrolls and the button stays in place"]]},
{"n":163,"t":"2026-12-30T00:00:04Z","l":[
 ["Боси третього й четвертого актів більше не завмирають посеред довгих ударів: погляд, промені, скам’яніння й тяга пащі тепер справжні, тож ховайся за колону, біжи разом із променями й відвертайся", "Act three and four bosses no longer freeze in the middle of their long attacks: the gaze, the beams, the stone stare and the pulling maw are real now, so hide behind a pillar, run along with the beams and look away"],
 ["Коли двоє говорять поруч, їхні слова більше не лягають одне на одне", "When two people speak side by side, their words no longer overlap"]]},
{"n":162,"t":"2026-12-29T23:26:37Z","l":[
 ["Тронна зала п’ятого акту йде рівніше, а вогні більше не висять над проваллям", "The act five throne hall runs smoother, and flames no longer hang over the chasm"]]},
{"n":161,"t":"2026-12-29T23:21:29Z","g":[["Намальовані портрети всіх, з ким говориш", "Painted portraits of everyone you talk to"]],"l":[
 ["Усі портрети в розмовах намальовано заново: люди в кожному таборі, друзі й герої. У кожного своє лице, вік і вдача, і всі тепер одного масштабу", "Every portrait in the talks is painted anew: the people of every camp, the friends and the heroes. Each has a face, an age and a temper of their own, and all are now drawn to the same scale"],
 ["Стара Мотря, лісник Тур і мала Квітка мають власні портрети", "Old Motrya, Tur the forester and little Kvitka have portraits of their own"]]},
{"n":160,"t":"2026-12-29T23:20:40Z","l":[
 ["Тронна зала п’ятого акту: сцену із сувоєм зроблено заново, з новим троном, старим пергаментом і знаками", "Act five throne hall: the scroll scene is remade, with a new throne, an old parchment and its signs"],
 ["Земля в кінці гри тріскається по-справжньому: плити ламаються, падають, летить каміння й пил, і все це чути", "The ground at the end of the game breaks for real: slabs crack and fall, stones and dust fly, and you can hear it"],
 ["У фіналі всі падають по-справжньому", "In the ending everyone truly falls"]]},
{"n":159,"t":"2026-12-29T23:11:01Z","l":[]},
{"n":158,"t":"2026-12-29T23:08:30Z","l":[
 ["Фінальний бій: каміння й кістки більше не висять у повітрі біля краю арени", "The final fight: stones and bones no longer hang in the air at the edge of the arena"]]},
{"n":157,"t":"2026-12-29T23:03:57Z","l":[
 ["Фінальний бій: у головну мить камера сама підходить ближче", "The final fight: at the key moment the camera moves closer by itself"]]},
{"n":156,"t":"2026-12-29T23:00:30Z","g":[["Фінальний бій перероблено: нові фази й власна музика", "The final fight is remade: new phases and its own music"]],"l":[
 ["Фінальний бій тепер має нові фази, нові напади й несподіванку", "The final fight now has new phases, new attacks and a surprise"],
 ["Останній бос має власну музику й голос, не схожі на інших босів", "The last boss has his own music and voice, unlike any other boss"]]},
{"n":155,"t":"2026-12-29T22:55:57Z","l":[
 ["Четвертий і п'ятий акти: стрілка завдання більше не перескакує між двома цілями й не водить туди-назад", "Acts four and five: the quest arrow no longer jumps between two goals and leads you back and forth"],
 ["Древо вмінь на малих екранах: назви внизу більше не обрізаються", "Skill tree on small screens: the names at the bottom are no longer cut off"]]},
{"n":154,"t":"2026-12-29T22:52:18Z","l":[
 ["Вікно «Доля» знову таке, як спочатку: старі картинки у вузлах і стара табличка «Твоя доля»", "The Fate window looks as it did at first: the old pictures in the nodes and the old Your fate panel"]]},
{"n":153,"t":"2026-12-29T22:44:30Z","l":[
 ["Остання сцена кінцівки тепер іде в самому кінці, після підсумків, і виглядає інакше", "The last scene of the ending now comes at the very end, after the results, and looks different"]]},
{"n":152,"t":"2026-12-29T22:07:52Z","l":[
 ["Підписи нових умінь у древі більше не ріжуться на малому екрані", "The names of the new skills in the tree are no longer cut off on a small screen"]]},
{"n":151,"t":"2026-12-29T22:02:55Z","g":[["16 нових умінь: по два кожному герою", "16 new skills: two for every hero"]],"l":[
 ["16 зовсім нових умінь, по два кожному герою: гак на ланцюзі, порохові стріли, призма, хижа квітка, двобій та інші. Вони стоять у древі осторонь, відкриваються на 6 і 12 рівнях", "16 entirely new skills, two for every hero: a chain hook, powder arrows, a prism, a devouring bloom, a duel and more. They stand apart in the tree and open at levels 6 and 12"],
 ["На 5 і 10 рівнях кожне нове вміння отримує ще одну властивість. У нових умінь є перезарядка, її видно на кнопці", "At levels 5 and 10 every new skill gains one more property. The new skills have a cooldown, shown on the button"],
 ["Героям зі старих збережень від 6 рівня дано 2 очки вмінь", "Heroes from old saves at level 6 and above are given 2 skill points"]]},
{"n":150,"t":"2026-12-29T21:34:50Z","l":[
 ["Ритуал повернувся в початкове сказання й розмови, і тепер ясно, хто його проводить і чому ти вижив", "The ritual is back in the opening tale and the talks, and it is now clear who performs it and why you survived"]]},
{"n":149,"t":"2026-12-29T20:49:48Z","l":[
 ["25 ворогів намальовано заново в дусі Diablo 2, серед них Мохлак, Твань, Гаргуйля, Льодовик, Плюйка, Спорник, Піщаний черв, Плакальниця, Багряний ангел і троє босів четвертого акту", "25 enemies are redrawn in the spirit of Diablo 2, among them the mossy dead, the drowned, the gargoyle, the ice golem, the spitter, the spore man, the sand worm, the mourner, the crimson angel and the three bosses of act four"],
 ["Сила, здоров'я й удари ворогів не змінилися", "Enemy strength, health and attacks are unchanged"]]},
{"n":148,"t":"2026-12-29T20:09:27Z","l":[
 ["У древа долі знову космос позаду: зорі, туманності й сяйво, як було спочатку", "The fate tree has space behind it again: stars, nebulae and glow, as it was at first"],
 ["Іконки й кнопки вмінь знову такі, як були раніше", "Ability icons and buttons look the way they used to again"],
 ["Виправлено: особливі вузли долі мали однакові картинки, тепер кожен має свою", "Fixed: special fate nodes shared one picture, now each has its own"]]},
{"n":147,"t":"2026-12-29T19:59:01Z","l":[
 ["Одна зі сцен гри стала виразнішою", "One of the scenes in the game is more vivid now"]]},
{"n":146,"t":"2026-12-29T19:57:24Z","l":[
 ["Про ритуал більше не згадують і в розмовах: тебе просто не бере гниль", "The talks no longer mention the ritual either: the rot simply cannot take you"]]},
{"n":145,"t":"2026-12-29T19:52:23Z","l":[
 ["Початкове сказання коротше: з нього прибрано частину про ритуали", "The opening tale is shorter: the part about the rituals is gone"]]},
{"n":144,"t":"2026-12-29T19:30:09Z","l":[
 ["Близько 40 речей намальовано заново, щоб кожна картинка збігалася з назвою: плащі, шкірянки, мантії, рукавиці, чоботи, пояси, щити", "About 40 items are redrawn so that every picture matches its name: cloaks, jerkins, robes, gloves, boots, belts, shields"],
 ["Речі на землі видно чіткіше, а гнізда в сумці більше не затуляють саму річ", "Items on the ground are clearer, and sockets in the bag no longer cover the item"]]},
{"n":143,"t":"2026-12-29T19:23:58Z","g":[["Акти з другого по п'ятий намальовано заново в дусі Diablo 2", "Acts two to five are redrawn in the spirit of Diablo 2"]],"l":[
 ["Крига, болото, пустеля й багряний замок мають нову землю, стіни, дерева й дрібниці: темніші, спокійніші, з камінням і травою, що схожі на справжні", "The ice, the swamp, the desert and the crimson castle have new ground, walls, trees and details: darker and calmer, with stone and grass that look real"],
 ["На аренах босів земля більше не рябить, тож удари й ворогів видно краще", "The ground of the boss arenas is no longer noisy, so blows and enemies are easier to see"]]},
{"n":142,"t":"2026-12-29T18:06:17Z","l":[
 ["На невисоких екранах сумка й уміння знову вміщуються в рамку, а на телефоні видно вільні очки вмінь", "On low screens the bag and the skills fit their frame again, and on phones the free skill points are visible"],
 ["Карта світу: назви більше не лягають одна на одну", "World map: names no longer overlap"]]},
{"n":141,"t":"2026-12-29T17:55:54Z","l":[
 ["Герой більше не застрягає краєм у стіні після поштовху чи ривка: раніше звідти виводив лише перекат", "The hero no longer gets stuck at the edge of a wall after a push or a dash: before, only a roll could free them"]]},
{"n":140,"t":"2026-12-29T17:26:15Z","l":[
 ["Нова земля під час бігу знову малюється окремо від бою: менше пригальмовувань, коли заходиш у нові місця", "New ground is drawn apart from the fight again while you run: fewer hitches when you enter new places"]]},
{"n":139,"t":"2026-12-29T17:13:21Z","l":[
 ["Куб: рідкісна річ із двома рунами більше не плутається із золотим каменем творення", "Cube: a rare item with two runes is no longer mixed up with the golden stone of making"],
 ["Ще одне місце, де після перезапуску гри герой міг застрягти, виправлено", "One more spot where the hero could get stuck after restarting the game is fixed"]]},
{"n":138,"t":"2026-12-29T17:08:52Z","l":[
 ["У меню вирівняно відстані між написами: FULL RELEASE стоїть одразу під назвою, а на телефоні весь нижній ряд кнопок видно.", "Spacing in the menu is evened out: FULL RELEASE sits right under the title, and on phones the whole bottom row of buttons is visible."]]},
{"n":137,"t":"2026-12-29T16:59:34Z","l":[
 ["У меню знову той самий червоний напис Vesperith у вогні, що був раніше, лише трохи кращий: літери наче викувані, а полум'я живіше.", "The menu has its earlier red burning Vesperith title back, only a little better: the letters look forged and the flames are livelier."]]},
{"n":136,"t":"2026-12-29T16:57:08Z","l":[
 ["У вікні посилення видно, де лежить кожен самоцвіт: у якому гнізді кільця чи в запасі", "The strengthening window shows where each gem is: in which socket of the ring or in reserve"]]},
{"n":135,"t":"2026-12-29T16:29:50Z","g":[["Перший акт і обидва табори намальовано заново в дусі Diablo 2", "Act one and both camps are redrawn in the spirit of Diablo 2"]],"l":[
 ["Мертвий ліс, катакомби, цитадель і табори мають нову землю, стіни, дерева й будинки: справжній камінь, дошки, солома й тканина", "The dead forest, catacombs, citadel and camps have new ground, walls, trees and houses: real stone, planks, thatch and cloth"],
 ["У таборах утоптані стежки замість латок ґрунту, а темрява довкола вогнів глибша", "The camps have trodden paths instead of patches of dirt, and the dark around the fires is deeper"]]},
{"n":134,"t":"2026-12-29T15:57:05Z","g":[["Новий вигляд у дусі Diablo 2: сумка, речі, вікна", "New look in the spirit of Diablo 2: bag, items, windows"]],"l":[
 ["Усі речі, зброя, обладунки, камені й руни намальовано заново: важкий метал, різьблене срібло, справжні самоцвіти", "Every item, weapon, armour, gem and rune is redrawn: heavy metal, carved silver, real gems"],
 ["Нові рами вікон із тесаного каменю, кулі здоров’я й мани, фляги та всі іконки вмінь", "New window frames of hewn stone, health and mana orbs, flasks and every skill icon"]]},
{"n":133,"t":"2026-12-29T15:50:44Z","l":[
 ["Повернулося старе головне меню, таке, як було до версії 131.", "The old main menu is back, just as it was before version 131."],
 ["Напис Vesperith у ньому новий і живий: розпечений камінь, жар ходить тріщинами, часом спалахує й сипле іскрами. Під ним FULL RELEASE.", "The Vesperith title in it is new and alive: glowing stone, heat running through the cracks, now and then a flare with sparks. FULL RELEASE stands under it."]]},
{"n":132,"t":"2026-12-29T15:40:44Z","l":[
 ["У головному меню під назвою тепер стоїть FULL RELEASE.", "The main menu now says FULL RELEASE under the title."]]},
{"n":131,"t":"2026-12-29T15:36:13Z","g":[["Нове головне меню: палаюче поле, замок у вогні й новий кований напис Vesperith", "New main menu: a burning field, a castle on fire and a new forged Vesperith title"]],"l":[
 ["Головне меню намальовано заново: поле в лаві, замок у вогні, меч у черепах, а слова горять без кнопок-плит. Напис Vesperith новий, викуваний із заліза, і літера T у ньому меч.", "The main menu is drawn anew: a field of lava, a castle on fire, a sword among skulls, and the words burn without stone buttons. The Vesperith title is new, forged of iron, and its letter T is a sword."],
 ["У того, хто пройшов гру, краєвид у меню інший, теж новий.", "Those who finished the game get a different view in the menu, also new."]]},
{"n":130,"t":"2026-12-29T15:15:36Z","l":[
 ["Удари босів по всій арені й купи спалахів більше не гальмують гру", "Boss attacks across the whole arena and piles of flashes no longer slow the game down"]]},
{"n":129,"t":"2026-12-29T14:50:24Z","g":[["Уміння всіх восьми героїв зрівняно за силою", "Abilities of all eight heroes brought level in power"]],"l":[
 ["Уміння всіх героїв збалансовано: жодне більше не б’є в кілька разів дужче за решту. Метеор і Розряди чаклунки, Смерчі друїда, Вибух трупа некроманта й клинки асасинки стали слабшими.", "Abilities of all heroes are balanced: none hits several times harder than the rest any more. The Enchantress's Meteor and Sparks, the Druid's Twisters, the Necromancer's Corpse Blast and the Assassin's blades are weaker."],
 ["Слабкі вміння стали сильнішими: крики й стрибки варвара, спис блискавки та злива списів копійниці, злива стріл лучниці, небесна кара храмовника, холод чаклунки.", "Weak abilities are stronger: the Barbarian's shouts and leap, the Spearmaiden's Lightning Spear and Rain of Spears, the Huntress's Rain of Arrows, the Templar's Heavenly Judgement, the Enchantress's cold."],
 ["Скелети, вовки, ведмідь, пастки й помічниці б’ють помітно сильніше й зачіпають кількох ворогів, тож за них тепер можна грати всерйоз.", "Skeletons, wolves, the bear, traps and companions hit noticeably harder and reach several enemies, so you can now truly build around them."]]},
{"n":128,"t":"2026-12-29T14:47:24Z","l":[
 ["Гра стала легшою: великі табори, бої з натовпом і боси малюються швидше, картинка та сама", "The game runs lighter: big camps, crowd fights and bosses draw faster, the picture is the same"]]},
{"n":127,"t":"2026-12-29T14:09:16Z","g":[["Великий табір вигнанців", "The big Camp of the Exiled"]],"l":[
 ["Табір вигнанців теж виріс учетверо: ринок із ятками, плац, суха річка з мостами, хати, вітряк серед жита, каплиця й люди, що ходять своїми справами", "The Camp of the Exiled is four times bigger too: a market with stalls, a training yard, a dry river with bridges, cottages, a windmill in the rye, a chapel and people going about their business"]]},
{"n":126,"t":"2026-12-29T14:05:42Z","l":[
 ["Незвичайні речі тепер трапляються трохи рідше за звичайні: раніше завдання давали їх забагато.", "Uncommon items now turn up slightly less often than common ones: quests used to give too many of them."]]},
{"n":125,"t":"2026-12-29T13:49:38Z","g":[["Чотири рівні речей і камені творення, що піднімають річ на рівень вище", "Four levels of items and stones of making that raise an item one level"]],"l":[
 ["Речі тепер чотирьох рівнів: звичайні, незвичайні, рідкісні й легендарні. Рідкісна випадає з босів або зовсім зрідка з ворогів, легендарна дуже рідко, зате кожна справді сильна.", "Items now come in four levels: common, uncommon, rare and legendary. Rare ones drop from bosses or very seldom from enemies, legendary ones hardly ever, and each is truly strong."],
 ["Камені творення: синій, золотий і вогняний піднімають річ на один рівень, і все, що в ній було, залишається.", "Stones of making: the blue, golden and fiery ones raise an item one level, and it keeps everything it had."],
 ["Рідкісну й легендарну річ видно одразу, щойно вона впала: стовп світла, звук і значок на мапі.", "You notice a rare or legendary item the moment it drops: a pillar of light, a sound and a mark on the map."],
 ["Усе, що вже є у твоїх героїв, лишилося таким самим.", "Everything your heroes already have stays exactly as it was."]]},
{"n":124,"t":"2026-12-29T13:43:17Z","g":[["Великий табір друзів", "The big friends’ camp"]],"l":[
 ["Табір друзів виріс учетверо: ставок із риболовлею, шинок зі сценою, майстерня Данила, вежа з підзорною трубою, лазня, силомір, город і кури", "The friends’ camp is four times bigger: a pond to fish in, a tavern with a stage, Danylo’s workshop, a tower with a spyglass, a bathhouse, a strength tester, a garden and hens"]]},
{"n":123,"t":"2026-12-29T13:20:52Z","l":[]},
{"n":122,"t":"2026-12-29T13:18:25Z","l":[
 ["У таборі друзів є нові дрібниці", "There are a few new small things in the friends’ camp"]]},
{"n":121,"t":"2026-12-29T13:13:58Z","l":[]},
{"n":120,"t":"2026-12-29T13:10:44Z","l":[
 ["Кінець гри й табори теж ідуть плавніше.", "The ending and the camps run smoother too."]]},
{"n":119,"t":"2026-12-29T13:05:42Z","l":[
 ["Гра знову йде плавніше: попередня версія сильно лагала, найбільше на телефоні.", "The game runs smoother again: the previous version lagged badly, most of all on phones."]]},
{"n":118,"t":"2026-12-29T12:38:40Z","l":[
 ["Дрібні зміни й виправлення в різних місцях гри", "Small changes and fixes in various places of the game"],
 ["Кінець гри став трохи іншим", "The ending of the game is a little different now"]]},
{"n":117,"t":"2026-12-29T11:35:31Z","l":[
 ["Телефон: третій, четвертий і п'ятий акти більше не мають так лагати, гра займає набагато менше пам'яті.", "Phone: acts three, four and five should no longer lag so badly, the game takes far less memory."],
 ["Останній бос більше не лишається без малюнка, якщо гра завантажилась дуже швидко.", "The last boss no longer loses its look when the game loads very fast."]]},
{"n":116,"t":"2026-12-28T14:46:51Z","l":[
 ["Нагороди, що діють назавжди, показує маленька плашка збоку, а не вікно посеред екрана", "Permanent rewards now show on a small plate at the side instead of a window in the middle of the screen"]]},
{"n":115,"t":"2026-12-28T12:15:57Z","l":[
 ["Вихід у меню посеред бою більше не переносить удари старого бою на іншого героя", "Leaving to the menu mid-fight no longer carries that fight's delayed hits over to another hero"]]},
{"n":114,"t":"2026-12-28T11:57:41Z","l":[
 ["П'ятий акт, небо: якщо вийти з гри одразу після третьої битви ангелів, арка до боса все одно відчиниться", "Act five, the sky: the arch to the boss now opens even if you quit right after the third angel battle"],
 ["Питання «Хто я?»: перезапуск гри посеред останніх питань більше не лишає героя в білому полі назавжди", "The \"Who am I?\" question: restarting during the final questions no longer traps the hero in the white field"],
 ["Невисоке вікно й ноутбук: усі кнопки головного меню вміщаються на екрані", "Short windows and laptops: every main menu button now fits on the screen"],
 ["Після перезапуску на дорозі напис каже, де ти й куди йти, а не «Тут безпечно»", "After a restart on the road the caption tells where you are and where to go instead of \"You are safe here\""],
 ["Дар друїдів показує справжню нагороду: 2 очки вмінь", "The druids' gift shows the real reward: 2 skill points"]]},
{"n":113,"t":"2026-12-28T11:21:11Z","l":[
 ["Портал на дорогах з другого до п'ятого акту більше не викидає героя за край світу, у темряву", "The portal no longer throws the hero off the edge of the world on the roads of acts two to five"],
 ["Портал у безодні духа більше не ламає гру в пізніх актах", "Using the portal in the spirit's abyss no longer breaks the game in the later acts"],
 ["Випадкове друге натискання одразу після переходу не кидає героя назад", "An accidental second press right after travelling no longer sends the hero back"]]},
{"n":112,"t":"2026-12-28T11:03:19Z","l":[
 ["Телефон: портал більше не кидає туди й одразу назад.", "Phone: the portal no longer throws you there and straight back."]]},
{"n":111,"t":"2026-12-28T09:51:22Z","l":[]},
{"n":110,"t":"2026-12-28T09:49:20Z","l":[]},
{"n":109,"t":"2026-12-28T09:47:52Z","l":[
 ["Останній бос у бою тепер такий самий, як у кат-сценах: корона, роги, темрява в шоломі, кристали на плечах і подертий плащ", "The last boss in the fight now looks as he does in the cutscenes: crown, antlers, darkness inside the helmet, crystals on the shoulders and a torn cloak"],
 ["Нові слова в розмові перед боєм із ним", "New words in the talk before the fight with him"]]},
{"n":108,"t":"2026-12-28T09:45:57Z","l":[
 ["Напис у самому кінці гри намальовано заново: інші літери, інша анімація і свій звук", "The title at the very end of the game is drawn anew: other letters, another animation and its own sound"]]},
{"n":107,"t":"2026-12-28T09:30:41Z","l":[
 ["Весперіт однаковий у всіх кат-сценах: корона, роги й темрява замість обличчя", "Vesperith looks the same in every cutscene: a crown, antlers and darkness instead of a face"]]},
{"n":106,"t":"2026-12-28T00:26:09Z","l":[
 ["Чотири картини наприкінці гри намальовано наново, і вони рухаються", "The four pictures at the end of the game are redrawn and they move"],
 ["Вогонь у кат-сценах теплий і живий, вікна хат більше не білі", "Fire in the cutscenes is warm and alive, hut windows are no longer white"]]},
{"n":105,"t":"2026-12-28T00:13:40Z","l":[
 ["Кат-сцени четвертого акту намальовано наново, і вони рухаються: чорне сонце розплющує око, у ребрах велета горить вогонь, вітер здіймає пов'язки", "The act four cutscenes are redrawn and they move: the black sun opens its eye, a fire burns in the giant's ribs, wind lifts the bandages"]]},
{"n":104,"t":"2026-12-27T23:57:27Z","l":[
 ["Кат-сцени третього акту намальовано наново, і вони рухаються: зарості змикаються, квіти проростають крізь руку, крізь червоний ліс лягає крижана дорога", "The act three cutscenes are redrawn and they move: the thicket closes in, flowers sprout from the hand, an icy road cuts through the red forest"]]},
{"n":103,"t":"2026-12-27T23:20:13Z","l":[
 ["Кат-сцени другого акту намальовано наново, і вони рухаються: корабель пливе, дзвін гойдається, сніг і туман ідуть", "The act two cutscenes are redrawn and they move: the ship sails, the bell swings, snow and fog drift"],
 ["У сцені ритуалу прибрано білий квадрат на пагорбі", "The white square on the hill in the ritual scene is gone"]]},
{"n":102,"t":"2026-12-27T22:59:40Z","l":[
 ["Останнього боса краще видно: тіло світліше, іскри від пробудження більше не зависають у розмові", "The last boss is easier to see: a lighter body, and the sparks from his waking no longer hang still during the talk"]]},
{"n":101,"t":"2026-12-27T22:57:27Z","l":[
 ["Бог у початкових сценах тепер такий, як у грі: роги, корона, шипи на плечах, очі в темряві", "The god in the opening now looks as he does in the game: antlers, crown, spikes on the shoulders, eyes in the dark"],
 ["Ритуали слуг лише гноять світ: сцену й слова виправлено", "The rituals only rot the world: the scene and the words are corrected"]]},
{"n":100,"t":"2026-12-27T22:54:03Z","g":[["Останній бос став велетнем із перших сцен гри", "The last boss became the giant from the opening scenes"]],"l":[
 ["Останній бос тепер такий самий, як у початкових сценах: величезний, із рогами, шипами на плечах і очима, що світяться", "The last boss now looks as he does in the opening scenes: huge, with horns, spikes on the shoulders and glowing eyes"],
 ["Перед боєм із ним герой спершу говорить. Розмову можна пропустити, а після смерті вона не повторюється", "Before the fight with him your hero talks first. The talk can be skipped, and it does not repeat after you die"]]},
{"n":99,"t":"2026-12-27T22:19:38Z","l":[
 ["Напис у самому кінці гри знову замерзає, як у першій версії, і має нові літери", "The title at the very end of the game freezes over again as it first did, and has new letters"]]},
{"n":98,"t":"2026-12-27T22:11:40Z","l":[
 ["Сцени першого акту перемальовано: лісник, катакомби, тронний зал і корона тепер живі; на телефоні слова менші, щоб картину було видно", "Act one scenes are drawn anew: the forester, the catacombs, the throne hall and the crown are alive now; on phones the words are smaller so the picture shows"]]},
{"n":97,"t":"2026-12-27T21:45:57Z","l":[
 ["Початок гри перемальовано заново: усі десять картин тепер живі, рухаються постаті, світло, туман і камера", "The opening is drawn anew: all ten pictures are alive now, with moving figures, light, fog and camera"]]},
{"n":96,"t":"2026-12-27T20:45:21Z","l":[
 ["Наприкінці гри з'явився екран підсумків: оцінка від D до S і статистика проходження", "The game now ends with a results screen: a rank from D to S and the statistics of your playthrough"],
 ["Гра рахує загибелі, босів, ухилення в останню мить і найсильніший удар", "The game now counts deaths, bosses, last-moment dodges and the strongest hit"]]},
{"n":95,"t":"2026-12-27T20:39:37Z","l":[]},
{"n":94,"t":"2026-12-27T20:37:20Z","l":[
 ["Кінець гри йде плавніше", "The end of the game runs more smoothly"]]},
{"n":93,"t":"2026-12-27T20:34:52Z","l":[
 ["Після смерті на босі встаєш одразу на вході в його арену, бій ще не почато. Можна й вийти назад до брами", "After dying to a boss you rise right at the entrance of its arena, before the fight. You can also leave, back to the gate"]]},
{"n":92,"t":"2026-12-27T20:34:05Z","l":[
 ["Кінець гри перероблено: довкола порожнеча, усе падає, а не зникає, і новий вигляд здалеку", "The end of the game is reworked: emptiness all around, everything falls instead of vanishing, and a new distant view"]]},
{"n":91,"t":"2026-12-27T20:27:09Z","l":[
 ["Остання сцена гри оновлена: інший погляд і новий напис з анімацією", "The last scene of the game is updated: a new view and a new animated title"]]},
{"n":90,"t":"2026-12-27T20:12:27Z","g":[["Самоцвіти Відчаю тепер можна посилювати", "Gems of Despair can now be strengthened"]],"l":[
 ["Після боса дух дає вибір: посилити свій самоцвіт прямо в кільці або взяти новий", "After a boss the spirit lets you choose: strengthen your gem right in the ring or take a new one"],
 ["Усі самоцвіти Відчаю намальовано заново: з кожним із п’яти ступенів грубий уламок стає чистим ограненим каменем", "All Gems of Despair are redrawn: with each of the five grades a rough shard becomes a clean cut stone"]]},
{"n":89,"t":"2026-12-27T20:07:19Z","l":[
 ["Нова міні-карта: рухається разом із героєм кожного кадру, а не ривками п’ять разів на секунду", "A new minimap: it moves with the hero every frame instead of jumping five times a second"],
 ["Міні-карта без рамки: світлі контури стін, свій колір у кожному акті, нові значки, а відкрита земля проявляється хвилею", "The minimap has no frame: glowing wall outlines, its own color in every act, new icons, and new ground is revealed in a wave"],
 ["Великі мапи на Tab і M намальовано так само", "The large maps on Tab and M are drawn the same way"]]},
{"n":88,"t":"2026-12-27T19:49:47Z","l":[
 ["Хто пройшов гру до кінця, бачить у головному меню інший краєвид", "Anyone who has finished the game sees a different view in the main menu"],
 ["У самому кінці гри є ще одна сцена", "There is one more scene at the very end of the game"]]},
{"n":87,"t":"2026-12-27T19:35:27Z","l":[]},
{"n":86,"t":"2026-12-27T19:30:47Z","l":[
 ["Кінцівка йде плавніше на слабких комп’ютерах: гра більше не перемальовує всю землю, коли змінюється лише шматок", "The ending runs smoother on weak computers: the game no longer redraws all the ground when only a piece of it changes"]]},
{"n":85,"t":"2026-12-27T19:22:31Z","l":[
 ["Здібність на F тепер беззвучна: і сам удар, і все, що після нього", "The F ability is now silent: the strike itself and everything after it"]]},
{"n":84,"t":"2026-12-27T12:43:17Z","l":[
 ["Здобич із боса треба підібрати самому за 15 секунд, решта пропадає", "You have 15 seconds to pick up boss loot yourself, the rest is lost"],
 ["Переходи між місцями стали м’якими, а під час стрибка в портал екран чистий", "Moving between places is smooth now, and the screen is clear during a portal jump"],
 ["Кінець гри став довшим, і тепер його ніщо не обриває", "The ending is longer, and nothing cuts it short anymore"]]},
{"n":83,"t":"2026-12-27T12:19:48Z","l":[
 ["Після смерті боса йде відлік 15 секунд, щоб забрати здобич, а тоді починається сцена", "After a boss dies you get 15 seconds to take the loot, then the scene begins"],
 ["Смуга боса стає тонкою і прозорою, коли закриває його", "The boss bar turns thin and see-through when it covers him"]]},
{"n":82,"t":"2026-12-27T12:14:04Z","l":[]},
{"n":81,"t":"2026-12-27T12:11:18Z","l":[
 ["На телефоні кнопки більше не закривають останню сцену", "On a phone the buttons no longer cover the last scene"]]},
{"n":80,"t":"2026-12-27T12:08:19Z","l":[
 ["Новий кінець гри, а картини тепер у самому кінці", "The game has a new ending, and the pictures now come at the very end"]]},
{"n":79,"t":"2026-12-27T12:02:20Z","l":[
 ["Речі з босів більше не зникають: лежать, доки їх підбереш, а забуте саме йде в сумку або скриню", "Boss loot no longer vanishes: it stays until you pick it up, and anything left behind goes to your bag or stash"],
 ["Бій з останнім босом: герой знову близько середини екрана", "Last boss fight: your hero is near the middle of the screen again"]]},
{"n":78,"t":"2026-12-27T11:49:32Z","l":[]},
{"n":77,"t":"2026-12-27T11:39:21Z","l":[]},
{"n":76,"t":"2026-12-27T11:35:21Z","l":[
 ["У фіналі з’явилися нові картини", "The ending has new pictures"]]},
{"n":75,"t":"2026-12-27T10:32:20Z","l":[
 ["Телефон, приціл «квадратик»: він стоїть на місці, коли герой ходить. Просто натиснеш кнопку, і герой б’є найближчого ворога.", "Phone, square aim: the square stays in place while the hero walks. Just press a button and the hero strikes the nearest enemy."]]},
{"n":74,"t":"2026-12-27T10:23:43Z","l":[
 ["Телефон: повернувся квадратик, він показує, куди піде удар. Жовтої стрілки більше немає.", "Phone: the little square is back and shows where the strike will go. The yellow arrow is gone."],
 ["Телефон: у паузі два приціли на вибір, «авто» і «квадратик», і чутливість від 1 до 9.", "Phone: the pause menu offers two aims, auto and square, and a sensitivity from 1 to 9."]]},
{"n":73,"t":"2026-12-27T10:13Z","l":[
 ["У головному меню й у паузі видно версію гри й коли її оновлено. За дотиком є недавні й глобальні зміни.", "The main menu and the pause menu show the game version and when it was updated. Press it for recent and major changes."],
 ["Гра сама каже, коли на сайті є новіша версія, і вміє оновитися.", "The game tells you when a newer version is out, and it can update itself."]]},
{"n":72,"t":"2026-12-27T10:02Z","l":[
 ["Телефон: у ручному прицілі гра зовсім не цілить за тебе.", "Phone: with manual aim the game does not aim for you at all."]]},
{"n":71,"t":"2026-12-27T09:58Z","l":[
 ["Телефон: кнопки спрацьовують із першого дотику.", "Phone: buttons work on the first touch."],
 ["Приціл на вибір: гра цілить сама або цілиш ти.", "Choose your aim: the game aims for you, or you aim yourself."],
 ["Кругла кнопка персня показує самоцвіт і чи готова сила.", "The round ring button shows the gem and whether its power is ready."]]},
{"n":70,"t":"2026-12-27T09:49Z","g":[["Новий фінал із новою музикою.", "A new ending with new music."]],"l":[
 ["Фінал зроблено наново, з новою музикою.", "The ending is made anew, with new music."]]},
{"n":69,"t":"2026-12-27T09:31Z","g":[["Гра на телефоні.", "The game on a phone."]],"l":[
 ["Гра на телефоні: стік, кнопки й вікна під палець, легша графіка, повний екран.", "The game on a phone: a stick, buttons and windows sized for a finger, lighter graphics, full screen."],
 ["Англійська мова більше не заважає грі запуститися.", "English no longer stops the game from starting."]]},
{"n":68,"t":"2026-12-26T21:53Z","l":[
 ["У «Легенді» тепер 50 розмов.", "The Legend now has 50 conversations."]]},
{"n":67,"t":"2026-12-26T21:35Z","l":[
 ["Числа над кулею мани, як над здоров’ям.", "Numbers above the mana globe, like the ones above health."]]},
{"n":66,"t":"2026-12-26T21:04Z","g":[["Вхід із хмари: твої герої на будь-якому пристрої.", "Cloud sign-in: your heroes on any device."]],"l":[
 ["Акаунт у хмарі: герої на будь-якому пристрої за ніком і паролем.", "A cloud account: your heroes on any device with a nickname and password."]]},
{"n":65,"t":"2026-12-26T21:02Z","g":[["Графіка для слабких комп’ютерів.", "Graphics for weak computers."]],"l":[
 ["Меню «Графіка» для слабких комп’ютерів: три рівні, лічильник FPS, межа 30 кадрів.", "A Graphics menu for weak computers: three levels, an FPS counter, a 30-frame limit."]]},
{"n":64,"t":"2026-12-26T20:12Z","l":[
 ["Курсор тепер наконечник списа.", "The cursor is now a spearhead."],
 ["У «Легенді» вже 30 розмов.", "The Legend now has 30 conversations."]]},
{"n":63,"t":"2026-12-26T20:01Z","l":[
 ["Курсор: маленька темна латна рука.", "The cursor: a small dark armoured hand."]]},
{"n":62,"t":"2026-12-26T19:37Z","g":[["Бої стали важчими.", "Fights became harder."]],"l":[
 ["Бої важчі: удари сильніші, боси б’ють частіше. Здоров’я ворогів те саме.", "Fights are harder: blows hit harder, bosses attack more often. Enemy health is the same."],
 ["Перед важким ударом на землі видно коло.", "A circle on the ground warns of a heavy blow."],
 ["Після смерті боса герой уже не гине, а портал не губиться.", "After a boss dies the hero no longer dies, and the portal does not get lost."]]},
{"n":61,"t":"2026-12-26T18:56Z","l":[
 ["Курсор тепер проста червона стрілка, на 20% менша.", "The cursor is now a simple red arrow, 20% smaller."]]},
{"n":60,"t":"2026-12-26T18:39Z","l":[
 ["Гра має власний курсор: латна рукавиця.", "The game has its own cursor: an armoured glove."]]},
{"n":59,"t":"2026-12-26T15:20Z","g":[["Теперішня назва: Vesperith.", "The present name: Vesperith."]],"l":[
 ["Нова назва: Vesperith.", "A new name: Vesperith."],
 ["Меню знову відкривається зі збереженням актів III-V.", "The menu opens again with saves from acts III-V."]]},
{"n":58,"t":"2026-12-26T13:42Z","l":[
 ["У «Легенді» цілі розмови Дані з Claude й рамка для власного фото, яке бачиш лише ти.", "The Legend has whole conversations between Danya and Claude, and a frame for your own photo that only you can see."]]},
{"n":57,"t":"2026-12-26T10:00Z","g":[["Самоцвіти Відчаю: 56 різних сил.", "Gems of Despair: 56 different powers."]],"l":[
 ["Самоцвіти Відчаю: камені з рунами й 56 різних сил, усі рівні між собою.", "Gems of Despair: stones with runes and 56 different powers, all evenly matched."]]},
{"n":56,"t":"2026-12-26T09:22Z","l":[
 ["Новий фінал гри.", "A new ending for the game."]]},
{"n":55,"t":"2026-12-25T22:33Z","l":[
 ["У «Легенді» тепер те, що Даня казав Claude, поки робив гру.", "The Legend now holds what Danya said to Claude while making the game."]]},
{"n":54,"t":"2026-12-25T19:24Z","l":[
 ["Велике вікно «Легенда про Даню» з чотирма розділами й живими сценами.", "A large \"Legend of Danya\" window with four sections and live scenes."]]},
{"n":53,"t":"2026-12-25T19:18Z","g":[["Перекат крізь ворогів.", "Rolling through enemies."]],"l":[
 ["Перекат крізь ворогів: три поспіль, далі вони повертаються по одному.", "Roll through enemies: three in a row, then they come back one at a time."]]},
{"n":52,"t":"2026-12-25T19:12Z","l":[
 ["«Хто я?» з’являється ще в першому акті, перстень Безіменного росте разом із героєм.", "\"Who am I?\" appears already in act one, and the Ring of the Nameless grows with the hero."]]},
{"n":51,"t":"2026-12-25T19:08Z","l":[
 ["Вигук Сєви над головою зникає, щойно починається розмова.", "The shout above Sieva’s head disappears as soon as the talk begins."]]},
{"n":50,"t":"2026-12-25T19:05Z","l":[
 ["Удар мишею більше не залипає після двох кнопок одразу.", "A mouse attack no longer sticks after two buttons at once."]]},
{"n":49,"t":"2026-12-25T18:59Z","g":[["Плавна гра без ривків і Сєва в актах II-V.", "Smooth play without stutter, and Sieva in acts II-V."]],"l":[
 ["Гра плавніша: без ривків, без тряски екрана й зупинок від ударів.", "The game is smoother: no stutter, no screen shake, no pauses on hits."],
 ["Сєва трапляється в актах II-V: дев’ять зустрічей із завданнями.", "Sieva turns up in acts II-V: nine meetings with quests."]]},
{"n":48,"t":"2026-12-25T17:44Z","l":[
 ["Портрети друзів намальовано наново.", "Portraits of the friends are redrawn."]]},
{"n":47,"t":"2026-12-25T17:37Z","l":[
 ["Друзям у таборі можна ставити питання, приблизно по десять кожному.", "You can ask the friends in the camp questions, about ten for each."],
 ["Сєва хитається, п’є, падає й хропе.", "Sieva sways, drinks, falls down and snores."]]},
{"n":46,"t":"2026-12-25T16:54Z","g":[["Нове підвищення рівня з каменю й пергаменту.", "A new level-up of stone and parchment."]],"l":[
 ["Нове підвищення рівня: кам’яна плита, пергаменти, воскові печатки.", "A new level-up: a stone slab, parchments, wax seals."],
 ["Древо вмінь тепер із каменю.", "The skill tree is now made of stone."]]},
{"n":45,"t":"2026-12-25T16:44Z","l":[
 ["Нагороди назавжди: по одній за завдання в кожному акті.", "Permanent rewards: one for a quest in every act."]]},
{"n":44,"t":"2026-12-25T16:43Z","l":[
 ["Друзі в таборі говорять справжніми фразами й не повторюються.", "Friends in the camp speak in real phrases and do not repeat themselves."],
 ["Сайт: нові краєвиди з гри, живий вогонь, герої біля вогнища.", "Website: new views from the game, live fire, heroes around it."]]},
{"n":43,"t":"2026-12-25T15:11Z","l":[
 ["Події різних актів тепер сходяться між собою, підказки дії показують G.", "Events in different acts now agree with each other, and action hints show G."]]},
{"n":42,"t":"2026-12-25T14:58Z","g":[["Гра джойстиком.", "Gamepad play."]],"l":[
 ["У всю гру можна грати джойстиком.", "The whole game can be played with a gamepad."],
 ["Вибір Лучниці більше не дає помилки.", "Choosing the Huntress no longer causes an error."]]},
{"n":41,"t":"2026-12-25T14:46Z","l":[
 ["Крізь ворогів не пройти, повз них не пробігти.", "You cannot walk through enemies or run past them."],
 ["Удари ворогів можуть ненадовго приголомшити, але не раз за разом.", "Enemy blows can briefly stun you, but not again and again."]]},
{"n":40,"t":"2026-12-25T14:18Z","g":[["Нова графіка: герої, вороги й земля в усіх актах.", "New graphics: heroes, enemies and ground in every act."]],"l":[
 ["Герої, люди й вороги намальовані детальніше.", "Heroes, people and enemies are drawn in more detail."],
 ["Нова земля в усіх актах, тіні від вогню, туман, сліди бою.", "New ground in every act, shadows from fire, fog, marks of battle."]]},
{"n":39,"t":"2026-12-25T13:54Z","l":[
 ["Історію героя виправлено: старі слова про предка прибрано.", "The hero’s story is corrected: old words about an ancestor are gone."]]},
{"n":38,"t":"2026-12-25T13:43Z","g":[["Табір друзів і камінь шляхів.", "The camp of friends and the Waystone."]],"l":[
 ["Табір друзів: Данило, Дмитро, Вова й Сєва, із завданням про кубок.", "The camp of friends: Danylo, Dmytro, Vova and Sieva, with a quest about a cup."],
 ["Камінь шляхів переносить між пройденими місцями.", "The Waystone takes you between places you have cleared."]]},
{"n":37,"t":"2026-12-25T13:32Z","l":[
 ["Прибрано зайві й застарілі репліки.", "Extra and outdated lines are gone."],
 ["Сайт: нова сторінка з історією гри.", "Website: a new page with the history of the game."]]},
{"n":36,"t":"2026-12-25T13:03Z","l":[
 ["Нові люди в таборах, м’які переходи землі, меню змінюється разом з актом.", "New people in camps, soft ground transitions, and a menu that changes with the act."],
 ["Виправлено прикликаних істот.", "Summoned creatures are fixed."]]},
{"n":35,"t":"2026-12-25T11:55Z","g":[["П’ятий акт: Blood Crown.", "Act five: Blood Crown."]],"l":[
 ["Відкрито п’ятий акт: Blood Crown.", "Act five is open: Blood Crown."]]},
{"n":34,"t":"2026-12-25T10:21Z","l":[
 ["У безодню духа можна зайти з таборів, питання до нього лише там.", "The spirit’s abyss can be entered from camps, and you ask your questions only there."]]},
{"n":33,"t":"2026-12-25T10:07Z","l":[
 ["Ведмеді друїда трохи сильніші.", "The druid’s bears are a little stronger."]]},
{"n":32,"t":"2026-12-25T10:01Z","l":[
 ["Рівні йдуть частіше, між актами прямий шлях, ліс живіший.", "Levels come more often, acts connect directly, and the forest is livelier."],
 ["Зомбі прибрано, з’явилася легенда про розробника.", "Zombies are gone, and the developer’s legend is here."]]},
{"n":31,"t":"2026-12-25T09:53Z","l":[
 ["Боси й вороги сильніші, переходи між локаціями без вивісок.", "Bosses and enemies are stronger, and paths between areas have no signs."]]},
{"n":30,"t":"2026-12-25T09:17Z","g":[["Четвертий акт: Hollow Dawn.", "Act four: Hollow Dawn."]],"l":[
 ["Відкрито четвертий акт: Hollow Dawn.", "Act four is open: Hollow Dawn."]]},
{"n":29,"t":"2026-12-25T08:03Z","g":[["Нова назва: Hollowmire.", "A new name: Hollowmire."]],"l":[
 ["Нова назва: Hollowmire, і назва в меню горить.", "A new name: Hollowmire, and the title burns in the menu."],
 ["Новий баланс, речі додають рівні вмінням.", "New balance, and items add skill levels."],
 ["Блекота лікується слабше.", "Henbane heals less."]]},
{"n":28,"t":"2026-12-24T20:11Z","l":[
 ["Вихід із палацу після другого акту, коротші чекання після босів.", "A way out of the palace after act two, shorter waits after bosses."],
 ["Збереження, які застрягли, знову працюють.", "Stuck saves work again."]]},
{"n":27,"t":"2026-12-24T19:42Z","l":[
 ["Виправлено босів, портали духа й стрілку до мети.", "Fixed bosses, spirit portals and the goal arrow."],
 ["Нова дорога крізь відлигу, третій акт має кінець.", "A new road through the thaw, and act three has an ending."]]},
{"n":26,"t":"2026-12-24T18:34Z","l":[
 ["Портал після кожного боса, табір удвічі більший.", "A portal after every boss, a camp twice as big."],
 ["Самоцвіти не закінчуються, між актами немає написів про кінець.", "Gems never run out, and there are no \"end of act\" signs between acts."]]},
{"n":25,"t":"2026-12-24T18:07Z","l":[
 ["Карта світу без рівних смуг, із рваними берегами.", "The world map lost its straight stripes and got ragged shores."]]},
{"n":24,"t":"2026-12-24T18:00Z","g":[["Третій акт: Red Fever.", "Act three: Red Fever."]],"l":[
 ["Відкрито третій акт: Red Fever. Червоний ліс, аванпост друїдів, три локації, три боси.", "Act three is open: Red Fever. A red forest, the Druid Outpost, three areas, three bosses."]]},
{"n":23,"t":"2026-12-24T15:52Z","l":[
 ["Локації більші, карта світу намальована заново.", "Areas are bigger, and the world map is redrawn."],
 ["Портал від духа й нові самоцвіти.", "A portal from the spirit and new gems."]]},
{"n":22,"t":"2026-12-24T14:14Z","l":[
 ["На карті світу з’явився Палац хуртовини.", "The Blizzard Palace is on the world map."]]},
{"n":21,"t":"2026-12-24T13:49Z","l":[
 ["Замерзла північ на карті світу, назви вогнів і позначка боса.", "The frozen north on the world map, names of the fires and a boss marker."]]},
{"n":20,"t":"2026-12-24T13:27Z","l":[
 ["Більше історії в другому акті.", "More story in act two."]]},
{"n":19,"t":"2026-12-24T12:52Z","g":[["Другий акт: Cold Blood.", "Act two: Cold Blood."]],"l":[
 ["Відкрито другий акт: Cold Blood.", "Act two is open: Cold Blood."]]},
{"n":18,"t":"2026-12-24T12:13Z","l":[
 ["Самоцвіти більше не зникають, у кожного героя свої ефекти.", "Gems no longer disappear, and every hero has their own effects."]]},
{"n":17,"t":"2026-12-24T11:31Z","l":[
 ["Нові боси, лісова дорога, самоцвіти для кожного героя.", "New bosses, a forest road, gems for every hero."]]},
{"n":16,"t":"2026-12-24T10:42Z","l":[
 ["Завдання йдуть по одному, з’явилися скриня для речей і велика брама.", "Quests come one at a time; there is a stash and a great gate."],
 ["Перший акт має свій кінець.", "Act one has its own ending."]]},
{"n":15,"t":"2026-12-24T09:10Z","g":[["Древо долі, карта світу й Копійниця.", "The Tree of Fate, the world map and the Spearmaiden."]],"l":[
 ["Новий герой: Копійниця.", "A new hero: the Spearmaiden."],
 ["Велике древо долі, карта світу, нове підвищення рівня.", "The great Tree of Fate, a world map, a new level-up."],
 ["Вороги сильніші.", "Enemies are stronger."]]},
{"n":14,"t":"2026-12-24T07:57Z","g":[["Дух із безодні, який дає завдання й сили.", "The spirit from the abyss, who gives quests and powers."]],"l":[
 ["Завдання й сили тепер дає дух.", "Quests and powers now come from the spirit."]]},
{"n":13,"t":"2026-12-24T07:39Z","l":[
 ["Гра починається в лісі, у безодні чекає дух, з’явився портал у табір.", "The game starts in a forest, a spirit waits in the abyss, and there is a portal to camp."],
 ["Ліва кнопка миші завжди б’є.", "The left mouse button always attacks."]]},
{"n":12,"t":"2026-12-24T07:16Z","l":[
 ["Нова маленька мапа. Скрині треба відчиняти самому.", "A new minimap. Chests are now opened by hand."]]},
{"n":11,"t":"2026-12-24T07:07Z","l":[
 ["Один шрифт у всій грі.", "One font across the whole game."]]},
{"n":10,"t":"2026-12-24T07:03Z","l":[
 ["Новий початок, самоцвіти з босів, нові рухи героїв і ворогів.", "A new opening, gems from bosses, new hero and enemy animations."],
 ["Підправлено баланс.", "Balance adjusted."]]},
{"n":9,"t":"2026-12-23T21:57Z","g":[["Нова історія й нова назва: Descendant.", "A new story and a new name: Descendant."]],"l":[
 ["Нова назва: Descendant. Нова історія, три великі завдання й три табори.", "A new name: Descendant. A new story, three big quests and three camps."],
 ["Великі арени, гра працює швидше.", "Large arenas, and the game runs faster."]]},
{"n":8,"t":"2026-12-23T21:02Z","l":[
 ["Одне кільце на три самоцвіти.", "One ring for three gems."],
 ["Свій пролог у кожного героя, біг, нова мапа й стрілка до завдання.", "A prologue for each hero, running, a new map and a quest arrow."]]},
{"n":7,"t":"2026-12-23T20:49Z","l":[
 ["Святилище культу, кільця Відчаю й таємниця брам.", "The cult sanctuary, Rings of Despair and the secret of the gates."]]},
{"n":6,"t":"2026-12-23T20:39Z","l":[
 ["Зілля п’ються клавішами 1 і 2.", "Potions are on keys 1 and 2."]]},
{"n":5,"t":"2026-12-23T20:36Z","l":[
 ["Нові боси, завдання й більший табір.", "New bosses, quests and a bigger camp."],
 ["Зброя з гніздами під самоцвіти.", "Weapons with sockets for gems."]]},
{"n":4,"t":"2026-12-23T20:00Z","g":[["Відчай, древа вмінь і відкриті локації.", "Despair, skill trees and open areas."]],"l":[
 ["З’явився Відчай і нові древа вмінь.", "Despair and new skill trees."],
 ["Відкриті локації, мапа з телепортами, розмови з людьми.", "Open areas, a map with teleports, talks with people."]]},
{"n":3,"t":"2026-12-23T19:26Z","g":[["Музика, голоси й англійська мова.", "Music, voices and English."]],"l":[
 ["Музика й голоси, перекид, розмови з босами.", "Music and voices, a dodge roll, talks with bosses."],
 ["Пролог, пароль для акаунта, англійська мова.", "A prologue, account passwords, English language."]]},
{"n":2,"t":"2026-12-23T18:49Z","g":[["Гра переїхала в браузер.", "The game moved to the browser."]],"l":[
 ["Гра тепер просто в браузері, нічого не треба встановлювати.", "The game now runs right in the browser, nothing to install."],
 ["Новий бій і акаунти.", "New combat and accounts."]]},
{"n":1,"t":"2026-12-23T18:08Z","g":[["Перша версія гри, тоді ще Bloodgem.", "The first version of the game, back then Bloodgem."]],"l":[
 ["Перша версія гри: Bloodgem для Windows.", "The first version of the game: Bloodgem for Windows."]]}
];
