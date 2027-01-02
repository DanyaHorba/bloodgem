// Мова: гра написана українською, англійська підставляється за словником фраз (найдовша фраза перемагає).
const ENT=`Здоров’я|Life
Мана|Mana
Сила удару|Hit power
Шкода|Damage
Швидкість атаки|Attack speed
Шанс криту|Critical chance
Сила криту|Critical damage
Броня|Armour
Відновлення|Life regeneration
Відновлення мани|Mana regeneration
Вампіризм|Life steal
Швидкість|Speed
Розмір умінь|Skill area
Додаткові снаряди|Extra projectiles
Економія мани|Mana savings
Підпал|Burning
Холод|Cold
Блискавка|Lightning
Вибух трупів|Corpse explosion
Шипи|Thorns
Золото|Gold
Швидший перекат|Faster roll
Перекати скінчилися. Вони повертаються по одному.|Out of rolls. They come back one at a time.
Перекат|Roll
Герой прокочується крізь ворогів, і їхні удари його не дістають.|You roll through enemies, and their blows do not reach you.
Три перекати поспіль, далі вони повертаються по одному.|Three rolls in a row, then they come back one at a time.
У бою на один треба|In a fight one takes
Поки тікаєш і не б’єшся, перекати не повертаються.|While you run without fighting, rolls do not come back.
Летючі клинки|Flying blades
Черепи-стрільці|Shooting skulls
Вогняний слід|Fire trail
Лють|Rage
Друге дихання|Second wind
Рівень усіх умінь|To all skills
Ухиляння|Dodge
Сила прислужників|Minion power
Сила|Strength
Спритність|Dexterity
Живучість|Vitality
Енергія|Energy
Зброя|Weapon
Ліва рука|Off hand
Обладунок|Body armour
Рукавиці|Gloves
Пояс|Belt
Чоботи|Boots
Перстень|Ring
Амулет|Amulet
Мохлак|Mosshulk
Вовк|Wolf
Павук|Spider
Кістяний лучник|Bone archer
Скелет|Skeleton
Привид|Ghost
Твань|Mirehulk
Культист|Cultist
Лицар|Knight
Арбалетник|Marksman
Гаргуйля|Gargoyle
Лісник-упир|The Ghoul Woodsman
Костоправ|The Bonesetter
Останній король Даня|Danya, the Last King
Безкоронний король|The Crownless King
Мертвий ліс|The Dead Forest
Затоплені катакомби|The Flooded Catacombs
Цитадель короля|The King’s Citadel
Перша локація|First area
Друга локація|Second area
Третя локація|Third area
Прудкий|Swift
Лютий|Fierce
Кам’яний|Stone
Крижаний|Frozen
Гримучий|Thundering
Летючий клинок|Flying Blade
Клинок кружляє довкола тебе й сам ріже ворогів.|A blade circles you and cuts enemies on its own.
Череп-стрілець|Shooting Skull
Череп літає поруч і сам стріляє вогнем.|A skull floats beside you and spits fire on its own.
Трупний вибух|Corpse Burst
Убиті вороги частіше вибухають і ранять сусідів.|Slain enemies often explode and hurt those nearby.
Перекат лишає за собою полум’я.|Rolling leaves a trail of flames.
Раз на хвилину смертельний удар лишає тебе живим.|Once a minute, a killing blow leaves you alive.
Кривава лють|Blood Rage
Що менше здоров’я, то сильніший удар.|The lower your life, the harder you hit.
Роздвоєння|Split Shot
Ще один снаряд, а воїнові сильніший удар.|One more projectile, or a stronger blow for melee fighters.
Їжак|Hedgehog
Кривдники отримують шкоду у відповідь.|Attackers take damage in return.
Скляна гармата|Glass Cannon
Б’єш значно сильніше, але тендітніший.|You hit much harder, but you are fragile.
Громовідвід|Lightning Rod
Удари частіше перескакують блискавкою.|Your hits jump as lightning more often.
Рубін|Ruby
Сапфір|Sapphire
Топаз|Topaz
Смарагд|Emerald
Аметист|Amethyst
Діамант|Diamond
підпалює|sets enemies on fire
сповільнює й заморожує|slows and freezes
б’є блискавкою по сусідах|strikes nearby enemies with lightning
лікує від ударів|heals you when you hit
розширює вміння й множить снаряди|widens skills and adds projectiles
частіші й сильніші крити|more and stronger critical hits
Сокира|Axe
Бойова сокира|Battle Axe
Колун|Great Axe
Лук|Bow
Довгий лук|Long Bow
Ясеновий лук|Ash Bow
Посох|Staff
Костур|Gnarled Staff
Рунний посох|Runed Staff
Жезл|Wand
Кістяний жезл|Bone Wand
Могильний жезл|Grave Wand
Булава|Mace
Моргенштерн|Morning Star
Скіпетр|Sceptre
Серп|Sickle
Бойовий серп|War Sickle
Місячний серп|Moon Sickle
Кинджал|Dagger
Стилет|Stiletto
Крис|Kris
Щит|Shield
Баклер|Buckler
Павеза|Pavise
Сагайдак|Quiver
Мисливський сагайдак|Hunter’s Quiver
Королівський сагайдак|Royal Quiver
Куля|Orb
Кришталева куля|Crystal Orb
Око провидця|Seer’s Eye
Череп|Skull
Засушена голова|Shrunken Head
Череп пророка|Prophet’s Skull
Тотем|Totem
Оленячий тотем|Antler Totem
Тотем пращурів|Ancestral Totem
Метальна зірка|Throwing Star
Сталева зірка|Steel Star
Зірка смерті|Death Star
Наручі|Bracers
Латні рукавиці|Gauntlets
Ремінь|Strap
Черес|Girdle
Куртка|Jerkin
Кольчуга|Chain Mail
Панцир|Plate Mail
Ботфорти|High Boots
Сандалі|Greaves
Каблучка|Band
Печатка|Signet
Оберіг|Talisman
Медальйон|Medallion
люті|of fury
вітру|of the wind
ока|of the eye
ката|of the executioner
ведмедя|of the bear
зорі|of the star
скелі|of the rock
джерела|of the spring
упиря|of the vampire
лані|of the doe
скарбника|of the treasurer
бурі|of the storm
полум’я|of flame
грому|of thunder
зими|of winter
велета|of the giant
мисливця|of the hunter
дуба|of the oak
мудреця|of the sage
місяця|of the moon
могили|of the grave
наставника|of the mentor
Дзеркало віків|Mirror of Ages
Хватка мерця|Dead Man’s Grip
Черес велета|Giant’s Girdle
Жало безодні|Sting of the Abyss
Ненажера|The Glutton
Панцир їжака|Hedgehog Plate
Мантія зорепаду|Starfall Mantle
Тисяча верст|Thousand Leagues
Петля долі|Noose of Fate
Серце вулкана|Heart of the Volcano
Око короля|The King’s Eye
Кістяний пояс|Belt of Bones
Сестри-леза|Sister Blades
звичайна|common
чарівна|magic
рідкісна|rare
унікальна|unique
з набору|set item
Варвар|Barbarian
Лучниця|Huntress
Чаклунка|Enchantress
Некромант|Necromancer
Храмовник|Templar
Друїд|Druid
Асасинка|Assassin
Живе в гущі бою. Сокира, стрибки й бойовий клич.|Lives in the thick of battle. Axes, leaps and war cries.
Тримає дистанцію. Стріли, стихії й спритність.|Keeps her distance. Arrows, elements and agility.
Вогонь, лід і блискавка. Найбільша шкода, найтонша шкіра.|Fire, ice and lightning. The most damage, the thinnest skin.
Кістки, прокляття й армія мерців, що б’ється за тебе.|Bones, curses and an army of the dead that fights for you.
Щит, булава й аури, що підсилюють усе довкола.|Shield, mace and auras that strengthen everything around.
Обертається на звіра, кличе вовків і керує бурею.|Turns into a beast, calls wolves and commands the storm.
Пара клинків, пастки й тінь. Швидка смерть, свою теж недалеко шукати.|Twin blades, traps and shadow. Death comes quickly, sometimes to her too.
Бойове мистецтво|Combat Arts
Гарт|Hardening
Бойовий клич|War Cries
Чари стріл|Arrow Magic
Вогонь|Fire
Кістка й отрута|Bone and Poison
Прокляття|Curse
Мерці|The Dead
Бій|Combat
Аури нападу|Offensive Auras
Аури захисту|Defensive Auras
Подоби|Shapes
Буря|Storm
Дикі друзі|Wild Friends
Клинки|Blades
Пастки|Traps
Потужний удар|Mighty Blow
Важкий удар, що відкидає ворога.|A heavy blow that knocks the enemy back.
Розмах|Wide Swing
Б’є всіх довкола перед собою.|Hits everyone in front of you.
Стрибок|Leap
Перелітає через ворогів і б’є землю при приземленні.|Fly over enemies and slam the ground on landing.
Шал|Frenzy
Три блискавичні удари поспіль.|Three lightning-fast blows in a row.
Вихор|Whirlwind
Крутиться з сокирою, ріже всіх на шляху.|Spin with the axe and cut everyone in your path.
Майстер зброї|Weapon Master
Удари сильніші й точніші.|Your blows are stronger and more precise.
Залізна шкіра|Iron Skin
Шкіра тверда, як кольчуга.|Skin as hard as chain mail.
Прудкість|Swiftness
Швидше бігає та б’є.|Run and strike faster.
Витривалість|Endurance
Більше здоров’я й швидше загоєння.|More life and faster healing.
Кривава жага|Bloodthirst
Удари лікують, а рани додають люті.|Blows heal you, and wounds feed your rage.
Рев|Howl
Відкидає й приголомшує ворогів.|Pushes enemies back and stuns them.
Клич до бою|Call to Battle
Додає шкоди й швидкості атаки.|Adds damage and attack speed.
Землетрус|Earthquake
Розколює землю під ногами.|Splits the ground beneath your feet.
Незламність|Unbreakable
Тимчасово додає здоров’я й броні.|Adds life and armour for a while.
Воєнний крик|War Scream
Нищівний крик, від якого тріскають кістки.|A devastating scream that cracks bones.
Влучний постріл|Aimed Shot
Одна сильна стріла.|One powerful arrow.
Віяло стріл|Arrow Fan
Кілька стріл віялом. З рівнем їх більшає.|A fan of arrows. Their number grows with level.
Пробивна стріла|Piercing Arrow
Прошиває всіх на лінії.|Goes through everyone in line.
Злива стріл|Rain of Arrows
Стріли падають з неба на вибране місце.|Arrows fall from the sky on the chosen spot.
Залп|Volley
Стріли самі шукають цілі.|The arrows find their own targets.
Вогняна стріла|Fire Arrow
Підпалює ціль і тих, хто поруч.|Ignites the target and those nearby.
Крижана стріла|Ice Arrow
Сповільнює й заморожує.|Slows and freezes.
Грозова стріла|Storm Arrow
Блискавка перескакує на сусідів.|Lightning jumps to nearby enemies.
Вибухова стріла|Exploding Arrow
Великий вибух на місці влучання.|A big explosion where it lands.
Крижаний вихор|Ice Vortex
Куля морозу розсипає скалки на всі боки.|A ball of frost scatters shards in all directions.
Гостре око|Keen Eye
Частіші й сильніші крити.|More frequent and stronger critical hits.
Легкий крок|Light Step
Швидший біг і шанс ухилитися.|Faster running and a chance to dodge.
Туга тятива|Taut String
Швидша стрільба.|Faster shooting.
Тінь|Shade
На короткий час стає майже невловною.|Almost untouchable for a short time.
Дух мисливиці|Huntress Spirit
Примарна лучниця б’ється поруч.|A ghostly archer fights beside you.
Іскра|Spark
Швидкий вогняний згусток.|A quick bolt of fire.
Вогняна куля|Fireball
Вибухає й обпікає всіх поруч.|Explodes and burns everyone nearby.
Море полум’я|Sea of Flames
Палає земля під ворогами.|The ground burns beneath enemies.
Метеор|Meteor
Камінь з неба. Б’є із запізненням, зате страшно.|A rock from the sky. Slow to land, terrible when it does.
Володарка вогню|Mistress of Fire
Уся шкода більша, а вогонь палить довше.|All damage is higher and fire burns longer.
Крижаний шип|Ice Spike
Сповільнює ціль.|Slows the target.
Крижана нова|Frost Ring
Кільце морозу заморожує все довкола.|A ring of frost freezes everything around.
Крижана броня|Ice Armour
Захищає й ранить нападників.|Protects you and hurts attackers.
Хуртовина|Snowstorm
Крижані уламки сиплються на вибране місце.|Ice shards rain on the chosen spot.
Крижана сфера|Ice Sphere
Повільна куля розкидає десятки шипів.|A slow orb throws dozens of spikes.
Розряди|Sparks
Іскри повзуть до ворогів. З рівнем їх більшає.|Sparks crawl to enemies. Their number grows with level.
Телепорт|Blink
Миттєво переносить до курсора.|Moves you to the cursor instantly.
Ланцюг блискавок|Lightning Chain
Стрибає від ворога до ворога.|Jumps from enemy to enemy.
Грозове кільце|Storm Ring
Розряд розходиться на всі боки.|A discharge spreads in all directions.
Володарка гроз|Mistress of Storms
Швидші чари й більше блискавок.|Faster spells and more lightning.
Зуби|Fangs
Віяло гострих зубів.|A fan of sharp fangs.
Вибух трупа|Corpse Blast
Підриває мертве тіло біля курсора.|Blows up a dead body near the cursor.
Отруйна хмара|Poison Cloud
Отрута їсть усіх, хто в хмарі.|Poison eats everyone in the cloud.
Кістяний спис|Bone Lance
Прошиває весь ряд наскрізь.|Pierces a whole row.
Кістяний дух|Bone Wraith
Сам переслідує ціль і не промахується.|Chases its target and never misses.
Вразливість|Vulnerability
Прокляті отримують більше шкоди.|The cursed take more damage.
Кволість|Frailty
Прокляті б’ють слабше.|The cursed hit weaker.
Кістяний панцир|Bone Shell
Кістки кружляють і приймають удари.|Bones circle you and absorb blows.
Старіння|Withering
Прокляті рухаються, наче старі.|The cursed move as if they were old.
Жнива|Harvest
Удари по проклятих лікують тебе.|Hitting the cursed heals you.
Підняти скелета|Raise Skeleton
Піднімає скелета з трупа. З рівнем їх більшає.|Raises a skeleton from a corpse. Their number grows with level.
Влада над мерцями|Power over the Dead
Прислужники міцніші й сильніші.|Minions are tougher and stronger.
Глиняний голем|Mud Golem
Велетень приймає удари на себе.|A giant that takes the blows for you.
Скелет-лучник|Skeleton Archer
Стріляє здалеку. Потрібен труп.|Shoots from afar. Needs a corpse.
Лицар смерті|Death Knight
Наймогутніший з мерців.|The mightiest of the dead.
Священний удар|Sacred Blow
Удар світлом, особливо болючий для мерців.|A blow of light that the dead fear most.
Удар щитом|Shield Bash
Приголомшує й відштовхує.|Stuns and pushes back.
Ривок|Charge
Влітає у ворога на повному ходу.|Slam into an enemy at full speed.
Молоти світла|Hammers of Light
Молоти розлітаються спіраллю.|Hammers fly out in a spiral.
Небесна кара|Heavenly Judgement
Стовп світла падає на ворогів.|A pillar of light falls on enemies.
Аура сили|Aura of Strength
Сильніші удари, твої та прислужників.|Stronger blows for you and your minions.
Аура вогню|Aura of Fire
Палить усіх, хто підійде.|Burns everyone who comes near.
Аура холоду|Aura of Cold
Сповільнює всіх довкола.|Slows everyone around.
Аура осуду|Aura of Judgement
Вороги поруч отримують більше шкоди.|Nearby enemies take more damage.
Фанатизм|Zealotry
Шалена швидкість і сила.|Furious speed and strength.
Молитва|Prayer
Постійно гоїть рани.|Constantly heals your wounds.
Непокора|Stubbornness
Значно більше броні.|Much more armour.
Медитація|Contemplation
Мана відновлюється швидше.|Mana returns faster.
Свята міць|Holy Might
Завжди додає здоров’я й броні.|Always adds life and armour.
Відплата|Retribution
Кривдники караються самі.|Attackers punish themselves.
Подоба вовка|Wolf Shape
Стаєш вовкулакою: б’єш пазурами, швидкий і голодний.|Become a wolfman: claws, speed and hunger.
Дикі пазурі|Wild Claws
Два рвані удари. У звірячій подобі дістає далі.|Two tearing strikes. Longer reach in beast shape.
Подоба ведмедя|Bear Shape
Стаєш ведмедем: важкий, міцний, б’є страшно.|Become a bear: heavy, tough, with terrible blows.
Рик землі|Roar of the Earth
Земля здригається, вороги падають з ніг.|The earth shakes and enemies fall.
Звірина кров|Beast Blood
Сильніший у будь-якій подобі.|Stronger in any shape.
Вогняна тріщина|Fire Rift
Полум’я біжить землею крізь ворогів.|Flames run along the ground through enemies.
Смерчі|Twisters
Вихори блукають і ріжуть усе на шляху.|Whirlwinds wander and cut everything in their way.
Виверження|Eruption
Земля плюється вогнем на вибраному місці.|The ground spits fire at the chosen spot.
Ураган|Hurricane
Крижаний вітер кружляє довкола тебе.|An icy wind circles around you.
Усі стихії б’ють сильніше.|All elements hit harder.
Вовча зграя|Wolf Pack
Вовки біжать поруч і кидаються на ворогів.|Wolves run beside you and attack enemies.
Дух дуба|Oak Spirit
Старий дуб ділиться силою.|The old oak shares its strength.
Отруйні лози|Poison Vines
Лози труять усіх, хто в них заплутався.|Vines poison everyone caught in them.
Ведмідь|Bear
Велетенський ведмідь тримає удар за тебе.|A giant bear takes the blows for you.
Вожак|Pack Leader
Твої звірі міцніші й лютіші.|Your beasts are tougher and fiercer.
Подвійний укол|Double Stab
Обидва леза одне за одним.|Both blades, one after another.
Віяло ножів|Fan of Knives
Жменя ножів в обличчя.|A handful of knives in the face.
Тіньовий випад|Shadow Lunge
Влітає у ворога швидше, ніж він кліпне.|Reach an enemy before he can blink.
Смертельна мітка|Death Mark
Позначені отримують значно більше шкоди.|Marked enemies take far more damage.
Танець лез|Dance of Blades
Крутиться з клинками крізь натовп.|Spin with your blades through the crowd.
Вогняна пастка|Fire Trap
Стоїть на місці й плюється вогнем.|Stands still and spits fire.
Кислотна хмара|Acid Cloud
Розбита склянка, від якої тане броня.|A broken vial that melts armour.
Іскрова вежа|Spark Tower
Б’є блискавкою найближчого.|Strikes the nearest enemy with lightning.
Крижана пастка|Ice Trap
Майстриня пасток|Trap Master
Пастки й двійник сильніші.|Traps and your double are stronger.
Крок крізь тінь|Shadow Step
Миттєво опиняється біля курсора.|Appear at the cursor in an instant.
Тіньовий плащ|Shadow Cloak
Вороги б’ють повітря.|Enemies strike the air.
Спритні руки|Quick Hands
Швидші й точніші удари.|Faster and more precise strikes.
Двійник|Double
Твоя тінь б’ється поруч.|Your shadow fights beside you.
Темна кров|Dark Blood
Криті удари страшніші, а рани гояться об чужі.|Deadlier critical hits, and others’ wounds heal yours.
Аз|Az
Буки|Buki
Веди|Vedi
Глагол|Glagol
Добро|Dobro
Жива|Zhyva
Земля|Zemlia
Како|Kako
Люди|Liudy
Мисль|Mysl
Рци|Rtsy
Твердо|Tverdo
Руна|Rune
вставляється в гніздо зброї чи обладунку|goes into a socket of a weapon or armour
Світанок|Daybreak
Вовчий крик|Wolf’s Cry
Жага|Thirst
Відьмин суд|Witch’s Trial
Гнів грому|Wrath of Thunder
Кам’яна воля|Will of Stone
Весна|Spring
Тінь короля|Shadow of the King
Мантія зір|Mantle of Stars
Останній рубіж|Last Line
Прадавня мова|Ancient Tongue
Спритна рука|Nimble Hand
Остання варта|The Last Watch
Нагрудник варти|Watch Breastplate
Заслін варти|Watch Bulwark
Пояс варти|Watch Belt
Нічний ліс|Night Forest
Кроки ночі|Steps of Night
Пальці ночі|Fingers of Night
Око сови|Owl’s Eye
Невпізнане|Unidentified
Невпізнана річ|Unidentified item
талісман|charm
Малий талісман|Small charm
Довгий талісман|Long charm
Великий талісман|Grand charm
2 однакові руни = наступна руна|2 identical runes = the next rune
3 самоцвіти = випадковий, на ступінь вищий|3 gems = a random gem, one grade higher
3 талісмани = новий, більший|3 charms = a new, larger charm
звичайна зброя чи обладунок + самоцвіт = гнізда|common weapon or armour + gem = sockets
рідкісна річ + 2 руни = та сама річ з іншими чарами|rare item + 2 runes = same item with new magic
річ із камінням + руна Аз = порожні гнізда|filled item + rune Az = empty sockets
Слідопитка|Pathfinder
Щитоносець|Shieldbearer
Звичайна складність|Normal
Кошмар|Nightmare
Пекло|Hell
Рівень|Level
Очко вміння, очко долі й п’ять очок характеристик|A skill point, a fate point and five attribute points
Натисни K, щоб вивчити вміння, P, щоб обрати долю, і C, щоб підняти характеристики.|Press K to learn a skill, P to choose your fate and C to raise attributes.
Не вистачає мани|Not enough mana
Наведи на труп|Point at a corpse
Потрібен труп поблизу|A corpse is needed nearby
Сумка повна|The bag is full
повз|miss
Володар прогнилого трону|Lord of the rotten throne
Вартовий порталу|Portal guardian
Вартового здолано|The guardian has fallen
Портал відкрито|The portal is open
Лишилось знайти осколки|Shards still to be found
Король шаленіє|The King rages
Варта, до мене!|Guards, to me!
Король прокидається|The King awakens
Шукай портал|Find the portal
Святиня сили|Shrine of Power
Шкода й швидкість більші на 45 секунд|More damage and speed for 45 seconds
Багаття|Campfire
Тепер відродишся тут|You will now revive here
загинула в бою. Крамар поверне її за золото.|fell in battle. The merchant can bring her back for gold.
загинув в бою. Крамар поверне його за золото.|fell in battle. The merchant can bring him back for gold.
Король не відпускає. Портал не відкрити поруч із босом.|The King will not let go. No portals near a boss.
Немає сувоїв порталу|No portal scrolls
Ти вже біля багаття|You are already at the campfire
Синій портал поверне тебе назад.|The blue portal will take you back.
Крамар|Merchant
Скриня: натисни, щоб відкрити|Chest: click to open
Скриня|Chest
Назад|Back
До багаття|To the campfire
фізична|physical
вогонь|fire
холод|cold
блискавка|lightning
отрута|poison
світло|light
тінь|shadow
за влучання|per hit
Шкода щопівсекунди|Damage every half second
Прислужників|Minions
Пасток|Traps
Стрибків|Jumps
Ударів|Strikes
Снарядів|Projectiles
Шкода прислужника|Minion damage
Шкода пострілу|Shot damage
Радіус|Radius
Триває|Lasts
с|s
/с|/s
Вороги отримують|Enemies take
Вороги поруч отримують|Nearby enemies take
шкоди|damage
Вороги б’ють слабше на|Enemies hit weaker by
Вороги повільніші на|Enemies are slower by
Лікує на|Heals for
Діє завжди|Always active
Аура: увімкни, і вона діє постійно|Aura: turn it on and it stays active
Тимчасове посилення|Temporary boost
Прислужник|Minion
Пастка, зникає сама|Trap, disappears on its own
Перетворення|Shapeshift
Звичайний удар|Basic attack
Не потребує мани.|Costs no mana.
(з речами)|(with items)
Наступний рівень|Next level
Перший рівень|First level
Рівні інших умінь цього древа додають по 4% шкоди.|Each level of other skills in this tree adds 4% damage.
Потрібен рівень|Requires level
Спершу вивчи|First learn
Немає вільних очок умінь|No free skill points
Це найвищий рівень|This is the highest level
Це вміння діє само|This skill works on its own
Спершу вивчи це вміння|Learn this skill first
Порожній слот|Empty slot
Немає активних умінь|No active skills
Звичайний удар стоїть на кнопках миші|The basic attack sits on the mouse buttons
ЛКМ|LMB
ПКМ|RMB
Більше броні. Для Варвара й Храмовника це головна сила удару.|More armour. The main source of damage for the Barbarian and Templar.
Кращий крит й ухиляння. Для Лучниці й Асасинки це головна сила удару.|Better criticals and dodge. The main source of damage for the Huntress and Assassin.
Більше здоров’я.|More life.
Більше мани. Для Чаклунки, Некроманта й Друїда це головна сила чарів.|More mana. The main source of power for the Enchantress, Necromancer and Druid.
Удар|Attack
Досвід|Experience
На кожному третьому рівні обираєш особливу фішку.|Every third level you choose a special perk.
Shift додає одразу п’ять.|Shift adds five at once.
Сувої: пізнання|Scrolls: identify
Сувої|Scrolls
пізнання|identify
порталу|portal
, ступінь|, grade
Рунні слова|Rune words
зброя|weapon
обладунок|armour
ліва рука|off hand
Талісман, діє, поки лежить у сумці|Charm, works while it is in your bag
рунне слово|rune word
рівень|level
Гнізд|Sockets
порожніх|empty
речі|items
друге дихання|second wind
Права кнопка: вийняти|Right-click: remove
Права кнопка: зняти|Right-click: take off
Права кнопка: до сумки|Right-click: to bag
Права кнопка: впізнати сувоєм (є|Right-click: identify with a scroll (have
Права кнопка: продати за|Right-click: sell for
Права кнопка: до скрині|Right-click: to stash
Права кнопка: до куба|Right-click: to cube
Перетягни на річ із порожнім гніздом|Drag onto an item with an empty socket
Права кнопка: у корону. Або перетягни в гніздо речі|Right-click: into the crown. Or drag into an item socket
Права кнопка: одягти|Right-click: equip
Права кнопка: випити|Right-click: drink
Права кнопка: з’їсти|Right-click: eat
Права кнопка: притулити до серця|Right-click: press to your heart
Права кнопка: стиснути в кулаці|Right-click: clench in your fist
Настоянка довгих літ|Draught of Long Years
Незгасна вуглинка|Undying Ember
Перший чистий плід|First Clean Fruit
Іскра мертвого сонця|Spark of a Dead Sun
Дзеркальна роса|Mirror Dew
Подарунок від Літописця|A gift from the Chronicler
Подарунок від людей із криги|A gift from the people in the ice
Подарунок від саду Одужання|A gift from the Garden of Recovery
Подарунок від голодної землі|A gift from the hungry earth
Подарунок від твоїх відображень|A gift from your reflections
Літописець сто років ховав її в чоботі й пив по краплі. Останній ковток лишив тобі.|For a hundred years the Chronicler hid it in his boot and drank it drop by drop. He left the last sip for you.
Троє в кризі гріли об неї руки по черзі. Тепер вона проситься тобі за пазуху.|Three people in the ice took turns warming their hands on it. Now it wants to nestle under your shirt.
Перше, що виросло в саду без гарячки. Дуже кисле.|The first thing to grow in the garden without the fever. Very sour.
Земля проковтнула три сонця, а цю іскру виплюнула. Вона досі шукає, кого б обпекти.|The earth swallowed three suns and spat out this spark. It is still looking for someone to burn.
Витекла з останнього дзеркала. Твій двійник умів усе, що й ти, тільки краще.|It ran out of the last mirror. Your double could do everything you can, only better.
Максимум здоров’я|Maximum life
Здоров’я щосекунди|Life every second
Фляги здоров’я й мани сильніші на|Life and mana flasks are stronger by
Шанс критичного удару|Critical hit chance
Сила фляг|Flask strength
Нагорода за завдання|Quest reward
Нагороди за виконані завдання|Rewards for finished quests
Росте разом із твоїм рівнем|Grows with your level
Діє назавжди|Permanent
Це з тобою назавжди|This stays with you forever
Назавжди з тобою|With you forever
Річ у сумці. Подіє назавжди, щойно її вжити.|It is in your bag. Use it once and the effect is permanent.
Вони в сумці. Кожна діє назавжди, щойно її вжити.|They are in your bag. Use each one once and its effect is permanent.
Сумка повна. Звільни клітинку, на тебе чекає нагорода.|Your bag is full. Free one cell, a reward is waiting for you.
Цю річ не продаси, не сховаєш і не загубиш. Її можна лише вжити.|This item cannot be sold, stored or lost. It can only be used.
Зараз одягнено|Currently equipped
Спершу впізнай цю річ|Identify this item first
Немає місця для знятої речі|No room for the item you took off
Немає місця|No room
Руни вставляють у зброю та обладунки, не в корону|Runes go into weapons and armour, not the crown
Рунне слово|Rune word
Немає сувоїв пізнання. Крамар впізнає речі задарма.|No identify scrolls. The merchant identifies items for free.
Перетягни руну на річ із порожнім гніздом|Drag the rune onto an item with an empty socket
Гнізда зайняті. Перетягни самоцвіт на те, яке хочеш замінити.|The sockets are full. Drag the gem onto the one you want to replace.
У цій речі немає порожніх гнізд|This item has no empty sockets
Тут порожньо|Nothing here
Не вміщається|It does not fit
Продано за|Sold for
золота|gold
Нічого зайвого немає|Nothing to spare
Крамар впізнав твої речі|The merchant identified your items
Новий товар|New stock
Пояс повний|Belt is full
Більше зілля|More potions
Кіт у мішку|Gamble
Сувій пізнання|Identify scroll
Сувій порталу|Portal scroll
Повернути слідопитку|Revive Pathfinder
Слідопитка з тобою|Pathfinder is with you
Найняти слідопитку|Hire Pathfinder
Повернути щитоносця|Revive Shieldbearer
Щитоносець з тобою|Shieldbearer is with you
Найняти щитоносця|Hire Shieldbearer
У мішку|You got
Замало золота|Not enough gold
«Корона на тобі? То він ще не прокинувся. Купуй швидше.»|“You wear the crown? Then he is not awake yet. Buy quickly.”
«Я торгую з мертвими частіше, ніж із живими. Вони не торгуються.»|“I trade with the dead more than the living. They never haggle.”
«Далі я не піду. Він знає моє ім’я. Візьми щось і йди з миром.»|“I go no further. He knows my name. Take something and go in peace.”
Ти загинув|You have died
Втрачено золота|Gold lost
Убиті вороги не повернуться.|Slain enemies will not return.
Встати біля багаття|Rise at the campfire
Встати перед босом|Rise before the boss
Вийти з арени|Leave the arena
Бос знову повен сил.|The boss is at full strength again.
У меню|Main menu
Короля повалено|The King has fallen
Перший акт пройдено за|Act one completed in
хв|min
убито ворогів|enemies slain
Зібрати здобич|Collect the loot
пройти ще раз|play again
Вороги стали сильніші, а здобич краща|Enemies are stronger and the loot is better
Корона отримала нове гніздо|The crown gained a new socket
Пауза|Paused
Гра зберігається сама.|The game saves itself.
Грати далі|Continue
Звук|Sound
так|on
ні|off
Цифри шкоди|Damage numbers
Браузер не дозволив повний екран|The browser refused full screen
Керування|Controls
Продовжити|Continue
акт пройдено|act completed
Почати шлях|Begin the journey
Почати заново|Start over
Стерти цього героя?|Erase this hero?
Ліва кнопка: іти й бити. Права: уміння.|Left button: walk and attack. Right: skill.
K: вивчити перше вміння.|K: learn your first skill.
Осколки корони|Crown shards
Убий короля на троні|Slay the King on his throne
Здолай вартового порталу|Defeat the portal guardian
бос|boss
звір|beast
нежить|undead
демон|demon
людина|human
проклятий|cursed
Герой|Hero
Уміння|Skills
Сумка|Bag
Меню|Menu
Зілля здоров’я|Life potion
Зілля мани|Mana potion
Вільних очок|Free points
Вільних очок умінь|Free skill points
Щоб продати річ, перетягни її сюди або натисни на неї правою кнопкою.|To sell an item, drag it here or right-click it.
Клік: вивчити. Тягни вміння мишкою на панель унизу.|Click to learn. Drag skills onto the bar below.
Скласти|Tidy up
Продати зайве|Sell junk
Куб|Cube
Чарівний куб|Magic Cube
Перетворити|Transmute
Спільна для всіх твоїх героїв.|Shared by all your heroes.
Вибір героя|Choose a hero
Історія|Story
Обери героя|Choose your hero
Пропустити|Skip
Клік або пробіл: далі|Click or Space: next
Особлива фішка|Special perk
Обери одну, вона лишиться з героєм назавжди.|Choose one. It stays with your hero forever.
Ця гра тільки для комп’ютера: потрібні миша, клавіатура й ширше вікно. Відкрий її на ноутбуці або ПК.|This game is for computers only: it needs a mouse, a keyboard and a wider window. Open it on a laptop or PC.
уміння|skills
звичайна складність|normal
кошмар|nightmare
пекло|hell
Мова|Language
Є король, якого ніхто не коронував. Він сам забрав корону в темряви.|There is a king no one ever crowned. He took his crown from the dark himself.
Його звати Даня. Він перейшов уже не один світ, і за його спиною не лишилося жодного.|His name is Danya. He has crossed many worlds, and not one is left behind him.
Тепер він хоче вбити і цей. Для цього йому треба три камені, наповнені людським відчаєм. Червоний. Синій. І третій, про який бояться говорити.|Now he wants to kill this one too. For that he needs three stones filled with human despair. Red. Blue. And a third that people fear to name.
Коли прокинуться всі три, згасне останнє сонце. Перший камінь він уже сховав під твоїм домом.|When all three awaken, the last sun will go out. He has already hidden the first stone beneath your home.
У темряві Даня загинає палець. «Один», каже він і всміхається.|In the dark Danya folds down a finger. “One,” he says, and smiles.
Катакомби|Catacombs
Цитадель|Citadel
Безсмертя|Immortality
Складність|Difficulty
Герої акаунта|The heroes of
зникнуть назавжди|will be gone forever
Збережено в акаунті|Saved to account
Музика: так|Music: loud
Музика: тихо|Music: quiet
Музика: ні|Music: off
Хто грає?|Who is playing?
Увійти або створити акаунт|Sign in or create account
Увійти: |Sign in: 
Змінити пароль|Change password
Поставити пароль|Set a password
Вийти з акаунта|Sign out
Видалити цей акаунт|Delete this account
Видалити акаунт?|Delete account?
Герої акаунта |The heroes of 
 зникнуть назавжди.| will be gone forever.
Ні, лишити|No, keep it
Так, видалити|Yes, delete
і ще героїв: |more heroes: 
Усі герої 20 рівня, усі вміння, боси на вибір|All heroes at level 20, every skill, any boss
Вхід за паролем|Password protected
Збережено щойно|Saved just now
Збережено в акаунті: |Saved to account: 
Збережено |Saved 
 хв тому| min ago
 год тому| h ago
 дн тому| d ago
Увага: цей браузер не дає зберігати гру. Вийди з приватного вікна.|Warning: this browser blocks saving. Leave the private window.
Увага: браузер не дає зберегти гру.|Warning: the browser blocks saving.
Гість|Guest
Тестовий|Test account
Новий акаунт|New account
Новий пароль|New password
Пароль ще раз|Password again
Пароль не підходить|Wrong password
Пароль: щонайменше 4 знаки|Password: at least 4 characters
Паролі не збігаються|Passwords do not match
Пароль|Password
Нікнейм: від 3 до 16 літер, цифр, _ або -, без пробілів|Nickname: 3 to 16 letters, digits, _ or -, no spaces
Такий нікнейм уже зайнятий|This nickname is taken
Нікнейм|Nickname
Зберегти пароль|Save password
Вхід|Sign in
Придумай окремий пароль, не від пошти чи банку. Відновити його не можна.|Use a separate password, not your email or bank one. It cannot be recovered.
Панель тесту|Test panel
Бос |Boss 
Безсмертя: |Immortality: 
Забути всі вміння|Forget all skills
Нова унікальна зброя|New unique weapon
Складність: |Difficulty: 
Скинути тестовий акаунт|Reset the test account
Складність діє на нових ворогів: обери її перед босом.|Difficulty applies to new enemies: pick it before a boss.
Отримано знання вміння: |Skill knowledge gained: 
Отримано очки долі: |Fate points gained: 
Отримано характеристики: |Attributes gained: 
Відкрито нові вміння:|New skills unlocked:
Отримано нове вміння|New skill learned
Клавіша: |Key: 
, мана |, mana 
Відчай|Despair
Гніздо корони. Відкриється в акті II: сюди ляже твій Відчай, особлива здібність, за яку доведеться платити.|Crown socket. Opens in Act II: your Despair goes here, a special power that comes at a price.
Це гніздо відкриється в другому акті.|This socket opens in Act II.
Перетягни самоцвіт на річ із порожнім гніздом|Drag the gem onto an item with an empty socket
Битися|Fight
Ще мить|One moment
Бій почнеться, коли підійдеш ближче або вдариш.|The fight starts when you come closer or strike.
Стій. Тут ліс дихає тобою, а не ти ним.|Halt. Here the forest breathes you, not you it.
Я казав королю не чіпати камінь. За це він пришив мені роги, щоб я навчився мовчати.|I told the king not to touch the stone. For that he sewed these horns on me, to teach me silence.
Мені потрібен портал. Відійди.|I need the portal. Step aside.
Портал відмикає лише моя кров. Візьми її, якщо зможеш.|Only my blood unlocks the portal. Take it, if you can.
Тихіше. Вони щойно заснули.|Quiet. They have only just fallen asleep.
Я був лікарем. Король просив, щоб ніхто не вмирав. От вони й не вмирають.|I was a healer. The king asked that no one should die. So they do not.
Вони страждають.|They are suffering.
А в тебе міцні руки. Віддай їх мені, і я допоможу ще комусь.|You have strong hands. Give them to me, and I will help someone else.
Сто років цей стіл накрито. Ти перший, хто прийшов на вечерю.|A hundred years this table has been set. You are the first to come to dinner.
У тебе моя корона. Я чую, як вона плаче.|You have my crown. I can hear it weeping.
Вона просить тебе відпустити.|It asks you to let go.
Я пробував. Але камінь їсть відчай, а в мене його повна зала.|I have tried. But the stone eats despair, and I have a hall full of it.
Тож бийся зі мною. Бийся так, щоб я нарешті програв.|So fight me. Fight so that I may finally lose.
Птахів не чути. Навіть вітер тут мертвий.|No birds. Even the wind is dead here.
Вода холодна. І хтось у ній ходить.|The water is cold. And something walks in it.
Чую серце. Воно б’ється просто в стінах.|I hear a heart. It beats inside the walls.
Коріння, тримай його!|Roots, hold them!
Знову ти. Ліс не втомлюється.|You again. The forest never tires.
Лежи спокійно. Це швидко.|Lie still. This will be quick.
Повертаєшся по шви? Лягай.|Back for your stitches? Lie down.
Вечеря холоне!|Dinner is getting cold!
Стіл ще накрито. Сідай або бийся.|The table is still set. Sit, or fight.
Осколки сходяться, і корона знову ціла. Але всередині лишилося одне порожнє гніздо. Туди ляже те, чого камінь не встиг з’їсти: твій власний відчай.|The shards join and the crown is whole again. But one empty socket remains inside. It waits for what the stone never got to eat: your own despair.
Акаунт|Account
Створити акаунт|Create account
Створити|Create
Перенести на інший пристрій|Move to another device
Ввести код перенесення|Enter a transfer code
Код перенесення|Transfer code
Зараз грає|Playing as
Героїв ще немає|No heroes yet
акт I пройдено|Act I finished
Напиши ім’я, і герої зберігатимуться під ним.|Type a name and your heroes will be saved under it.
Увійти|Sign in
Ім’я|Name
Ім’я акаунта|Account name
Зберігається саме, у цьому браузері. Герої, речі й пройдені акти перейдуть і в наступний акт.|Saved automatically in this browser. Heroes, items and finished acts carry over to the next act.
Скопіюй код і встав його в грі на іншому пристрої. Це знімок: далі герої там і тут ростуть окремо.|Copy the code and paste it into the game on another device. It is a snapshot: heroes grow separately after that.
Скопіювати|Copy
Скопійовано|Copied
Натисни Ctrl+C|Press Ctrl+C
Встав код сюди. Герої з коду замінять героїв тих самих класів у цьому акаунті.|Paste the code here. Heroes from it replace heroes of the same class in this account.
Завантажити героїв|Load heroes
Код не підійшов. Перевір, чи скопійовано його повністю.|The code didn’t work. Check that it was copied in full.
Цей браузер не вміє робити коди. Онови його.|This browser can’t make codes. Update it.
Гравець|Player
Спогад: корона новенька, і молодий король сміється, бо вона завелика на нього.|A memory: the crown is new, and the young king laughs because it is too big for him.
Спогад: королева просить не брати теплий камінь у руки. Він уже взяв.|A memory: the queen begs him not to take the warm stone. He already has.
Спогад: Лісник був його другом. Він перший сказав «ні».|A memory: the Woodsman was his friend. He was the first to say “no”.
Спогад: лікар замку зшиває мертвих, щоб камінь не був голодний.|A memory: the castle healer sews the dead together so the stone won’t go hungry.
Спогад: сходи до підземелля затопили навмисно. Знизу стукали.|A memory: the stairs to the crypt were flooded on purpose. Someone was knocking from below.
Спогад: королева ховає щось синє й холодне під плащем.|A memory: the queen hides something blue and cold beneath her cloak.
Спогад: у тронній залі вже нікого немає, а король усе одно накриває стіл на всіх.|A memory: the throne room is empty, yet the king still sets the table for everyone.
Спогад: він просить її розбити корону. Сам він уже не може.|A memory: he asks her to break the crown. He can no longer do it himself.
Спогад: королева йде на північ із синім каменем. Вона обіцяє повернутися.|A memory: the queen walks north with the blue stone. She promises to return.
Я казав йому не чіпати камінь!|I told him not to touch the stone!
Ліс пам’ятає всіх…|The forest remembers everyone…
Нарешті… тиша…|At last… silence…
О, свіжі руки. Такі мені потрібні.|Ah, fresh hands. Just what I need.
Діти мої, вставайте!|Rise, my children!
Я лише… хотів допомогти…|I only… wanted to help…
Ти приніс мою корону? Чи прийшов по голову?|Did you bring my crown? Or come for my head?
Воно говорить моїм голосом!|It speaks with my voice!
Дякую… знайди її… на півночі…|Thank you… find her… in the north…
А далеко на півночі, під кригою, відгукнулося ще одне серце. Там сто років не тане сніг. І там нічого не гниє.|And far to the north, beneath the ice, another heart answered. The snow there has not melted for a hundred years. And nothing there rots.
Нове вміння, 2 очки долі, 8 характеристик. Здоров’я +10, мана +5|A new skill, 2 fate points, 8 attributes. Life +10, mana +5
Арена|Arena
Арена боса|Boss arena
Тут тихо|It is quiet here
Звідси вийде лише один|Only one will leave
З арени є лише один вихід|There is only one way out of the arena
Здолай господаря арени|Defeat the master of the arena
Портал веде на арену боса|The portal leads to the boss arena
Акт I: Арена|Act I: Arena
Далі|Next
Усі осколки зібрано. Портал на арену відкрито.|All shards found. The arena portal is open.
вивчено|learned
шкода|damage
від речей|from items
Посилення|Boosts
Лишилось|Left
Сила твоєї зброї.|Your weapon’s power.
Поступово лікує.|Heals over time.
Шкода +50%, швидкість +20%.|Damage +50%, speed +20%.
Дається за швидкі вбивства поспіль.|Earned by quick kills in a row.
Кривавий азарт|Blood Rush
Кам’яна шкіра|Stone Skin
Жага крові|Bloodthirst
Вихор|Whirlwind
Око смерті|Eye of Death
Б’єш швидше й сильніше|You strike faster and harder
Удари ворогів слабші|Enemy blows are weaker
Кожен удар лікує|Every hit heals
Біжиш і ухиляєшся краще|You run and dodge better
Удари частіше критичні|Critical hits more often
Подих вулкана|Volcano’s Breath
Поцілунок зими|Winter’s Kiss
Пожирач душ|Soul Eater
Вага гір|Weight of Mountains
Танок лез|Blade Dance
Критичний удар вибухає полум’ям навколо ворога.|A critical hit explodes in flame around the enemy.
Кожен п’ятий удар кличе блискавку, що стрибає між ворогами.|Every fifth hit calls lightning that leaps between enemies.
Удар може скувати ворога кригою на секунду.|A hit may freeze the enemy for a second.
Кожне вбивство повертає 6% здоров’я та мани.|Every kill restores 6% of life and mana.
Важкий удар приголомшує й відкидає всіх поруч.|A heavy hit stuns and throws back everyone nearby.
Критичний удар викидає три летючі клинки.|A critical hit throws three flying blades.
Фінальний бос: Даня|Final boss: Danya
Книга короля|The King’s Book
Безкоронний король Ратмор|Ratmor, the Crownless King
Тримає портал униз, до катакомб. Після удару згори сокира застрягає в землі: бий. Кинута сокира вертається тією ж дорогою. На половині здоров’я біжить рогами вперед: стань перед каменем, і він зачепиться.|Holds the portal down to the catacombs. After an overhead blow his axe sticks in the ground: strike. A thrown axe comes back the same way. At half life he charges horns first: stand in front of a stone and he gets caught.
Зшиває арену нитками між стовпами. Червона смуга каже, де нитка розріже. Крізь натягнуту нитку перекочуйся. Коли смикне всі разом, падає на коліна: бий. Згодом у нього відпадають руки й повзуть самі.|Stitches the arena with threads between the pillars. A red strip shows where a thread will cut. Roll through a tight thread. When he pulls them all at once he drops to his knees: strike. Later his arms fall off and crawl on their own.
Стань перед каменем: він зачепиться рогами|Stand in front of a stone: his horns will catch on it
Червона смуга: тут розріже нитка. Крізь натягнуту нитку перекочуйся|Red strip: a thread will cut here. Roll through a tight thread
Руки відпадають|His arms fall off
Рука Костоправа|The Bonesetter’s arm
відкритий!|open!
Спить на троні, доки не принесеш три осколки. Обрушує кривавий дощ, двічі кличе лицарів, а під кінець шаленіє.|Sleeps on the throne until you bring all three shards. He brings down a rain of blood, calls his knights twice and goes mad near the end.
Акт I|Act I
Акт II|Act II
Акт III|Act III
Прогнилий трон|The Rotten Throne
Скоро: Холодна кров|Soon: Cold Blood
Акт I. Перша локація|Act I. First area
Акт I. Друга локація|Act I. Second area
Акт I. Третя локація|Act I. Third area
Зараз|Now
Почати акт спочатку, герой лишиться|Restart the act, keep the hero
Спадок Ратмора|Ratmor’s Legacy
Воля Ратмора|Ratmor’s Will
Обручка Ратмора|Ratmor’s Wedding Ring
Клятва Ратмора|Ratmor’s Oath
Останній король|The Last King
Розбита корона|The Broken Crown
Книга|Book
Книга останнього короля|Book of the Last King
Боси|Bosses
На троні|On the Throne
Вороги|Enemies
Ватажки|Champions
Герої|Heroes
Рунні слова|Rune Words
Далі|Next
Тримає портал униз, до катакомб. Кидається ривком, б’є по землі, розкидає кільце куль. На половині здоров’я лютішає.|Holds the portal down to the catacombs. He charges, slams the ground and throws a ring of bolts. At half life he turns fiercer.
Складає з мерців нову армію. На половині здоров’я кличе трьох скелетів.|Builds a new army from the dead. At half life he calls three skeletons.
Спить на троні, доки не принесеш три осколки. Двічі кличе лицарів, а під кінець шаленіє.|Sleeps on the throne until you bring all three shards. He calls his knights twice and goes mad near the end.
Ватажки світяться, мають учетверо більше здоров’я й кращу здобич.|Champions glow, have four times the life and drop better loot.
Встав руни в цьому порядку у звичайну річ, де рівно стільки гнізд.|Put the runes in this order into a common item with exactly that many sockets.
Легенда про розробника|Legend of the developer
Легенда про Даню|The Legend of Danya
Він сам обрав ім’я Bloodgem, сам дивився кожен скрін і відправляв броню на перекування, поки вона не стала такою, як треба.|He chose the name Bloodgem himself, checked every screenshot himself and sent the armour back to the forge until it was right.
А в третьому акті на тебе чекатиме фінальний бос. Його звати Даня. Він уже знає, як ти граєш.|And in Act III the final boss will be waiting for you. His name is Danya. He already knows how you play.
Розробник|Developer
Даня|Danya
Даня, розробник гри|Danya, the game’s developer
Вийти з гри|Quit game
Мова: українська|Мова: українська
Древо долі|Tree of Fate
Доля|Fate
Вільних очок долі|Free fate points
Скинути все|Reset all
Тягни мишкою, коліщатко: масштаб. Клік по далекому вузлу бере весь шлях до нього.|Drag to move, wheel to zoom. Clicking a distant node takes the whole path to it.
Тут починається твій шлях|Your path begins here
Звідси починає інший герой|Another hero begins here
Крок долі|Step of fate
Вирішальний вузол: багато дає й багато забирає|Keystone: gives a lot and takes a lot
Уже твоє|Already yours
Клік: взяти|Click to take
, очок|, points
Потрібно очок|Points needed
Бракує очок долі|Not enough fate points
Кривавий слід|Blood Trail
Широкий розмах|Broad Sweep
Лють бою|Battle Fury
Берсерк|Berserker
Гірське серце|Mountain Heart
Дублена шкіра|Tanned Hide
Впертість|Stubbornness
Непохитний|Unshaken
Важка рука|Heavy Hand
Стрибок вовка|Wolf’s Leap
Нюх на слабких|Scent of Weakness
Кривава ціна|Blood Price
Швидкі пальці|Swift Fingers
Туга тятива|Taut Bowstring
У саме серце|Straight to the Heart
Рій стріл|Swarm of Arrows
Око яструба|Hawk’s Eye
Лісова стежка|Forest Path
Тихий крок|Quiet Step
Привид лісу|Forest Ghost
Палаючі наконечники|Burning Tips
Крижаний вітер|Icy Wind
Громовий спис|Thunder Spear
Гнів стихій|Wrath of Elements
Жар|Embers
Попіл|Ashes
Вогняне коло|Ring of Fire
Вічний лід|Eternal Ice
Крижаний панцир|Ice Shell
Глибоке джерело|Deep Wellspring
Серце зими|Heart of Winter
Грозовий розум|Storm Mind
Іскра|Spark
Провідник|Conduit
Чарівна кров|Magic Blood
Гострі кістки|Sharp Bones
Кістяний шквал|Bone Squall
Тиха молитва|Silent Prayer
Повелитель кісток|Bone Lord
Гниль|Decay
Слабкість|Frailty
Чужий біль|Others’ Pain
Чума|Plague
Поклик могили|Call of the Grave
Кістяна варта|Bone Guard
Братство мертвих|Brotherhood of the Dead
Володар могил|Lord of Graves
Праведний гнів|Righteous Anger
Важка булава|Heavy Mace
Світлий удар|Bright Strike
Молот суду|Hammer of Judgement
Кара|Punishment
Стіна|The Wall
Жива фортеця|Living Fortress
Благословення|Blessing
Ранкова служба|Morning Service
Обітниця|Vow
Святий покров|Holy Shroud
Коріння|Roots
Голод звіра|Hunger of the Beast
Серце звіра|Heart of the Beast
Закон зграї|Law of the Pack
Старий вожак|Old Leader
Нічне полювання|Night Hunt
Ватажок|Pack Master
Дихання бурі|Breath of the Storm
Земляний вогонь|Earth Fire
Володар негоди|Storm Lord
Холодний розрахунок|Cold Calculation
Чужа кров|Others’ Blood
Подвійне лезо|Double Blade
Один удар|One Strike
Отруєне лезо|Poisoned Blade
Точний механізм|Precise Mechanism
Порох|Gunpowder
Майстриня пасток|Trap Mistress
Розчинитися|Vanish
Слід у тумані|Trail in the Mist
Друга тінь|Second Shadow
Без обличчя|Faceless
Табір вигнанців|Camp of the Exiled
Тут безпечно. Ворота ведуть у похід|You are safe here. The gate leads out
Ти вже в таборі|You are already in the camp
Поверни крізь синій портал|Return through the blue portal
Іди до воріт|Go to the gate
Ворота|Gate
Назад у похід|Back to the hunt
Коваль|Blacksmith
Знахарка|Healer
Капітан найманців|Mercenary Captain
Старійшина|Elder
«Руни, камені, старе залізо. Клади в куб, а я підкажу, що з того вийде.»|“Runes, gems, old iron. Put it in the cube and I’ll tell you what comes of it.”
«Сядь. Кров змию, рани зашию. А якщо зійшов не на ту стежку, то й долю розплутаю.»|“Sit. I’ll wash the blood and stitch the wounds. And if you took the wrong path, I’ll untangle your fate too.”
Тебе вилікувано, пояс наповнено.|You are healed and your belt is full.
Упізнано речей|Items identified
«Самому там довго не живуть. Мої люди беруть дорого, зате спину не покажуть.»|“No one lasts long out there alone. My people charge a lot, but they never run.”
«Лісник забрав перші три осколки корони. Він стереже портал униз, до катакомб. Знайди осколки й пройди повз нього.»|“The Woodsman took the first three shards of the crown. He guards the portal down to the catacombs. Find the shards and get past him.”
«Під лісом вода піднялася, і мертві прокинулися разом з нею. Костоправ складає з них армію. Без осколків портал до цитаделі не відчиниться.»|“Beneath the forest the water rose, and the dead woke with it. The Bonesetter is building an army from them. Without the shards the portal to the Citadel stays shut.”
«Лишилася цитадель. Коли збереш останні осколки, король прокинеться. Не йди до трону з порожнім поясом.»|“Only the Citadel is left. When you gather the last shards, the King will wake. Don’t go to the throne with an empty belt.”
Осколків знайдено|Shards found
Відкрити чарівний куб|Open the magic cube
Скинути древо долі|Reset the Tree of Fate
Відкрити древо долі|Open the Tree of Fate
слідопитку|a tracker
щитоносця|a shieldbearer
Повернути|Bring back
Найняти|Hire
золота|gold
Поговори зі старійшиною, а тоді йди до воріт.|Talk to the Elder, then go to the gate.
Пізнання|Identify
Портал|Portal
Колись цим краєм правив добрий король Ратмор. Його корона мала п’ять самоцвітів, і доки вони сяяли, землю не чіпали ні мор, ні голод.|Once this land was ruled by the good King Ratmor. His crown held five gems, and while they shone, neither plague nor hunger touched the earth.
Та одного дня з глибин під замком видобули шостий камінь, подарунок Дані. Він був теплий, наче серце, і вмів шепотіти. Його назвали Кривавим самоцвітом.|Then one day a sixth stone was dug from the depths beneath the castle, a gift from Danya. It was warm as a heart, and it could whisper. They called it the Bloodgem.
«Нагодуй мене, і ти не помреш ніколи», обіцяв камінь. Король нагодував його спершу ворогами. Потім друзями. Потім усіма.|“Feed me, and you will never die,” the stone promised. The King fed it his enemies first. Then his friends. Then everyone.
Королева розбила корону об сходи трону, щоб зупинити чоловіка. Осколки розлетілися по всьому краю. Король не помер. Він сидить і гниє разом зі своїм троном.|The Queen shattered the crown on the steps of the throne to stop her husband. The shards flew across the land. The King did not die. He sits and rots together with his throne.
На полі бою ти знаходиш порожню корону. Вона сама лягає тобі на голову. Вона пам’ятає, ким була, і хоче назад свої камені.|On a battlefield you find an empty crown. It settles on your head by itself. It remembers what it was, and it wants its stones back.
Ти варвар із північних гір. Твій клан пішов за корону короля Ратмора й не повернувся.|You are a barbarian from the northern mountains. Your clan went to war for King Ratmor’s crown and never came back.
Ти лучниця з пограниччя. Ти бачила, як ліс помер за одну ніч.|You are a huntress from the borderlands. You saw the forest die in a single night.
Ти чаклунка, вигнана з королівської вежі. Лише ти попереджала, що камінь живий.|You are an enchantress banished from the royal tower. You alone warned them that the stone was alive.
Ти некромант. Мерці цього краю кличуть тебе, бо не можуть заснути.|You are a necromancer. The dead of this land call to you, for they cannot sleep.
Ти останній з ордену храмовників. Ти присягав королю і маєш спинити його.|You are the last of the templar order. You swore an oath to the King, and you must stop him.
Ти друїд, сторож цього лісу. Коли дерева помирали, ти чув кожне.|You are a druid, keeper of this forest. When the trees were dying, you heard every one.
Ти асасинка. Сто років тому твоєму ордену заплатили за голову короля. Замовлення досі відкрите.|You are an assassin. A hundred years ago your order was paid for the King’s head. The contract is still open.
Мертвий ліс. Тут упали перші осколки корони. Птахів немає, а ті, хто ходить між деревами, давно мали б лежати в землі. Лісник стереже портал униз.|The Dead Forest. The first shards of the crown fell here. There are no birds, and those who walk among the trees should have been buried long ago. The Woodsman guards the portal below.
Під лісом лежать королівські катакомби. Коли король відмовився вмирати, вода піднялася, і предки прокинулися разом з нею. Костоправ складає з них нову армію.|Beneath the forest lie the royal catacombs. When the King refused to die, the water rose, and the ancestors woke with it. The Bonesetter is building a new army out of them.
Цитадель. За цими стінами чутно, як б’ється серце, але це не серце короля. Збери останні осколки, і він відчує тебе. Він чекав на корону дуже довго.|The Citadel. Behind these walls you can hear a heart beating, but it is not the King’s. Gather the last shards and he will sense you. He has waited for the crown a very long time.
Меч Ратмора падає на камінь. Уперше за сто років король бачить світанок. «Дякую», каже він і розсипається на порох.|Ratmor’s sword falls on the stone. For the first time in a hundred years the King sees the dawn. “Thank you,” he says, and crumbles to dust.
Осколки сходяться, і корона знову ціла. У лісі озивається перший птах. Мерці лягають там, де стояли.|The shards come together and the crown is whole again. In the forest the first bird sings. The dead lie down where they stood.
Але на троні лишився камінь. Він теплий. Він б’ється. І тепер він шепоче твоє ім’я.|But the stone remains on the throne. It is warm. It beats. And now it whispers your name.
Кінець першого акту.|End of act one.
Ігрове поле|Game field
Карта|Map
Закрити|Close
Додати|Add
Бойовий лук|War Bow
Двосічна сокира|Double Axe
Живе полум’я|Living Flame
Череп володаря|Skull of the Lord
Щит віри|Shield of Faith
Праліс|Primeval Forest
Схрещені клинки|Crossed Blades
Вбити всіх поруч|Kill everyone nearby
Усі вміння на 15|All skills to 15
Усі точки мапи|All map points
Нескінченні запаси|Endless supplies
Скинути адміна|Reset admin
Мапа M: клік переносить куди завгодно. Складність обирай перед босом.|Map M: click teleports anywhere. Pick the difficulty before a boss.
Мапа|Map
Адмін: клік по мапі переносить куди завгодно.|Admin: click the map to teleport anywhere.
Адмін|Admin
Для перевірки: усе відкрито, нескінченні запаси, телепорт до босів|For testing: everything open, endless supplies, teleport to bosses
На весь екран|Full screen
Вийти з повного екрана|Leave full screen
Ще раз Escape: вийти з повного екрана|Escape once more: leave full screen
Цей браузер не вміє повний екран|This browser has no full screen
Клік по синьому вогню переносить до нього. Тягни мишкою, коліщатко: масштаб.|Click a blue flame to travel to it. Drag with the mouse, wheel to zoom.
(ще не відкрито)|(not opened yet)
, ступінь |, tier 
ступінь|tier
Старе багаття|Old Campfire
Крамарів привал|Merchant's Rest
Мисливський вогонь|Hunter's Fire
Останнє тепло|Last Warmth
Кривий дуб|Crooked Oak
Вовчий камінь|Wolf Stone
Могила лісника|Woodsman's Grave
Туманна галява|Misty Glade
Поламаний віз|Broken Cart
Тихе озерце|Quiet Pond
Суха кімната|Dry Chamber
Крамарева ніша|Merchant's Nook
Сторожовий вогонь|Watch Fire
Свічка вдови|Widow's Candle
Затоплені сходи|Sunken Stairs
Кістяний причал|Bone Pier
Комора лікаря|Healer's Store
Іржава решітка|Rusty Grate
Зала предків|Hall of Ancestors
Глибокий колодязь|Deep Well
Нижня варта|Lower Watch
Крамарів склад|Merchant's Store
Вогонь кухні|Kitchen Fire
Каплиця|Chapel
Галерея зброї|Gallery of Arms
Червоний двір|Red Court
Розбита зала|Broken Hall
Вежа дзвонаря|Bell Tower
Кімната королеви|Queen's Chamber
Залізні сходи|Iron Stairs
 (ще не відкрито)| (not opened yet)
Точку відкрито. Натисни M, щоб переноситись|Waypoint opened. Press M to travel
Спершу дійди до цієї точки ногами.|Reach this point on foot first.
З цього місця не перенестись. Вийди за ворота.|You cannot travel from here. Leave through the gate.
Поруч вороги. Спершу відбийся.|Enemies are near. Fight them off first.
Портал до боса|Portal to the boss
Святиня|Shrine
Осколок корони|Crown shard
Мало мани: поки що б’єш звичайним ударом|Low mana: using your basic attack for now
По всіх краях відчинилися вогняні брами. За ними хтось стоїть.|Gates of fire opened across every land. Someone stands behind them.
«Усі мали загинути. Ти теж. Нічого, у мене ще багато брам.»|“Everyone was meant to die. You too. No matter. I have many gates left.”
«Усі мої брами тут зачинено. Такого ще ніхто не робив. Тож познайомимось.»|“All my gates here are shut. No one has ever done that. So let us be introduced.”
«Мене звати Даня. Це я відчиняю брами. Я вбив уже багато світів, і твій буде наступним.»|“My name is Danya. I am the one who opens the gates. I have killed many worlds, and yours is next.”
Хто стоїть за брамами?|Who stands behind the gates?
А в третьому акті на тебе чекатиме фінальний бос. Його імені поки не скажу. Він уже знає, як ти граєш.|And in Act III the final boss will be waiting for you. I will not tell his name yet. He already knows how you play.
Хтось дарує світам камені й відчиняє вогняні брами.|Someone gives worlds stones and opens gates of fire.
Хтось дарує світам камені й відчиняє вогняні брами. Ми даруємо кільця. У них немає каменя. Лише те, що ти втратив.|Someone gives worlds stones and opens gates of fire. We give rings. There is no stone in them. Only what you have lost.
Колись нас було ціле місто. Хтось подарував нам камінь, і ми раділи цілу зиму.|Once we were a whole city. Someone gave us a stone, and we rejoiced all winter.
Ми не знаємо, хто він. Закрий його брами, і він прийде сам.|We do not know who he is. Close his gates, and he will come himself.
Хто відчиняє ці брами?|Who opens these gates?
Тихіше! Якось уночі хтось купив у мене меч. Обличчя не показав.|Hush! One night someone bought a sword from me. He never showed his face.
Ти бачив того, хто за брамами?|Have you seen the one behind the gates?
Лише тінь. Ми тримали міст, нас було три сотні.|Only a shadow. We held a bridge, three hundred of us.
Хто прислав королю камінь?|Who sent the king the stone?
Якби ж ми знали. Подарунок був без підпису. Відтоді й відчиняються брами.|If only we knew. The gift was unsigned. The gates have been opening ever since.
Закривай усі його брами. Коли не лишиться жодної, йому доведеться вийти самому.|Close all of his gates. When none are left, he will have to come out himself.
Хто їх відчиняє?|Who opens them?
Хтось стоїть за ними. Ніхто не бачив його обличчя й не знає імені. Тому закривай усі, які знайдеш.|Someone stands behind them. No one has seen his face or knows his name. So close every one you find.
Розломи згаснуть. А з осколків коваль викує зброю, якої той, за брамами, не чекає.|The rifts will die. And from the shards the blacksmith will forge a weapon the one behind the gates does not expect.
А з осколків коваль викує зброю, якої той, за брамами, не чекає.|And from the shards the blacksmith will forge a weapon the one behind the gates does not expect.
А той, хто за брамами?|And the one behind the gates?
Чого він хоче?|What does he want?
Натисни на кільце, щоб побачити його силу.|Click a ring to see its power.
Надіти кільце|Put on the ring
Перше гніздо кільця порожнє|The first socket of the ring is empty
Ми даруємо кільце. Одне на все життя, і воно вже на твоїй руці.|We give a ring. One for a whole life, and it is already on your hand.
У ньому три гнізда. Перше відкрите, решта розкриються, коли впадуть сторожі брам. Обери перший самоцвіт.|It has three sockets. The first is open. The others will open when the keepers of the gates fall. Choose your first gem.
Самоцвіт Відчаю|Gem of Despair
1 гніздо, клавіша F|Socket 1, the F key
2 гніздо, діє завжди|Socket 2, always active
3 гніздо, спрацьовує сам|Socket 3, triggers by itself
1. Клавіша F|1. The F key
2. Діє завжди|2. Always active
3. Спрацьовує сам|3. Triggers by itself
Клавіша F|The F key
Порожнє гніздо|Empty socket
Відкриється після першого боса|Opens after the first boss
Відкриється після другого боса|Opens after the second boss
коли завдаєш критичного удару|when you land a critical hit
Коли завдаєш критичного удару.|When you land a critical hit.
Спрацьовує коли завдаєш критичного удару.|Triggers when you land a critical hit.
Коли тебе поранили.|When you are wounded.
Спрацьовує коли тебе поранили.|Triggers when you are wounded.
За кожні вісім убитих ворогів.|For every eight enemies killed.
Спрацьовує за кожні вісім убитих ворогів.|Triggers for every eight enemies killed.
Коли лишається мало здоров’я.|When your life runs low.
Спрацьовує коли лишається мало здоров’я.|Triggers when your life runs low.
Після перекату.|After a roll.
Спрацьовує після перекату.|Triggers after a roll.
Обери самоцвіт|Choose a gem
Обрати самоцвіт|Choose a gem
Обери особливість|Choose a trait
Вставити в кільце|Set into the ring
Він ляже в перше гніздо кільця. Його силу випускаєш ти сам клавішею F.|It goes into the first socket of the ring. You release its power yourself with the F key.
Відкрилося друге гніздо. Цей самоцвіт діє завжди, нічого натискати не треба.|The second socket is open. This gem is always active, no key needed.
Відкрилося третє гніздо. Цей самоцвіт спрацьовує сам, коли настає його мить.|The third socket is open. This gem triggers by itself when its moment comes.
Король мертвий, і кільце просить сильнішого. Самоцвіт другого ступеня стане в перше гніздо.|The king is dead, and the ring asks for something stronger. A second tier gem will take the first socket.
Натисни на самоцвіт, щоб побачити його силу.|Click a gem to see its power.
Самоцвіт засяяв у кільці|The gem lit up in the ring
Старий самоцвіт лежить у сумці.|The old gem is in your bag.
Це гніздо ще закрите. Його відкриє вбитий бос.|This socket is still sealed. Killing a boss will open it.
Самоцвіт 1|Gem 1
Самоцвіт 2|Gem 2
Самоцвіт 3|Gem 3
Святилище культу|Cult sanctum
Два однакові самоцвіти Відчаю: один вищого ступеня|Two identical Gems of Despair: one of a higher tier
Він твердне й стає самоцвітом. Два однакові зіллються в один сильніший.|It hardens and becomes a gem. Two identical ones will merge into a stronger one.
Хтось дарує світам камені й відчиняє вогняні брами. Ми даруємо кільце. Одне на все життя, і воно вже на твоїй руці.|Someone gives worlds stones and opens gates of fire. We give a ring. One for a whole life, and it is already on your hand.
Ти варвар із північних гір. Твій предок копав могилу для бога голими руками.|You are a barbarian from the northern mountains. Your ancestor dug the grave of a god with his bare hands.
Ти лучниця з пограниччя. Стріла твого предка досі стримить у серці бога.|You are an archer from the borderlands. Your ancestor’s arrow is still lodged in the heart of the god.
Ти чаклунка, вигнана з королівської вежі. Печать на могилу бога наклала твоя прабаба.|You are an enchantress banished from the royal tower. It was your great-grandmother who sealed the grave of the god.
Ти некромант. Твій предок єдиний чув, як бог помирав, і записав кожне слово.|You are a necromancer. Your ancestor alone heard the god die and wrote down every word.
Ти друїд, сторож цього лісу. Твій предок посадив його на могилі, щоб ніхто не копав.|You are a druid, keeper of this forest. Your ancestor planted it on the grave so that no one would dig.
Ти асасинка. Твоєму роду заплатили за смерть бога. Замовлення досі не виконане.|You are an assassin. Your bloodline was paid for the death of a god. The contract is still open.
Ти останній з ордену храмовників. Твій предок присягнув стерегти могилу бога, і тепер ця присяга твоя.|You are the last of the Templars. Your ancestor swore to guard the grave of the god, and now that oath is yours.
Під цією землею лежить бог. Його поховали так давно, що забули навіть ім’я.|A god lies beneath this land. He was buried so long ago that even his name is forgotten.
Одного вечора король отримав подарунок без підпису. Червоний камінь, теплий, наче серце.|One evening the king received an unsigned gift. A red stone, warm as a heart.
Уночі камінь розплющив око.|At night the stone opened an eye.
І світ почав гнити. Спершу ліс. Потім вода. Потім люди.|And the world began to rot. First the forest. Then the water. Then the people.
Гниль забрала всіх, кого торкнулася. Крім тебе.|The rot took everyone it touched. Except you.
По всьому краю відчинилися вогняні брами. Крізь них він дихає, і все живе гниє.|Gates of fire have opened across the land. He breathes through them, and every living thing rots.
«Чую кров того, хто мене поховав. Отже, лишився нащадок.»|“I smell the blood of the one who buried me. So there is a descendant left.”
«Лісник просив пробачення в дерев. Вони його вже не чують, вони гниють. А ти чомусь ні.»|“The Forester begged the trees for forgiveness. They no longer hear him, they are rotting. And you, somehow, are not.”
«Ти досі не гниєш. Кров твого предка була такою ж упертою.»|“Still you do not rot. Your ancestor’s blood was just as stubborn.”
Осколки сходяться, і корона знову ціла. На ній проступають літери. Це ім’я короля.|The shards come together and the crown is whole again. Letters rise upon it. It is the king’s name.
«Мої брами тут зачинено. Що ж, почуй ім’я, яке твій рід забув.»|“My gates here are shut. Very well. Hear the name your bloodline forgot.”
«Я Морґраан, Отець Гнилі. Я згноїв сотню світів, і твій буде наступним.»|“I am Morgraan, Father of Rot. I have rotted a hundred worlds, and yours is next.”
«Три камені тримають мою могилу відкритою. Один згас. Спробуй дістатися до решти, нащадку.»|“Three stones hold my grave open. One has gone out. Try to reach the others, descendant.”
Бог, якого колись поховали під нашою землею. Він гниє й не може вмерти, тому гноїть усе довкола.|The god who was buried beneath our land. He rots and cannot die, so he rots everything around him.
Крізь кожен розлом він дихає на ліс. А тримає їх відкритими осколок корони, що сидить усередині.|He breathes on the forest through every rift. A shard of the crown inside each one holds it open.
Лісника більше немає. Але гниль пішла у воду під лісом.|The Forester is gone. But the rot has seeped into the water under the forest.
А бог?|And the god?
Лежить і слухає. Хай чує, що ти йдеш.|He lies there and listens. Let him hear that you are coming.
Щоб згнило все. Тоді він уже не буде сам.|For everything to rot. Then he will no longer be alone.
Сотня світів до нашого вже згнила. Його треба вбити, а не поховати вдруге.|A hundred worlds before ours have already rotted. He must be killed, not buried a second time.
Гниль тебе не бере. Ритуал тебе не вбив, і другого такого немає.|The rot cannot take you. The ritual did not kill you, and there is no other like you.
Розломи згаснуть. А з осколків коваль викує зброю, якої бог не чекає.|The rifts will die. And from the shards the blacksmith will forge a weapon the god does not expect.
Бог, кажуть. Я з богами не торгую, вони не платять.|A god, they say. I do not trade with gods, they never pay.
А гниль?|And the rot?
А гниль торгує. Он два вози яблук забрала за ніч.|The rot does trade. It took two cartloads of apples in one night.
Що там, за брамами?|What is behind the gates?
Ми тримали міст, нас було три сотні. А потім звідти дихнуло.|We held a bridge, three hundred of us. And then something breathed out of there.
Залізо взялося іржею, а люди чорніли просто на очах.|The iron turned to rust, and men went black before my eyes.
Той, хто спав під землею. Цей камінь то шматок його серця.|The one who slept beneath the earth. That stone is a piece of his heart.
Закрий брами. Погаси три камені в нашому краї. А далі йди за духом і доверши те, що він колись почав.|Close the gates. Put out the three stones in our land. Then follow the spirit and finish what he once began.
Чому саме я?|Why me?
Бо гниль тебе не бере. Навіть ритуал тебе не вбив.|Because the rot cannot take you. Even the ritual did not kill you.
А якщо я не впораюся?|And if I fail?
Тоді згниє все. Іди вже, не лякай старого.|Then everything rots. Off you go, do not scare an old man.
Бог під землею прокинувся, і світ гниє. Але гниль тебе не взяла. Ти нащадок того, хто його поховав.|The god beneath the earth has woken, and the world is rotting. But the rot did not take you. You are the descendant of the one who buried him.
Кільце на твоїй руці належало твоєму предкові. Тепер воно твоє назавжди.|The ring on your hand belonged to your ancestor. Now it is yours forever.
Колись нас було ціле місто. Потім прийшла гниль, і воно почорніло за одну зиму.|Once we were a whole city. Then the rot came, and it turned black in a single winter.
Лишилися ті, кому вже нічого втрачати. Так і з’явився культ.|Only those with nothing left to lose remained. That is how the cult began.
Ні. Ти. Ми лише берегли кільце, доки не знайдеться нащадок.|No. You will. We only kept the ring until the descendant was found.
Скоро: Чорна кров|Soon: Black Blood
Акт IV|Act IV
Фінал: Серце гнилі|Finale: The Heart of Rot
Акт I. Прогнилий трон|Act I. The Rotten Throne
Акт I: |Act I: 
Сухий склеп|The Dry Crypt
Двір цитаделі|The Citadel Yard
Лігво гнилі|The Den of Rot
Мертве лігво|The Dead Den
Літописець|The Chronicler
Старий молот|The Old Hammer
Мідний дзвін|The Copper Bell
Срібний дзвін|The Silver Bell
Чорний дзвін|The Black Bell
мідний|copper
срібний|silver
чорний|black
Дзвони|Bells
Серце гнилі|Heart of Rot
Матка гнилі|Mother of Rot
Тюремник|The Jailer
«Дай-но гляну, що ти приніс. Я пам’ятаю кожну річ у цьому краї.»|“Let me see what you have brought. I remember every item in this land.”
Сідай. У мене є історія й немає чорнила.|Sit down. I have a story and no ink.
Сто років у клітці, а почерк не зіпсувався.|A hundred years in a cage, and my handwriting is still fine.
Хто такий цей бог?|Who is this god?
Його ім’я я записав і одразу з’їв сторінку. Такі імена краще не залишати на столі.|I wrote down his name and ate the page at once. Names like that are best not left on a desk.
То ти знаєш, як його звати?|So you know what he is called?
Знаю. І він знає, що я знаю. Тому й клітка.|I do. And he knows that I know. Hence the cage.
Що ти пишеш про мене?|What do you write about me?
Поки що мало. Ритуал тебе не вбив, і це вже цікаво.|Not much yet. The ritual did not kill you, and that is already interesting.
І ще: зброю тримаєш трохи криво. Але сторінок у мене багато.|Also: you hold your weapon a little crooked. But I have plenty of pages.
Як убити бога?|How do you kill a god?
Так само, як і всіх: спершу забери серце. Свої він роздав сторожам. Три з них у цьому краї, одне в королівських грудях.|The same way as anyone: first take the heart. He gave his away to his guards. Three of them are in this land, one in the king’s chest.
Нагорода: 2 очки вмінь|Reward: 2 skill points
Нагорода: Літописець у таборі задарма впізнає всі речі|Reward: the Chronicler identifies all items in camp for free
Нагорода: коваль викує зброю печаті|Reward: the blacksmith forges the seal weapon
Десь у Мертвому лісі гниль народжує потвор. Знайди лігво й убий усіх до останнього.|Somewhere in the Dead Forest the rot is breeding monsters. Find the den and kill every last one.
У катакомбах замкнено Літописця. Клітку відчинять три дзвони, якщо вдарити в них у правильному порядку.|The Chronicler is locked in the catacombs. Three bells will open his cage if struck in the right order.
Тюремник стереже в цитаделі старий молот. Здолай його й забери молот.|The Jailer guards an old hammer in the citadel. Defeat him and take the hammer.
І ще одне. Десь у лісі є лігво, де гниль народжує потвор. Поки воно живе, ліс не очистити.|One more thing. Somewhere in the forest is a den where the rot breeds monsters. While it lives, the forest cannot be cleansed.
Увійди туди й убий усіх. До останнього.|Go in and kill them all. Every last one.
І ще одне. Десь там замкнено Літописця. Він єдиний, хто знає, як убити бога.|One more thing. The Chronicler is locked up down there. He alone knows how to kill a god.
Клітку тримають три дзвони. Бий у такому порядку|Three bells hold the cage shut. Strike them in this order
Помилишся, і прокинуться мертві.|Get it wrong and the dead will wake.
І останнє. Коваль просить старий молот. Ним колись викували печать на могилі.|One last thing. The blacksmith asks for an old hammer. It once forged the seal on the grave.
Молот стереже Тюремник. Він більший за двері, тож не розминетеся.|The Jailer guards the hammer. He is bigger than the door, so you will not miss him.
Лігво вичищено|The den is cleared
Убий усіх у лігві. Лишилося: |Kill everything in the den. Left: 
Знайди лігво гнилі й вичисти його|Find the Den of Rot and clear it
Літописця звільнено|The Chronicler is free
Звільни Літописця з клітки|Free the Chronicler from the cage
Звільни Літописця|Free the Chronicler
Старий молот у тебе|You have the old hammer
Забери старий молот|Take the old hammer
Здолай Тюремника й забери молот|Defeat the Jailer and take the hammer
Завдання виконано|Quest complete
Нагорода старійшини|The Elder’s reward
Отримано очки вмінь: |Skill points gained: 
Натисни K і вивчи нове вміння|Press K and learn a new skill
Три дзвони озвалися. Клітку Літописця відчинено.|All three bells have answered. The Chronicler’s cage is open.
озвався. Далі|has answered. Next
Не той дзвін. Мертві прокинулися, починай спочатку.|Wrong bell. The dead have woken, start over.
Клітку тримають три дзвони|Three bells hold the cage shut
Нарешті. Я вже почав писати на стіні пальцем.|At last. I had started writing on the wall with my finger.
Ти Літописець?|Are you the Chronicler?
Був. Тепер я ще й людина, яка дуже хоче супу.|I was. Now I am also a man who really wants soup.
Ритуал тебе не вбив. Я піду з тобою. Хтось мусить це записати.|The ritual did not kill you. I will come with you. Someone has to write this down.
Ходімо в табір|Let us go to the camp
Літописець чекатиме в таборі. Він задарма впізнає всі твої речі.|The Chronicler will wait in the camp. He identifies all your items for free.
Тюремник ще живий. Молот не зрушити.|The Jailer still lives. The hammer will not budge.
Віднеси молот ковалю. Він викує ним твою зброю.|Take the hammer to the blacksmith. He will reforge your weapon with it.
Лігво мертве. Крізь стелю вперше за рік падає світло.|The den is dead. For the first time in a year light falls through the ceiling.
Повертайся до старійшини по нагороду.|Return to the Elder for your reward.
Повернися до старійшини по нагороду|Return to the Elder for your reward
У лігві лишилося ворогів: |Enemies left in the den: 
Вихід до лісу|Exit to the forest
Тут уже тихо|It is quiet here now
Убий усіх до останнього|Kill every last one
Серця гнилі|Hearts of Rot
Розбий усі три: вони його захищають|Break all three: they shield him
Він беззахисний|He is defenceless
Бий зараз!|Strike now!
захищений|shielded
вчасно!|perfect!
Клітка відчинена|The cage is open
Клітка Літописця|The Chronicler’s cage
Порожній вівтар|Empty altar
Завдання першого акту|Quests of Act I
Завдання|Quests
Ще попереду|Still ahead
Виконано|Done
Розломи: |Rifts: 
Розломи закрито. |Rifts closed. 
Розломи закрито|Rifts closed
Короля повалено.|The king has fallen.
Здолай короля Ратмора на його троні.|Defeat King Ratmor on his throne.
Дійди до короля Ратмора.|Reach King Ratmor.
IV. Прогнилий трон|IV. The Rotten Throne
Коваль викував зброю печаті|The blacksmith forged the seal weapon
Усі властивості сильніші на третину. Гнізд для каменів: |All properties are a third stronger. Gem sockets: 
Викувати зброю печаті|Forge the seal weapon
«Печать»|“Seal”
Закрий розлом|Close the rift
Закрий розломи: |Close the rifts: 
Закрий три розломи й забери осколки корони|Close three rifts and take the crown shards
Усе зроблено. Повернися до старійшини (T)|All done. Return to the Elder (T)
Розломи закрито. Лишилося ще одне завдання, глянь у журнал (J).|Rifts closed. One quest remains, check the journal (J).
Упізнано речей: |Items identified: 
Одна з них навіть непогана.|One of them is even decent.
Самоцвіт|Gem
немає|none
Лісник просив пробачення в дерев. Тепер у лісі тихо, і вперше за рік десь озвався птах.|The Forester begged the trees for forgiveness. The forest is quiet now, and for the first time in a year a bird sings somewhere.
Вода в катакомбах спадає. Мертві лягають назад, кожен на своє місце.|The water in the catacombs is sinking. The dead lie back down, each in their own place.
Той, хто розсилає ці камені, так і не показався. До нього ще дуже далеко.|Whoever sends these stones never showed himself. He is still very far away.
У ньому три гнізда. Перше відкрите, і в ньому вже є камінь. Решту камені носять у собі сторожі брам. Убий їх і забери.|It has three sockets. The first is open, and there is already a stone in it. The gate wardens carry the other stones inside them. Kill them and take the stones.
Взяти кільце|Take the ring
Самоцвіт у кільці|Gem in the ring
Перший самоцвіт|First gem
Нові самоцвіти випадають із босів.|New gems drop from bosses.
Решту вибивай із босів.|Win the rest from bosses.
Стій. Ти вже ледве дихаєш.|Stop. You can barely breathe.
Я сторожу це місце сто років і втомився від крику. Двері за твоєю спиною відчинені.|I have guarded this place for a hundred years and I am tired of the screaming. The door behind you is open.
Іди. Я відвернуся.|Go. I will look away.
Втекти|Run away
Лишитися й битися|Stay and fight
Дурний. Зате чесний.|A fool. But an honest one.
Ти не відступив: здоров’я повернулося, а удари стали сильнішими.|You did not back down: your life returns and your blows grow stronger.
Ти нікуди не йдеш.|You are not going anywhere.
Ти лишаєшся тут.|You are staying here.
Ти лишився тут|You stayed here
Скоро|Soon
Табір уже зовсім поруч|The camp is very close
Дійди до табору, іди на вогні|Reach the camp, follow the fires
Підійди до тіні|Approach the shadow
Поле біля табору|Field near the camp
Попереду видно вогні|Fires are visible ahead
Нарешті вогні. Там мають бути люди.|Fires at last. There must be people there.
Чому вартові мовчать?|Why are the guards silent?
Це не ворота!|That is not a gate!
Невідома тінь|Unknown Shadow
Портал відкриє лише тінь|Only the shadow can open the portal
Портал у табір відкрито. Він за спиною тіні.|The portal to the camp is open, behind the shadow.
Ті ворота були несправжні. Я мусив забрати тебе раніше, ніж це зробить гниль.|That gate was not real. I had to take you before the rot did.
Хто ти?|Who are you?
Тінь. Більше тобі поки знати не треба.|A shadow. You need not know more for now.
Гниль забирає кожного, кого торкнеться. А тебе не взяла. Отже, обрано тебе.|The rot takes everyone it touches. It did not take you. So you are the chosen one.
Той, хто її насилає, дуже далеко звідси. Ти маєш дійти до нього й убити.|The one who sends it is very far from here. You must reach him and kill him.
Голими руками?|With my bare hands?
Візьми кільце. У ньому три гнізда й поки що один самоцвіт. Здолаєш сторожа брами, і я прийду з наступним.|Take the ring. It has three sockets and only one gem so far. Defeat a gate warden and I will come with the next one.
Бо твій предок уже раз його поховав. Кров пам’ятає, навіть коли люди забули.|Because your ancestor buried him once already. Blood remembers even when people forget.
А якщо я відмовлюся?|And if I refuse?
Тоді повертайся в поле. Там якраз темніє.|Then go back to the field. It is getting dark there.
Перший упав. Я ж казав, що прийду.|The first has fallen. I told you I would come.
Ти стежиш за мною?|Are you following me?
Я тінь. Мені більше нема чого робити.|I am a shadow. I have nothing else to do.
Сторож носив у собі три самоцвіти. Забереш один.|The warden carried three gems inside him. You will take one.
Другий. Тепер вони знають про тебе.|The second. Now they know about you.
Хто вони?|Who are they?
Ті, кому подобається, як пахне гниль.|Those who like the smell of rot.
Обирай. Решту я заберу в темряву.|Choose. I will take the rest into the dark.
Король мертвий. Але камінь йому хтось подарував, і той хтось не тут.|The king is dead. But someone gave him that stone, and that someone is not here.
Тоді де?|Then where?
Далі. За холодом. Туди ще треба дійти.|Further. Beyond the cold. You still have to get there.
Цей самоцвіт сильніший за попередні. Обирай.|This gem is stronger than the others. Choose.
П’ять тисяч років тому люди здолали бога. Але вбити його не змогли.|Five thousand years ago people defeated a god. But they could not kill him.
Тоді дух приспав його особливим сувоєм. Рівно на п’ять тисяч років.|Then a spirit put him to sleep with a special scroll. For exactly five thousand years.
Він спав під землею, і всі забули, що він там.|He slept beneath the earth, and everyone forgot he was there.
П’ять тисяч років минуло. Він прокинувся.|Five thousand years have passed. He has awakened.
Його слуги віддають людей гнилі. Думають, що бог від цих ритуалів міцнішає, та від них лише дужче гниє світ.|His servants give people to the rot. They think these rituals make the god stronger, but all they do is rot the world faster.
Один ритуал правили над тобою. Гниль мала забрати тебе, але не змогла.|One ritual was performed on you. The rot was meant to take you, but it could not.
Цього разу ніякого сну. Убий його до кінця, щоб він більше ніколи не прокинувся.|No more sleep this time. Kill him for good, so that he never wakes again.
Ти чаклунка, вигнана з королівської вежі. Сувій, що приспав бога, написала жінка з твого роду.|You are a sorceress banished from the royal tower. The scroll that put the god to sleep was written by a woman of your bloodline.
Ти некромант. Твій предок єдиний чув, що бог шепотів, засинаючи, і записав кожне слово.|You are a necromancer. Your ancestor alone heard what the god whispered as he fell asleep, and wrote down every word.
Ти йдеш уже третю ніч|You have been walking for three nights
Попереду табір!|A camp ahead!
Стоп. Що за чортівня з ним?|Wait. What the hell is wrong with it?
Іди стежкою крізь ліс|Follow the path through the forest
Підійди до табору|Approach the camp
Підійди до духа|Approach the spirit
Спершу дійди до табору|Reach the camp first
Дух безодні|Spirit of the Abyss
Безодня з духом|The Abyss with the spirit
Безодня|The Abyss
Де я? Там був табір...|Where am I? There was a camp...
Прокинься.|Wake up.
Табору немає. Його вже з’їла гниль. Я вихопив тебе в останню мить.|There is no camp. The rot has already eaten it. I pulled you out at the last moment.
Дух. Я чекав тут п’ять тисяч років.|A spirit. I have waited here for five thousand years.
Ти той, кого ми шукали.|You are the one we were looking for.
Ти та, кого ми шукали.|You are the one we were looking for.
Ти повинен змінити цей світ.|You must change this world.
Візьми кільце. У ньому три гнізда.|Take the ring. It has three sockets.
Перший камінь стріляє, коли ти накажеш. Другий діє завжди. Третій спрацьовує сам, коли настає його мить.|The first stone fires at your command. The second always works. The third triggers by itself when its moment comes.
Зараз обери один. Другий і третій вирвеш у босів.|Choose one now. You will tear the second and the third out of the bosses.
Бо ритуал тебе не вбив. Усіх інших убив.|Because the ritual did not kill you. It killed everyone else.
Тоді сиди тут зі мною. Наступні п’ять тисяч років.|Then sit here with me. For the next five thousand years.
Обрати здібність|Choose an ability
Обери здібність|Choose an ability
Я дух. Мені більше нема чого робити.|I am a spirit. I have nothing else to do.
Обери другий камінь. Він діє завжди.|Choose the second stone. It always works.
Обери третій камінь. Він спрацює сам, коли настане його мить.|Choose the third stone. It will trigger by itself when its moment comes.
Він за спиною духа.|It is behind the spirit.
О, привіт. А ти що тут робиш? До нас давно ніхто живий не заходив.|Oh, hello. What are you doing here? Nobody alive has come to us in a long time.
Мене прислав дух. Треба вбити короля Ратмора.|A spirit sent me. King Ratmor must die.
Ха! Отак одразу, головного? До нього ще треба дійти.|Ha! The big one, just like that? You have to reach him first.
Він сидить у цитаделі, а дорога туди закрита. Спершу зроби кілька справ. Ось перша.|He sits in the citadel, and the road there is closed. Do a few jobs first. Here is the first one.
А тоді йди в табір і знайди короля Ратмора. Він служить богові. Убий його.|Then go to the camp and find King Ratmor. He serves the god. Kill him.
Дух безодні має для тебе подарунок. Портал до нього стоїть у таборі.|The Spirit of the Abyss has a gift for you. The portal to him stands in the camp.
Портал до духа|Portal to the spirit
Лігво замовкло. Я почув це навіть звідси.|The den has gone silent. I heard it even from here.
Тримай. Мертвим фляги ні до чого.|Take this. The dead have no use for flasks.
Літописець на волі. Тепер буде кому записати, чим усе скінчиться.|The Chronicler is free. Now someone can write down how it all ends.
А тобі знадобиться більше сили.|And you will need more strength.
Молот знову в руках, які знають, що з ним робити. Добре.|The hammer is back in hands that know what to do with it. Good.
Останній подарунок перед королем.|The last gift before the king.
Узяти подарунок|Take the gift
Подарунок духа|Gift of the spirit
Фляг здоров’я й мани тепер на одну більше|You now carry one more life and mana flask
Отримано характеристики: 5|Attribute points gained: 5
Король мертвий. Але той, кому він служив, не спить.|The king is dead. But the one he served is not asleep.
Він далі. За холодом. Чекай.|He is further away. Beyond the cold. Wait.
Брама відчинена. Ратмор за нею.|The gate is open. Ratmor is behind it.
Убий його.|Kill him.
Ратмор живий, поки ти стоїш тут.|Ratmor lives while you stand here.
Роби, що просить старійшина. Дорога до короля лежить через це.|Do what the elder asks. The road to the king lies through it.
Виконуй завдання табору. За кожне я щось дам.|Do the camp's quests. I will give you something for each.
Табір|Camp
Ліва кнопка: бити|Left button: attack
Ліва кнопка: йти й бити|Left button: walk and attack
Ходи клавішами WASD, бий лівою кнопкою|Walk with WASD, attack with the left button
Усі, хто був поруч, загинули. Вижила лише ти. І прокинулася сама, посеред лісу.|Everyone around you died. Only you survived. You woke up alone, in the middle of a forest.
Усі, хто був поруч, загинули. Вижив лише ти. І прокинувся сам, посеред лісу.|Everyone around you died. Only you survived. You woke up alone, in the middle of a forest.
Один такий ритуал провели й над тобою. Він мав тебе вбити.|One such ritual was performed on you too. It was meant to kill you.
Десь тут мають бути люди|There must be people somewhere here
Я жива... Треба когось знайти.|I am alive... I must find someone.
Я живий... Треба когось знайти.|I am alive... I must find someone.
О, табір! Зараз піду туди.|Oh, a camp! I am going there.
Серце Лісника|Heart of the Woodsman
Серце Костоправа|Heart of the Bonesetter
Серце Ратмора|Heart of Ratmor
Серце Лісника. Саме воно й потрібне.|The Woodsman's heart. Just what we need.
Навіщо воно тобі?|What do you need it for?
Сувій їсть їхню силу. Дивися: перші руни вже горять.|The scroll eats their power. Look: the first runes are already burning.
А тепер твоя черга. Три самоцвіти. Обирай один.|Now it is your turn. Three gems. Choose one.
Серце Костоправа. Сувій уже дихає.|The Bonesetter's heart. The scroll is breathing already.
Богові це не сподобається.|The god will not like this.
Він уже ворушиться. Йому страшно.|He is stirring already. He is afraid.
Знову три самоцвіти. Обирай один.|Three gems again. Choose one.
Серце Ратмора. Усі три.|Ratmor's heart. All three.
Тепер його можна вбити?|Can he be killed now?
Ще ні. Сувій зробив його слабшим, але в інших краях є інші серця.|Not yet. The scroll has made him weaker, but there are other hearts in other lands.
Візьми самоцвіт, сильніший за попередні. Шлях буде довгий.|Take a gem stronger than the others. The road will be long.
Серць у сувої: |Hearts in the scroll: 
Бог уже слабший, але ще не настільки, щоб його вбити. Решта сердець далі, за холодом.|The god is weaker, but not weak enough to be killed. The other hearts are further away, beyond the cold.
Чекай.|Wait.
Брама відчинена. Лісник за нею. Принеси мені його серце.|The gate is open. The Woodsman is behind it. Bring me his heart.
Брама відчинена. Костоправ за нею. Принеси мені його серце.|The gate is open. The Bonesetter is behind it. Bring me his heart.
Брама відчинена. Ратмор за нею. Принеси мені його серце.|The gate is open. Ratmor is behind it. Bring me his heart.
Портал до мене завжди стоїть у таборі.|The portal to me always stands in the camp.
Серце вже в сувої. Зараз відправлю тебе далі.|The heart is already in the scroll. I will send you on in a moment.
Тримайся.|Hold on.
Тебе мав убити ритуал. А ти дихаєш. Тому я тебе й забрав.|The ritual was meant to kill you. Yet you breathe. That is why I took you.
Той, хто приспав бога. Це мій сувій тримав його п’ять тисяч років.|The one who put the god to sleep. It was my scroll that held him for five thousand years.
Тепер сувій ослаб. Але якщо його посилити, він забере в бога силу. І тоді бога можна буде вбити.|Now the scroll has weakened. But if we strengthen it, it will take the god's power away. Then he can be killed.
Що для цього треба?|What does it take?
Серця його сторожів. Принеси їх мені, і сувій оживе.|The hearts of his wardens. Bring them to me, and the scroll will come alive.
Убий їх усіх і закінчи це.|Kill them all and end this.
Я допоможу. Візьми кільце. Я дам тобі силу, якою колись користувався сам.|I will help. Take the ring. I will give you the power I once used myself.
Зараз обери одну, вона буде на клавіші F.|Choose one now, it will be on the F key.
За кожне серце дам обрати ще: силу, що діє завжди, силу, що спрацьовує сама, або нову на F.|For every heart you may choose more: a power that always works, a power that triggers by itself, or a new one on F.
Мене прислав дух. Треба вбити сторожів бога. Головний у них король Ратмор.|A spirit sent me. The god's wardens must die. King Ratmor is their leader.
Слухай духа. Він скаже, що робити, а портал до нього стоїть у нас.|Listen to the spirit. He will tell you what to do, and the portal to him stands here.
Дух кличе. Портал до нього тут, у таборі.|The spirit is calling. The portal to him is here, in the camp.
Дух уже все сказав. Ворота он там.|The spirit has said everything. The gate is over there.
Розпитати|Ask questions
Перше серце носить Лісник. Він у Мертвому лісі, але дорога до нього закрита.|The Woodsman carries the first heart. He is in the Dead Forest, but the way to him is closed.
Бог відкрив у лісі три розломи.|The god opened three rifts in the forest.
Щоб згнило все, як він сам.|For everything to rot, like himself.
Сотня світів до нашого вже згнила. Цього разу його треба вбити, а не приспати.|A hundred worlds before ours have rotted. This time he must be killed, not put to sleep.
Повертайся до духа по нагороду.|Return to the spirit for your reward.
Повернися до духа по нагороду|Return to the spirit for your reward
Спершу візьми завдання в духа. Портал до нього в таборі.|Take a quest from the spirit first. The portal to him is in the camp.
Усі розломи закрито. Натисни T і віднеси осколки духові.|All rifts are closed. Press T and take the shards to the spirit.
Поговори з духом|Speak to the spirit
Увійди в портал до духа|Enter the portal to the spirit
Повернися до духа по завдання (T)|Return to the spirit for a quest (T)
Віддай осколки духові|Give the shards to the spirit
Усе зроблено. Повернися до духа (T)|All done. Return to the spirit (T)
Нагорода духа|The spirit's reward
Його силу випускаєш ти сам клавішею F.|You release its power yourself with the F key.
Три різні сили. Забрати можна лише одну.|Three different powers. You can take only one.
Пасивна|Passive
Спрацьовує сама|Triggers by itself
Нова на F|New on F
Це гніздо ще закрите. Його відкриє дух після боса.|This socket is still closed. The spirit will open it after a boss.
Дух відкриє його після боса, якщо обереш цю силу|The spirit will open it after a boss if you choose this power
ходити|walk
Хто погасив вогні?|Who put out the fires?
Пусти!|Let go!
Пробудження|Awakening
Голос із безодні|Voice from the Abyss
Повернися в табір (T)|Return to the camp (T)
Повернися до духа (T)|Return to the spirit (T)
Повернися в похід|Return to the expedition
Убий Лісника|Kill the Woodsman
Убий Костоправа|Kill the Bonesetter
Убий Ратмора|Kill Ratmor
Король повалений|The king has fallen
Акт перший пройдено|Act one completed
Гниль розповзається від нього. Частина світу вже мертва, решта ще тримається.|The rot spreads from him. Part of the world is already dead, the rest still holds.
Та гниль тебе не взяла. З усіх, кого привели, вижила лише ти. І прокинулася сама, посеред лісу.|But the rot did not take you. Of all those they brought, only you survived. You woke up alone, in the middle of a forest.
Та гниль тебе не взяла. З усіх, кого привели, вижив лише ти. І прокинувся сам, посеред лісу.|But the rot did not take you. Of all those they brought, only you survived. You woke up alone, in the middle of a forest.
То була омана гнилі. Справжній табір далі, і до нього вона ще не дійшла.|That was a trick of the rot. The real camp is further on, and the rot has not reached it yet.
Нам тут пощастило. Гниль до нас ще не дійшла. Але вона вже за лісом.|We are lucky here. The rot has not reached us yet. But it is already beyond the forest.
Щоб її спинити, доведеться йти просто крізь заражені землі.|To stop it, you will have to walk straight through the infected lands.
Дивися. Оце твій світ.|Look. This is your world.
Гниль забрала ще не все. На заході люди живуть, як жили.|The rot has not taken everything. In the west people live as they always have.
Але вона повзе. А бог сидить у самому її серці.|But it is creeping. And the god sits in its very heart.
До нього веде лише одна дорога: крізь заражені землі.|Only one road leads to him: through the infected lands.
Показати карту|Show the map
Карта світу (N)|World map (N)
Карта світу|World map
Чистий світ|Clean world
Заражений світ|Infected world
Ти тут|You are here
Копійниця|Spearmaiden
Монах|Monk
Голі руки й серія, що дедалі довша та швидша.|Bare hands and a combo that grows ever longer and faster.
Кулаки|Fists
Кам’яний кулак|Stone Fist
Прямий удар, що дістає і ворога, який стоїть позаду.|A straight blow that also reaches the enemy standing behind.
Дощ долонь|Rain of Palms
Град швидких ударів. Що довша серія, то їх більше.|A hail of quick strikes. The longer the combo, the more of them.
Підсічка|Leg Sweep
Б’є по ногах довкола й валить ворогів на землю.|Strikes the legs all around and knocks enemies to the ground.
Політ коліном|Flying Knee
Влітаєш коліном у першого ворога. Серія за цей час не згасає.|You fly knee first into the first enemy. The combo does not fade meanwhile.
Сто восьмий удар|Hundred and Eighth Blow
Уся вервиця в одному ударі. Що більше намистин, то він страшніший.|The whole string of beads in one blow. The more beads, the more terrible it is.
Дихання|Breath
Рівне дихання|Even Breath
Більше здоров’я, а серія довше не згасає.|More life, and the combo takes longer to fade.
Видих|Exhale
Віддаєш вервицю, і рани гояться.|You give up the beads and your wounds heal.
Легка стопа|Light Foot
Частіше ухиляєшся й швидше бігаєш.|You dodge more often and run faster.
Затриманий подих|Held Breath
П’ять секунд серія не згасає, і ніхто її не зіб’є.|For five seconds the combo does not fade and nobody can break it.
Давня присяга|Old Oath
Кожна намистина додає шкоди й гасить удари по тобі.|Every bead adds damage and softens the blows you take.
Далека долоня|Far Palm
Стиснене повітря б’є ворога здаля.|Compressed air strikes an enemy from afar.
Тупіт|Stomp
Б’єш ногою об землю: вороги відлітають і завмирають.|You stamp the ground: enemies fly back and freeze in place.
Луна|Echoing Hands
Десять секунд кожен твій удар повторюється на сусідньому ворогові.|For ten seconds every blow of yours repeats on a nearby enemy.
Іскри з-під рук|Sparks off the Hands
Коли серія від десяти намистин, удари б’ють блискавкою по сусідах.|From ten beads on, your blows strike neighbours with lightning.
Кам’яна долоня|Stone Palm
З землі виростає кам’яна рука, хапає ворогів і стискає.|A stone hand grows out of the ground, grabs enemies and squeezes.
Перехоплення|Interception
Удар у мить, коли ворог замахнувся, зриває його атаку й додає п’ять намистин. Бос від цього лише слабшає.|A blow at the moment an enemy winds up breaks its attack and adds five beads. A boss is only weakened by it.
Вдале перехоплення приголомшує й сусідів.|A successful interception stuns the neighbours too.
Після вдалого можна майже одразу перехопити ще раз.|After a successful one you can intercept again almost at once.
Розсипана вервиця|Scattered Beads
Намистини розлітаються по всіх довкола. Половина повертається до тебе.|The beads fly at everyone around. Half of them return to you.
Намистини летять далі й пробивають ворогів наскрізь.|The beads fly farther and pierce enemies.
Повертаються три чверті намистин.|Three quarters of the beads return.
Серія тримається довше на|The combo holds longer by
Кожна намистина лікує|Each bead heals
Кожна намистина:|Each bead:
Повна вервиця гасить|A full string absorbs
Луна б’є на|The echo strikes for
Іскра:|Spark:
Забирає всю вервицю|Spends the whole string of beads
Спершу набери бодай п’ять намистин|Gather at least five beads first
Ти й так цілий|You are already at full health
серію збито|combo broken
перехоплено|intercepted
Дзвін без язика|Bell Without a Tongue
Удар по дзвону, якого немає. Чотири хвилі гулу розходяться від тебе й глушать ворогів.|A blow on a bell that is not there. Four waves of its hum spread from you and stun enemies.
Кожен дванадцятий удар гуде: хвиля б’є всіх довкола.|Every twelfth blow hums: a wave strikes everyone around.
Тиша|Silence
Довкола тебе западає тиша. П’ять секунд чужі стріли в ній зникають, а вороги слабнуть і ледве рухаються.|Silence falls around you. For five seconds enemy arrows vanish in it, and enemies weaken and barely move.
Раз на три секунди твій удар западає беззвучно: глушить ворога й б’є значно сильніше.|Once every three seconds your blow lands without a sound: it stuns the enemy and hits much harder.
Двоє твоїх відлунь десять секунд б’ються поруч голими руками.|Two echoes of you fight bare-handed at your side for ten seconds.
Кожен восьмий удар за мить повторює твоя тінь.|Every eighth blow is repeated a moment later by your shadow.
Страж брами|Gate Guardian
Кам’яний страж брами стає поруч на дванадцять секунд і приймає удари на себе.|A stone gate guardian stands by you for twelve seconds and takes the blows.
Броня більша на чверть. Хто тебе вдарить, під тим здіймається камінь.|A quarter more armour. Stone rises under whoever hits you.
Босі кроки|Bare Footsteps
Вогняні сліди розбігаються від тебе у вісім боків і спалахують один за одним.|Fiery footprints run from you in eight directions and flare up one after another.
За тобою лишаються сліди, і за мить кожен спалахує.|You leave footprints behind, and a moment later each one flares up.
Сто свічок|Hundred Candles
Довкола тебе спалахує коло свічок. Шість секунд усі всередині горять.|A ring of candles lights up around you. For six seconds everyone inside burns.
Поруч горить до п’яти свічок. Кожен удар гасить одну, і її вогонь б’є ворога.|Up to five candles burn beside you. Each blow puts one out, and its fire strikes the enemy.
Подих гори|Breath of the Mountain
Три секунди з твоїх долонь дме гірський вітер: ріже всіх попереду й відкидає геть.|For three seconds a mountain wind blows from your palms: it cuts everyone ahead and throws them back.
Кожен п’ятий удар випускає порив вітру.|Every fifth blow releases a gust of wind.
Мовчазна обітниця|The Silent Vow
Коли віддаєш вервицю, половина намистин лишається, а саме вміння відновлюється вдвічі швидше.|When you spend the beads, half of them remain, and the ability recovers twice as fast.
Ряса мовчальника|Robe of the Silent One
Рот зашито на каптурі. Той, хто носив, казав, що так тепліше.|The mouth is sewn shut on the hood. The one who wore it said it was warmer that way.
Вузол обітниці|Knot of the Vow
Розв’язати можна лише раз.|It can be untied only once.
Вервиця без однієї намистини|String Missing One Bead
Він знає, яку саме загубив. І де.|He knows exactly which one he lost. And where.
Взуття, якого немає|Shoes That Are Not There
Старійшина сказав, що воно дуже зручне.|The elder said they are very comfortable.
Обмотки|Wraps
Шкіряні обмотки|Leather Wraps
Обмотки з цвяхами|Studded Wraps
Вервиця|Prayer Beads
Кістяна вервиця|Bone Beads
Вервиця старця|Elder’s Beads
Криваві обмотки|Bloody Wraps
Дві Тиші|Two Silences
Повна вервиця б’є колом і приголомшує.|A full string of beads strikes in a circle and stuns.
Швидкі п’ястуки|Quick Fists
Намозолені кісточки|Calloused Knuckles
Довгий крок|Long Stride
Без перепочинку|Without Rest
Рівний подих|Steady Breathing
Гнучка спина|Supple Back
Тверді гомілки|Hard Shins
Нерухома гора|Unmoving Mountain
Сухе повітря|Dry Air
Знайти точку|Find the Spot
Легкі ноги|Light Feet
Остання намистина|The Last Bead
Алхімік|Alchemist
Кидає колби. Калюжі змішуються й вибухають.|Throws flasks. The puddles mix and explode.
Колби|Flasks
Вогняна колба|Fire Flask
Лишає вогняну калюжу, що палить усіх, хто в ній. З кислотою вибухає, з льодом дає пару.|Leaves a burning puddle that sears everyone in it. Explodes with acid, turns to steam with ice.
Кислотна колба|Acid Flask
Лишає калюжу, що їсть броню: облиті дістають на 20% більше шкоди. З льодом стає крихким льодом.|Leaves a puddle that eats armour: those splashed take 20% more damage. Turns into brittle ice with ice.
Крижана колба|Ice Flask
Лишає лід. Ворог на ньому ледве йде, а хто застоїться, замерзне.|Leaves ice. Enemies barely walk on it, and those who linger freeze.
Оберемок|Armful
Три колби віялом: вогонь, лід і кислота. Одна суміш посередині зачепить усі три.|Three flasks in a fan: fire, ice and acid. One mix in the middle sets off all three.
Сулія|Demijohn
Котиться крізь ворогів, збирає в себе калюжі й вибухає. Що більше зібрала, то дужче.|Rolls through enemies, soaks up puddles and explodes. The more it gathers, the harder it hits.
Настоянки|Tinctures
Їдка кров|Caustic Blood
Хто тебе поранить, у того під ногами з’явиться калюжа кислоти.|Whoever wounds you gets a puddle of acid under their feet.
Міцний шлунок|Iron Stomach
Більше здоров’я, а фляга лікує довше.|More life, and the flask heals for longer.
Каламутна настоянка|Murky Tincture
Десять секунд кидаєш значно швидше. Потім три секунди похмілля.|You throw much faster for ten seconds. Then three seconds of hangover.
Тверда рука|Steady Hand
Колби летять далі, удари частіше критичні.|Flasks fly farther, hits are critical more often.
Камінь у жилах|Stone in the Veins
Кілька секунд тебе майже не ранять, але ти ледве переставляєш ноги.|For a few seconds almost nothing hurts you, but you can barely move your feet.
Реакції|Reactions
Кресало|Flint
Підриває всі твої калюжі разом, цілитися не треба.|Blows up all your puddles at once, no aiming needed.
Густе вариво|Thick Brew
Калюжі ширші й живуть довше.|Puddles are wider and last longer.
Стік|Drain
Усі калюжі стікаються під ворогів в одне місце й змішуються.|All puddles flow together under your enemies and mix.
Летка суміш|Volatile Mix
Суміші сильніші й повертають трохи мани.|Mixes are stronger and give back a little mana.
Слизень із казана|Cauldron Slime
Б’ється за тебе. Вип’є калюжу і якийсь час б’є її силою.|Fights for you. It drinks a puddle and hits with its power for a while.
Скляний чоловік|Glass Man
Ставиш скляну подобу себе. Вороги б’ють її, а вона розлітається скалками.|You set up a glass likeness of yourself. Enemies hit it, and it bursts into shards.
Подоба стоїть на три секунди довше.|The likeness stands three seconds longer.
На місці подоби лишається крижана калюжа.|A puddle of ice is left where the likeness stood.
Фальшиве золото|Fool’s Gold
Ворог стає золотою статуєю, заступає дорогу іншим і розлітається від вибуху. Бос натомість дістає більше шкоди.|An enemy turns into a golden statue, blocks the way for others and shatters in a blast. A boss takes more damage instead.
З розбитої статуї сиплеться золото.|Gold spills from a shattered statue.
Поруч золотіє ще один ворог.|One more enemy nearby turns to gold.
Фляга здоров’я діє довше на|The health flask lasts longer by
Потім три секунди похмілля|Then three seconds of hangover
Колба летить далі на|Flasks fly farther by
Калюжі ширші на|Puddles are wider by
Калюжі живуть довше на|Puddles last longer by
Суміші сильніші на|Mixes are stronger by
Кожна суміш повертає|Each mix gives back
% мани|% mana
% сили удару|% of its power
Колба, лишає калюжу|A flask, leaves a puddle
Колби, лишають калюжі|Flasks, leave puddles
Потрібні калюжі|Needs puddles
Нема кого позолотити|No one to turn to gold
Спершу розлий бодай одну калюжу|Spill at least one puddle first
велика реакція|grand reaction
похмілля|hangover
Перекинутий казан|Overturned Cauldron
З неба падає перекинутий казан. Кипляча смола шість секунд палить і тримає всіх, хто в ній.|An overturned cauldron falls from the sky. Boiling pitch burns and holds everyone in it for six seconds.
Кожен п’ятий удар розбризкує смолу на сусідів ворога.|Every fifth hit splashes pitch over the enemy’s neighbours.
Живе срібло|Quicksilver
Дев’ять крапель живого срібла розбігаються, самі шукають ворогів, а тоді збігаються назад до тебе.|Nine drops of quicksilver scatter, seek out enemies on their own, then run back to you.
Перекат лишає краплю живого срібла, і вона кидається на найближчого ворога.|A roll leaves a drop of quicksilver, and it darts at the nearest enemy.
Гримуча сіль|Fulminating Salt
Сиплеш сіль довкола себе, і вибухи розбігаються від тебе спіраллю.|You scatter salt around you, and explosions run out from you in a spiral.
Кожен четвертий удар за мить вибухає ще раз.|Every fourth hit explodes once more a moment later.
Жовтий дим|Yellow Smoke
Шість секунд за тобою ходить хмара жовтого диму. Хто в неї зайде, губить тебе й блукає.|A cloud of yellow smoke follows you for six seconds. Whoever enters it loses you and wanders.
Хто тебе поранить, сам надихається диму й дві секунди блукає.|Whoever wounds you breathes in the smoke and wanders for two seconds.
Жива вода|Living Water
З-під землі б’є джерело живої води: лікує тебе чотири секунди й відкидає всіх довкола.|A spring of living water bursts from the ground: it heals you for four seconds and throws back everyone around.
Кожен чотирнадцятий удар вибиває краплю живої води. Підбери її, і вона вилікує тебе.|Every fourteenth hit knocks out a drop of living water. Pick it up and it heals you.
Білий фосфор|White Phosphorus
Сліпучий спалах. Усі довкола горять, сліпнуть і кілька секунд блукають.|A blinding flash. Everyone around burns, goes blind and wanders for a few seconds.
Раз на чотири секунди твій удар спалахує, палить і сліпить ворогів.|Once every four seconds your hit flares up, burning and blinding enemies.
Гомункул|Homunculus
Троє гомункулів вилазять із колби й десять секунд лупцюють ворогів.|Three homunculi climb out of a flask and pummel enemies for ten seconds.
Один гомункул завжди біжить поруч і б’ється за тебе.|One homunculus always runs beside you and fights for you.
Останній рецепт|The Last Recipe
Кожна суміш спрацьовує двічі: за мить іще раз, удвічі слабше.|Every mix goes off twice: once more a moment later, at half strength.
Осад на дні|Dregs at the Bottom
Він так і не дізнався, що вийшло. Пробувати не радив нікому.|He never found out what came of it. He advised no one to taste it.
Обпалені пальці|Singed Fingers
Рукавиці цілі. Обпалено того, хто їх носив.|The gloves are whole. The one who wore them got burnt.
Пояс на дванадцять пляшок|Belt for Twelve Bottles
Одинадцять повні. Дванадцятої краще не торкатися.|Eleven are full. The twelfth is better left alone.
Корок від першої пляшки|Cork of the First Bottle
Перша вдалася з першого разу. Відтоді він намагається повторити.|The first one worked on the first try. He has been trying to repeat it ever since.
Праща|Sling
Ремінна праща|Strap Sling
Праща вигнанця|Exile’s Sling
Реторта|Retort
Мідна реторта|Copper Retort
Реторта аптекаря|Apothecary’s Retort
Кривава праща|Blood Sling
Петля Спраги|Noose of Thirst
Де розбилася колба, туди пісок затягує ворогів.|Where a flask breaks, the sand drags enemies in.
Густа суміш|Thick Mixture
Широке горлечко|Wide Neck
Легка рука|Light Hand
Подвійна порція|Double Portion
Звичка до отрут|Used to Poison
Мідний казан|Copper Cauldron
Товстий фартух|Thick Apron
Сам собі ліки|His Own Medicine
Колодязний холод|Well-Water Cold
Точна вага|Exact Measure
Їдкий осад|Caustic Dregs
Останній дослід|The Last Experiment
Довгий спис і круглий щит. Б’є здалеку, не підпускаючи ворога.|A long spear and a round shield. Strikes from afar and keeps enemies at bay.
Спис|Spear
Бойовий спис|War Spear
Крилатий спис|Winged Spear
Кривавий спис|Bloody Spear
Метання|Throwing
Варта|Guard
Далекий випад|Long Thrust
Укол, що дістає значно далі за меч.|A stab that reaches much farther than a sword.
Шквал уколів|Flurry of Thrusts
Чотири швидкі уколи поспіль.|Four quick stabs in a row.
Коло смерті|Circle of Death
Спис описує повне коло й відкидає всіх.|The spear sweeps a full circle and knocks everyone back.
Стрибок з неба|Sky Leap
Високий стрибок і удар списом у землю.|A high leap and a spear strike into the ground.
Танець списа|Spear Dance
Крутиться зі списом крізь натовп.|Spins with the spear through the crowd.
Кидок списа|Spear Throw
Прошиває кількох ворогів на лінії.|Pierces several enemies in a line.
Крижаний спис|Ice Spear
Сповільнює й заморожує там, де влучив.|Slows and freezes where it lands.
Спис блискавки|Lightning Spear
Злива списів|Rain of Spears
Списи падають з неба на вибране місце.|Spears fall from the sky on the chosen spot.
Віяло списів|Fan of Spears
Кілька списів віялом, і кожен прошиває наскрізь.|Several spears in a fan, each one piercing through.
Залізна стійка|Iron Stance
Міцніша броня й більше здоров’я.|Stronger armor and more health.
Довга рука|Long Arm
Спис дістає далі й частіше б’є в слабке місце.|The spear reaches farther and hits weak spots more often.
Клич варти|Guard's Cry
Сила, швидкість і броня на короткий час.|Strength, speed and armor for a short time.
Влітає у ворогів зі списом уперед.|Flies into enemies spear first.
Сестра по зброї|Sister in Arms
Примарна копійниця б’ється поруч.|A ghostly spearmaiden fights beside you.
Гостре вістря|Sharp Point
Довге ратище|Long Shaft
Швидкий укол|Quick Stab
Пронизливий спис|Piercing Spear
Круглий щит|Round Shield
Стрій|Formation
Тверда нога|Firm Footing
Стіна списів|Wall of Spears
Легкий крок уперед|Light Step Forward
Око варти|Guard's Eye
Метальниця|Thrower
Буря списів|Storm of Spears
Очко вміння|Skill point
Очки долі|Fate points
Очки характеристик|Attribute points
Вільних|Available
Новий рівень|New level
Друге серце|Second Heart
Смертельний удар не вбиває: ти лишаєшся з третиною здоров’я. Раз на 60 секунд.|A lethal blow does not kill: you are left with a third of your health. Once every 60 seconds.
Відлуння|Echo
Кожна четверта атака повторюється сама й задарма.|Every fourth attack repeats itself for free.
Грозовий крок|Storm Step
Кожен перекат б’є блискавкою всіх довкола.|Every roll strikes everyone around with lightning.
Вбивця велетнів|Giant Slayer
Боси й ватажки отримують на 25% більше шкоди.|Bosses and leaders take 25% more damage.
На межі|On the Edge
Коли здоров’я менше за 40%, уся твоя шкода більша на 40%.|While your health is below 40%, all your damage is 40% higher.
Кам’яна шкура|Stone Hide
Раз на 7 секунд удар ворога не завдає шкоди.|Once every 7 seconds an enemy blow deals no damage.
Сп’яніння боєм|Battle Frenzy
Кожне вбивство дає +3% шкоди, аж до +30%. Минає за 5 секунд без убивств.|Each kill gives +3% damage, up to +30%. Fades after 5 seconds without a kill.
Крижаний подих|Frozen Breath
Коли тебе ранили, усе довкола замерзає. Раз на 5 секунд.|When you are wounded, everything around freezes. Once every 5 seconds.
Зорепад|Starfall
Кожен п’ятнадцятий удар кидає з неба палаючу зорю.|Every fifteenth hit drops a burning star from the sky.
Жнець|Reaper
Звичайні вороги, у яких менш як 15% здоров’я, гинуть одразу.|Ordinary enemies below 15% health die at once.
Тіні полеглих|Shadows of the Fallen
Кожне третє вбивство випускає три клинки, що самі шукають ворогів.|Every third kill releases three blades that seek enemies on their own.
Нащадок|Descendant
Усі твої вміння стають на рівень вищими.|All your skills become one level higher.
Сталева воля|Steel Will
Кров предків|Blood of Ancestors
Блискавична рука|Lightning Hand
Без вагань|No Hesitation
Глибина розуму|Depth of Mind
Подих стихій|Breath of the Elements
Серце світу|Heart of the World
Безмежна лють|Boundless Fury
Око вічності|Eye of Eternity
камінь!|stone!
Ще ні!|Not yet!
Печать: міняє правила бою|Seal: changes the rules of battle
Твоя доля|Your fate
Візьми перший вузол біля центру|Take the first node near the center
Спершу поверни вузли, що йдуть далі|First return the nodes that go further
Бракує золота|Not enough gold
Права кнопка: повернути очко за|Right click: return the point for
До центру|To center
Усе древо|Whole tree
Пошук: крит, броня…|Search: crit, armor…
Пошук|Search
Вузлів|Nodes
Тягни мишкою, коліщатко: масштаб. Клік по далекому вузлу бере весь шлях до нього. Права кнопка: повернути вузол.|Drag with the mouse, wheel: zoom. Click a distant node to take the whole path to it. Right click: return a node.
Повернися до духа по нове завдання|Return to the spirit for a new quest
Я йду по нього|I am going after him
Розломи в Мертвому лісі|Rifts in the Dead Forest
Розломи в катакомбах|Rifts in the Catacombs
Розломи в цитаделі|Rifts in the Citadel
Здолай Лісника за вогняною брамою.|Defeat the Woodsman beyond the burning gate.
Здолай Костоправа в кінці катакомб.|Defeat the Bonesetter at the end of the catacombs.
Поговори з духом. Він дасть нове завдання.|Talk to the spirit. He will give you a new quest.
Дух забере тебе до себе|The spirit will take you to him
Забирай, бо пропаде|Take it or lose it
Тримайтесь!|Hold on!
А дна й не видно.|I can't even see the bottom.
Залишилося|Time left
Знову ти...|You again...
Забирай здобич. Дух ось-ось прийде по тебе.|Grab the loot. The spirit is about to come for you.
Ти виконав завдання. Лісник мертвий.|You have completed the quest. The Woodsman is dead.
Ти виконав завдання. Костоправ більше нікого не зшиє.|You have completed the quest. The Bonesetter will stitch no one again.
Ти виконав завдання. Короля більше немає.|You have completed the quest. The king is no more.
Зброя творця|Creator's Weapon
Найсильніша зброя в грі|The strongest weapon in the game
Боси падають з одного удару|Bosses fall in one hit
Найсильніша зброя: боси з одного удару|Strongest weapon: bosses in one hit
Журнал завдань|Quest journal
Останнє сховище|The Last Refuge
Табір... зникає?!|The camp... is vanishing?!
Знову падати...|Falling again...
Портал до духа є й тут|There is a portal to the spirit here too
Очки вмінь|Skill points
Фляги й здоров’я повні|Flasks and health are full
Вхід поки що заборонено|Entry is forbidden for now
Щось не так...|Something is wrong...
Що?.. Ланцюги?|What?.. Chains?
Гний вічно.|Rot forever.
А-а-а!|Aaagh!
...І це все?|...Is that all?
Побачимося.|See you.
Де я? Чому я не можу поворухнутися?|Where am I? Why can't I move?
Не смикайся. Ці ланцюги тримали й сильніших за тебе.|Do not struggle. These chains have held stronger ones than you.
Ти дуже далеко зайшла.|You have come too far.
Ти дуже далеко зайшов.|You have come too far.
Ти повинна померти.|You must die.
Ти повинен померти.|You must die.
Той, від кого гниє твій світ.|The one who makes your world rot.
Знати більше тобі вже не треба.|You need not know more.
Відпусти мене|Let me go
Що? Ти маєш гнити. Усі гниють.|What? You should be rotting. Everyone rots.
А я нічого не відчуваю.|And I feel nothing.
...Дивно. Моє прокляття на тебе не діє.|...Strange. My curse does not work on you.
Ну гаразд. Бувай.|Well then. Farewell.
Сподіваюся, ти помреш дорогою до мене.|I hope you die on your way to me.
Не дочекаєшся.|Don't count on it.
Ти не виживеш.|You will not survive.
Подивимося|We'll see
Я встиг тебе впіймати. Він бачив тебе, а ти дихаєш.|I managed to catch you. He saw you, and you are still breathing.
Він наклав на мене прокляття. Я нічого не відчуваю.|He put a curse on me. I feel nothing.
І не відчуєш. Саме тому я чекав на тебе.|And you never will. That is why I was waiting for you.
Прокляття вічної гнилі|Curse of Eternal Rot
Ти маєш гнити вічно. Але чомусь нічого не відчуваєш.|You should rot forever. But for some reason you feel nothing.
Сцена після короля|Scene after the king
Далі другий акт. Він скоро вийде.|Act two comes next. It is coming soon.
Ти хто такий?|Who are you?
Ти хто така?|Who are you?
Гнів гори|Mountain's Wrath
Сокирний вир|Axe Vortex
Сім сокир кружляють довкола тебе дедалі ширше.|Seven axes circle around you, wider and wider.
Дух предка|Ancestor's Spirit
Кров вулкана|Volcano Blood
Стальна злива|Steel Downpour
Зграя соколів|Flock of Falcons
Крижаний град|Frozen Hail
Стріла крізь світ|Arrow Through the World
Подих вітру|Breath of the Wind
Стовпи полум’я|Pillars of Flame
Льодовик|Glacier
Зоряна мапа|Star Map
Триголовий промінь|Three-Headed Beam
Кістяна тюрма|Bone Prison
Легіон|Legion
Чужі душі|Stolen Souls
Туман могил|Grave Mist
Кістяні списи|Bone Spears
Вирок неба|Verdict of Heaven
Стіна щитів|Wall of Shields
Списи світла|Lances of Light
Крила серафима|Seraph Wings
Ведмежа лють|Bear Fury
Чотири вихори|Four Whirlwinds
Живі спори|Living Spores
Кроки лісу|Forest Steps
Око місяця|Eye of the Moon
Зміїне жало|Serpent Sting
Чотири двійники|Four Doubles
Димова завіса|Smoke Screen
Гільйотина|Guillotine
Фаланга|Phalanx
Троє сестер зі списами стають у стрій поруч.|Three spear sisters line up beside you.
Ліс списів|Forest of Spears
Спис-комета|Comet Spear
Грозовий стрій|Storm Formation
Валькірія|Valkyrie
Коло вістрів|Circle of Points
Яку силу хочеш?|What power do you want?
Спершу обери, як вона працюватиме.|First choose how it will work.
На кнопку F|On the F key
Сама спрацьовує|Triggers itself
Випускаєш сам, коли захочеш.|You release it yourself, whenever you want.
Інший тип сили|Another type of power
Зараз тут|Now here
Новий замінить його.|The new one will replace it.
На F поки нічого немає. Таку силу дає дух.|There is nothing on F yet. The spirit grants such power.
Вхід у катакомби|Entrance to the catacombs
Брама цитаделі|Citadel gate
Дорога до цитаделі|Road to the citadel
Знайди вхід у катакомби|Find the entrance to the catacombs
Знайди дорогу до цитаделі|Find the way to the citadel
Далі сам. Вхід десь попереду.|You go on alone. The entrance is somewhere ahead.
Далі сама. Вхід десь попереду.|You go on alone. The entrance is somewhere ahead.
Спершу знайди вхід|Find the entrance first
Дух викинув тебе посеред лісу|The spirit threw you out in the middle of the forest
Ратмор Безкоронний|Ratmor the Crownless
Твої самоцвіти. Переставляй їх, як хочеш: жоден не зникне.|Your gems. Move them as you like: none will ever disappear.
Обери, як працюватиме сила, а тоді сам камінь.|Choose how the power will work, then the gem itself.
Тут поки порожньо. Самоцвіти дає лише дух.|Nothing here yet. Only the spirit gives gems.
Вставити|Insert
Забрати|Take
Усі твої самоцвіти вже найсильніші|All your gems are already at their strongest
Обери дарунок духа|Choose the spirit’s gift
Посилити самоцвіт|Strengthen a gem
Посилити свій|Strengthen yours
Взяти новий|Take a new one
Посилити до|Strengthen to
Камінь лишиться на своєму місці, але стане сильнішим.|The stone stays where it is but grows stronger.
Натисни на самоцвіт, щоб побачити, яким він стане.|Click a gem to see what it will become.
Самоцвіт став сильнішим|The gem has grown stronger
Сила самоцвіту|Gem power
У запасі, не в кільці|In reserve, not in the ring
Чорна постать не має ступенів.|Black Figure has no grades.
Це твій камінь, але зараз він у запасі. Поставити його можна у вікні кільця.|This stone is yours, but it is in reserve now. You can place it in the ring window.
Портал у ліс відкрито. Він за спиною духа.|The portal to the forest is open. It is behind the spirit.
Під час бою кільце не міняють|You cannot change the ring during a fight
Вихід у ліс|Exit to the forest
Лісова глушина|Deep forest
Знайди дорогу до табору|Find the way to the camp
Далі сама. Табір десь попереду.|You go on alone. The camp is somewhere ahead.
Далі сам. Табір десь попереду.|You go on alone. The camp is somewhere ahead.
Не вдалося завантажити другий акт|Could not load Act II
Перевір інтернет і спробуй ще раз.|Check your internet connection and try again.
Мерзляк|Frostbitten
Крижаний вовк|Ice Wolf
Сніговий упир|Snow Ghoul
Лицар криги|Ice Knight
Уламок|Shard
Морозний змій|Frost Wyrm
Кригорик|Krygoryk
Гримар, Якір Мертвих|Grimar, Anchor of the Dead
Мордзвон, Голос Могил|Mordzvon, Voice of the Graves
Стужара, Мати Заметів|Stuzhara, Mother of Snowdrifts
дух криги|ice spirit
Замерзле море|The Frozen Sea
Акт II. Перша локація|Act II. First area
Ліс Мордзвона|Mordzvon's Forest
Акт II. Друга локація|Act II. Second area
Палац хуртовини|The Blizzard Palace
Акт II. Третя локація|Act II. Third area
Табір на кризі|Camp on the Ice
Табір під ялинами|Camp under the Firs
Табір біля брами|Camp at the Gate
Вогонь Рути|Ruta's Fire
Поламана щогла|Broken Mast
Крижаний гребінь|Ice Ridge
Тиха вода|Still Water
Вовча крига|Wolf Ice
Стара пасіка|Old Apiary
Замерзла криниця|Frozen Well
Лісничівка|Forester's Lodge
Чорна галявина|Black Glade
Зала луни|Hall of Echoes
Крижані сходи|Ice Stairs
Срібний перехід|Silver Passage
Порожня зала|Empty Hall
Знову дихаю. А холодно так, наче світ забули зачинити.|Breathing again. And so cold, as if someone forgot to close the world.
Дзвін. Хтось кличе. Тільки кличе не мене.|A bell. Someone is calling. Only it is not me they call.
Сніг падає вгору. Цей палац дихає.|The snow falls upward. This palace is breathing.
Гримара|Grimar
Мордзвона|Mordzvon
Стужару|Stuzhara
Він чекає на корабель, який ніколи не попливе|He waits for a ship that will never sail
Він досі кличе їх додому|He is still calling them home
Мерзле не гниє|What is frozen does not rot
Усі на палубу! Навіть мертві!|All hands on deck! Even the dead!
Команда! До мене!|Crew! To me!
Штиль... нарешті штиль...|Calm... calm at last...
Знову ти. Якір уже скучив.|You again. The anchor missed you.
Чуєш? Це по тебе.|Hear that? It tolls for you.
Дзвони гучніше!|Louder, bells!
Тихо... як тихо...|Quiet... so quiet...
Дзвін ще не доспівав.|The bell has not finished its song.
Мерзле не гниє!|What is frozen does not rot!
Замети, сховайте мене!|Snowdrifts, hide me!
Тепер... вона прийде... й сюди...|Now... it will come... here too...
Ти знову галасуєш.|You are making noise again.
Стій. Хто запалив вогні?|Halt. Who lit the fires?
Сто років я наказував їм не світити. Я думав, як не бачити берега, то й не так боляче.|For a hundred years I ordered them to give no light. I thought it hurts less when you cannot see the shore.
Твоя команда мертва, капітане. Відпусти їх.|Your crew is dead, captain. Let them go.
Капітан сходить з корабля останнім. А вони ще всі на борту.|A captain is the last to leave his ship. And they are all still aboard.
Бом.|Bom.
Діти пішли по хмиз. Почалася завірюха. Я дзвонив, щоб вони знайшли дорогу.|The children went for firewood. A snowstorm began. I rang so that they would find the way.
Вони знайшли. Давно. Їхні діти вже старі.|They found it. Long ago. Their children are already old.
Брешеш. Я ще не чув їхніх кроків. Бом.|You lie. I have not heard their steps yet. Bom.
Не підходь. Від тебе тане лід.|Stay back. The ice melts around you.
І що з того?|And what of it?
Кого?|Whom?
Бог прокинувся, і світ почав гнити. А мерзле не гниє. Тож я заморозила все, що любила.|The god woke, and the world began to rot. But what is frozen does not rot. So I froze everything I loved.
Твій мороз убиває людей.|Your frost kills people.
Знаю. Але вони лежать у снігу цілі, наче сплять. Ти бачив, що робить із людьми гниль?|I know. But they lie whole in the snow, as if asleep. Have you seen what the rot does to people?
Кидає якір і підтягує до себе. Викликає залпи мертвого корабля. На половині здоров’я крутить якорем і кличе команду.|Throws an anchor and drags you in. Calls volleys from a dead ship. At half health he spins the anchor and summons his crew.
Б’є в дзвін: хвилю звуку треба перекотити. Кидає дзвони з неба. На половині здоров’я хвилі йдуть одна за одною.|Strikes the bell: roll through the wave of sound. Throws bells from the sky. At half health the waves come one after another.
Зникає й з’являється в іншому місці, кидає крижані списи. На половині здоров’я ховається в заметіль: шукай сині очі або тримайся вогню.|Vanishes and appears elsewhere, throws ice lances. At half health she hides in the snowstorm: look for the blue eyes or stay near the fire.
Рута, стерничиха|Ruta, the helmswoman
Гурт, гарпунник|Gurt, the harpooner
«Залізо на морозі крихке. А в моїх руках ні.»|“Iron is brittle in the frost. But not in my hands.”
Оленка, юнга|Olenka, the ship's girl
«Сядь до вогню. Я вмію шити вітрила, то й тебе зашию.»|“Sit by the fire. I can sew sails, so I can sew you up too.”
Лис, контрабандист|Lys, the smuggler
«Мито платити нікому. Тож знижка вже врахована.»|“There is no one to pay customs to. So the discount is already included.”
Тримайся світла.|Stay close to the light.
Ти ще дихаєш парою. Добре.|Your breath still steams. Good.
Ті, хто не встиг попливти. Наш корабель вмерз останнім.|Those who did not sail in time. Our ship was the last to freeze in.
Нас було сорок. Тепер четверо. І ти.|There were forty of us. Now four. And you.
Чому тут зима?|Why is it winter here?
Кажуть, вона почалася за одну ніч. З гір прийшла жінка, і за нею прийшов сніг.|They say it began in one night. A woman came from the mountains, and the snow came after her.
І ніхто її не спинив?|And no one stopped her?
Вона плакала. Кому підніметься рука на ту, що плаче?|She was crying. Who could raise a hand against someone who cries?
Ти віриш, що ми виживемо?|Do you believe we will survive?
Я стерничиха. Моє діло тримати курс, а не вірити.|I am a helmswoman. My job is to hold the course, not to believe.
Га? Говори голосніше, вуха відморозив.|Eh? Speak louder, my ears are frostbitten.
Колись я бив китів. Тепер б’ю лід.|I used to hunt whales. Now I hunt ice.
Ти служив у Гримара?|Did you serve under Grimar?
Юнгою. Він навчив мене в’язати вузли. Жодного матроса не кинув за борт.|As a ship's boy. He taught me to tie knots. He never threw a single sailor overboard.
Тому й не попливе ніколи. Не вміє прощатися.|That is why he will never sail. He cannot say goodbye.
Як битися на кризі?|How do I fight on the ice?
Бачиш тінь на льоду, відскакуй. Бачиш кола, котись.|See a shadow on the ice, jump away. See rings, roll.
А бачиш замет, який дихає, то бий його першим.|And if you see a snowdrift that breathes, hit it first.
Я не плачу. Це сніг.|I am not crying. It is the snow.
Хочеш хліба? Він теплий був. Учора.|Want some bread? It was warm. Yesterday.
Ти чуєш дзвін?|Do you hear the bell?
Щоночі. Мама казала, як почуєш дзвін, іди на нього, там дім.|Every night. Mom said: when you hear the bell, follow it, home is there.
А тато не пустив. Сказав, то вже не дім дзвонить.|But dad would not let me. He said it is no longer home that rings.
Розкажи щось добре.|Tell me something good.
Під кригою плаває риба. Їй узагалі байдуже, що зима.|Fish swim under the ice. They do not care at all that it is winter.
Це справді добре.|That really is good.
Я ж казала.|Told you.
О, гаманець із ногами.|Oh, a purse with legs.
Усе краще, ніж нічого. А нічого я теж продаю.|Everything is better than nothing. And I sell nothing too.
З кораблів. Їм уже не треба, а я людина хазяйновита.|From the ships. They no longer need it, and I am a thrifty man.
Ти не боїшся ходити сам?|Are you not afraid to walk alone?
Боюся. Але борги страшніші за вовків.|I am. But debts are scarier than wolves.
Кому тут боргувати?|Whom could you owe here?
Собі. Я в себе дуже злий кредитор.|Myself. I am a very cruel creditor.
золота|gold
Скинути древо долі:|Reset the tree of fate:
Готово. Рани зашито, фляги повні.|Done. Wounds sewn, flasks full.
Вогні на морі|Fires on the Sea
Дзвін у лісі|The Bell in the Forest
Останній мороз|The Last Frost
Гримар|Grimar
Мордзвон|Mordzvon
Стужара|Stuzhara
Поговори з Рутою|Talk to Ruta
Іди на світло|Go toward the light
Повернися до Рути (T)|Return to Ruta (T)
Запали сигнальні вогні:|Light the signal fires:
Звільни людей із криги:|Free the people from the ice:
Поверни дзеркала до кристалів:|Turn the mirrors to the crystals:
Знайди корабель Гримара|Find Grimar's ship
Знайди дзвіницю|Find the bell tower
Увійди в палацову браму|Enter the palace gate
Дихає. Чуєш, Гурте? Воно ходить і воно живе!|It breathes. Hear that, Gurt? It walks and it lives!
На дні моря. Точніше, на його кришці. Це все був відкритий океан.|On the bottom of the sea. Or rather, on its lid. All this was open ocean.
Тоді слухай. Десь тут стоїть корабель Гримара. Його серце чути крізь усю кригу.|Then listen. Somewhere here stands Grimar’s ship. His heart can be heard through all the ice.
На кризі є три сигнальні вогні. Запали їх, і він сам нас знайде.|There are three signal fires on the ice. Light them, and he will find us himself.
Тільки бережи полум’я, поки розгориться. Тутешні його ненавидять.|Just guard the flame until it burns up. The locals hate it.
Чуєш? Бом. Бом. Кожен удар підіймає когось зі снігу.|Hear that? Bom. Bom. Every stroke raises someone from the snow.
Це Мордзвон. За життя він дзвонив, щоб люди не блукали в завірюху.|That is Mordzvon. In life he rang so that people would not get lost in the storm.
І досі дзвонить.|And he still rings.
Троє з його села ще живі, у кризі. Лід не дає їм ні жити, ні вмерти.|Three from his village are still alive, in the ice. It lets them neither live nor die.
Розбий його. Вони знають, як до нього достукатися.|Break it. They know how to get through to him.
Ось він, палац. Далі я не поведу нікого.|Here it is, the palace. I will lead no one further.
Брама вмерзла. Меч її не бере, вогонь теж.|The gate has frozen shut. No sword can take it, no fire either.
А що бере?|And what can?
Світло. У крилах палацу стоять чотири дзеркала. Поверни їх до кристалів посередині.|Light. In the wings of the palace stand four mirrors. Turn them to the crystals in the middle.
І ще. Там хтось співає. Не слухай довго.|One more thing. Someone sings there. Do not listen for long.
Я бачила! Три вогні! Уперше за сто років море не чорне.|I saw it! Three fires! For the first time in a hundred years the sea is not black.
І ще я бачила вітрила. На півночі. Він прийшов.|And I saw sails too. In the north. He has come.
Що він захоче?|What will he want?
Команду. Тож не погоджуйся.|A crew. So do not agree.
Вони йдуть до вогню. Своїми ногами!|They are walking to the fire. On their own feet!
Кажуть, діти тоді повернулися. Усі до одного. Просто він уже замерз біля мотузки.|They say the children did come back then. Every one of them. Only he had already frozen by the rope.
Він не знає.|He does not know.
То скажи йому. А як не почує, спини дзвін.|Then tell him. And if he does not hear, stop the bell.
Брама плаче. Лід тече, наче навесні.|The gate is weeping. The ice runs as if it were spring.
За нею вона. Мати Заметів.|She is behind it. The Mother of Snowdrifts.
Ти її боїшся?|Are you afraid of her?
Боюся. Сто років тут лютує зима, а гнилі ніхто не бачив. Може, це не просто так.|I am. For a hundred years winter has raged here, yet no one has seen the rot. Perhaps that is no accident.
Я запалю вогні|I will light the fires
Я розіб’ю лід|I will break the ice
Я поверну дзеркала|I will turn the mirrors
Стій біля вогню, поки він розгоряється|Stay by the fire while it burns up
Дзвін підіймає мерців: не стій довго на місці|The bell raises the dead: do not stand still for long
Підійди до дзеркала й натисни G, щоб повернути|Walk up to a mirror and press G to turn it
Я йду|I am going
Нагорода: очко вміння й|Reward: a skill point and
Він на півночі. Там, де світяться вікна.|He is in the north. Where the windows glow.
Іди на звук. Дзвіниця посеред лісу.|Follow the sound. The bell tower is in the middle of the forest.
Брама в кінці головної зали.|The gate is at the end of the main hall.
Здолай|Defeat
Вогонь розгоряється|The fire is burning up
Рута просить запалити три вогні, щоб виманити Гримара.|Ruta asks you to light three fires to lure Grimar out.
У лісі в кризі сплять троє живих. Вони знають правду про дзвонаря.|Three living people sleep in the ice of the forest. They know the truth about the bell-ringer.
Чотири дзеркала мають повернути світло в палац.|Four mirrors must bring light back into the palace.
Сигнальний вогонь|Signal fire
Людина в кризі|Person in the ice
Дзеркало|Mirror
Корабель Гримара|Grimar's ship
Дзвіниця|Bell tower
Палацова брама|Palace gate
Кригорик, Пожирач Зим|Krygoryk, Devourer of Winters
Не відходь! Вогонь має розгорітися.|Do not walk away! The fire must burn up.
Стара Мотря|Old Motrya
Параска|Paraska
Юхим|Yukhym
Макар|Makar
Лісник Тур|Tur the forester
Мала Квітка|Little Kvitka
Скільки я спала? Каша ж википіла.|How long did I sleep? The porridge must have boiled over.
Дзвонар? Та він мій брат. Я йому казала: спускайся, усі вже вдома. А він не чув за дзвоном.|The bell-ringer? He is my brother. I told him: come down, everyone is home. But he could not hear me over the bell.
Не бий! Я живий. Здається.|Do not hit! I am alive. I think.
Ми прийшли тоді всі. На той дзвін і прийшли. Гукали його знизу, а мотузка примерзла до рук.|We all came back then. We followed that very bell. We called him from below, but the rope had frozen to his hands.
Ти теж замерз? Ні? Дивно.|Did you freeze too? No? Strange.
Тато казав: дядько дзвонить, доки не побачить моїх слідів. А я прийшла з іншого боку. Сліду не було.|Dad said: uncle rings until he sees my footprints. But I came from the other side. There were no footprints.
Іди до вогню|Go to the fire
Звільнено:|Freed:
Усі троє вільні. Натисни T і повернися до Рути.|All three are free. Press T and return to Ruta.
Світло дісталося кристала:|The light has reached the crystal:
Брама почала танути. Натисни T і повернися до Рути.|The gate has begun to melt. Press T and return to Ruta.
Дзеркало світить|The mirror is shining
Дзвіниця. Двері примерзли|Bell tower. The door is frozen shut
Брама вмерзла в лід|The gate is frozen into the ice
Вогонь згас. Спробуй ще раз.|The fire went out. Try again.
Вогонь горить:|The fire burns:
На півночі скрипнула щогла.|In the north a mast creaked.
Крига під ногами загула.|The ice hummed under your feet.
Хтось далеко засвистів у боцманський свисток.|Far away someone blew a boatswain's whistle.
Усі вогні горять. Натисни T і повернися до Рути.|All the fires are burning. Press T and return to Ruta.
Бом. Хтось підіймається зі снігу.|Bom. Someone is rising from the snow.
щит|shield
Кригорика вполювано|Krygoryk has been hunted
Гурт цьому не повірить|Gurt will not believe it
Команда встає з криги|The crew rises from the ice
Дзвони прокинулися|The bells have awakened
Вона сховалася в заметіль|She has hidden in the snowstorm
Він захекався. Бий!|He is out of breath. Strike!
Холодно. Я не відчував холоду п’ять тисяч років.|Cold. I have not felt cold for five thousand years.
Ти дійшов аж сюди?|You came all the way here?
Там, де падає серце, мені стає трохи ближче.|Where a heart falls, I come a little closer.
Капітан носив у грудях половину серця. Другу тримає дзвонар.|The captain carried half a heart in his chest. The bell-ringer holds the other.
Візьми самоцвіт. Обирай сам.|Take a gem. The choice is yours.
Чуєш? Не дзвонить.|Hear that? It does not ring.
Дві половини знову разом. Четверте серце.|The two halves are together again. The fourth heart.
Скільки їх іще?|How many more are there?
Одне співає. Туди тобі й треба. Обирай самоцвіт.|One is singing. That is where you must go. Choose a gem.
П’яте серце.|The fifth heart.
Тут не було гнилі. Це вона її не пускала?|There was no rot here. Was she the one keeping it out?
Я сподівався, що ти не спитаєш.|I hoped you would not ask.
Бери самоцвіт. І йди. Швидко.|Take the gem. And go. Quickly.
Хуртовина стихла|The blizzard has died down
Другий акт пройдено за|Act II completed in
. Третій акт буде зеленим. Він уже росте.|. The third act will be green. It is already growing.
Завантажую другий акт...|Loading Act II...
Другий акт: Cold Blood|Act II: Cold Blood
Другий акт замкнено|Act II is locked
Спершу пройди перший акт цим героєм.|First complete Act I with this hero.
Зрозуміло|Got it
Акт II: Cold Blood|Act II: Cold Blood
Грати|Play
Спершу пройди перший акт|First complete Act I
Не кидай вогонь|Do not abandon the fire
Натисни T ще раз, щоб повернутися туди, де був.|Press T again to return to where you were.
Дух шпурляє тебе крізь холод. Коли очі нарешті розплющуються, довкола лише лід і кораблі, що вмерзли в море сто років тому.|The spirit hurls you through the cold. When your eyes finally open, there is only ice around, and ships that froze into the sea a hundred years ago.
Попереду блимає вогник. Де вогонь, там і люди.|A light flickers ahead. Where there is fire, there are people.
Крига за спиною тріщить і розходиться. Корабель Гримара нарешті пливе. На палубі ні душі.|The ice cracks and parts behind you. Grimar's ship sails at last. There is not a soul on deck.
А попереду ліс. І дзвін. Він б’є рівно, наче чиєсь серце, і з кожним ударом хтось підіймається зі снігу.|Ahead lies a forest. And a bell. It beats evenly, like someone's heart, and with every stroke someone rises from the snow.
Дзвін замовк. Крижані уламки спинилися й тихо розсипалися на сніг.|The bell fell silent. The ice shards stopped and quietly crumbled into snow.
За лісом стоїть палац. Його ніхто не будував. Він виріс за одну ніч навколо жінки, яка не хотіла тікати від гнилі.|Beyond the forest stands a palace. No one built it. It grew in one night around a woman who would not flee from the rot.
Сніг спиняється. Уперше за сто років чути власне дихання.|The snow stops. For the first time in a hundred years you can hear your own breath.
Стужара не була його слугою. Вона морозила північ, бо мерзле не гниє.|Stuzhara was never his servant. She froze the north, because what is frozen does not rot.
Сто років його гниль стояла перед її снігом і не могла зайти.|For a hundred years his rot stood before her snow and could not enter.
Тепер сніг тане. І з-під нього лізе щось зелене.|Now the snow is melting. And something green is crawling out from under it.
Дякую. Сам я сюди зайти не міг.|Thank you. I could not get in here on my own.
Кінець другого акту.|End of Act II.
Далі другий акт: Cold Blood.|Next is Act II: Cold Blood.
Акт II, бос |Act II, boss 
Замерзла північ|The Frozen North
Іду|I'm going
А портал туди сягне?|Will the portal reach that far?
Бос чекає. Дорогу видно на мапі.|The boss is waiting. The way is on the map.
Біла глушина|White Hush
Воронячий яр|Raven Ravine
Відкривай портал|Open the portal
Далека північ|The Far North
Далі пішки. Крізь ліс, де дзвонить.|On foot from here. Through the forest where it tolls.
Дві берези|Two Birches
Дві половини. Нарешті разом.|Two halves. Together at last.
Дзеркальний кут|Mirror Corner
Довкола лід і кораблі, що вмерзли в море сто років тому. А попереду блимає вогник. Де вогонь, там і люди.|All around lie ice and ships frozen into the sea a hundred years ago. And ahead a light flickers. Where there is fire, there are people.
Духу! Ти мене чуєш?|Spirit! Can you hear me?
Духу, ти там? Нічого. Тільки кільце гріє палець.|Spirit, are you there? Nothing. Only the ring warms my finger.
Духу... Ні. Відповідає лише кільце.|Spirit... No. Only the ring answers.
Духу? Чуєш?.. Мовчить. А кільце прокинулося.|Spirit? Can you hear?.. Silence. But the ring has woken.
Зала портретів|Hall of Portraits
Зв’язок із духом втрачено|The link to the spirit is lost
Його серце. Ще тепле.|His heart. Still warm.
Китова кістка|Whalebone
Кільце тепер твоє назавжди.|The ring is yours forever now.
Кінець акту|End of the act
Має. Тримайся мого голосу, поки летиш. Не губи його.|It should. Hold on to my voice as you fall. Do not lose it.
Мертвий берег|The Dead Shore
Найсильніша зброя|Strongest weapon
Не відпус|Don’t let g
Не знаю. Мій погляд туди не сягає. Наче хтось зачинив двері зсередини.|I do not know. My sight does not reach there. As if someone had shut the door from inside.
Ні. Там сто років зима. І там нічого не гниє.|No. It has been winter there for a hundred years. And nothing there rots.
Ось він, палац. Міст до нього ледь тримається.|There it is, the palace. The bridge to it barely holds.
Перехід до другого акту|Passage to Act II
Портал відкрито. Стрибай!|The portal is open. Jump!
Портал духа|The spirit's portal
Портал зачинився. Далі сама.|The portal has closed. You are on your own.
Портал зачинився. Далі сам.|The portal has closed. You are on your own.
Портал ламається посеред дороги. Голос духа обривається на півслові, і лишається тільки вітер.|The portal breaks halfway. The spirit's voice is cut off mid-word, and only the wind remains.
Портал уже перед тобою|The portal is right in front of you
Портал чекає. Ворота на північ довго не втримаю.|The portal is waiting. I cannot hold the way north for long.
Розбитий міст|The Broken Bridge
Серце зими. Воно не хоче танути.|The heart of winter. It does not want to melt.
Спершу зайди в другий акт|Enter Act II first
Стара ополонка|Old Ice Hole
Стрибай у портал|Jump into the portal
Там теж усе гниє?|Is everything rotting there too?
Тиша. Кільце холодне, як лід.|Silence. The ring is cold as ice.
Тобі сюди|Go here
Три серця мерзнуть у торбі. Віддати їх нікому: дух так і не озвався. Лишається йти самотужки, туди, де закінчується сніг.|Three hearts freeze in the bag. There is no one to give them to: the spirit never answered. All that is left is to walk on alone, to where the snow ends.
Тримайся мого голосу. Я поруч.|Hold on to my voice. I am near.
Чому?|Why?
Чуєш? Далеко на півночі б’ються ще три серця.|Do you hear? Far to the north three more hearts are beating.
Що сталося?|What happened?
Щось не так... я тебе не...|Something is wrong... I can't... you...
Ратмор|Ratmor
Лісник|The Forester
Сила серця|Power of the heart
Третій акт пройдено за|Act III completed in
Четвертий акт ще попереду.|Act IV still lies ahead.
«Дерево пам’ятає удар. Залізо теж.»|“Wood remembers a blow. So does iron.”
«Сядь під дерево. Воно ще вміє лікувати.»|“Sit under the tree. It still knows how to heal.”
І повернув голову до тебе.|And turned his head towards you.
І раптом посеред червоного жива земля. Справжній зелений ліс, а в ньому великий аванпост.|And suddenly, amid the red, living land. A real green forest, and a great outpost inside it.
І тебе сховаю.|I will hide you too.
І ще дехто чує. У нього бурчить у животі на все болото.|And someone else hears it. His stomach is rumbling across the whole swamp.
А десь дуже далеко той, головний, уперше скрикнув.|And somewhere very far away the one who rules it all cried out for the first time.
Жарти вціліли.|The jokes survived.
А за болотом починається сад. Пахне медом. І на кожній гілці квітка, яка повертається тобі вслід.|Beyond the swamp a garden begins. It smells of honey. And on every branch a flower turns to watch you pass.
А коли зрубаю, що буде?|And when I cut it, what then?
А люди?|And the people?
А тепер тут ростуть. Блекота замкнулася у скляній альтанці. Відчинити її може лише здорова земля.|Now they grow here instead. Henbane has locked herself in the glass arbour. Only healthy soil can open it.
А тепер?|And now?
А той, хто ковтав?|And the one who swallowed them?
А це точно добре?|Are you sure that is a good thing?
А чим тобі квіти не догодили?|And what do you have against flowers?
А якщо впаде?|And if it falls?
Аванпост друїдів|Druid Outpost
Аванпост друїдів. Гарячка лізе на стіни щодня. І щодня друїди її відкидають.|The Druid Outpost. Every day the fever climbs the walls. And every day the druids throw it back.
Але серце Стужари ще холодне. А мерзле не гниє. Крізь червоне лягає крижана дорога.|But Stuzhara’s heart is still cold. And what is frozen does not rot. A road of ice lies down through the red.
Але той головний корінь наше залізо не бере. Може, твоє візьме.|But our iron cannot cut that main root. Maybe yours can.
Безлистий Дід|Leafless Grandfather
Бережися: вузол кличе на поміч усе, що поруч.|Beware: a knot calls everything nearby to help it.
Бери самоцвіт. Він тепер знає, як тебе звати.|Take a gem. He knows your name now.
Бий вузол і не давай себе оточити|Strike the knot and do not let them surround you
Блекота, Цілителька Мертвих|Henbane, Healer of the Dead
Блекоту|Henbane
Блекота|Henbane
Болото замовкло. Вода зійшла, і з неї по одній виходять хати. Порожні, але цілі.|The swamp has gone quiet. The water has drained, and one by one the houses come out of it. Empty, but whole.
Болото, яке проковтнули разом із селами. Корінь тримає його трьома вузлами й п’є крізь них воду.|A swamp that was swallowed along with its villages. The root holds it with three knots and drinks its water through them.
Брама в кінці головного кореня. Коли він пірне, не стій на місці.|The gate is at the end of the main root. When he dives, do not stand still.
Брама в кінці головного кореня.|The gate is at the end of the main root.
Брама з коріння|Gate of Roots
Б’є головою, пірнає під землю й виринає під ногами. На половині здоров’я стискає арену колючим кільцем: тримайся середини.|Strikes with his head, dives underground and surfaces beneath your feet. At half health he tightens a ring of thorns around the arena: keep to the middle.
Вартовий кореня|Root Warden
Вартовий упав:|Warden down:
Вартових троє, кожен на своїй гілці|There are three wardens, each on his own branch
Вартові ще стоять. Без них він не прокинеться.|The wardens still stand. He will not wake while they do.
Верхній двір|Upper Court
Винеси чисте насіння:|Carry out the pure seeds:
Винеси чисте насіння|Carry out the pure seeds
Виходьте... можна... виходьте...|Come out... you can... come out...
Вода опустилася на долоню.|The water dropped by a hand’s width.
Вона всміхалася, коли падала. Бачиш, сад не вмер. Він просто перестав удавати.|She was smiling as she fell. See, the garden did not die. It just stopped pretending.
Вона вчила мене бинтувати рани. Найкраща цілителька, яку я знала.|She taught me to dress wounds. The best healer I ever knew.
Вона не була злою.|She was not evil.
Вона справді лікувала людей?|Did she really heal people?
Вузли під водою|Knots Under the Water
Вузли ще тримаються. Шукай там, де корінь виходить із води.|The knots still hold. Look where the root rises from the water.
Вузол зрубано:|Knots cut:
Вузол кореня|Root Knot
Від неї не вмирають. Від неї перестають бути собою.|It does not kill you. It stops you being yourself.
Відчуваєш, як земля ворухнулася? Це він перевертається.|Did you feel the ground move? That was him turning over.
Візьми насіння зі стручка й донеси до пня, доки воно живе|Take a seed from a pod and carry it to a stump while it still lives
Він ГОЛОДНИЙ|He is HUNGRY
Він втягує все в пащу. Тікай!|He is sucking everything into his maw. Run!
Він захлинувся. Бий!|He is choking. Strike!
Він на півночі, в найглибшій ямі.|He is in the north, in the deepest pit.
Він хотів сховати село від гарячки|He wanted to hide a village from the fever
Він. Уперше за всі ці роки йому боляче.|Him. For the first time in all these years, he is in pain.
Гарячка пробує прорости й у тебе. Не приживається. На тобі засихає навіть вона.|The fever tries to take root in you too. It fails. On you, even it withers.
Гниль любить мертве. А ліс живий. Тож тут вона змінилася: гріє, квітчає, обіцяє.|Rot loves what is dead. But a forest is alive. So here it changed: it warms, it blooms, it promises.
Гойдливий міст|Swaying Bridge
Господарю... корінь... перерубано...|Master... the root... is cut...
Граб, зброяр|Hornbeam, armourer
Де він?|Where is he?
Дерево прийнялося:|Trees that took root:
Дерево тебе впізнало. Гілка нахилилася, бачиш?|The tree recognised you. See how the branch bent down?
Десь глибоко забурчало.|Something rumbled deep below.
Дзвонова гілка|Bell Branch
Дихай глибше. Тут повітря ще справжнє.|Breathe deeper. The air here is still real.
Дорога! Поки не розтала.|A road! Before it melts.
Дух просить зрубати три вузли, якими корінь тримає болото.|The spirit asks you to cut the three knots with which the root holds the swamp.
Дух чекає біля вогню.|The spirit is waiting by the fire.
Духу? Ні. Кільце досі мовчить.|Spirit? No. The ring is still silent.
Душилиця|Strangler
Дійти не дає сам ліс. Зарості сходяться попереду, а тоді й за спиною.|The forest itself will not let you through. The thicket closes ahead of you, and then behind you.
Жабород, Глитач Сіл|Toadbeard, Swallower of Villages
Жабород. Він сидить на вузлах і завжди ситий. Зрубай їх, і голод вижене його з ями.|Toadbeard. He sits on the knots and is always full. Cut them, and hunger will drive him out of his pit.
Жаборода|Toadbeard
Жабород|Toadbeard
Жаб’ячий камінь|Frog Stone
Отже, пісні не брешуть.|Then the songs do not lie.
З нього росте вся гарячка|All the fever grows from him
За брамою ліс такий, яким він був до гарячки. Тут живуть, сплять і їдять усі, хто ще тримається.|Beyond the gate the forest is as it was before the fever. Everyone who still holds out lives, sleeps and eats here.
Заболить не йому. Заболить тому, до кого він тягнеться.|It will not hurt him. It will hurt the one he reaches for.
Завантажую третій акт...|Loading Act III...
Замість соку в деревах тече вогняна гарячка. І все цвіте, хоч не весна.|Instead of sap, a fiery fever runs in the trees. And everything is in bloom, though it is not spring.
Затонула кузня|Drowned Forge
Західна пелюстка|Western Petal
Земле, стискайся!|Earth, close in!
Земля під містом зітхнула.|The ground beneath the city sighed.
Знайди дорогу до аванпосту|Find the way to the outpost
Знайди яму Жаборода|Find Toadbeard’s pit
Знову ти. Я ще не наївся.|You again. I have not eaten my fill.
Зрубав. Чуєш, як тихо?|You cut it. Hear how quiet it is?
Зрубай вузли кореня:|Cut the root knots:
Його серце важке. У ньому ще дзвенить дзвіниця. Обирай самоцвіт.|His heart is heavy. A belfry still rings inside it. Choose a gem.
Його сон стережуть троє вартових. Убий їх, і він прокинеться сам.|Three wardens guard his sleep. Kill them and he will wake by himself.
Ква. Не шуми. Вони сплять.|Croak. Hush. They are sleeping.
Ква... Ще один у череві буде в безпеці.|Croak... One more will be safe in my belly.
Квіти лікують її. Зрубай їх!|The flowers are healing her. Cut them down!
Квіти мої, лікуйте мене!|My flowers, heal me!
Кидає пелюстки, пускає коріння й горщики з отрутою. На половині здоров’я садить цілющі квіти: зрубай їх, бо вона лікується.|Throws petals, roots and pots of poison. At half health she plants healing flowers: cut them down, or she recovers.
Кладка через топ|Bog Crossing
Ніхто з нас його не бачив. Але в старих піснях він високий, з мечем і поганими жартами.|None of us has ever seen him. But in the old songs he is tall, with a sword and bad jokes.
Корчун|Stumpling
Коріння стискає арену. Тримайся середини!|The roots are closing in. Keep to the middle!
Коріння стискає арену|The roots close in
Корінь зрубано|The root is cut
Корінь смикнувся, наче крізь сон.|The root twitched, as if in its sleep.
Криволап|Crookpaw
Кругла площа|Round Square
Кільце знову гріє. Добре. А то я вже звик говорити сам із собою.|The ring is warm again. Good. I was getting used to talking to myself.
Кінець третього акту.|End of Act III.
Лишився корінь. Над ним висить ціле місто, а під ним хтось дихає уві сні.|Only the root is left. A whole city hangs above it, and beneath it something breathes in its sleep.
Людей давно нема. Але двері відчинені. Це вже щось.|The people are long gone. But the doors are open. That is something.
Лід за спиною тане. У торбі мерзнуть три серця, і віддати їх нікому.|The ice melts behind you. Three hearts freeze in your bag, and there is no one to give them to.
Лікарська альтанка|Healer’s Arbour
Ліс навколо аванпосту знову зеленіє. Друїди стоять на стіні й не знають, що робити з тишею.|The forest around the outpost turns green again. The druids stand on the wall and do not know what to do with the silence.
Млин без води|Waterless Mill
Мохоріг|Mosshorn
Місто на Корінні|City on the Roots
На півночі, в найглибшій ямі. Не стій перед пащею.|In the north, in the deepest pit. Do not stand in front of his maw.
На тобі й досі нічого не цвіте. Дивовижно.|Still nothing blooming on you. Remarkable.
Насіння засохло. У стручку виросло нове.|The seed withered. A new one has grown in the pod.
Насіння не переживе портал. Біжи!|The seed would not survive a portal. Run!
Насіння слабшає|The seed is fading
Насіння чекає у стручках. Старі пні позначено на мапі.|The seeds wait in their pods. The old stumps are marked on the map.
Не вдалося завантажити третій акт|Could not load Act III
Не смикайся. Зараз стане легше.|Hold still. You will feel better in a moment.
Нижня гілка|Lower Branch
Ні. Але сплячого його не зрубати. Я пробував.|No. But he cannot be cut while he sleeps. I have tried.
Ні. Вона втомилася. Це буває гірше.|No. She was tired. That can be worse.
Німий Сторож|Mute Watchman
Нічого.|Nothing.
О, гаманець дійшов живий. Я йшов за тобою, тільки безпечнішою дорогою.|Oh, the purse made it alive. I followed you, only by a safer road.
Обережно, гаряче. Тут усе гаряче.|Careful, it is hot. Everything here is hot.
Острів чапель|Heron Isle
Ось воно, Місто на Корінні. Під ним спить Полоз. Перший корінь, який бог пустив у землю.|There it is, the City on the Roots. Poloz sleeps beneath it. The first root the god ever sent into the earth.
Ось ти де. Я втратив із тобою зв’язок. Де ти був?|There you are. I lost our link. Where have you been?
Пахне медом і ліками. Не подобається мені цей запах.|It smells of honey and medicine. I do not like that smell.
Плюйка|Spitter
Поговори з духом у таборі|Talk to the spirit in the camp
Поговори з духом. Він уже знає, що далі.|Talk to the spirit. He already knows what comes next.
Полоз падає. Жар у коренях тьмяніє й гасне, один за одним.|Poloz falls. The glow in the roots dims and dies, one by one.
Полоз спить|Poloz is asleep
Полоз, Перший Корінь|Poloz, the First Root
Полоза|Poloz
Полоз|Poloz
Посади насіння в старий пень|Plant the seed in an old stump
Посади тут|Plant it here
Проковтнуте болото|Swallowed Swamp
Проходь, сідай. Що болить?|Come in, sit down. Where does it hurt?
Північна пелюстка|Northern Petal
Під ногами розплющилося око.|An eye opened beneath your feet.
Під ногами чавкає. І хтось квакає. Дуже великий хтось.|It squelches underfoot. And something croaks. Something very big.
Рани зашито, фляги повні. Дерево поділилося.|Wounds stitched, flasks full. The tree has shared.
Рожева арка|Pink Arch
Рубай. Але знай: коли корінь болить, господар прокидається.|Cut, then. But know this: when the root hurts, the master wakes.
Сад Одужання. Колись сюди приносили хворих, і вони йшли додому своїми ногами.|The Garden of Recovery. Once the sick were carried here, and they walked home on their own feet.
Сад Одужання|Garden of Recovery
Сад стає на її захист|The garden rises to defend her
Село. Коли прийшла гарячка, я їх сховав. Туди, де вона не дістане.|A village. When the fever came, I hid them. Somewhere it cannot reach.
Скло міцне. Його тримає хвора земля|The glass is strong. Sick soil holds it
Скло розсипалося, і в сад уперше за роки зайшов звичайний вітер. Ясна довго стояла мовчки.|The glass shattered, and for the first time in years an ordinary wind entered the garden. Yasna stood silent for a long while.
Скло тріснуло. Вона знає, що ти йдеш.|The glass has cracked. She knows you are coming.
Скляна альтанка посеред саду. Вона там.|The glass arbour in the middle of the garden. She is there.
Скляна альтанка|Glass Arbour
Скільки ви вже тримаєтеся?|How long have you been holding out?
Сніг скінчився. А далі ліс, червоний, наче жар.|The snow has ended. Ahead is a forest, red as embers.
Сніг тане. Дорога на південь відкрита.|The snow is melting. The road south is open.
Сорок років. Мій дід ставив перший кілок цієї стіни.|Forty years. My grandfather set the first stake of this wall.
Спершу зайди в третій акт|Enter Act III first
Спорник|Sporeling
Справді. Тим гірше.|She did. That makes it worse.
Стара пристань|Old Pier
Старий пень|Old stump
Стрибає й б’є землю, хапає язиком, плює кислотою. На половині здоров’я втягує все живе в пащу: тікай від нього щосили.|Leaps and pounds the ground, grabs with his tongue, spits acid. At half health he sucks every living thing into his maw: run from him with all your might.
Стручок із насінням|Seed pod
Стій у колі вогню. Уночі вони лізуть частіше.|Stay in the firelight. They come more often at night.
Стіна заростей|Wall of thorns
Стіна стоїть. Я сьогодні перевіряв двічі.|The wall stands. I have checked it twice today.
Сховав! А потім... потім захотілося ще когось сховати. І ще.|Hid them! And then... then I wanted to hide someone else. And someone else.
Східна пелюстка|Eastern Petal
Там не було гнилі, бо вона її тримала? Я знав, що там холод. Що то був щит, не знав.|There was no rot there because she held it back? I knew it was cold there. That it was a shield, I did not know.
Тепло. Уперше за весь шлях тепло. І це мені не подобається.|Warmth. For the first time on this whole journey. And I do not like it.
Ти знаєш духа?|Do you know the spirit?
Ти знову топчеш мій хребет.|You are treading on my spine again.
Ти повернувся на прийом?|Back for your appointment?
Ти пройшов крізь це? І на тобі нічого не цвіте? Відчиняйте браму! Швидко!|You came through that? And nothing is blooming on you? Open the gate! Quickly!
Ти розповідаєш про кригу, про дзвін і про Стужару. І три серця нарешті лягають у сувій.|You tell him of the ice, the bell and Stuzhara. And at last the three hearts settle into the scroll.
Ти їх з’їв.|You ate them.
То розбудимо.|Then we wake him.
То я тебе перерублю.|Then I will cut you in half.
Тоді не буде кому тобі відповідати.|Then there will be no one left to answer you.
Три дерева. Зелені. Я вже й забув, який це колір зблизька.|Three trees. Green ones. I had forgotten what that colour looks like up close.
Три самоцвіти. Обирай один.|Three gems. Choose one.
Троє вартових стережуть сон Першого Кореня.|Three wardens guard the sleep of the First Root.
Троє вартових|Three Wardens
Тільки біжи. Без землі воно живе недовго.|But run. It does not live long without soil.
У стручках гарячки спить чисте насіння. Винеси три й посади в старі пні.|Pure seeds sleep inside the fever’s pods. Carry out three and plant them in the old stumps.
Убий вартових кореня:|Kill the root wardens:
Увійди в браму з коріння|Enter the Gate of Roots
Увійди в скляну альтанку|Enter the glass arbour
Усе місто висить на одному корені. Не дивись униз.|The whole city hangs on a single root. Do not look down.
Усе, чого вона торкнеться, цвіте|Everything she touches blooms
Уся земля почула. Натисни T і повернися до духа.|All the land has heard. Press T and return to the spirit.
Уся ця гарячка росте з одного кореня. Він тягнеться до самого нього. Зрубай його, доки нас не проковтнуло.|All this fever grows from a single root. It reaches all the way to him. Cut it before it swallows us.
Усі вартові мертві. Натисни T і повернися до духа.|All the wardens are dead. Press T and return to the spirit.
Усі вузли зрубано. Натисни T і повернися до духа.|All the knots are cut. Press T and return to the spirit.
Усі так кажуть. А потім плачуть.|They all say that. And then they weep.
Усім. Сокирами, пилками, лайкою.|With everything. Axes, saws, curses.
Фонтан без води|Dry Fountain
Хата на корені|House on the Root
Хто вона, Блекота?|Who is she, Henbane?
Хто спить?|Who is sleeping?
Хтось дуже великий прокинувся голодним.|Something very big has woken up hungry.
Хтось кричав.|Someone screamed.
Це не ліки.|That is not a cure.
Це ти годуєш ліс гарячкою?|Are you the one feeding the forest this fever?
Цілюща квітка|Healing Flower
Червоний ліс|Red Forest
Через дерево. Воно старше за сам ліс. Поки воно стоїть, коріння обходить нас.|Because of the tree. It is older than the forest itself. While it stands, the roots go around us.
Чим ви рубаєте корінь?|What do you cut the root with?
Чисте насіння в тебе. Біжи до старого пня!|You have a pure seed. Run to an old stump!
Чисте насіння треба винести зі стручків і посадити в старі пні.|The pure seeds must be carried out of their pods and planted in the old stumps.
Чисте насіння|Pure Seed
Чому гарячка не бере це місце?|Why does the fever not take this place?
Чуєш? Вода пішла вниз. Уперше за роки.|Do you hear? The water is going down. For the first time in years.
Чуєш? Він таки випустив село. Хати стоять, двері навстіж.|Do you hear? He let the village go after all. The houses are standing, their doors wide open.
Ш-ш-ш. Ти стоїш на мені.|Hiss. You are standing on me.
Ш-ш-ш. Уперше за сто років мене хтось розбудив.|Hiss. For the first time in a hundred years someone has woken me.
Шершун|Hornling
Що таке гарячка?|What is the fever?
Що це за місце?|What is this place?
Щодня вони приходять. Щодня ми їх відкидаємо. Іноді я рахую, іноді ні.|Every day they come. Every day we throw them back. Sometimes I keep count, sometimes I do not.
Я винесу насіння|I will carry the seeds
Я голодний! Чуєш? ГОЛОДНИЙ!|I am hungry! Do you hear? HUNGRY!
Я ж... хотіла... допомогти...|I only... wanted... to help...
Я зрубаю вузли|I will cut the knots
Я нікого не годую. Я лише несу. Від нього до листя, від листя до вас.|I feed no one. I only carry. From him to the leaves, from the leaves to you.
Я розбуджу його|I will wake him
Я сто трав перепробувала проти гарячки. А тоді зрозуміла: цвіт не болить. Нехай усе цвіте.|I tried a hundred herbs against the fever. Then I understood: blossom feels no pain. Let everything bloom.
Я тут, у таборі. Тепер ти мене чуєш.|I am here, in the camp. You can hear me now.
Явір, старший друїд|Sycamore, elder druid
Якось вона не змогла врятувати цілу хату дітей. Після того почала садити квіти.|Once she could not save a whole house of children. After that she began to plant flowers.
Яма Жаборода|Toadbeard’s Pit
Яма. Він ще ситий і спить|A pit. He is still full and asleep
Ясна, дозорна|Yasna, sentry
дух лісу|forest spirit
рослина|plant
Акт III. Перша локація|Act III. First area
Акт III. Друга локація|Act III. Second area
Акт III. Третя локація|Act III. Third area
Дух приніс самоцвіти інших родів. Обери, як працюватиме сила, а тоді сам камінь.|The spirit has brought gems of other bloodlines. Choose how the power will work, then the stone itself.
Тепер сніг тане. А далеко на півдні світиться щось червоне.|Now the snow is melting. And far to the south something glows red.
Кільце тягне кудись далі...|The ring is pulling me onward...
Знову тягне. Веди.|Pulling again. Lead on.
Квітуча глушина|Blooming Wilds
Повислі корені|Hanging Roots
Медом пахне. Дуже сильно пахне.|It smells of honey. It smells very strongly.
Земля гойдається. Це не земля. Це корінь.|The ground is swaying. It is not ground. It is a root.
Болото твоє. Далі сад. Туди я сам не дійду, але двері відчинити зможу.|The swamp is yours. Next is the garden. I cannot walk there myself, but I can open the door.
І куди ти мене викинеш?|And where will you throw me out?
У глушину поруч. До аванпосту дійдеш сам, ноги в тебе цілі.|Into the wilds nearby. You will walk to the outpost yourself, your legs still work.
Лишилося місто на корінні. Готовий?|Only the city on the roots is left. Ready?
А якщо ні?|And if not?
Тоді постоїмо. Я нікуди не поспішаю, я мертвий.|Then we stand here. I am in no hurry, I am dead.
Відкривай портал|Open the portal
Ще мить|One moment
Скажи духові, коли будеш готовий.|Tell the spirit when you are ready.
Далі буде.|To be continued.
Кільце ожило?!|The ring is alive?!
Є! Тримаю! Нарешті.|Got you! I have you! At last.
Я тебе знайшов. Я обшукав усе, куди дотягується мій погляд. Де ти був? Що з тобою сталося?|I found you. I searched everywhere my sight can reach. Where have you been? What happened to you?
Портал зламався. Мене викинуло в кригу, і твій голос обірвався.|The portal broke. I was thrown into the ice, and your voice was cut off.
Я кричав тобі. Весь час кричав. А чув тільки вітер.|I called out to you. The whole time. And all I heard was the wind.
На півночі сто років зима. Гримар, Мордзвон, Стужара. Усі троє мертві. Ось їхні серця.|In the north it has been winter for a hundred years. Grimar, Mordzvon, Stuzhara. All three are dead. Here are their hearts.
Три серця... Ти зробив це сам? Без мене?|Three hearts... You did this on your own? Without me?
Без тебе було тихіше.|It was quieter without you.
Ха. Скучив, значить.|Ha. So you missed me.
Послухай. Там не було гнилі. Стужара морозила все, щоб вона не зайшла. Ти знав?|Listen. There was no rot there. Stuzhara froze everything to keep it out. Did you know?
Знав, що там холод. Що то був щит, не знав.|I knew it was cold there. That it was a shield, I did not know.
Отже, треба встигти раніше за гниль. План не змінився: збираємо серця, годуємо сувій і йдемо до нього.|Then we must be faster than the rot. The plan has not changed: we gather hearts, feed the scroll and go to him.
Сувій їсть твої три. Горить якось дивно, але горить. А наступні три серця тут, у цьому лісі.|The scroll is eating your three. It burns a little strangely, but it burns. And the next three hearts are here, in this forest.
Ти стояв за крок від аванпосту друїдів. Вони тримаються вже сорок років. Там і почнемо.|You were a step away from the druid outpost. They have held out for forty years. We start there.
Цього разу перенесу просто до них. Більше так не звикай, далі знову ходитимеш сам.|This time I will take you straight to them. Do not get used to it, after this you walk on your own again.
До друїдів|To the druids
Дух уже тут, біля вогню.|The spirit is already here, by the fire.
Друїди мене не бачать. Тільки ти. Тож не розмахуй руками, коли говориш зі мною.|The druids cannot see me. Only you can. So do not wave your arms when you talk to me.
Звідки ти взявся? І на тобі нічого не цвіте? Опустіть посохи, тут чисто!|Where did you come from? And nothing is blooming on you? Lower your staffs, this one is clean!
Спершу поговори з духом|Talk to the spirit first
Іди крізь арку на південь|Go through the arch to the south
І вона тепла. Наче всередині хтось живий.|And it is warm. As if someone alive were inside.
І щойно знайшов. Подивися вгору.|And he has just found it. Look up.
Блекоту ми поховали в саду. Там уже росте щось справжнє.|We buried Henbane in the garden. Something real already grows there.
Вони бачать, але ще не вірять. Ходімо, це треба побачити власними очима.|They can see it, but they do not believe it yet. Come, you must see this with your own eyes.
Він кричав, коли ти рубав корінь. А тепер замовк.|He screamed while you were cutting the root. And now he has gone silent.
Він тебе побачив|He has seen you
Гаразд|All right
Гарно тут. Я вже й забув, що буває гарно.|It is beautiful here. I had forgotten that things can be beautiful.
Далі темно. Шукай сліди тепла|It is dark ahead. Look for traces of warmth
Далі шлях ще не відкрито. Відпочинь. Тут уперше є де.|The way ahead is not open yet. Rest. For the first time, there is somewhere to do it.
Далі. Туди, куди тягнувся корінь.|Onward. To where the root was reaching.
Дорога на південь|The road south
Друїди вже знають?|Do the druids know?
Дух готує портал: |The spirit is preparing the portal: 
Дякую|Thank you
Дід казав, що колись хтось прийде. Я думала, він мене просто заспокоює.|Grandfather said that someone would come one day. I thought he was only comforting me.
Завантаження|Loading
Завантажую третій акт: |Loading act three: 
Знайдено слідів тепла: |Traces of warmth found: 
Знайди сліди тепла: |Find the traces of warmth: 
Квітка. Просто зі снігу.|A flower. Straight out of the snow.
Корінці тягнуться з нього до дверей. На південь.|Little roots reach from it to the door. Southward.
Краплі. Тут справді тане.|Drops. It really is melting here.
Куди ти тепер?|Where will you go now?
Лишитися в таборі|Stay in the camp
Може, здох?|Dead, maybe?
Небо над аванпостом темніє посеред дня. Птахи замовкають усі одразу.|The sky over the outpost darkens in the middle of the day. All the birds fall silent at once.
Ні. Він шукає.|No. He is searching.
Поговори з Ясною|Speak with Yasna
Подивитися вгору|Look up
Слід тепла|Trace of warmth
Сліди. Босі. Багато.|Footprints. Bare feet. Many of them.
Сніг тане. Знайди, звідки йде тепло|The snow is melting. Find where the warmth comes from
Спершу поговори з нею. Вона чекала сорок років, я зачекаю хвилину.|Talk to her first. She has waited forty years, I can wait a minute.
Стіну вже можна не стерегти.|The wall no longer needs guarding.
Тала дорога|The Thaw Road
Тепло йде з півдня. Арка з коріння показує дорогу.|The warmth comes from the south. The arch of roots shows the way.
Ти кажеш це так, наче зараз буде погана новина.|You say it as if bad news were coming.
Тихо. Уперше за сорок років|Quiet. For the first time in forty years
Тихо. Чуєш? Сорок років я не чула, як шумить звичайне листя.|Quiet. Do you hear it? For forty years I have not heard ordinary leaves rustle.
Тоді візьми. Це від усіх нас. І повертайся, якщо буде куди.|Then take this. It is from all of us. And come back, if there is somewhere to come back to.
Усі вартові мертві.|All the wardens are dead.
Усі ведуть туди, звідки йде тепло. І жоден не повертається.|They all lead to where the warmth comes from. And none of them turn back.
Усі вузли зрубано.|All the knots are cut.
Хата стоїть, піч холодна. А хліб на столі проріс.|The house stands, the stove is cold. And the bread on the table has sprouted.
Чуєш? Корінь сохне. По всьому лісу.|Do you hear? The root is drying up. All through the forest.
Ого. Тихо як. І як звідси вибратися?|Whoa. So quiet. And how do I get out of here?
Там щось тріснуло. І звідти тягне теплом.|Something cracked over there. And warmth is coming from it.
Знайди вихід із палацу|Find a way out of the palace
Вихід|Way out
до гілки|to branch
до вміння|to skill
Як тебе звати?|What is your name?
Імені не скажу. Воно відчиняє забагато дверей.|I will not tell you my name. It opens too many doors.
Весперіт|Vesperith
«Мертве сонце теж метал. Треба лише сильніше бити.»|“A dead sun is still metal. You just have to hit it harder.”
«Пий. Тут кожен ковток останній, тож пий як слід.»|“Drink. Every sip here is the last one, so drink it properly.”
І вирвала собі очі.|And she tore out her own eyes.
І де тепер ті люди?|And where are those people now?
І не розбудив.|And he never did.
І слухай уважно: там не стій на світлі.|And listen carefully: never stand in the light there.
І тоді стало видно те, що місто ховало за спиною. Могилу. Її двері відчинено.|And then you could see what the city was hiding behind its back. The tomb. Its doors stand open.
І чуєш, як хтось дуже важкий розвернувся?|And do you hear something very heavy turning around?
Іди від тіні до тіні. Шукай ребра велета|Move from shade to shade. Look for the giant’s ribs
Іди за кістками до каравану|Follow the bones to the caravan
Ім’я бога|The God’s Name
Ім’я бога розбите на три таблиці. Їх треба знести до вівтаря.|The god’s name is broken into three tablets. They must be carried to the altar.
Ім’я складено: Весперіт. Не читай його вголос.|The name is whole: Vesperith. Do not read it aloud.
Їхній батько ліпить друге сонце. Три перші вже викотив і залишив дозрівати.|Their father is moulding a second sun. He has already rolled out the first three and left them to ripen.
Її очі ростуть знову. І дивиться ними не вона|Her eyes grow back. And it is not she who looks through them
А він прийде питати, хто чіпав його дітей.|And he will come to ask who touched his children.
А з чого ще? Люди теплі.|What else would it be made of? People are warm.
А за дном стоїть місто. У ньому сотні вікон, і жодне не дивиться назовні.|Beyond the seabed stands a city. It has hundreds of windows, and not one of them looks outside.
А замість сонця над нею висить чорна порожнеча. Іноді вона розплющується.|And instead of a sun, a black hollow hangs above it. Sometimes it opens.
А решта пустелі?|And the rest of the desert?
А тепер по дну бігають жуки.|And now beetles run along its bed.
А ти ніколи не питав, чому я один.|And you never asked why I am alone.
А тоді небо прошепотіло одне слово.|And then the sky whispered a single word.
Амат|Amat
Амат Незряча|Amat the Sightless
Амат Незряча, Остання Жриця|Amat the Sightless, Last Priestess
Амат Незрячу|Amat the Sightless
Амат колись була добра. Вона перша зрозуміла, що він дивиться.|Amat was kind once. She was the first to understand that he was watching.
Базар без голосів|Voiceless Bazaar
Бачиш, іноді воно розплющується? Тоді сиди в тіні й не дихай. Кого воно побачить, до того приходять.|See how it opens sometimes? Then sit in the shade and do not breathe. Whoever it sees gets visitors.
Бо там я востаннє бачив його сплячим.|Because that is where I last saw him asleep.
Брама храму здригнулася.|The temple gate shuddered.
Брешеш. Він тут. Я чую, як він дихає.|You lie. He is here. I can hear him breathing.
Було чотириста возів. Тепер дев’ять.|There were four hundred wagons. Now there are nine.
Б’є лапами, здіймає бурю крилами. Коли його очі засвітяться, відвернися: хто дивиться йому в очі, той кам’яніє.|Strikes with his paws and raises a storm with his wings. When his eyes light up, turn away: whoever meets his gaze turns to stone.
Верхня зала|Upper Hall
Ви бачите духа?|Can you see the spirit?
Викинеш мене на дах?|Will you drop me on a roof?
Вона всміхнулася. Бачиш? Нові очі вже не ростуть.|She smiled. See? No new eyes are growing.
Вона дякувала.|She was thanking me.
Воно з людей.|It is made of people.
Воно заплющилося. Одинадцять років ми не бачили неба без нього.|It has closed. For eleven years we have not seen a sky without it.
Воно згасло. Глянь, у піску кільця, ґудзики, дитячий черевик.|It went out. Look, there are rings in the sand, buttons, a child’s shoe.
Воно тебе побачило. Летять!|It has seen you. They are coming!
Врізався! Бий, доки не отямився!|He crashed! Strike before he recovers!
Вулиця пов’язок|Bandage Street
Вівтар імені|Altar of the Name
Відвернися! Не дивись йому в очі!|Turn away! Do not look him in the eyes!
Відкрити око|Open the eye
Візьмеш таблицю, і статуї підуть за тобою. Вони рухаються, лише коли ти не дивишся.|Take a tablet and the statues will follow you. They move only when you are not looking.
Візьми таблицю й неси до вівтаря. Поглядай на статуї|Take a tablet and carry it to the altar. Keep an eye on the statues
Візьми. Це назбирали всі дев’ять возів. Не смій відмовлятися.|Take this. All nine wagons gathered it. Do not dare refuse.
Він злий. І вперше йому нема куди лягти.|He is angry. And for the first time he has nowhere to lie down.
Він кличе тебе|He is calling you
Він ліпить людям нове сонце. З людей|He is moulding people a new sun. Out of people
Він на півночі, у найглибшій западині.|He is in the north, in the deepest hollow.
Він нарешті прокинувся|He has finally woken up
Він нас побачив. Тож ховатися вже нема сенсу.|He has seen us. So there is no point in hiding now.
Він один?|Is he alone?
Він сам тепер. Без лісу, без снігу, без сонця. Відпочинь. Далі буде найважче.|He is alone now. No forest, no snow, no sun. Rest. The hardest part is still ahead.
Він спить під кулею. Спершу згаси сонця|He sleeps under the ball. Put out the suns first
Він справді думав, що рятує їх.|He truly thought he was saving them.
Він стеріг добре. Просто не те.|He guarded well. Just the wrong thing.
Він і те, що він котить. Стань так, щоб між вами був камінь.|Him and the thing he rolls. Keep a stone between you.
Гамаль викував її з мертвого сонця|Gamal forged it from a dead sun
Гамаль перекував її ще раз|Gamal has reforged it once more
Гамаль, зброяр|Gamal, armourer
Глиняний вартовий|Clay Sentinel
Глуха брама|Deaf Gate
Гниль їсть м’ясо, дерево, навіть пісок. А голі кістки їй не смакують.|The rot eats flesh, wood, even sand. But bare bones are not to its taste.
Гнилі нема чого їсти на голих кістках. Тому останні люди пустелі живуть саме тут.|There is nothing for the rot to eat on bare bones. That is why the last people of the desert live here.
Гола спина пустелі|Bare Back of the Desert
Голка Амат|Amat’s Needle
Голова без тіла|Head Without a Body
Голодна яма|Hungry Pit
Готово. Натисни T і повернися до духа.|Done. Press T and return to the spirit.
Гриф|Vulture
Дай мені шматок побільше, і я зроблю річ, якої він злякається.|Bring me a bigger piece and I will make something that scares him.
Далі за цією пустелею вже нікому продавати. Тож купуй.|Past this desert there is no one left to sell to. So buy.
Далі місто. Тихе. Не від спокою.|Next is a city. A quiet one. Not from peace.
Двері чекають на ім’я|The doors are waiting for the name
Двір ткаль|Weavers’ Yard
Де він дивиться?|Where is he watching from?
Дев’ять сердець у нас. Він слабкий?|We have nine hearts. Is he weak?
Десь унизу хропіння збилося з ритму.|Somewhere below, the snoring lost its rhythm.
Дивись мені в очі, злодію!|Look me in the eyes, thief!
Дивися вгору. Чуєш? Він кличе тебе на ім’я.|Look up. Do you hear? He is calling you by name.
Дивитимуся в обидва|I will keep both eyes open
Дно без моря|Seabed Without a Sea
Донеси ім’я до вівтаря|Carry the name to the altar
Дорога до пустелі|Road to the desert
Дорога сліпих|Road of the Blind
Досить, щоб люди вийшли з тіні. Ходімо, ти маєш це побачити.|Long enough for people to step out of the shade. Come, you have to see this.
Друге сонце згасло, так і не зійшовши. На дні моря знову тихо.|The second sun went out before it ever rose. The seabed is quiet again.
Друїди лишаються. А ми йдемо туди, де живого вже нема.|The druids stay. We are going where nothing lives any more.
Дух просить закотити три мертві сонця в ями, доки вони не луснули.|The spirit asks you to roll three dead suns into the pits before they burst.
Діти вперше вибігли з тіні|Children ran out of the shade for the first time
Жало Піску|Sting of Sand
Живі печатки тримають браму|Living seals hold the gate
Жодного звуку. Навіть вітер тут ходить навшпиньки.|Not a sound. Even the wind walks on tiptoe here.
Жриця міста. Вона навчила людей не дивитися вгору.|The city’s priestess. She taught people not to look up.
З того, що світиться. Скарабур губить уламки, коли котить свою кулю.|From whatever glows. Scarabur drops shards when he rolls his ball.
З убитих ростуть отруйні колоски.|Poisonous ears of grain sprout from the slain.
З чого ти куєш?|What do you forge from?
За лісом земля червоніє й обривається в пустелю. Далі живого немає. Згнив навіть пісок.|Beyond the forest the land turns red and breaks off into desert. Nothing lives past this point. Even the sand has rotted.
За мурами хтось тихо заплакав.|Behind the walls someone began to cry quietly.
Забери таблиці з іменем: |Take the name tablets: 
Завантажую четвертий акт: |Loading act four: 
Закоти мертві сонця в ями: |Roll the dead suns into the pits: 
Зала писарів|Hall of Scribes
Зала човнів|Hall of Boats
Замурували вікна, зав’язали очі. Це помогло. На одне покоління.|They bricked up windows and bound their eyes. It helped. For one generation.
Зброя з мертвого сонця|Dead sun weapon
Звідти, де колись було сонце. З пустелі, у якій я його поклав спати.|From where the sun used to be. From the desert where I laid him to sleep.
Земля плямкнула й заспокоїлася.|The ground smacked its lips and settled.
Знайди лігво Скарабура|Find Scarabur’s lair
Знаю. Але сьогодні мій онук спитав, що то за точки вгорі. То були зорі.|I know. But today my grandson asked what the dots above were. They were stars.
Знаю. Я відвернувся, щоб їй не заважати.|I know. I turned away so as not to disturb her.
Знову воно. У тінь!|There it is again. Into the shade!
Зіркач|Gazer
Караван у ребрах|Caravan in the Ribs
Кожен третій удар б’є колом.|Every third blow strikes in a circle.
Коли вони спалахнуть, стань за колону. Це буде не її погляд.|When they flare up, get behind a pillar. That gaze will not be hers.
Коли його очі засвітяться, відвернися. Чуєш? Не дивися йому в очі.|When his eyes light up, turn away. Do you hear? Do not look him in the eyes.
Комора зерна|Grain Store
Коридор імен|Corridor of Names
Котися! КОТИСЯ!|Roll! ROLL!
Край червоного піску|Edge of the Red Sand
Куди?|Where?
Кулак Сторожа|Watcher’s Fist
Куля розсипалася й зібралася знову там, де лежала.|The ball crumbled and gathered again where it had lain.
Кулі важкі, але круглі. Ями поруч із ними, шукай темні кола.|The balls are heavy but round. The pits are close by, look for dark circles.
Кую вночі. Хоча тут завжди ніч.|I forge at night. Though it is always night here.
Кістки ще тримають. А я ще не сплю.|The bones still hold. And I am still awake.
Кістки. Знову кістки. Хоч вони не гниють.|Bones. Bones again. At least they do not rot.
Лишилася могила. Я йтиму поруч, але мовчатиму.|Only the tomb is left. I will walk beside you, but I will be silent.
Лігво Скарабура|Scarabur’s Lair
Мертве сонце|Dead sun
Мертві сонця|Dead Suns
Ми йдемо вже одинадцять років. І нікуди не прийшли.|We have been walking for eleven years. And we have arrived nowhere.
Ми нарешті можемо спинитися. Поставимо намети по-справжньому, з кілками.|We can finally stop. We will pitch the tents properly, with pegs.
Могила порожня. Де він?|The tomb is empty. Where is he?
Могилу не ламали. Він просто встав і вийшов. Уперше власним тілом.|No one broke the tomb. He simply got up and walked out. For the first time in his own body.
Мушлева западина|Shell Hollow
Мушлі. Тут справді було море. Куди воно поділося?|Shells. There really was a sea here. Where did it go?
Місто, що не дивиться|The City That Does Not Look
Мітить ціль. Позначена дістає на третину більше шкоди.|Marks a target. The marked one takes a third more damage.
На дорогу. До каравану дійдеш за кістками, вони показують шлях.|On the road. Follow the bones to the caravan, they show the way.
На п’ять тисяч років.|For five thousand years.
Наведи промінь на печатки: |Aim the beam at the seals: 
Наведу промінь|I will aim the beam
Надовго?|For long?
Не вдалося завантажити четвертий акт|Could not load act four
Не виходь на світло без потреби.|Do not step into the light unless you must.
Не дивися! НЕ ДИВИСЯ!|Do not look! DO NOT LOOK!
Не розіб’єш. Штовхай їх у ями. Земля тут голодна, вона проковтне.|You cannot break them. Push them into the pits. The ground is hungry here, it will swallow them.
Не чіпай. Воно ще не дозріло.|Do not touch it. It is not ripe yet.
Нехай стоїть. Ввічливі привиди нам не заважають.|Let him stand. Polite ghosts do not bother us.
Ні. Але діти кажуть, що біля вогню хтось стоїть і мовчить.|No. But the children say someone stands by the fire and keeps silent.
Обережно, воно ще жевріє.|Careful, it is still smouldering.
Обернися. Могила порожня.|Turn around. The tomb is empty.
Око розплющується. Сховайся в тінь!|The eye is opening. Hide in the shade!
Око саме стріляє в найближчого ворога.|The eye shoots the nearest enemy on its own.
Око, що Не Спить|The Sleepless Eye
Останні двері відчиняє його ім’я. Воно розбите на три таблиці, кожна у своїй залі.|His name opens the last door. It is broken into three tablets, each in its own hall.
Останні сходи|The Last Stairs
Останній Промінь|Last Ray
Ось вона. Я сам його сюди привів. І сам поклав спати.|Here it is. I brought him here myself. And laid him to sleep myself.
Очі захищають її. Збий їх!|The eyes protect her. Shoot them down!
Очі ростуть знову|The eyes are growing back
Перед поглядом її очі спалахують. Сховайся за колону, інакше згориш. Літаючі очі захищають її: спершу вбий їх.|Her eyes flare before the gaze. Hide behind a pillar or you will burn. Flying eyes protect her: kill them first.
Печатка стекла, як віск.|The seal ran like wax.
Печатки стекли, як віск. Храм відчинено.|The seals ran like wax. The temple is open.
Печатку розплавлено: |Seals melted: 
Повертай дзеркала (G), доки промінь не дійде до печатки|Turn the mirrors (G) until the beam reaches the seal
Пов’язки на вікнах розв’язалися самі. Вітер носить їх порожніми вулицями.|The bandages on the windows came undone by themselves. The wind carries them down empty streets.
Поговори з Сетою|Talk to Seta
Покочу їх у ями|I will roll them into the pits
Порожня могила|The Empty Tomb
Порожнє Сонце|Hollow Sun
Посеред червоного лежить велет, мертвий від початку світу. У його ребрах горить вогонь.|Amid the red lies a giant, dead since the world began. A fire burns inside his ribs.
Приголомшує й кришить щити.|Stuns and shatters shields.
Промінь для печаток|A Beam for the Seals
Промінь падає сам. Твоя справа розвернути дзеркала.|The beam falls on its own. Your job is to turn the mirrors.
Пронесло. Воно знову спить.|It passed. It sleeps again.
Пісок затих. Зовсім.|The sand went quiet. Completely.
Пісок теплий. І ворушиться.|The sand is warm. And it is moving.
Піщаний черв|Sand Worm
П’ять тисяч років він стеріг порожню могилу|For five thousand years he guarded an empty tomb
Раз на кілька секунд удар затягує ворогів у кільце.|Every few seconds a hit drags enemies into a ring.
Рамі, дозорна|Rami, sentry
Рани промито, фляги повні. Води ще на три дні, тож не барися.|Wounds washed, flasks full. There is water for three more days, so do not linger.
Решти нема. Ми і є решта.|There is no rest. We are the rest.
Розбий малі сонця, доки не вибухнули!|Break the small suns before they explode!
Розбити їх?|Break them?
Розганяється й давить усе на шляху. Стань за обеліск, і він вріжеться: тоді бий. На половині здоров’я розкидає малі сонця: розбий їх, доки не вибухнули.|Charges and crushes everything in his path. Stand behind an obelisk and he will crash into it: then strike. At half health he scatters small suns: break them before they explode.
Саркофаг із таблицею|Sarcophagus with a tablet
Світанок триває рівно стільки, щоб діти встигли його запам’ятати.|The dawn lasts just long enough for the children to remember it.
Сета, ведуча каравану|Seta, caravan leader
Скарабей|Scarab
Скарабур|Scarabur
Скарабур, Той, що Котить Сонце|Scarabur, Roller of the Sun
Скарабура|Scarabur
Скелет кита|Whale Skeleton
Скільки вас лишилося?|How many of you are left?
Сліпий провулок|Blind Alley
Сонце згасло: |Suns put out: 
Сонце тріскається|The sun is cracking
Сонце. Старе згасло, то я роблю нове. Людям же темно.|A sun. The old one went out, so I am making a new one. People are in the dark, after all.
Спершу Сета. Вона цього дня чекала довше, ніж ти живеш.|Seta first. She has waited for this day longer than you have lived.
Спершу зайди в четвертий акт|Enter act four first
Спершу самоцвіт. Потім погані новини.|The gem first. Then the bad news.
Спустися до порожньої могили|Go down into the empty tomb
Стара гавань|Old Harbour
Статуї розсипалися на глину.|The statues crumbled to clay.
Сторож|The Watcher
Сторож ліг на своє місце й більше не ворухнувся. Цього разу він заснув спокійно.|The Watcher lay down in his place and stirred no more. This time he fell asleep in peace.
Сторож, що Проспав|The Watcher Who Overslept
Сторожа|the Watcher
Стоять у глині. Обережно з ними, вони досі на варті.|Standing in clay. Careful with them, they are still on guard.
Стріла пробиває всіх у ряд.|Arrows pierce everyone in a line.
Стій! Покажи тінь. Є? Тоді заходь, доки воно не дивиться.|Halt! Show your shadow. Got one? Then come in while it is not looking.
Стій. Я чую, як ти кліпаєш.|Stop. I can hear you blink.
Сухий риф|Dry Reef
Сховайся за колону!|Hide behind a pillar!
Сходи вниз за вівтарем.|The stairs down are behind the altar.
Сходи до могили|Stairs to the tomb
Сходи храму|Temple Steps
Сім разів. Він дивився крізь них, як крізь вікно. А вони ростуть знову.|Seven times. He looked through them as through a window. And they keep growing back.
Таблиця в тебе. Неси до вівтаря. І не відвертайся від статуй!|You have the tablet. Carry it to the altar. And do not turn your back on the statues!
Таблиця лежить у саркофазі. Неси її до вівтаря посередині.|The tablet lies in the sarcophagus. Carry it to the altar in the middle.
Таблиця не пройде крізь портал. Неси до вівтаря!|The tablet will not pass through a portal. Carry it to the altar!
Там унизу хтось хропе.|Someone is snoring down there.
Твоє ім’я.|Your name.
Темно... знову... темно...|Dark... again... dark...
Темрява... нарешті... моя...|Darkness... at last... mine...
Тепер погані новини.|Now the bad news.
Ти вирвала собі очі.|You tore out your own eyes.
Ти знову прийшов красти порожнечу?|Have you come to steal emptiness again?
Ти ніколи про це не казав.|You never told me that.
Ти повернувся. Для тебе є місце, ось тут, збоку.|You came back. There is a place for you, right here, on the side.
Ти теж теплий.|You are warm too.
Тихше. Воно спить.|Quiet. It is sleeping.
То він... пішов... сам...|So he... left... on his own...
То дивися на них.|Then keep looking at them.
То ходімо.|Then let us go.
Тоді закінчуй швидко. Бо він уже дивиться.|Then end it quickly. Because he is already watching.
Три живі печатки тримають храм. Їх плавить лише світло ока.|Three living seals hold the temple. Only the light of the eye melts them.
Три сонця згасли. Чуєш, як пісок перестав дзвеніти?|Three suns are out. Do you hear how the sand stopped ringing?
Туди, куди я не хотів повертатися.|To the place I did not want to return to.
Тут було море. Я пам’ятаю, як воно блищало.|There was a sea here. I remember how it shone.
Ті самі кроки. Я їх уже чула.|The same footsteps. I have heard them before.
Тікай разом із променями!|Run along with the beams!
Тінь велета довга. На всіх вистачить.|The giant’s shadow is long. There is enough for everyone.
У дворах лишилися дзеркала. Повертай їх і веди промінь від одного до іншого, доки не впаде на печатку.|There are mirrors left in the yards. Turn them and lead the beam from one to the next until it falls on the seal.
Увійди в храм Амат|Enter Amat’s temple
Угорі заплющилося око. І вперше за одинадцять років над пустелею зійшов справжній світанок. Блідий, тихий, але справжній.|Above, the eye closed. And for the first time in eleven years a real dawn rose over the desert. Pale, quiet, but real.
Удар у спину палить зсередини.|A strike in the back burns from within.
Упирайся в кулю плечем або бий її ногою (G), щоб покотилася далеко|Push the ball with your shoulder or kick it (G) to send it rolling far
Усі вікна замуровані. Навіть двері відвернулися.|All the windows are bricked up. Even the doors have turned away.
Тут і не буде. Свої серця бог ховав якнайдалі від себе. Бери самоцвіт, поки пісок не забрав.|There will be none here. The god hid his hearts as far from himself as he could. Take the gem before the sand does.
Холодно. Уперше в цій пустелі холодно.|Cold. For the first time in this desert, it is cold.
Храм Амат|Temple of Amat
Храм замкнено трьома живими печатками. Залізо їх не візьме. Візьме його власне світло.|The temple is locked by three living seals. Iron will not break them. His own light will.
Храм у кінці головної вулиці.|The temple is at the end of the main street.
Хто відчинив двері? Я тільки на мить заплющив очі.|Who opened the door? I only closed my eyes for a moment.
Хто стоїть на світлі, того вона бачить. Тримайся тіні.|It sees whoever stands in the light. Keep to the shade.
Хто така Амат?|Who is Amat?
Хто тут? Я не спав. Я НЕ СПАВ!|Who is there? I was not asleep. I WAS NOT ASLEEP!
Це Сторож. Я поставив його тут п’ять тисяч років тому. Він мав мене розбудити, якщо щось станеться.|That is the Watcher. I placed him here five thousand years ago. He was supposed to wake me if anything happened.
Це місто навмисно осліпло. Люди замурували вікна, щоб він не бачив, як вони живуть.|This city went blind on purpose. People bricked up their windows so he could not see how they live.
Це не сонце. Воно кліпнуло.|That is not a sun. It blinked.
Це не сонце. Справжнє згасло одинадцять років тому, коли він уперше розплющив око.|That is not the sun. The real one went out eleven years ago, when he first opened his eye.
Це ненадовго.|It will not last.
Це ти його вкрав.|It was you who stole him.
Цей велет помер задовго до неї. Він урятував нас, бо вчасно вмер.|This giant died long before it came. He saved us by dying in time.
Частин імені: |Parts of the name: 
Чому табір саме тут?|Why is the camp right here?
Чорна мілина|Black Shoal
Чорний Колос|Black Ear
Чорний шакал|Black Jackal
Чудово.|Wonderful.
Чуєш, як тихо? Око заплющилося.|Do you hear how quiet it is? The eye has closed.
Щербатий Світанок|Jagged Dawn
Що це за куля?|What is that ball?
Що це за чорне сонце?|What is that black sun?
Щось важке покотилося вдалині.|Something heavy rolled in the distance.
Я можу це закінчити.|I can end this.
Я не бачу тебе. Але він бачить.|I cannot see you. But he can.
Я тут, біля вогню.|I am here, by the fire.
Якщо вони луснуть, тут стане світло. Дуже ненадовго.|If they burst, it will get bright here. Very briefly.
видно!|seen!
зі спини!|from behind!
не глянув!|looked away!
стоїть|frozen
у спину|backstab
щит розбито|shield broken
Акт IV. Перша локація|Act IV. First area
Акт IV. Друга локація|Act IV. Second area
Акт IV. Третя локація|Act IV. Third area
Голодні ями|Hungry pits
Жива печатка|Living seal
Дар друїдів|Gift of the druids
Щойно ж тут був шинок...|There was a tavern here just now...
Дар каравану|Gift of the caravan
Тож ходімо.|Then let us go.
Далі буде|To be continued
камінь|stone
І самоцвіт «Чорна постать». Обидва лежать у сумці.|And the gem “Black Figure”. Both are in your bag.
І цей. І це дерево.|And this one. And this tree.
А що в мене в руці?|And what is in my hand?
Агов! Ти мене чуєш? Стоїш і мовчиш уже хвилину.|Hey! Can you hear me? You have been standing there in silence for a minute.
Були якісь перешкоди. І там стояв хтось чорний...|There was some kind of interference. And someone black was standing there...
ВІН УСЕРЕДИНІ|HE IS INSIDE
Вона не бере тебе, бо ти вже|It does not take you because you are already
Вони йдуть, тільки коли я стою.|They walk only when I stand still.
Гниль не бере тебе не тому, що ти сильний.|The rot does not spare you because you are strong.
ДОСИТЬ|ENOUGH
Де колір? Де всі?|Where is the colour? Where is everyone?
Кличе постать без імені. Вона полює поруч і б’є дуже сильно.|Calls a figure without a name. It hunts beside you and hits very hard.
Кожен третій удар повторює чорна постать.|Every third blow is repeated by the black figure.
Літери запам’ятались: |Letters remembered: 
Мабуть, здалося|I must have imagined it
НЕ ЗУПИНЯЙСЯ|DO NOT STOP
Нікого тут не було. Ходімо далі.|No one was here. Let us go on.
Ніколи|Never
Перстень Безіменного|Ring of the Nameless
Росте разом із тобою до 15 рівня|Grows with you until level 15
Розтиснути долоню|Open your hand
СМЕРТЬ|DEATH
Спершу зайди в табір|Enter a camp first
ТИ НЕ ЗНАЄШ|YOU DO NOT KNOW
ТРИ З П’ЯТИ|THREE OF FIVE
Ти щойно не договорив.|You just broke off mid-sentence.
У них моя хода.|They walk like me.
Хто я?|Who am I?
Цей будинок уже був.|This house was here before.
Чому ти так на мене дивишся?|Why are you looking at me like that?
Чорна постать|Black Figure
Що це було? Усе стало білим, а ти говорив чужим голосом.|What was that? Everything went white, and you spoke in someone else’s voice.
Я нічого не говорив. Ти мариш. У безодні таке буває.|I said nothing. You are raving. That happens in the abyss.
Я ще нічого не казав.|I have not said anything yet.
Воно лишилося в тебе|It stayed with you
він бачить тебе моїми очима|he sees you through my eyes
дай мені три відповіді або забудь|give me three answers or forget
не питай цього|do not ask this
ти не мав цього згадати|you were not meant to remember this
ти не маєш імені бо його забрали|you have no name because it was taken
це твій останній шанс|this is your last chance
іди вперед і не зупиняйся|walk forward and do not stop
На острові сто людей із блакитними очима. Ніхто не знає кольору своїх очей, і говорити про це не можна. Усі бачать одне одного й міркують бездоганно. Хто точно зрозуміє, що його очі блакитні, той покидає острів тієї ж ночі. Якось гість каже всім: «Я бачу принаймні одну людину з блакитними очима». Котрої ночі вони підуть?|A hundred people with blue eyes live on an island. No one knows the colour of their own eyes, and speaking of it is forbidden. Everyone sees everyone else and reasons perfectly. Whoever knows for certain that their eyes are blue leaves the island that same night. One day a guest tells them all: “I see at least one person with blue eyes.” On which night do they leave?
Сотої, усі разом|The hundredth, all together
Першої, усі разом|The first, all together
Дев’яносто дев’ятої, усі разом|The ninety-ninth, all together
Є дванадцять однакових на вигляд монет. Одна фальшива, але невідомо, легша вона чи важча. Є терези з двома шальками й без гир. За скільки зважувань можна напевно знайти фальшиву монету й сказати, легша вона чи важча?|There are twelve coins that look the same. One is false, but it is not known whether it is lighter or heavier. You have a balance scale and no weights. How many weighings are enough to find the false coin for certain and say whether it is lighter or heavier?
Є тисяча пляшок вина, рівно одна отруєна. Отрута вбиває рівно через добу, навіть якщо випити краплю. Дізнатися треба теж рівно за добу. Змішувати вино можна як завгодно. Скількох щурів вистачить, щоб напевно знайти отруєну пляшку?|There are a thousand bottles of wine and exactly one is poisoned. The poison kills after exactly one day, even from a single drop. You also have exactly one day to find out. You may mix the wine in any way. How many rats are enough to find the poisoned bottle for certain?
П’ятеро піратів ділять сто монет. Найстарший пропонує поділ, голосують усі, він теж. Якщо «за» хоча б половина, поділ приймають. Якщо ні, його кидають за борт, і пропонує наступний за старшинством. Кожен міркує бездоганно й хоче спершу вижити, потім мати більше монет, а за рівного прибутку радий викинути іншого. Скільки монет залишить собі найстарший?|Five pirates divide a hundred coins. The eldest proposes a split and everyone votes, he does too. If at least half are in favour, the split stands. If not, he is thrown overboard and the next eldest proposes. Each reasons perfectly and wants first to survive, then to have more coins, and for equal gain is glad to throw another overboard. How many coins does the eldest keep?
Є дві мотузки й запальничка. Кожна мотузка горить рівно годину, але нерівномірно: половина може згоріти й за хвилину. Як відміряти рівно сорок п’ять хвилин?|You have two ropes and a lighter. Each rope burns for exactly one hour but unevenly: half of it may burn in a minute. How do you measure exactly forty-five minutes?
Першу підпалити з двох кінців, другу з одного. Коли перша згорить, підпалити другий кінець другої|Light the first at both ends and the second at one. When the first burns out, light the other end of the second
Обидві одразу підпалити з двох кінців|Light both at both ends at once
Першу підпалити з двох кінців, а коли вона згорить, другу теж із двох|Light the first at both ends and, when it burns out, the second at both ends too
Розрізати одну навпіл і спалити півтори мотузки|Cut one in half and burn one and a half ropes
Зайди в тріщину|Step into the crack
Ого. Тихо як.|Wow. So quiet.
Іди за теплом на південь|Follow the warmth south
Сніг тане. Іди за теплом|The snow is melting. Follow the warmth
Кільце тримає тебе міцніше: шкода менша на |The ring holds you tighter: damage reduced by 
Дерева знову дихають. Чуєш?|The trees are breathing again. Can you hear it?
Сорок років я не чув тут пташки.|I have not heard a bird here in forty years.
Проходь, проходь. Тебе чекає Ясна.|Come through, come through. Yasna is waiting for you.
Він живий! Старий ліс живий!|It is alive! The old forest is alive!
Дай хоч глянути на того, хто це зробив.|Let me at least look at the one who did this.
Знову ти. Тут тихо, як завжди.|You again. It is quiet here, as always.
Тут нас ніхто не чує. Питай, що хотів.|No one can hear us here. Ask what you wanted.
До табору|To camp
Портал веде назад до табору|The portal leads back to camp
Безодня духа|The spirit’s abyss
, часу в дорозі: |, time on the road: 
...Оце вже схоже на мене.|...Now that sounds like me.
«Стань у моє світло. Воно ще гріє.»|“Step into my light. It is still warm.”
І він помре?|And he will die?
І наш теж. Половина моїх сестер почула порожнечу й стала червоною. Друга половина ще б’ється.|And ours too. Half of my sisters heard the void and turned red. The other half still fights.
Іди до табору. Стрілка веде|Go to the camp. The arrow leads
Іди через арку до нього|Go through the arch to him
Їм уже не болить.|They no longer hurt.
А потім прочитаєш сувій йому в обличчя.|And then you will read the scroll in his face.
А потім?|And then?
А ти спробуй візьми.|Go on, try to take it.
Акт V|Act V
Акт V: |Act V: 
Ангели б’ються тут|Angels are fighting here
Ангели тримаються з останніх сил. Допоможи!|The angels are barely holding. Help them!
Арка відчинена. Іди дорогою хрестів на північ.|The arch is open. Follow the road of crosses north.
Арка засвітилася.|The arch lit up.
Арка спить, доки б’ються ангели|The arch sleeps while angels fight
Багряний ангел|Crimson Angel
Багряний берег|Crimson Shore
Бери самоцвіт. Далі буде гірше.|Take a gem. It gets worse from here.
Бо я звідти вже одного разу втік.|Because I already ran from there once.
Боїшся?|Are you afraid?
Брама відчинилася вперше за п’ять тисяч років. Отже, внизу вже нема що берегти.|The gate opened for the first time in five thousand years. So there is nothing left to guard below.
Брама замку|Castle Gate
Брама замку скрипнула.|The castle gate creaked.
Брама на півночі. Її тепер не проґавиш.|The gate is to the north. You cannot miss it now.
Брама чекає на три ключі|The gate awaits three keys
Брама?|The gate?
Браму замикає Ключник. Але в нього є слабкість: три ключі відростили ноги й утекли.|The Keymaster locks the gate. But he has a weakness: three keys grew legs and ran away.
Брат. Він пішов від нас без крил, бо віддав їх, щоб приспати бога.|A brother. He left us without wings, because he gave them up to put the god to sleep.
Біжи за духом до воріт|Run after the spirit to the gates
Б’є широко й кидається вперед. Коли ослабне, дух принесе сувій. Прочитай його й тікай.|Swings wide and lunges. When he weakens, the spirit brings the scroll. Read it and run.
Варта на місці. Якщо це можна назвати вартою.|The guard is in place. If you can call this a guard.
Вибач, що без запрошення.|Sorry for coming uninvited.
Вийдеш із кола, і серце почне гаснути.|Leave the circle and the heart starts to fade.
Викинеш мене просто всередину?|Will you throw me right inside?
Висячий двір|Hanging Court
Витримає моя зброя?|Will my weapon hold?
Вище вже тільки він|Above, there is only him
Вони всі так кажуть.|They all say that.
Вони летять за тобою.|They fly behind you.
Вони швидкі, але швидко втомлюються.|They are fast, but they tire quickly.
Ворота відчинено. Заходь!|The gates are open. Go in!
Ворота духа|The Spirit’s Gates
Врятовано: |Saved: 
Врятовані ангели битимуться разом із тобою|Saved angels will fight beside you
Вівтар серця|Heart Altar
Відбиток|Afterimage
Відображення здолано: |Reflections beaten: 
Відображення повторює твою зброю. Згадай, чого ти сам боїшся.|The reflection copies your weapon. Think of what you fear yourself.
Відчи... нено...|Un... locked...
Відчинена. Але Ключник стоїть за нею й вважає, що ні.|Open. But the Keymaster stands behind it and believes it is not.
Відчиняйтеся. Я вдома.|Open up. I am home.
Відчуваєш? Ми на його порозі.|Do you feel it? We are on his doorstep.
Він дивився в дзеркала, доки не забув, котрий із них він|He stared into mirrors until he forgot which one was him
Він за останніми дверима. Я чую, як він мовчить.|He is behind the last door. I can hear his silence.
Він забирає навіть своїх. Кого ти здолав, того він повісив тут, щоб бачити.|He takes even his own. Those you defeated, he hung here to look at.
Він злий. Але сувій проти нього спрацює. Має спрацювати.|He is angry. But the scroll will work on him. It has to.
Він казав: нарешті один.|He said: alone at last.
Він ламає світ|He is breaking the world
Він ламає світ. Шматок за шматком.|He is breaking the world. Piece by piece.
Він проковтнув ключ від замка, щоб ніхто не увійшов. І ніхто не вийшов|He swallowed the castle key so no one could enter. And no one could leave
Він тобі не казав? Він ніколи не каже.|He did not tell you? He never does.
Він тягне все за собою! За мною, швидко!|He is dragging everything down! Follow me, quick!
Він увесь час хотів, щоб хтось увійшов.|All this time he wanted someone to come in.
Вітер. І далеко внизу весь світ.|Wind. And the whole world far below.
Гарний поріг. Червоний.|Nice doorstep. Red.
Гнилий Король|The Rotten King
Гнилого Короля|the Rotten King
Далі зали. Дзеркал там більше, ніж дверей.|Next come the halls. More mirrors there than doors.
Де ключ?|Where is the key?
Дев’ять сердець. І не всі мої. Ти носиш їх у кишені, як горіхи.|Nine hearts. And not all of them mine. You carry them in your pocket like nuts.
Дев’ять сердець|Nine Hearts
Дев’ять сердець! Згадайте, чиї ви!|Nine hearts! Remember whose you are!
Дев’ять сердець. Нумо.|Nine hearts. Come on.
Десь клацнув величезний замок.|Somewhere a huge lock clicked.
Десяте заберу зараз.|I will take the tenth now.
Десятого немає.|There is no tenth.
Дзвонокрил|Bellwing
Дзвін прибою|Surf Bell
Дзеркала не пускають|The mirrors will not let you in
Дзеркала осліпли. Тепер він лишився сам.|The mirrors went blind. Now he is alone.
Дзеркала тріскаються|The mirrors are cracking
Дзеркало! Не бий!|A mirror! Do not strike!
Дзеркальна зала|Mirror Hall
Дзеркальна зала в кінці замку, за довгими сходами.|The Mirror Hall is at the end of the castle, past the long stairs.
Дзеркальна зала осліпла.|The Mirror Hall went blind.
Дзеркальник|Mirrorbearer
Дивися. Тут нікого немає. І ніколи не було.|Look. There is no one here. There never was.
Довга трапеза|Long Refectory
Дозорна тераса|Watch Terrace
Допомогти ангелам на трьох полях.|Help the angels on three fields.
Допоможи ангелам: |Help the angels: 
Допоможи ангелам: 0 / 3|Help the angels: 0 / 3
Допоможи тим, хто мовчав.|Help those who stayed silent.
Допоможи їм на трьох полях. Хто вціліє, піде з тобою до нього.|Help them on three fields. Those who survive will go with you to him.
Дорога до замку|Road to the castle
Дорога йде повз хрести. Ти впізнаєш тих, хто на них.|The road passes the crosses. You will recognise those on them.
Дорога хрестів|Road of Crosses
Дух кинув сувій. Прочитай його! (G)|The spirit threw you the scroll. Read it! (G)
Дух сказав: пакуй ковадло. Я й спакував.|The spirit said: pack the anvil. So I packed it.
Дім духа|The spirit’s home
Дім духа. Він казав, що тут було біло.|The spirit’s home. He said it used to be white.
Живий ключ|Living Key
Живі ключі|Living Keys
За мною! До воріт!|Follow me! To the gates!
Завантажую п’ятий акт: |Loading Act V: 
Зала лицарів|Hall of Knights
Зала масок|Hall of Masks
Зала прапорів|Hall of Banners
Зала свічок|Hall of Candles
Залізо тут саме стогне. Гарна кузня вийде.|Iron moans by itself here. It will make a fine forge.
Замкнено. Замкнено. Замкнено.|Locked. Locked. Locked.
Замок великий. Нас мало. Мені подобається.|The castle is big. We are few. I like it.
Замок відчинено. Дивися, він усміхається.|The castle is open. Look, he is smiling.
Замок зачинено. Приходь ніколи.|The castle is closed. Come back never.
Замок клацнув|The lock clicked
Замок того, хто згноїв світ|The castle of the one who rotted the world
Замок. Він справді тут. І він росте.|A castle. It is really here. And it is growing.
Запали портал|Light the portal
Запали портал серцями|Light the portal with the hearts
Запалю|I will light it
Зараз! Сувій! Читай!|Now! The scroll! Read it!
Затоплена вежа|Drowned Tower
Заходь|Enter
Зачекай. Сувій живиться серцями, а вони поснули. Розпали їх на трьох вівтарях.|Wait. The scroll feeds on hearts, and they fell asleep. Kindle them on three altars.
Зброя витримає. Ти головне тримай її за правильний кінець.|The weapon will hold. Just hold it by the right end.
Звідси видно весь світ. Він тримається на волосині.|You can see the whole world from here. It hangs by a hair.
Здолай свої відображення: |Defeat your reflections: 
Здолати три власні відображення.|Defeat three reflections of yourself.
Злови живі ключі: |Catch the living keys: 
Зловлю їх|I will catch them
Знайди дзеркальну залу|Find the Mirror Hall
Знову ти. Двері ті самі. Замкнені.|You again. Same door. Locked.
Зоряник|Starling Thorn
Його немає?|Is he gone?
Його ніхто не будував. Він виріс сам, як струп на рані.|No one built it. It grew by itself, like a scab on a wound.
Кличе ключі з неба й замикає тебе в клітці з них: шукай щілину. Ланцюгом тягне до себе. Стань убік, щойно побачиш червону смугу.|Calls keys from the sky and locks you in a cage of them: look for the gap. Drags you with a chain. Step aside as soon as you see the stripe.
Ключ образився й затих.|The key took offence and went quiet.
Ключ тікає ривками. Чекай, доки він захекається, і хапай|The key runs in bursts. Wait until it is out of breath and grab it
Ключ у тебе: |Keys caught: 
Ключник|The Keymaster
Ключник, що Не Впустить|The Keymaster Who Lets No One In
Ключника|the Keymaster
Ключі. З ногами.|Keys. With legs.
Колись тут усе було біле.|Everything here used to be white.
Коло готове. Дев’ять каменів, дев’ять сердець. Запалити маєш ти.|The circle is ready. Nine stones, nine hearts. You must light it.
Коло для порталу|Portal circle
Король підвівся|The king has risen
Котрий із нас прийшов?|Which of us has come?
Краї осипаються. Тримайся середини|The edges are crumbling. Stay near the middle
Кривавий міст|Blood Bridge
Криваві зали|Blood Halls
Крила за нас|Wings on Our Side
Панцир тріснув|The shell has cracked
Крила розправилися.|Wings unfolded.
Кришталеві сади|Crystal Gardens
Лати розбито. Тепер видно, хто в них сидів|The armour is broken. Now you can see who was in it
Лицар Дзеркал|Knight of Mirrors
Лицар Тисячі Дзеркал|Knight of a Thousand Mirrors
Лицар, що дивився в них сто років. Бий справжнього. Справжній світиться.|A knight who stared into them for a hundred years. Strike the real one. The real one glows.
Лицаря Дзеркал|the Knight of Mirrors
Лишилися тераси. А над ними він.|Only the terraces remain. And above them, him.
Лишилося одне скло. У ньому нікого.|One pane is left. There is no one in it.
Майже. Він б’ється, як ти, але йому тебе не шкода.|Almost. It fights like you, but it has no pity for you.
Мармуровий пес|Marble Hound
Має.|He should.
Ми переможемо?|Will we win?
Мис кісток|Cape of Bones
Море синє. Уперше бачу його синім.|The sea is blue. I have never seen it blue before.
Море червоне. І воно не вода.|The sea is red. And it is not water.
Мої брати б’ються неподалік. Поможи їм.|My brothers are fighting nearby. Help them.
Мої сестри ще літають. Одні за нас, інші проти.|My sisters still fly. Some for us, some against.
Мій дім теж тріщить. Часу нема!|My home is cracking too. There is no time!
Міст зітхань|Bridge of Sighs
НІ-І-І-І!|NO-O-O-O!
НЕ РОЗБИВАЙ МЕНЕ!|DO NOT BREAK ME!
На міст. Далі вже сам.|Onto the bridge. From there you walk.
На своєму острові, у замку. Тепер він сидить там сам.|On his island, in the castle. Now he sits there himself.
Нарешті... один...|At last... alone...
Натисни G біля вівтаря й тримайся в колі|Press G at the altar and stay in the circle
Не вдалося завантажити п’ятий акт|Could not load Act V
Не зараз! Бий!|Not now! Strike!
Не стій на місці. Ніколи. Навіть коли здається, що все скінчилося.|Never stand still. Ever. Even when it seems to be over.
Небесна арка|Heavenly Arch
Небесний вимір|Heavenly Realm
Нижня тераса|Lower Terrace
Особливо тоді.|Especially then.
Останнє світло|The Last Light
Останній міст|Last Bridge
Останній міст веде до трону.|The last bridge leads to the throne.
Острів посеред червоного моря|An island in the middle of a red sea
Перші двері тримає Ключник. За ними Лицар Дзеркал. А нагорі сидить сам.|The Keymaster holds the first door. Behind it, the Knight of Mirrors. And at the top sits the king himself.
Плакальниця|Weeper
Побачимося, казав ти. От і побачилися.|See you, you said. Well, here we are.
Поверни те, що зламав.|Give back what you broke.
Поговори із Серафою|Talk to Serapha
Поле пір’я|Field of Feathers
Порадиш щось?|Any advice?
Порожнеча|The Void
Порожнеча голодна|The void is hungry
Порожнеча заговорила до них. Декотрі відповіли.|The void spoke to them. Some answered.
Порожнеча тягне! Тікай від неї!|The void is pulling! Run from it!
Порожній лицар|Hollow Knight-at-Arms
Портал розгоряється: |The portal is kindling: 
Портал ти запалив, а зачинити забув. От ми всі й пройшли.|You lit the portal and forgot to close it. So we all walked through.
Поріг|Threshold
Прочитай сувій (G)|Read the scroll (G)
Весперіт, Гнилий Король|Vesperith, the Rotten King
Весперіта|Vesperith
Піднімися до трону|Climb to the throne
Підійди до дзеркала й натисни G. Готуйся до бою|Approach a mirror and press G. Be ready to fight
Підійди до кола й натисни G|Go to the circle and press G
Підійди. Я покажу.|Come closer. I will show you.
П’ять тисяч років.|For five thousand years.
Розбитий храм|Broken Temple
Розпадається на відбитки. Справжній лише один, він трохи світиться. Коли підіймає дзеркало, не бий: удар повернеться.|Splits into afterimages. Only one is real, it glows a little. When he raises the mirror, do not strike: the blow comes back.
Розпали серця на вівтарях: |Kindle hearts on the altars: 
Розпалити серця на трьох вівтарях.|Kindle the hearts on three altars.
Розпалю серця|I will kindle the hearts
СТАНЬ НА КОЛІНА!|KNEEL!
Сад залізних троянд|Garden of Iron Roses
Самотність теж буває подарунком. Обирай.|Solitude can be a gift too. Choose.
Світ розколюється|The World Is Splitting
Світло стоїть, доки стою я.|The light stands as long as I stand.
Свічки горять. Нас чекають.|The candles are lit. We are expected.
Серафа, Остання Зоря|Serapha, the Last Star
Серце закалатало.|The heart began to pound.
Серце згасло. Спробуй ще раз.|The heart went out. Try again.
Серце палає: |Hearts ablaze: 
Серце розгоряється|The heart is kindling
Скло тріснуло. Ти досі ти.|The glass cracked. You are still you.
Спершу зайди в п’ятий акт|Enter Act V first
Справжній світиться!|The real one glows!
Справжній.|Real.
Спробуй. Разом зі своїм крилатим братом.|Try. Together with your winged brother.
Тут порожньо. Лише пагорб із рогами.|It is empty here. Just a hill with horns.
Це не пагорб.|That is not a hill.
П’ять тисяч років спав. І однаково хтось та й розбудить.|Five thousand years asleep. And still someone always wakes you.
Вставай. А то проспиш власну смерть.|Get up. Or you will sleep through your own death.
Ти розбив мої лати. Дякую. Вони тиснули.|You broke my armour. Thank you. It was tight.
Ти розбила мої лати. Дякую. Вони тиснули.|You broke my armour. Thank you. It was tight.
А корона не тисне?|And the crown, is it not tight?
Вона приросла.|It has grown into me.
Люди різали людей на моїх вівтарях. Думали, я від того міцнішаю.|People cut people open on my altars. They thought it made me stronger.
А хіба ні?|Did it not?
Ні. Я навіть не просив. Від тих ножів гнив лише ваш світ.|No. I never even asked. Those knives only made your own world rot.
Поверни його, яким він був.|Give it back the way it was.
Може, ще поспиш? Років із тисячу.|Maybe sleep a little more? A thousand years or so.
Може, ще поспиш?|Maybe sleep some more?
Ні. Я виспався.|No. I have slept enough.
Дивися добре. Більше ти нічого не побачиш.|Look closely. You will never see anything else.
Спіймати три живі ключі від замкової брами.|Catch three living keys to the castle gate.
Стара стіна|Old Wall
Стрілка веде до найближчого ключа. Він тебе вже боїться.|The arrow leads to the nearest key. It already fears you.
Стій у колі, доки серце не спалахне. Замок буде проти.|Stay in the circle until the heart flares up. The castle will object.
Стій. Ти справжній чи знову скло?|Stop. Are you real, or glass again?
Сувій|The Scroll
Сувій гарячий.|The scroll is hot.
Сувій нагрівся.|The scroll grew warm.
Сувій палить його|The scroll is burning him
Сходи до трону|Stairs to the Throne
Сходи нагору|Stairs Up
Сядь. Покажи рани. Всі, а не тільки гарні.|Sit. Show me your wounds. All of them, not just the pretty ones.
Табір під червоним місяцем|Camp under the Red Moon
Твоє відображення|Your Reflection
Те, що він забрав у кожного, хто згнив. Воно пам’ятає, чиє воно.|What he took from everyone who rotted. It remembers whose it is.
Ти вже програвав мені. Чи то був я?|You already lost to me. Or was that me?
Ти його проковтнув.|You swallowed it.
Дорога мала тебе вбити.|The road was supposed to kill you.
Повернення. Як мило.|A return. How sweet.
І сюди ноги донесли.|So your legs carried you here too.
Ти пішов від нас без крил, брате. А повернувся з людиною.|You left us without wings, brother. And came back with a human.
Тиха арка|Silent Arch
Тихо.|Quiet.
Тихо... як же... тихо...|Quiet... so... quiet...
Тоді розбий мене й перевір.|Then break me and find out.
Тоді я тебе закрию.|Then I will close you.
Той, від кого гниє світ. Тепер він сидить на троні|The one who rots the world. Now he sits on a throne
Торкнуся дзеркал|I will touch the mirrors
Три відображення|Three Reflections
Три дзеркала запам’ятали тебе з перших кроків. Торкнись скла, і вийде той, хто всередині.|Three mirrors memorised you from your first steps. Touch the glass, and the one inside will come out.
Три ключі. Один мене вкусив.|Three keys. One of them bit me.
Шипи летять віялом, серця кружляють, порожнеча затягує. Коли б’ється його серце, перекочуйся крізь хвилі. Коли гасне світло, стеж за очима.|The spikes fly out in a fan, the hearts circle, the void pulls you in. When his heart beats, roll through the waves. When the light goes out, watch his eyes.
Весперіт, Що Проковтнув Смерть|Vesperith, Who Swallowed Death
Я вже помирав сьогодні. Твоя черга.|I have already died today. Your turn.
Тихо... Невже все?|Quiet... Is it really over?
Ні. Слухай. Щось б’ється.|No. Listen. Something is beating.
Смерть теж упала в мене.|Death fell into me too.
Він проковтнув власну смерть|He swallowed his own death
Останнє, що в ньому лишилося|The last of what is left in him
Його серце б’ється. Перекочуйся крізь хвилі!|His heart is beating. Roll through the waves!
Стеж за очима!|Watch his eyes!
Тіні тих, хто впав у нього|Shades of those who fell into him
Тримайся в колі!|Stay in the circle!
Тримається на ниточці. Кінець тобі!|Hanging by a thread. This is your end!
Трон замкнено серцями|The throne is locked by hearts
Тронна зала|Throne Room
Тронні тераси|Throne Terraces
Тут навіть роса червона. Не пий її.|Even the dew is red here. Do not drink it.
Тут усе ожило. Спіймай їх, і брама відчиниться сама.|Everything here came alive. Catch them, and the gate will open by itself.
Тут хтось щойно запалив свічки. Для мене.|Someone just lit the candles here. For me.
Тут.|Here.
Тікай до порталу!|Run to the portal!
Тікай!|Run!
У цих залах жодна тінь не твоя.|In these halls, no shadow is yours.
УСЕ СТАНЕ ПОРОЖНІМ!|ALL WILL BE EMPTY!
Увійди в браму замку|Enter the castle gate
Уночі прибій шепоче імена.|At night the surf whispers names.
Усі дев’ять б’ються разом.|All nine beat together.
Усі?|All of you?
Утеча до воріт|Escape to the gates
Хто він тобі, дух?|Who is the spirit to you?
Хто міг тримати молот або бинт. Решта чекає вдома.|Those who could hold a hammer or a bandage. The rest wait at home.
Хто?|Who?
Хтось у залах перестав шепотіти.|Someone in the halls stopped whispering.
Червона мілина|Red Shallows
Червоний прибій|Red Surf
Чому ангели б’ються між собою?|Why are the angels fighting each other?
Чому не ти?|Why not you?
Чорна пристань|Black Pier
Чуєш? Б’ються. Усі дев’ять.|Do you hear? They are beating. All nine.
Шукай щілину!|Find the gap!
Ще раз? Порожнеча терпляча.|Once more? The void is patient.
Що ти знаєш про замок?|What do you know about the castle?
Що це за море?|What is this sea?
Що це за хрести?|What are these crosses?
Я ПРОКОВТНУВ КЛЮЧ! ЧУЄШ?|I SWALLOWED THE KEY! DO YOU HEAR?
Я був тобою перший.|I was you first.
Я виклав коло на краю табору. Поклади в нього серця й запали портал.|I laid out a circle at the edge of the camp. Put the hearts in it and light the portal.
Я допоможу|I will help
Я лікую, а не ворожу. Але бинтів узяла на двоє.|I heal, I do not tell fortunes. But I packed double the bandages.
Я не був тут п’ять тисяч років. Поговори із Серафою. Вона мене ще пам’ятає.|I have not been here for five thousand years. Talk to Serapha. She still remembers me.
Я нічого не ламаю. Я просто порожній, і все падає в мене.|I break nothing. I am simply empty, and everything falls into me.
Було сказано: не дочекаєшся.|I told you: you will not live to see it.
Я прийду до тебе посеред бою. Коли гукну, читай. Не раніше.|I will come to you mid-fight. When I shout, read. Not before.
Я?|Me?
Як ви сюди потрапили?|How did you get here?
Як тут... тихо. І червоно.|It is so... quiet here. And red.
Як це?|What do you mean?
ангел|angel
відбито|reflected
відображення|reflection
дух|spirit
зачеплено!|hooked!
край!|the edge!
Лісника|the Forester
Костоправа|the Bonesetter
Ратмора|Ratmor
Лицаря|the Knight
Кривавий острів|Blood Island
Акт II. Cold Blood|Act II. Cold Blood
Акт III. Red Fever|Act III. Red Fever
Акт IV. Hollow Dawn|Act IV. Hollow Dawn
Акт V. Blood Crown|Act V. Blood Crown
І багато вбив?|And have you killed many?
І не треба.|You don’t need to.
І пішов?|And you left?
І чого навчив?|And what did it teach you?
І що кажуть про нього?|And what do they say about him?
І що краще?|And which is better?
І що?|And then?
Іди до арки за табором. Усі вже там|Go to the arch beyond the camp. Everyone is already there
А батьки?|And your parents?
А команда?|And the crew?
А потім він загнив, і сміятися почала корона.|And then he rotted, and the crown started laughing instead.
А сам лишився всередині й проковтнув ключ.|And he stayed inside and swallowed the key.
А я сиджу. Бачиш? Навіть не встаю.|And I am sitting. See? I don’t even get up.
Але колись вони захочуть глянути надвір. І тоді я буду найбагатша жінка в пустелі.|But one day they will want to look outside. And then I will be the richest woman in the desert.
Арка відчинена. Іди білою дорогою на північ. Там усі свої.|The arch is open. Take the white road north. They are all friends there.
Арка готова. Три чаші, дев’ять сердець. Запалити маєш ти.|The arch is ready. Three bowls, nine hearts. You must be the one to light it.
Арка палає. Заходь!|The arch is burning. Step in!
Арка прокидається|The arch is waking
Арка чекає на вогонь|The arch awaits fire
Бий у порожнє!|Strike at the hollow!
Блекота й справді лікувала людей?|Did Henbane really heal people?
Бронько, блазень короля|Bronko, the King’s Jester
Бряжчу я, бо думаю.|I rattle because I am thinking.
Був. Нам наказали стояти. Я постояв сто років і подумав: а навіщо?|I was. We were told to stand. I stood for a hundred years and thought: what for?
Була ось тут. Минулої весни зацвіла чорним і пішла під землю.|It was right here. Last spring it bloomed black and went underground.
Біла дорога. Кришталь, що співає. І Серафа. Вона сувора, але дає потримати зірку.|A white road. Crystal that sings. And Serapha. She is strict, but she lets you hold a star.
Більше нікого лікувати не треба.|No one needs healing any more.
Вище голову!|Chin up!
Вона каже, що ти гарно пахнеш. Для жаби це комплімент.|She says you smell nice. From a frog, that is a compliment.
Вона не палиця. Вона мій учитель. Просто дуже мовчазний.|It is not a stick. It is my teacher. Just a very quiet one.
Одних тримав бог, інших їхнє ж горе. Кожен твій удар розбивав не їх, а замок на них.|Some were held by the god, others by their own grief. Every blow of yours broke not them, but the lock on them.
Вони ліпляться самі. Уночі. Я бачив.|They build themselves. At night. I have seen it.
Відвезеш нас додому?|Will you take us home?
Відпустив. Замала.|I let it go. Too small.
Візьми мою тінь, якщо треба. У мене ще одна буде.|Take my shadow if you need it. I will get another one.
Вікна! Гарні вікна! Хто боїться дивитися, тому знижка!|Windows! Fine windows! A discount for those afraid to look!
Вікна? У місті, де їх замуровують?|Windows? In a city where they brick them up?
Він ледь тримається. Ще один удар!|He can barely hold on. One more blow!
Він навіть не встає. Меч його не бере. Підійди до трону, прочитай сувій і тікай.|He does not even get up. No sword can bite him. Walk up to the throne, read the scroll and run.
Він попросив: хай буде світло. Він тоді ще просив.|He asked: let there be light. Back then he still asked.
Він тебе врятував.|He saved you.
Гвинт, лицар, що передумав|Screw, the Knight Who Reconsidered
Гната, замкова свічкарка|Hnata, the Castle Candlemaker
Дай мені дошку, вітрило й трошки віри. Дошку вже маю.|Give me a plank, a sail and a little faith. The plank I already have.
Двадцять років. Він сміявся один раз. З чоловіка, що послизнувся.|Twenty years. He laughed once. At a man who slipped.
Двері відчинено. Заходьте.|The doors are open. Come in.
Двері. Для палацу, з якого можна вийти.|Doors. For a palace you can walk out of.
Де твоя річка?|Where is your river?
Де твоє друге око?|Where is your other eye?
Дев’ять сердець. Горіть!|Nine hearts. Burn!
Дерево сказало, що ти прийдеш. Воно всім так каже.|The tree said you would come. It says that to everyone.
Дзвін мовчить. Як добре.|The bell is silent. How good.
Для кого ці свічки?|Who are these candles for?
Для тих, хто заблукав у дзеркалах. Бачиш вогник у склі? Іди від нього, а не до нього.|For those lost in the mirrors. See a flame in the glass? Walk away from it, not towards it.
Дорога звільнених|Road of the Freed
Дуже швидко. Донизу.|Very quickly. Downwards.
Дід Сухар, моряк без моря|Old Rusk, a Sailor without a Sea
Дістати сувій|Take out the scroll
Жодна не зів’яла. І жодна не пахла. Від цього вона плакала.|Not one withered. And not one had a scent. That is what made her cry.
З порожнього вулика. Я співала йому три ночі, і вони прилетіли назад.|From an empty hive. I sang to it for three nights, and they flew back.
За всіх нас!|For all of us!
За мою річку!|For my river!
За табором стоїть стара арка. Розпали три чаші, поклади в неї серця, і вона відчиниться.|An old arch stands beyond the camp. Light three bowls, place the hearts in it, and it will open.
Запали арку (G)|Light the arch (G)
Запали арку серцями|Light the arch with the hearts
Зараз, доки він сидить! Читай!|Now, while he is sitting! Read!
Заходить гниль до цитаделі. А варта їй: ви до кого? А вона: я вже тут.|The rot walks up to the citadel. The guards ask: who are you here to see? And it says: I am already in.
Заходь в арку|Step into the arch
Звідки в тебе бджоли?|Where did you get the bees?
Звідки ти?|Where are you from?
Згори. Там стало червоно й гучно, і мене поклали в хмару. А хмара порвалася.|From above. It got red and loud up there, and they tucked me into a cloud. And the cloud tore.
Злістю. Її вистачає години на три. Потім згадую щось нове.|With anger. It lasts about three hours. Then I remember something new.
Знаю. Тому й сержуся так тихо.|I know. That is why I am angry so quietly.
Зіна, продавчиня вікон|Zina, the Window Seller
Йорн, кочегар криголама|Jorn, the Icebreaker’s Stoker
Ква! Тобто удачі!|Ribbit! I mean, good luck!
Ква. Вибач, це я не тобі.|Ribbit. Sorry, that was not for you.
Квіти пахнуть. Чуєш?|The flowers have a scent. Can you smell it?
Кермо я врятував. Корабель ні. Пріоритети.|I saved the wheel. Not the ship. Priorities.
Кинути камінь можна. Але тоді купуєш.|You may throw a stone. But then you buy it.
Кликати дощ! Один раз вийшло. Щоправда, пішли жолуді.|Call the rain! It worked once. Though it rained acorns.
Ключник твій батько?|Is the Keymaster your father?
Клює? Ні. Але я вже звик.|Are they biting? No. But I am used to it.
Кожну. Вони говорять лише про дощ і про Жаборода.|Every one. They only talk about the rain and about Toadbeard.
Кок, капітан без корабля|Kok, a Captain without a Ship
Коліно досі скрипить. Це не дефект, це характер.|The knee still squeaks. That is not a flaw, that is character.
Команда вирішила, що краще плисти без мене. Мали рацію, до речі.|The crew decided it was better to sail without me. They were right, by the way.
Корені відпустили.|The roots let go.
Корона була така важка...|The crown was so heavy...
Корінець, малий друїд|Rootling, a Little Druid
Котел холодний, а я ще теплий. Дивина.|The boiler is cold, and I am still warm. Strange.
Крига зімкнулася за ніч. Капітан наказав топити меблями.|The ice closed in overnight. The captain told us to burn the furniture.
Кістки більше не болять.|The bones no longer ache.
Лата, донька Ключника|Lata, the Keymaster’s Daughter
Лід чесніший за камінь. Він не вдає, що вічний.|Ice is more honest than stone. It does not pretend to be eternal.
Ліс знову пахне лісом. Дякую.|The forest smells of forest again. Thank you.
Мама пішла по віск. Вона дуже довго вибирає.|Mum went to get wax. She takes a very long time choosing.
Мед солодкий. Навіть тепер. Уявляєш?|The honey is sweet. Even now. Can you imagine?
Медуниця, пасічниця|Lungwort, the Beekeeper
Мене нарешті хтось вислухав.|Someone finally listened to me.
Ми з тобою!|We are with you!
Ми тебе повернемо.|We will get you back.
Можна погладити?|May I stroke her?
Можна. Але тоді ти станеш її принцом. Вона вже вибрала дату.|You may. But then you become her prince. She has already picked a date.
Мохобород, перекладач жаб|Mossbeard, the Frog Interpreter
Моя сестра досі росте в її саду. Гарна. Жовта.|My sister still grows in her garden. Lovely. Yellow.
Мірта, замкова кухарка|Myrtle, the Castle Cook
На кого ти полюєш?|What do you hunt?
На сніговиків. Смієшся? Вони теж сміялися. Вуглинками.|Snowmen. Laughing? They laughed too. With lumps of coal.
Навіщо тобі палиця?|What is the stick for?
Не бийся з ним. Батько казав: доки його лати цілі, жоден меч їх не візьме.|Do not fight him. Father used to say: while his armour is whole, no sword will bite it.
Не бийся з ним. Підійди до самого трону. Там я гукну, і ти прочитаєш.|Do not fight him. Walk right up to the throne. There I will call out, and you will read.
Не вимовляй нічого вголос. Стіни тут записують.|Say nothing aloud. The walls here take notes.
Не дми. Кожна з них пам’ятає, хто її запалив.|Do not blow. Each of them remembers who lit it.
Не махай руками. Вони цього не люблять, а я не люблю їх мирити.|Stop waving your arms. They dislike it, and I dislike calming them down.
Не стій на льоду босоніж. Перевірено.|Do not stand on the ice barefoot. Tested.
Не ті самі. Але вдають, що ті.|Not the same ones. But they pretend to be.
Ноги пішли. Решта наздогнала.|The legs left. The rest caught up.
Ну ж бо, герою!|Go on, hero!
Ну то покажи, з чим прийшли.|Well then, show me what you have brought.
Ні. Зі мною свічка. І тінь. Нас троє.|No. I have a candle. And a shadow. There are three of us.
Обережно, усередині нікого. Але я вдома.|Careful, there is no one inside. But I am home.
Обережно, це крило я різьбила місяць.|Careful, I spent a month carving that wing.
Один. Повісив на стіну й дивиться. Каже, краєвид спокійний.|One man. He hung it on a wall and looks at it. Says the view is calm.
От і король так само мовчав.|The king was silent just like that.
Отож. Конкурентів нема, і покупців теж.|Exactly. No competitors, and no customers either.
Пилип, рибалка без річки|Pylyp, a Fisherman without a River
Повторюватися. Тоді хтось уже знає, чим усе скінчиться.|Being repeated. Then someone already knows how it all ends.
Покажи йому!|Show him!
Порадиш, як вижити в лісі?|Any advice on surviving the forest?
Потім підлогою. Потім дійшло до його крісла, і він наказав зупинитися.|Then the floor. Then it came to his own chair, and he told us to stop.
Право руля! А, це ти. Проходь, палуба суха.|Hard to starboard! Oh, it is you. Come aboard, the deck is dry.
Програв у карти. Тепер воно бачить чужі козирі, і я щоночі шкодую.|Lost it at cards. Now it sees other people’s trumps, and I regret it every night.
Підійди близько. Зовсім близько. Він такого не чекає.|Get close. Very close. He does not expect that.
Підійди до самого трону|Walk right up to the throne
Пір’їнка, мале ангеля|Featherling, a Little Angel
Р-Р-Р-Р|GRRRR
Рецепт пирога. Борги. Чиєсь освідчення. Імена богів завжди нижче, дрібним.|A pie recipe. Debts. Someone’s proposal. The names of gods are always lower, in small print.
Розкажи жарт.|Tell me a joke.
Розпали чашу|Light the bowl
Розпали чаші: |Light the bowls: 
Сам себе полагодив, потім ще раз, потім сподобалося.|I repaired myself, then again, then I began to like it.
Світло з тобою!|The light is with you!
Сонце зійшло саме.|The sun rose by itself.
Стояти. Я вже вмію цілу годину!|To stand. I can already do a whole hour!
Страшно тим, хто гасить світло.|Only those who put out the light are afraid.
Стук-стук. Ні, не відчиняй. Це був жарт. Мабуть.|Knock, knock. No, do not open. That was a joke. Probably.
Стій рівно. Ні, ти не сніговик. Проходь.|Stand straight. No, you are not a snowman. Move along.
Суп гарячий. Червоний він від буряка. Клянуся.|The soup is hot. It is red because of the beetroot. I swear.
Суп чекатиме!|The soup will be waiting!
Сфен, читець імен|Sphen, the Reader of Names
Сідай. Спершу їси, потім рятуєш світ.|Sit. First you eat, then you save the world.
Так. Вона не вміла зупинитися. Приходиш із подряпиною, а йдеш квіткою.|Yes. She could not stop. You came with a scratch and left as a flower.
Так. Він замкнув мене надворі тієї ночі, коли на трон сіла тінь. Сказав: так безпечніше.|Yes. He locked me outside the night a shadow sat down on the throne. He said it was safer that way.
Так. Йому три тисячі років. Або я дуже старий, або дуже повторююсь.|Yes. It is three thousand years old. Either I am very old, or I am very repetitive.
Там же пісок.|But that is sand.
Темно. Моя власна темрява.|Darkness. My very own.
Тепер вони проводжають тебе. Помахай їм, їм приємно.|Now they are seeing you off. Wave to them, they like it.
Тепер можна й поспати.|Now I can sleep at last.
Тераси. Там колись росли троянди. Потім залізні. Потім просто залізо.|The terraces. Roses once grew there. Then iron ones. Then just iron.
Ти варила для короля?|Did you cook for the king?
Ти знайшов своє ім’я?|Did you find your own name?
Ти наш найкращий жарт над ним!|You are our best joke on him!
Ти один із порожніх лицарів?|Are you one of the hollow knights?
Ти розумієш жаб?|You understand frogs?
Ти різьбила для Стужари?|Did you carve for Stuzhara?
Ти служив Ратмору?|You served Ratmor?
Ти тут давно?|Have you been here long?
Ти тут сама?|Are you here alone?
Тихо. Розлякаєш рибу, якої нема.|Quiet. You will scare off the fish that are not there.
Тиша, дівчинка зі свічкою|Hush, the Girl with a Candle
То ти дивишся не тим оком.|Then you are looking with the wrong eye.
То хоч посиджу.|Then at least I get to sit.
Тобі не страшно?|Aren’t you scared?
Тільки не дуже швидко. Тут є суп.|Just not too soon. There is soup here.
Тільки повернися!|Just come back!
У дзеркалі один я.|There is only one of me in the mirror.
У мене одне крило ліниве. Мама каже, переросте.|One of my wings is lazy. Mum says it will grow out of it.
У цьому замку світло чомусь завжди йде від мене.|In this castle the light somehow always walks away from me.
У цю трубу видно море. Тільки не те, що зараз.|You can see the sea through this spyglass. Just not the present one.
Уздовж дороги стоять ті, кого ти здолав. Вони вже вільні.|Along the road stand those you defeated. They are free now.
Умка, мисливець на сніговиків|Umka, the Snowman Hunter
Уперед! І не озирайся!|Onward! And do not look back!
Усе, що не встигло втекти. Крім тих, хто попросив чемно.|Everything that failed to run away. Except those who asked politely.
Усі мої жарти мертві. Як і публіка.|All my jokes are dead. Like my audience.
Усі чаші горять. Підійди до арки!|All the bowls are burning. Go to the arch!
Усіх. Щовесни. А щозими вони знову приходять.|All of them. Every spring. And every winter they come back.
Фроста, придворна льодорізка|Frosta, the Court Ice Carver
ХА-ХА-ХА|HA-HA-HA
Хвилі. Чайок. Мою шлюпку. Усе, як було одинадцять років тому.|Waves. Gulls. My dinghy. Everything as it was eleven years ago.
Хто навчив тебе кувати?|Who taught you to forge?
Хтось уже купив?|Has anyone bought one yet?
Цс-с. Вони чують кроки, але не чують свічок.|Shh. They hear footsteps, but they do not hear candles.
Ця свічка догорить рівно на світанку. Я рахувала.|This candle will burn out exactly at dawn. I counted.
Ці ключі нічого не відчиняють. Ті, що відчиняють, утекли.|These keys open nothing. The ones that do have run away.
Чаша палає: |Bowls burning: 
Червоне море хороше тим, що вино не так помітно.|The good thing about a red sea is that spilled wine does not show.
Чобіт. А в чоботі була нога. А нога ще й пручалася.|A boot. There was a leg in the boot. And the leg put up a fight.
Чому боси стоять край дороги?|Why are the bosses standing by the road?
Чуєш дзвін, лягай. Не чуєш дзвону, лягай теж. Так я дожив до сорока.|If you hear the bell, lie down. If you do not, lie down too. That is how I lived to forty.
Що в супі?|What is in the soup?
Що за дзеркальною залою?|What lies beyond the mirror hall?
Що колись він був найменшою жабкою в болоті. Його ніхто не слухав. Тепер слухають.|That he was once the smallest frog in the swamp. No one listened to him. Now they do.
Що написано на стінах?|What is written on the walls?
Що різьбиш тепер?|What are you carving now?
Що сталося з кораблем?|What happened to the ship?
Що там, нагорі?|What is it like up there?
Що ти вмієш?|What can you do?
Що ти колись піймав найбільше?|What is the biggest thing you ever caught?
Що ти там бачиш?|What do you see in there?
Що це в тебе?|What is that you have?
Щодня нову троянду. Вона хотіла хоч одну, яка не зів’яне.|A new rose every day. She wanted just one that would not wither.
Щодня. Він ніколи не їв. Тільки дивився, як стигне.|Every day. He never ate. He only watched it go cold.
Я вже майже великий друїд! Мені лише роги завеликі.|I am almost a big druid! Only the horns are too large.
Я запалила першу, коли замок був ще хатинкою.|I lit the first one when the castle was still a cottage.
Я знаю кожні двері в цьому замку. І жодні мене не люблять.|I know every door in this castle. And not one of them likes me.
Я не впала! Я швидко сіла.|I did not fall! I sat down quickly.
Я поставлю за тебе свічку!|I will light a candle for you!
Я прочитав дев’ятсот імен. Своє серед них теж.|I have read nine hundred names. My own among them.
Я пішла, коли зрозуміла: він не голодний. Він порожній. Це різне.|I left when I understood: he is not hungry. He is empty. Those are different things.
Я сиджу й чекаю. Річки вперті, вони повертаються.|I sit and wait. Rivers are stubborn, they come back.
Як дійти до трону?|How do I reach the throne?
Як ти доплив сюди?|How did you sail here?
Як ти тут грієшся?|How do you keep warm here?
Якір піднято. Пливу.|Anchor up. I am sailing.
йому байдуже|he does not care
А ти?|And you?
Кільця Відчаю немає|You have no Ring of Despair
Кільце Відчаю|Ring of Despair
Кільце прийняло тебе|The ring has accepted you
Обери кільце|Choose your ring
Обрати кільце|Choose a ring
Три кільця, три сили. Обране битиметься разом із тобою на клавіші F. Інші знайдеш у походах.|Three rings, three powers. The one you choose will fight beside you on the F key. You will find the others on your raids.
Обери рейд|Choose a raid
Два однакові кільця Відчаю: одне вищого ступеня|Two identical Rings of Despair: one of a higher tier
Культ кує з нього кільця. Два однакові зіллються в одне сильніше.|The cult forges rings from it. Two identical ones will merge into a stronger one.
Дух культу|Spirit of the cult
Святилище Відчаю|Sanctum of Despair
Тут на тебе чекали|They were waiting for you
Портал у табір відкрито. Він за спиною духа.|The portal to the camp is open. It is behind the spirit.
Портал відкриє лише дух|Only the spirit can open a portal here
Підійди до духа культу|Approach the spirit of the cult
Кільце вже дихає разом із тобою. Іди. Портал не чекатиме вічно.|The ring already breathes with you. Go. The portal will not wait forever.
Тихо. Не вставай різко. Ти вже не там, де заснув.|Hush. Do not rise too fast. You are no longer where you fell asleep.
Де я?|Where am I?
У святилищі Відчаю. Ми знайшли тебе в снігу й принесли сюди.|In the Sanctum of Despair. We found you in the snow and carried you here.
Даня дарує світам камені. Ми даруємо кільця. У них немає каменя. Лише те, що ти втратив.|Danya gives worlds stones. We give rings. There is no stone in them. Only what you have lost.
І що воно мені дасть?|And what will it give me?
Силу, якої ніхто не забере. Але рука одна, і кільце одне. Обирай.|A power no one can take away. But you have one hand for it, and one ring. Choose.
Хто ви такі?|Who are you?
Колись нас було ціле місто. Даня подарував нам камінь, і ми раділи цілу зиму.|Once we were a whole city. Danya gave us a stone, and we rejoiced all winter.
Навесні лишилися тільки ті, хто не радів. Так і з’явився культ.|By spring only those who had not rejoiced were left. That is how the cult began.
І ви йому помститеся?|And you will take revenge on him?
Ні. Ти.|No. You will.
Гніздо Відчаю порожнє|The Despair socket is empty
Гніздо Відчаю|Despair socket
Замало відчаю. Бий ворогів, і він повернеться.|Not enough despair. Strike enemies and it will return.
F: випустити Відчай.|F: release Despair.
Два однакові Відчаї: один вищого ступеня|Two identical Despairs: one of a higher tier
Обери свій Відчай|Choose your Despair
Корона голодна. Віддай їй один камінь, і він битиметься разом із тобою на клавіші F. Інші знайдеш у походах.|The crown is hungry. Give it one stone and it will fight beside you on the F key. You will find others on your way.
Корона прийняла твій Відчай|The crown accepted your Despair
Ціна: |Cost: 
 відчаю| despair
відчай|despair
Голодна сокира|Hungry Axe
Чотири сокири летять по діагоналях у різні боки й повертаються в руки.|Four axes fly off along the diagonals and return to your hands.
Голод: кожен удар додає 3% шкоди, до 45%. Без бою голод минає.|Hunger: every hit adds 3% damage, up to 45%. Out of combat the hunger fades.
З неба падає меч велета й лишається в землі. Поки стоїш біля нього, б’єш у півтора раза сильніше.|A giant’s sword falls from the sky and stays in the ground. While you stand near it, you hit half again as hard.
Назавжди: здоров’я більше на 25%, а удари й уміння ширші на третину.|Permanent: 25% more life, and your hits and skills reach a third wider.
Віддаєш частку свого здоров’я, і кров б’є з-під землі довкола. Кожен поранений ворог повертає більше.|You give up a share of your life, and blood bursts from the ground around you. Every wounded enemy gives more back.
Що ближче смерть, то сильніший удар: до 80%. Удари лікують.|The closer you are to death, the harder you hit: up to 80%. Hits heal you.
Чотири секунди земля під тобою трясеться: каміння лізе з-під ніг і валить ворогів.|For four seconds the ground quakes under you: rocks push up at your feet and knock enemies down.
Кам’яна шкіра: раз на п’ять секунд удар по тобі розбивається об камінь і відкидає ворогів.|Stone skin: once every five seconds a blow against you shatters on stone and throws enemies back.
Кожен четвертий удар описує повне коло й ріже всіх довкола.|Every fourth hit swings full circle and cuts everyone around you.
Двоє пращурів стають поруч і рубають ворогів.|Two forefathers stand beside you and cut enemies down.
Раз на хвилину пращури не дають тобі загинути. Здоров’я й шкода завжди більші на 18%.|Once a minute your forefathers keep you from dying. Life and damage are always 18% higher.
Стаєш вулканом: шість секунд із тебе летять краплі лави на всіх довкола.|You become a volcano: for six seconds drops of lava fly from you onto everyone around.
Земля горить там, де ти стоїш і де щойно пройшов.|The ground burns where you stand and where you have just walked.
Поперек дороги виростає крижана стіна. Вона не пускає ворогів, морозить їх і спиняє стріли.|A wall of ice grows across the way. It holds enemies back, freezes them and stops arrows.
Вороги поруч мерзнуть, а змерзлі отримують на 35% більше шкоди.|Enemies near you grow cold, and the chilled take 35% more damage.
Зоря падає на ворога, відскакує й падає ще на чотирьох.|A star falls on an enemy, bounces and falls on four more.
Критичний удар запалює над ворогом зорю, і вона падає на нього.|A critical hit lights a star above the enemy, and it falls on them.
Хмара стріл шість секунд сама повзе за ворогами й накриває їх.|For six seconds a cloud of arrows follows enemies on its own and rains on them.
Разом із кожним ударом ще дві стріли летять за спину й самі знаходять ціль.|With every hit two more arrows fly out behind you and find their own target.
Чотири соколи дев’ять секунд кружляють над тобою й пікірують на найслабших.|Four falcons circle above you for nine seconds and dive at the weakest.
Сокіл завжди летить із тобою й щодві секунди б’є пораненого ворога.|A falcon always flies with you and strikes a wounded enemy every two seconds.
Крижані стріли злітаються з усіх боків у вибране місце й вибухають холодом.|Ice arrows fly in from every side to the chosen spot and burst with cold.
Хто тебе вдарить, замерзає на місці, а довкола розлітається лід.|Whoever hits you freezes on the spot, and ice bursts around you.
Одна стріла прошиває все попереду, облітає світ і прилітає з-за спини.|One arrow pierces everything ahead, flies around the world and comes back from behind you.
Що далі ворог, то сильніший удар: до 60%. Критичні удари теж сильніші.|The farther the enemy, the harder the hit: up to 60%. Critical hits are stronger too.
Сім секунд ти вітер: біжиш наполовину швидше, проходиш крізь ворогів і ріжеш їх на ходу.|For seven seconds you are the wind: you run half again as fast, pass through enemies and cut them on the way.
Біг накопичує вітер. Наступний удар випускає його вихором.|Running gathers wind. Your next hit lets it out as a whirlwind.
Вогняний змій вісім секунд кружляє довкола тебе й плює вогнем у найближчих.|A fire serpent circles you for eight seconds and spits flame at the nearest.
Удари підпалюють. Палаючі вороги отримують на чверть більше, а гинучи, вибухають.|Hits set enemies on fire. Burning enemies take a quarter more damage and explode when they die.
Око бурі затягує ворогів докупи, б’є їх блискавками й вибухає.|The eye of the storm pulls enemies together, strikes them with lightning and explodes.
Третину шкоди замість здоров’я бере мана. Мани більше на чверть, а кривдника б’є струмом.|Mana takes a third of the damage instead of life. You have a quarter more mana, and whoever hurts you gets shocked.
Червоний промінь описує довкола тебе повне коло й пропалює всіх.|A red beam sweeps a full circle around you and burns through everyone.
Погляд короля не відпускає найближчого ворога й палить його дедалі дужче.|The king’s gaze never leaves the nearest enemy and burns them harder and harder.
Чотири стовпи полум’я стають квадратом, і між ними горить вогняна стіна.|Four pillars of flame form a square with a wall of fire burning between them.
Стоїш на місці: під ногами росте вогняне коло, а твої удари сильніші на 30%.|Stand still: a circle of fire grows at your feet, and your hits are 30% stronger.
На дві секунди стаєш брилою льоду: ніщо не ранить, рани гояться. Потім брила розлітається й морозить усіх.|For two seconds you turn into a block of ice: nothing hurts you and wounds heal. Then the block shatters and freezes everyone.
Крижаний щит поверх здоров’я. Він сам наростає знову, коли тебе не б’ють.|An ice shield on top of your life. It grows back by itself while nobody hits you.
З’єднує ворогів у сузір’я на вісім секунд: б’єш одного, боляче всім.|Links enemies into a constellation for eight seconds: hit one and all of them hurt.
Назавжди: усі твої вміння на два рівні вищі.|Permanent: all your skills are two levels higher.
Три голови, вогонь, холод і гроза, літають довкола тебе десять секунд і стріляють самі.|Three heads, fire, cold and storm, fly around you for ten seconds and shoot on their own.
Удари по черзі вибухають вогнем, морозять і б’ють блискавкою по сусідах.|Your hits take turns: they explode with fire, freeze, and arc lightning to those nearby.
Черепи з реготом кружляють довкола, і вороги від жаху тікають. Перелякані отримують на 30% більше шкоди.|Laughing skulls circle you, and enemies flee in terror. The terrified take 30% more damage.
Два черепи літають поруч із тобою й самі стріляють у ворогів.|Two skulls fly beside you and shoot at enemies on their own.
Заражаєш ворога. Зараза сама перескакує на сусідів, а з мертвого розлітається на всіх поруч.|You infect an enemy. The plague jumps to neighbours by itself, and from the dead it spreads to everyone nearby.
Кожен твій удар додає отрути, до восьми разів. Вона роз’їдає ворога, поки ти б’єш.|Every hit adds poison, up to eight times. It eats the enemy away while you keep hitting.
Кістяна клітка виростає, де вкажеш, не випускає ворогів і стискає їх.|A cage of bone grows where you point, holds enemies in and crushes them.
Кістяні пластини: наростає одна щотри секунди, до чотирьох. Кожна гасить пів удару.|Bone plates: one grows every three seconds, up to four. Each takes half of a blow.
П’ятеро скелетів вилазять із землі й б’ються за тебе.|Five skeletons climb out of the ground and fight for you.
Кожен третій убитий встає твоїм скелетом. Коли вбивати нікого, один вилазить сам.|Every third enemy you kill rises as your skeleton. When there is no one to kill, one climbs out by itself.
Вириваєш душі з ворогів. Кожна лікує й на десять секунд додає тобі здоров’я.|You tear souls out of enemies. Each one heals you and raises your life for ten seconds.
Кожні сорок убитих назавжди додають 1% здоров’я, до 30%.|Every forty kills permanently add 1% life, up to 30%.
Шість секунд ідеш у густому тумані: у тебе влучають удвічі слабше, а живе в тумані гниє.|For six seconds you walk in thick fog: blows against you are half as strong, and the living rot in it.
Довкола тебе завжди тягнеться холодний туман і потроху вбиває всіх поруч.|Cold fog always trails around you and slowly kills everyone near.
Кістяні списи летять хрестом, потім навскіс, а ще вилітають із кожного трупа поруч.|Bone spears fly in a cross, then along the diagonals, and burst from every corpse nearby.
Критичний удар пронизує ворога списом з-під землі й приколює до місця.|A critical hit drives a spear up from the ground and pins the enemy in place.
П’ять молотів світла розкручуються довкола тебе по спіралі.|Five hammers of light spin out around you in a spiral.
Кожен п’ятий удар кидає на ворога важкий молот: утричі більше шкоди й оглушення.|Every fifth hit drops a heavy hammer on the enemy: triple damage and a stun.
Сім мечів стають віялом у тебе за спиною. Кожен твій удар посилає один у ворога.|Seven swords fan out behind your back. Each of your hits sends one at an enemy.
Меч-охоронець літає поруч: збиває ворожі снаряди й рубає тих, хто підійшов.|A guardian sword flies beside you: it knocks down enemy missiles and cuts whoever comes close.
На землю падає сонячне коло: у ньому твої рани гояться, а вороги горять.|A circle of sunlight falls on the ground: your wounds heal in it and enemies burn.
Назавжди: здоров’я більше на 20%, рани гояться швидше. Щодві секунди з тебе б’є світло.|Permanent: 20% more life and faster healing. Every two seconds light bursts from you.
Тавруєш усіх, куди вкажеш. За дві секунди кожного карає небо, і тим сильніше, що більше ти встиг ударити.|You brand everyone where you point. Two seconds later the sky punishes each of them, harder the more you hit them in the meantime.
Цілий ворог отримує на 60% більше, поки не втратить третину здоров’я.|An unhurt enemy takes 60% more until a third of its life is gone.
Шість щитів стають колом: ламають ворожі снаряди, збивають ворогів і ловлять більшість шкоди.|Six shields form a circle: they break enemy missiles, knock enemies back and catch most of the damage.
Щит ловить кожен третій удар по тобі й повертає його назад.|A shield catches every third blow against you and returns it.
Списи світла вириваються з-під ворогів восьмикутною зіркою.|Spears of light burst from under enemies in an eight-pointed star.
Убитий ворог спалахує хрестом зі світла й ранить тих, хто поруч.|A slain enemy flares into a cross of light and wounds those nearby.
Шість секунд летиш на крилах: удари по землі не дістають, вороги не спиняють, а світло б’є довкола.|For six seconds you fly: ground attacks can’t reach you, enemies can’t stop you, and light strikes all around.
Після перекату крила спалахують: б’ють усіх поруч і трохи лікують.|After a roll your wings flare: they hit everyone near and heal you a little.
Білий вовк завжди йде з тобою. Якщо загине, повертається.|A white wolf always walks with you. If it dies, it comes back.
Довкола тебе проростає сад шипів. Хто в нього зайшов, той заплутався й стікає кров’ю.|A garden of thorns sprouts around you. Whoever steps in gets tangled and bleeds.
Шипи під шкірою: кожен, хто тебе вдарить, колеться сам і застрягає в корінні.|Thorns under the skin: whoever hits you is stabbed in return and gets stuck in roots.
На вісім секунд у тебе вселяється дух ведмедя: більше здоров’я, а кожен удар додає змах велетенської лапи.|For eight seconds the spirit of a bear enters you: more life, and every hit adds a swipe of a giant paw.
Назавжди: здоров’я більше на 20%, шкода більша на чверть.|Permanent: 20% more life and a quarter more damage.
Чотири вихори розходяться навскіс, підхоплюють ворогів і тягнуть за собою.|Four whirlwinds spread along the diagonals, pick enemies up and drag them along.
Вітер довкола гальмує ворожі снаряди, а щодві секунди збиває з ніг найближчого.|The wind around you slows enemy missiles, and every two seconds it knocks the nearest enemy off their feet.
Довкола виростають сім грибів. Хто наступить, той злетить у повітря.|Seven mushrooms grow around you. Whoever steps on one gets blown into the air.
Щотри секунди під тобою виростає гриб-пастка. На місці вбитих вони теж ростуть.|Every three seconds a trap mushroom grows beneath you. They also grow where enemies die.
Виростає старий дуб. Вороги кидаються на нього, він душить їх корінням, а тебе лікує.|An old oak grows. Enemies rush at it, it strangles them with its roots and heals you.
Там, де ти проходиш, пробивається коріння й тримає тих, хто женеться.|Where you walk, roots break through and hold those who chase you.
Місячний промінь шість секунд сам повзе за ворогами, палить холодом і сповільнює.|For six seconds a moonbeam follows enemies on its own, burns them with cold and slows them.
Місяць міняється щоп’ять секунд: повня додає 40% шкоди, тінь ховає від третини шкоди.|The moon changes every five seconds: the full moon adds 40% damage, the dark moon hides you from a third of the damage.
Дві секунди крутишся дзиґою, і зірки летять спіраллю в усі боки. Бігти при цьому можна.|For two seconds you spin like a top and throwing stars spiral out in every direction. You can run while you spin.
З кожним ударом чотири зірки розлітаються навскіс.|With every hit four stars fly out along the diagonals.
Прориваєшся крізь ворогів чорною блискавкою. Твоя тінь лишається позаду й за мить повторює шлях.|You tear through enemies like black lightning. Your shadow stays behind and repeats the path a moment later.
Тінь виринає за спиною ворога й повторює кожен твій удар.|A shadow rises behind the enemy and repeats your every hit.
Час довкола зупиняється, рухаєшся лише ти. Удари по завмерлих сильніші на 60%.|Time stops around you and only you move. Hits on the frozen are 60% stronger.
Твій час біжить швидше: уміння відновлюються на третину раніше, а відчай росте сам.|Your time runs faster: skills recover a third sooner, and despair grows by itself.
Випускаєш змію. Сім секунд вона повзе від ворога до ворога й кусає отрутою.|You release a snake. For seven seconds it crawls from enemy to enemy with a venomous bite.
Критичний удар розбризкує отруту на всіх довкола ворога.|A critical hit splashes poison on everyone around the enemy.
Чотири твої двійники виходять із тіні й б’ються поруч.|Four doubles step out of the shadows and fight beside you.
Після перекату на твоєму місці лишається двійник і б’ється замість тебе.|After a roll a double stays in your place and fights for you.
Зникаєш у диму: вороги чотири секунди тебе не бачать. Перший удар із диму вчетверо сильніший.|You vanish in smoke: for four seconds enemies can’t see you. The first hit out of the smoke is four times stronger.
Ухиляєшся частіше. Після кожного ухилу дим б’є кривдника, а наступний удар критичний.|You dodge more often. After each dodge smoke strikes the attacker, and your next hit is critical.
Три леза падають на найсильніших ворогів. Що тяжче ворог поранений, то глибше рубають.|Three blades fall on the strongest enemies. The worse an enemy is wounded, the deeper they cut.
Поранених добиваєш: нижче третини здоров’я шкода більша на 50%, а майже мертві гинуть одразу.|You finish off the wounded: below a third of life they take 50% more damage, and the nearly dead die at once.
Встромляєш у землю громовий спис. Шість секунд небо б’є у ворогів біля нього.|You drive a thunder spear into the ground. For six seconds the sky strikes enemies near it.
Кожен удар накопичує заряд. На восьмому гроза виривається колом.|Every hit builds up charge. On the eighth the storm breaks out in a circle.
Що більше ворогів поруч, то ти міцніша: мінус 9% шкоди за кожного, до 45%, і сама б’єш сильніше.|The more enemies near you, the tougher you are: 9% less damage for each, up to 45%, and you hit harder too.
Частокіл зі списів стає колом. П’ять секунд ворогам усередину не зайти.|A palisade of spears forms a circle. For five seconds enemies can’t get inside.
Щойно ворог підійде впритул, з-під землі вилазить спис і пробиває його.|As soon as an enemy comes close, a spear rises from the ground and runs them through.
Злітаєш у небо й падаєш палаючою кометою туди, куди вкажеш. Довкола лишається вогонь.|You leap into the sky and fall as a blazing comet where you point. Fire is left all around.
Раз на чотири секунди твій удар тягне за собою палаючий спис із неба.|Once every four seconds your hit brings a blazing spear down from the sky.
Між тобою і встромленим списом натягується блискавка. Сім секунд вона ріже всіх, кого перетне.|Lightning stretches between you and a planted spear. For seven seconds it cuts everyone it crosses.
Кожен удар пришвидшує наступний, до 45%. Спинишся, і розгін минає.|Each hit makes the next one faster, up to 45%. Stop, and the momentum fades.
Валькірії проносяться над полем навскіс, туди й назад, і стинають усіх під собою.|Valkyries sweep diagonally across the field, there and back, and cut down everyone below.
Здоров’я й шкода більші на десяту частину. На межі смерті валькірія три секунди закриває тебе крилами й лікує.|A tenth more life and damage. On the edge of death a valkyrie covers you with her wings for three seconds and heals you.
Вісім списів кружляють довкола тебе, а тоді розлітаються зіркою в усі боки.|Eight spears circle you, then fly out like a star in every direction.
Три списи завжди кружляють довкола тебе й колють ворогів.|Three spears always circle you and stab enemies.
Спрацьовує|Triggers
коли тебе поранили|when you are wounded
за кожні вісім убитих ворогів|for every eight enemies killed
коли лишається мало здоров’я|when your life runs low
після перекату|after a roll
коли поруч збираються четверо ворогів або бос|when four enemies or a boss are close to you
сам, щодесять секунд бою|by itself, every ten seconds of combat
коли півтори секунди стоїш на місці в бою|when you stand still for a second and a half in combat
коли п’єш флягу здоров’я|when you drink a health flask
Діє завжди, у кожного каменя по-своєму.|Always active, in its own way for every stone.
Вмикається від події, у кожного каменя своя.|Triggered by an event, a different one for every stone.
Рій мечів|Swarm of Swords
Меч велета|Giant's Sword
Вогняний дракон|Fire Dragon
Подих зими|Breath of Winter
Гнів неба|Wrath of the Sky
Хор черепів|Choir of Skulls
Кривава жнива|Blood Harvest
Чужа тінь|Stranger's Shadow
Падіння зорі|Falling Star
Око бурі|Eye of the Storm
Сад шипів|Garden of Thorns
Чумне дихання|Plague Breath
Молоти суду|Hammers of Judgement
Тисяча зірок|Thousand Stars
Дика зграя|Wild Pack
Четверо примарних вовків полюють поруч із тобою.|Four ghost wolves hunt beside you.
Зупинений час|Stopped Time
Погляд короля|King's Gaze
Мене звати Даня. Колись я був таким, як ти. Один меч, один світ і одне вогнище.|My name is Danya. Once I was like you. One sword, one world and one campfire.
Я бився за людей. Вони просили, і я вбивав кожного, на кого вони показували.|I fought for people. They asked, and I killed everyone they pointed at.
А коли ворогів не лишилося, вони злякалися мене. І пішли, зачинивши двері.|And when no enemies were left, they feared me. They walked away and shut the doors.
У темряві мене знайшла корона. Вона їсть відчай. Мого їй вистачило надовго.|In the dark the crown found me. It eats despair. Mine fed it for a long time.
Я вбив той світ. Потім ще один. Потім я перестав рахувати.|I killed that world. Then another. Then I stopped counting.
Тепер мені треба твій. Три камені: червоний, синій і третій. Червоний уже лежить під твоїм домом.|Now I need yours. Three stones: red, blue and the third. The red one already lies beneath your home.
Іди. Збирай осколки. Годуй корону своїм відчаєм. А я почекаю.|Go. Gather the shards. Feed the crown with your despair. I will wait.
На полі бою ти знаходиш чужу корону. Вона сама лягає тобі на голову. І вона голодна.|On a battlefield you find a stranger's crown. It settles on your head by itself. And it is hungry.
О, живий клієнт. У цих краях це рідкість.|Oh, a living customer. A rare thing around here.
Торкнувся, значить купив. Не торкнувся, усе одно дивись.|You touch it, you buy it. If not, keep looking anyway.
Ціни кусаються. Зате я ні.|My prices bite. I do not.
Хто ти такий?|Who are you?
Крамар. Колись мав лавку, дружину й віслюка. Лишився талант рахувати.|A merchant. Once I had a shop, a wife and a donkey. Only my talent for counting is left.
А віслюк?|And the donkey?
Віслюк був розумніший. Він утік першим.|The donkey was smarter. He ran first.
Звідки в тебе товар?|Where do you get your goods?
З тих, кому він уже не потрібен.|From those who no longer need them.
Ти грабуєш мертвих?|You rob the dead?
Я даю речам другий шанс. З людьми не виходить, то хоч із чоботами.|I give things a second chance. It never works with people, so at least with boots.
Що ти знаєш про Даню?|What do you know about Danya?
Тихіше! Він якось купив у мене меч.|Quiet! He once bought a sword from me.
І заплатив?|Did he pay?
Усмішкою. Я досі погано сплю.|With a smile. I still sleep badly.
Говори голосніше, залізо мене оглушило.|Speak up, the iron has made me deaf.
Меч тупий? Чи рука?|Is the sword blunt? Or the hand?
Гаряче тут. Зате чесно.|It is hot here. But honest.
Що таке Відчай?|What is Despair?
Те, що лишається, коли надії вже немає, а йти треба.|What remains when hope is gone but you must go on.
Корона вміє з нього кувати. Два однакові камені зіллються в один сильніший.|The crown can forge with it. Two identical stones merge into a stronger one.
Порадь щось корисне.|Give me some useful advice.
Дивись ворогам під ноги. Жовте коло: рідкісний, готуйся.|Look under your enemies' feet. A yellow circle: rare, get ready.
Фіолетове коло: епічний. Молися й перекочуйся.|A purple circle: epic. Pray and roll.
А якщо кола немає?|And if there is no circle?
Тоді просто бий.|Then just hit it.
Чому ти куєш уночі?|Why do you forge at night?
Бо вдень видно, що я перековую плуги на мечі.|Because by day you can see me turning ploughs into swords.
А колись робив навпаки. Гарний був час.|I used to do it the other way round. Good times.
Сядь. Кров змию, рани зашию.|Sit. I will wash the blood and stitch the wounds.
Знову ти. Знову цілий майже весь.|You again. In one piece again, almost.
Покажи руку. Ні, ту, що болить.|Show me your hand. No, the one that hurts.
Ти лікуєш усіх?|Do you heal everyone?
Усіх, хто дійшов. Решту я просто пам’ятаю.|Everyone who makes it here. The rest I simply remember.
Що сталося з Костоправом?|What happened to the Bonesetter?
Він учив мене шити рани. Найкращий лікар, якого я знала.|He taught me to stitch wounds. The best healer I ever knew.
І що пішло не так?|What went wrong?
Йому заборонили програвати смерті. Ніхто такого не витримає.|He was forbidden to lose to death. No one can bear that.
Мені страшно.|I am afraid.
Добре. Мертвим не страшно.|Good. The dead are not afraid.
Поки боїшся, ти ще на нашому боці.|As long as you fear, you are still on our side.
Самому там довго не живуть.|No one lives long out there alone.
Мої люди беруть дорого, зате спину не покажуть.|My people are expensive, but they never turn their backs.
Ставай рівно. Уже краще.|Stand straight. Better already.
Чого ти боїшся?|What do you fear?
Неоплачених рахунків.|Unpaid bills.
А якщо серйозно?|And seriously?
Тиші після бою. Тоді рахуєш своїх.|The silence after a battle. That is when you count your own.
Ти бачив Даню?|Have you seen Danya?
Раз. Ми тримали міст, нас було три сотні.|Once. We held a bridge, three hundred of us.
Він пройшов. Ми досі не знаємо як.|He got through. We still do not know how.
А ти?|And you?
А я відтоді не стою на мостах.|I have not stood on a bridge since.
Підійди ближче. Корона тебе вже знає.|Come closer. The crown already knows you.
Ти ще живий. Це хороша новина для всіх нас.|You are still alive. That is good news for all of us.
Що мені робити?|What should I do?
Розкажи про короля Ратмора.|Tell me about King Ratmor.
Він був добрим королем. Доки не прийняв подарунок: червоний камінь, теплий, наче серце.|He was a good king. Until he accepted a gift: a red stone, warm as a heart.
Камінь попросив їсти. Король нагодував його ворогами. Потім друзями. Потім усіма.|The stone asked for food. The king fed it enemies. Then friends. Then everyone.
Королева розбила корону об сходи трону. А він сидить там досі й гниє разом із троном.|The queen shattered the crown on the steps of the throne. And he still sits there, rotting with it.
Хто такий Даня?|Who is Danya?
Той, хто приносить подарунки. Червоний камінь теж приніс він.|The one who brings gifts. The red stone was his gift too.
Як його спинити?|How do we stop him?
Спершу навчися спиняти його подарунки. До нього ще два камені дороги.|First learn to stop his gifts. He is still two stones away.
Осколків у тебе: |Shards you have: 
 із 3.| of 3.
Ще питання|Another question
Питай.|Ask.
Слухаю.|I am listening.
Ну?|Well?
Показати товар|Show your goods
Бувай|Farewell
F: Відчай. Q, E, R, V, B: вміння.|F: Despair. Q, E, R, V, B: skills.
M: велика мапа з телепортами. N: карта світу. J: завдання. Tab: прозора мапа.|M: big map with teleports. N: world map. J: quests. Tab: overlay map.
На весь екран: F11, вийти: тричі швидко Escape.|Full screen: F11, to leave: press Escape three times quickly.
WASD: ходити. Ліва кнопка: завжди бити в бік курсора (перемикається в меню). Права: сильне вміння. F: Відчай. Q, E, R, V, B: вміння. Shift: бити з місця. Пробіл: перекат крізь ворогів, три поспіль, утримуй: біг. 1 і 2: фляги, заряди дають убиті вороги. G: підняти або говорити. C, K, I: герой, уміння, сумка. P: древо долі. T: портал у табір. M: велика мапа з телепортами. N: карта світу. J: завдання. Tab: прозора мапа. Коліщатко або + і −: ближче й далі. На весь екран: F11, вийти: тричі швидко Escape.|WASD: walk. Left button: always attack toward the cursor (switch it in the menu). Right: main skill. F: Despair. Q, E, R, V, B: skills. Shift: attack in place. Space: roll through enemies, three in a row, hold: run. 1 and 2: flasks, kills refill them. G: pick up or talk. C, K, I: hero, skills, bag. P: Tree of Fate. T: portal to the camp. M: big map with teleports. N: world map. J: quests. Tab: overlay map. Wheel or + and −: zoom. Full screen: F11, to leave: press Escape three times quickly.
Того вечора падав перший сніг.|That evening the first snow was falling.
У замку святкували. Хтось надіслав королю подарунок без підпису.|The castle was celebrating. Someone had sent the king a gift without a name.
Уночі подарунок розплющив око.|In the night the gift opened its eye.
До світанку в усьому краї не лишилося нікого.|By dawn there was no one left in all the land.
Крім тебе.|Except you.
Але той, хто надсилає такі подарунки, не любить, коли хтось виживає.|But the one who sends such gifts does not like it when someone survives.
«Мене звати Даня. Я вбив уже багато світів. Твій буде наступним.»|“My name is Danya. I have killed many worlds. Yours is next.”
«Лісник просив пробачення в дерев. Я сміявся. А ти мене чимось розважиш?»|“The Woodsman begged the trees for forgiveness. I laughed. Will you amuse me too?”
«Ти досі тут? Добре. Мені давно не було цікаво.»|“You are still here? Good. It has been so long since I was entertained.”
«Один камінь спить. Лишилося два. Чекаю тебе на півночі.»|“One stone sleeps. Two remain. I will wait for you in the north.”
Сторож мертвого лісу|Keeper of the Dead Forest
Лікар, якому заборонили програвати|The healer forbidden to lose
Той, хто сто років накриває стіл для мертвих|He who has set a table for the dead for a hundred years
Ліс прокидається|The forest awakens
Мертві встають|The dead rise
Код не підходить|Wrong code
Код адміна|Admin code
Вхід за кодом|Code required
Тільки адмін-панель: боси, телепорт, безсмертя|Admin panel only: bosses, teleport, immortality
Золото +5000|Gold +5000
Енергетичний щит|Energy shield
Місяця|of the Moon
Пустелі|of the Desert
Крові|of Blood
Криги|of Ice
Полум’я|of Flame
Тіні|of Shadow
Предків|of Ancestors
Отрути|of Venom
Сонця|of the Sun
Дракона|of the Dragon
Кіраса|Cuirass
Плащ слідопита|Ranger's Cloak
Шкірянка|Leather Coat
Нічна сорочка|Night Shirt
Мантія|Mantle
Роба мудреця|Sage's Robe
Шати провидця|Seer's Vestments
Мітенки|Mitts
Рукавиці злодія|Thief's Gloves
Кігті тіні|Shadow Claws
Шовкові рукавички|Silk Gloves
Чаротканка|Spellweave Gloves
Долоні зірок|Star Palms
Сталеві чоботи|Steel Boots
Мокасини|Moccasins
Тихоступи|Softsteps
Чоботи вітру|Boots of Wind
Черевички|Slippers
Сандалі мага|Mage's Sandals
Кроки крізь ніч|Steps through the Night
Шнур|Cord
Пояс із ножами|Knife Belt
Пояс слідопита|Ranger's Belt
Стрічка|Sash
Пояс рун|Rune Belt
Пояс зірок|Star Belt
Плащ|Cloak
Роба|Robe
Шати|Vestments
Нічна|Night Shirt
Кігті|Claws
Шовкові|Silk Gloves
Долоні|Palms
Сталеві|Steel Boots
Кроки|Steps
Кривава сокира|Blood Axe
Кривавий лук|Blood Bow
Кривавий посох|Blood Staff
Кривавий жезл|Blood Wand
Кривава булава|Blood Mace
Кривавий серп|Blood Sickle
Кривавий кинджал|Blood Dagger
Коваль перекував осколки|The blacksmith reforged the shards
Ця зброя росте разом із тобою: кожні три осколки роблять її сильнішою.|This weapon grows with you: every three shards make it stronger.
Гнізд для каменів|Gem sockets
Загартувати зброю до рівня |Temper your weapon to level 
: удар |: hit power 
Спершу поговори зі старійшиною.|Speak to the elder first.
Усі розломи закрито. Натисни T і віддай осколки старійшині.|All rifts are closed. Press T and give the shards to the elder.
Розлом закрито |Rift closed 
Розлом: осколок корони|Rift: crown shard
Вогняна брама|Burning Gate
Портал далі|Portal onward
Брама запечатана|The gate is sealed
Акт пройдено|Act complete
Увійди в портал|Enter the portal
Здолай господаря брами|Defeat the master of the gate
Поговори зі старійшиною|Speak to the elder
Повернися до старійшини по завдання|Return to the elder for a quest
Віддай осколки старійшині|Give the shards to the elder
Розломи закрито. Повернися до старійшини (T)|Rifts closed. Return to the elder (T)
Вийди за ворота й закрий розломи: |Leave the gate and close the rifts: 
Повертайся й знайди вогняну браму|Go back and find the burning gate
Увійди у вогняну браму: там |Enter the burning gate: there waits 
Я закрию розломи|I will close the rifts
Навіщо це Дані?|Why does Danya want this?
Він носить світам подарунки, а потім чекає, доки ті самі себе з’їдять.|He brings worlds gifts, then waits until they devour themselves.
Кожен загиблий світ додає каменю сили. Наш мав стати наступним.|Every dead world feeds the stone. Ours was meant to be next.
Ти єдина помилка в його плані.|You are the only mistake in his plan.
Нове завдання|New quest
Завдання оновлено|Quest updated
Закрий три розломи в локації|Close three rifts in the area
Забери з кожного осколок корони|Take a crown shard from each
Повернися до старійшини|Return to the elder
Знайди вогняну браму|Find the burning gate
Здолай того, хто за нею|Defeat the one behind it
Віддати осколки|Hand over the shards
Лишилося розломів: |Rifts left: 
. Вони позначені на мапі червоним.|. They are marked red on the map.
Брама відчинена. Не змушуй їх чекати.|The gate is open. Do not keep them waiting.
Чуєш? Так дихає розлом. У Мертвому лісі їх відкрилося три.|Hear that? That is how a rift breathes. Three have opened in the Dead Forest.
Звідти лізе все, що не має права ходити. У кожному сидить осколок корони й тримає його відкритим.|Everything that has no right to walk crawls out of them. In each sits a crown shard that keeps it open.
А якщо забрати осколки?|And if I take the shards?
Розломи згаснуть. А з осколків коваль викує зброю, яку Даня не чекає побачити.|The rifts will die. And from the shards the blacksmith will forge a weapon Danya does not expect.
Принеси мені всі три.|Bring me all three.
Три розломи закрито. Я вже бачу зорі над лісом.|Three rifts are closed. I can already see stars above the forest.
Але поки живий Лісник, він відкриє нові. Він стоїть за вогняною брамою.|But while the Woodsman lives he will open more. He stands behind the burning gate.
Як туди потрапити?|How do I get there?
Твоя нова зброя зроблена з того самого каменя. Брама впізнає її й пропустить тебе.|Your new weapon is made of the same stone. The gate will know it and let you through.
Вбий його. Не з ненависті. Колись він садив ці дерева.|Kill him. Not out of hatred. He once planted these trees.
Лісника більше немає. Але вода під лісом піднялася.|The Woodsman is gone. But the water beneath the forest has risen.
Там катакомби. Костоправ зшиває мертвих і шле їх нагору. Ще тиждень, і вони дійдуть до табору.|There are catacombs. The Bonesetter stitches the dead and sends them up. In a week they will reach the camp.
Скільки розломів?|How many rifts?
Знову три. Він годується з них. Закрий їх, і він ослабне.|Three again. He feeds on them. Close them and he will weaken.
Мертві зупинилися. Просто стоять і дивляться вгору.|The dead have stopped. They just stand and look up.
Тепер по нього самого. Брама в кінці катакомб.|Now for him. The gate is at the end of the catacombs.
Знахарка казала, він був добрим.|The healer said he was kind.
Був. Тому не дай йому страждати довше, ніж треба.|He was. So do not let him suffer longer than he must.
Лишилася цитадель. І король, який не може вмерти.|The citadel remains. And a king who cannot die.
Останні три осколки він тримає при собі. Поки вони там, камінь у його грудях б’ється.|He keeps the last three shards close. While they are there, the stone in his chest beats.
Це останнє?|Is this the last?
У цьому краї так. Принеси їх, і ми зробимо зброю, яка вміє зупиняти серця.|In this land, yes. Bring them and we will make a weapon that can stop hearts.
Чуєш тишу? Камінь уперше збився з ритму.|Hear the silence? The stone has missed a beat for the first time.
Брама до тронної зали відкрита. Король чекає. Мабуть, він чекав саме на тебе.|The gate to the throne room is open. The king is waiting. Perhaps he was waiting for you.
А Даня?|And Danya?
Він дивитиметься. Хай бачить.|He will be watching. Let him see.
Загартувати зброю до рівня|Temper your weapon to level
: удар|: hit power
Розлом закрито|Rift closed
Вийди за ворота й закрий розломи|Leave the gate and close the rifts
Закрий розломи|Close the rifts
Увійди у вогняну браму: там|Enter the burning gate: there waits
Лишилося розломів|Rifts left
Табір друзів|Camp of friends
Данило|Danylo
Дмитро|Dmytro
Вова|Vova
Сєва|Sieva
Денис|Denys
Запускай феєрверк!|Set off the fireworks!
З Новим роком!|Happy New Year!
Подарунок відкрито|Gift opened
Дід Завірюха|Old Man Blizzard
Сніговик|Snowman
Подарунок|A gift
Порожня коробка|An empty box
Порожньо. Новий подарунок буде наступної зими.|Empty. A new gift will be here next winter.
Сумка повна, річ лежить біля тебе|Your bag is full, the item lies next to you
Чуєш? Бом.|Hear that? Bong.
Обережно!|Careful!
Що з ним?|What’s wrong with him?
Подарунок від Сєви|A gift from Sieva
Здача від Сєви|Change from Sieva
Світ трохи хитається, зате сил удвічі|The world sways a little, but you feel twice as strong
Люся виплюнула щось блискуче|Liusia spat out something shiny
Люся|Liusia
Шматок дзеркала на щастя|A lucky piece of mirror
Збери три ягоди кислиці для Сєви|Gather three sourberries for Sieva
Вони ростуть поруч, на болоті|They grow nearby, in the swamp
Кислиця|Sourberry
Збери кислицю|Gather sourberries
Усі ягоди в тебе. Віднеси їх Сєві.|You have all the berries. Take them to Sieva.
Віднеси ягоди Сєві|Take the berries to Sieva
Болото гикнуло саме по собі.|The swamp hiccuped all by itself.
Десь на півночі гикнув хтось дуже великий.|Somewhere in the north, someone very big hiccuped.
Стій біля ополонки. Поплавець пірне, і тоді тягни (G).|Stay by the ice hole. When the float dips, pull (G).
Ти витягуєш старий чобіт.|You pull out an old boot.
Щось виплигнуло з ополонки!|Something leapt out of the ice hole!
Витягни пляшку з ополонки|Pull the bottle out of the ice hole
Поплавець|Float
Тягни!|Pull!
Хтось поруч бурмоче до себе.|Someone nearby is muttering to himself.
Спершу розберися з ворогами. Сєва почекає.|Deal with the enemies first. Sieva can wait.
Це четвертий. Про нього Рута не казала.|That makes four. Ruta never mentioned him.
Хтось у кризі лається|Someone in the ice is swearing
Шинок|Tavern
Саркофаг, що хропе|A snoring sarcophagus
Сєва, що хитається|Sieva who sways
Сєва, що стоїть рівно|Sieva who stands straight
Портвейн|Portwine
Гав!|Woof!
Портвейн приніс чийсь чобіт. Лівий.|Portwine brought someone’s boot. A left one.
Портвейн приніс кістку. Краще не питати, чию.|Portwine brought a bone. Better not ask whose.
Портвейн приніс порожню пляшку й дуже пишається.|Portwine brought an empty bottle and is very proud.
Портвейн приніс твою ж рукавицю.|Portwine brought you your own glove.
Каша Дмитра|Dmytro’s porridge
Вудка на містку|Rod on the pier
Силомір|Strength tester
Дошка табору|Camp board
Дзвін каплиці|Chapel bell
Свічки за полеглих|Candles for the fallen
Криниця|Well
Млин|Mill
Могила|Grave
Лазня|Bathhouse
Дошка оголошень|Notice board
Креслення Данила|Danylo’s drafts
Підзорна труба|Spyglass
Шинок «Третя бочка»|“Third Barrel” tavern
Ставок|Pond
Майстерня Данила|Danylo’s workshop
Вежа Вови|Vova’s tower
Кухня Дмитра|Dmytro’s kitchen
Майданчик|Training yard
Ударів|Hits
Гаряче!!!|Hot!!!
Смачно. Підозріло смачно.|Tasty. Suspiciously tasty.
Вона моргнула.|It blinked.
Лютня без однієї струни|Lute with a missing string
Пляшковий тир|Bottle range
Приціл ходить над пляшками. Кидай (G), коли він над цілою.|The marker moves over the bottles. Throw (G) when it is over a whole one.
Дзень!|Clink!
Влучно|Hits
Рекорд|Best
Кидків|Throws left
Три кухлі Сєви|Sieva’s three mugs
Хазяїн кухлів десь у лісі.|The owner of the mugs is somewhere in the forest.
Злий Сєва|Evil Sieva
Бочка|Barrel
Ще раз|Again
Данилом|Danylo
Сєву|Sieva
Стежка до друзів|Path to friends
Стежка до табору вигнанців|Path to the outcasts’ camp
Хтось палить вогонь на півночі|Someone keeps a fire in the north
Тут тобі раді|You are welcome here
Поговори з Данилом|Talk to Danylo
Я знайду Сєву|I will find Sieva
Не зараз|Not now
Сєва поцупив кубок і зник у лісі|Sieva swiped the goblet and vanished in the forest
Іди за порожніми пляшками|Follow the empty bottles
Іди за пляшками|Follow the bottles
Порожня пляшка|Empty bottle
Слід веде далі.|The trail goes on.
Остання пляшка ще холодна. Він десь поруч.|The last bottle is still cold. He is close by.
Знайди Сєву|Find Sieva
Він міцно спить. Спитай про нього в таборі.|He is fast asleep. Ask about him in the camp.
Спершу віджени від нього звірів.|Drive the beasts away from him first.
Кубок знайдено|Goblet found
Сєва йде за тобою|Sieva is following you
Повернися до Данила (T)|Return to Danylo (T)
Відведи Сєву в табір|Bring Sieva back to the camp
Сєва вдома. Віднеси кубок Данилові.|Sieva is home. Take the goblet to Danylo.
Віднеси кубок Данилові|Take the goblet to Danylo
Тримай кубок|Here is the goblet
Кубок повернуто|Goblet returned
Кубок на місці|The goblet is back in place
Кубок і Сєва|The goblet and Sieva
Сєва поцупив кубок і зник у лісі на півночі.|Sieva swiped the goblet and vanished in the northern forest.
Фляг здоров’я тепер на одну більше.|You now carry one more health flask.
Гик!|Hic!
Хр-р...|Zzz...
Камінь шляхів|Waystone
Камінь шляхів спить|The waystone sleeps
Камінь холодний. Він прокинеться, коли перший акт буде позаду.|The stone is cold. It will wake once act one is behind you.
Камінь прокидається|The stone is waking
Камінь шляхів поверне назад|The waystone will take you back
Обери місце на карті|Choose a place on the map
Повернутися|Return
Перенестись|Travel
До табору й багаття|To the camp and its fire
На арену боса|To the boss arena
Лишитися тут|Stay here
Знайоме місце|A familiar place
Похід триває|The journey goes on
Тут безпечно|It is safe here
У гостях|Visiting
Джойстик|Gamepad
Миша й клавіатура|Mouse and keyboard
Джойстик від’єднано|Gamepad disconnected
цілитися|aim
лівий стік|left stick
правий стік|right stick
звичайний удар|basic attack
сильне вміння|main skill
вміння 1|skill 1
вміння 2|skill 2
вміння 3|skill 3
вміння 4|skill 4
вміння 5|skill 5
Відчай, сила кільця|Despair, the power of the ring
перекат крізь ворогів, утримуй: біг|roll through enemies, hold to run
підняти, говорити, відчинити|pick up, talk, open
фляга здоров’я|health flask
фляга мани|mana flask
портал у табір|portal to the camp
прозора мапа|overlay map
сумка, а далі сторінки|bag, then pages
пауза|pause
літера|letter
стерти|erase
мова|language
готово|done
закрити|close
покласти|put down
викинути|throw away
скасувати|cancel
далі|next
пропустити|skip
обрати|choose
назад|back
купити|buy
взяти|take
зняти|take off
продати|sell
перекласти|move
одягти|equip
вивчити|learn
на кнопку|to a button
додати|add
додати п’ять|add five
скласти|tidy up
інший бік|other side
сторінки|pages
розділи|sections
до древа|to the tree
повернути|return
кнопки|buttons
масштаб|zoom
перенестись|travel
увімкнути звук|turn the sound on
Говорити|Talk
Кинути|Throw
Відчинити|Open
Читати|Read
Підняти|Pick up
Зайти|Go in
Торкнутися|Touch
Українські|Ukrainian
Латинські|Latin
Пробіл|Space
Стерти|Erase
Готово|Done
Від ворогів не втечеш. Бийся!|You can’t outrun them. Fight!
Приголомшено! Після цього кілька секунд тебе не станять.|Stunned! You can’t be stunned again for a few seconds.
Спершу здолай ворогів поруч|First defeat the enemies nearby
Сувій майже вбив його. А тоді згас.|The scroll almost killed him. And then it went out.
Я бачила згори. Три серця в ньому були з півночі, а вони ніколи йому не належали.|I saw it from above. Three of the hearts in it came from the north, and those never belonged to him.
Але лати він розколов. Тепер його дістане й твоя зброя.|But it cracked his armour. Now your weapon can reach him too.
Сувій горів дивно ще в лісі. Треба було здогадатися.|The scroll burned strangely back in the forest. I should have guessed.
А хто ж тоді тримав мене в ланцюгах?|Then who held me in chains?
Його тінь. Доки він лежав, вона ходила замість нього й сиділа на його троні.|His shadow. While he lay there, it walked in his place and sat on his throne.
Тому вона тебе й відпустила. Тінь лякає, але вбити не може.|That is why it let you go. A shadow can frighten, but it cannot kill.
То де він тепер?|So where is he now?
Ім’я складено.|The name is whole.
Не вголос!|Not out loud!
Відтоді тут ніщо не гниє й не старіє. Навіть ми.|Since then nothing here rots or grows old. Not even us.
Нам він заборонив умирати. От я й досі тут. Смішно, правда?|He forbade us to die. So here I still am. Funny, isn’t it?
Усі ми так думали.|We all thought so.
А серця в ньому немає.|But there is no heart in him.
Тепер щита немає.|Now the shield is gone.
Я шукаю серце. Воно б’ється десь у цій кризі.|I am looking for a heart. It beats somewhere in this ice.
Він виходить лише на світло. На кризі є три сигнальні вогні. Запали їх, і він сам нас знайде.|He only comes out to the light. There are three signal fires on the ice. Light them, and he will find us himself.
Кільце саме давало мені камені.|The ring gave me the stones by itself.
Я сховав їх у ньому наперед. На випадок, якщо загублю тебе.|I hid them in it beforehand. In case I lost you.
Слуги бога хапають перших, хто трапиться на дорозі, і віддають їх гнилі. Тобою вона вдавилася.|The god’s servants grab the first people they meet on the road and give them to the rot. It choked on you.
На півночі тане. Гниль ще не дійшла, але поспішай!|The north is melting. The rot is not there yet, but hurry!
Я все це записую!|I am writing all of this down!
Останній розділ. Не зіпсуй!|The last chapter. Do not spoil it!
Немає. П’ять тисяч років я чекав на цю тишу.|He is gone. For five thousand years I have waited for this silence.
Вона якась... занадто тиха.|It is somehow... too silent.
Візьми останній самоцвіт. Він від мене. І поквапся.|Take the last gem. It is from me. And hurry.
Глянь униз. Шматки не летять назад.|Look down. The pieces are not flying back.
Він же мертвий.|But he is dead.
Закрий. І подивися, що на мені трималося.|Close me. And see what was hanging on me.
Залізо сиплеться, як пісок. І я теж.|The iron is running like sand. And so am I.
Ти знав?|Did you know?
Дім|Home
Розлом|Rift
Фінал: картини|Ending: pictures
Фінал: асасін|Ending: assassin
Фінал: підсумки|Ending: results
Підсумки|Results
приклад|example
Звичайна|Normal
Час у дорозі|Time on the road
Рівень героя|Hero level
Убито ворогів|Enemies slain
Загибелей|Deaths
Здолано босів|Bosses beaten
Ухилень в останню мить|Last-moment dodges
Найсильніший удар|Strongest hit
год|h
— і +: частину дороги гра ще не рахувала|— and +: the game did not count part of the road yet
Легенда|Legend
Гроза богів|Bane of gods
Гордість табору|Pride of the camp
Міцна рука|Steady hand
Упертість|Stubborn
Дорога скінчилась|The road is over
Фінал: дім|Ending: home
Кінець|The end
Графіка|Graphics
Графіка: повна|Graphics: full
Графіка: легка|Graphics: light
Графіка: найлегша|Graphics: lightest
Повна графіка|Full graphics
Легка графіка|Light graphics
Найлегша графіка|Lightest graphics
Повна (обрано)|Full (chosen)
Легка (обрано)|Light (chosen)
Найлегша (обрано)|Lightest (chosen)
Лічильник FPS|FPS counter
Не більше 30 кадрів|Cap at 30 FPS
Усе світло, туман, тіні й детальна земля.|All the light, fog, shadows and detailed ground.
Без туману, снігу, диму й тіней натовпу, кольори простіші. Світло лишається.|No fog, snow, smoke or crowd shadows, simpler colours. The light stays.
Для дуже слабких комп’ютерів: проста земля, без світла й тіней, менше іскор. Вороги, удари й здобич ті самі.|For very weak computers: plain ground, no light or shadows, fewer sparks. Enemies, attacks and loot stay the same.
Гру малює відеокарта.|The graphics card draws the game.
Гру малює процесор, а не відеокарта.|The processor draws the game, not the graphics card.
Перевір у налаштуваннях браузера, чи ввімкнене апаратне прискорення.|Check in the browser settings that hardware acceleration is on.
Браузер вважає відеокарту заслабкою.|The browser finds the graphics card too weak.
Гра пригальмовує. Увімкнути найлегшу графіку?|The game is slow. Turn on the lightest graphics?
Увімкнути|Turn on
Змінити можна в меню: Графіка|You can change it in the menu: Graphics
Хмара не відповідає. Перевір інтернет або спробуй пізніше.|The cloud isn’t answering. Check your internet or try again later.
Нік або пароль не підходить|Wrong nickname or password
Нік або код не підходить|Wrong nickname or code
Забагато спроб. Зачекай 15 хвилин.|Too many attempts. Wait 15 minutes.
У хмарі скінчилося місце. Герої лишаються на цьому пристрої.|The cloud is full. Your heroes stay on this device.
У хмарі скінчилося місце|The cloud is full
Хмара не прийняла ці дані|The cloud didn’t accept this
Увійди в хмару ще раз|Sign in to the cloud again
У хмарі інший сейв. Обереш у головному меню.|The cloud has a different save. You can choose in the main menu.
Тут і в хмарі різні сейви|This device and the cloud have different saves
Хмара не відповідає, герої збережено тут|The cloud isn’t answering, heroes are saved here
Браузеру бракує місця|The browser is out of space
Браузеру бракує місця, тож нічого не змінено.|The browser is out of space, so nothing was changed.
Сейв у хмарі пошкоджено, герої збережено тут|The cloud save is damaged, heroes are saved here
Ще не в хмарі|Not in the cloud yet
У хмарі. |In the cloud. 
У хмарі|In the cloud
Звіряю сейв|Checking your save
Чи немає в хмарі новішого?|Is there a newer one in the cloud?
Грати без хмари|Play without the cloud
Який сейв лишити?|Which save do you keep?
Вирішу пізніше|Decide later
Герої на цьому пристрої й у хмарі різні. Другий сейв не зникне: гра відкладе його, і в акаунті його можна повернути.|The heroes on this device and in the cloud differ. The other save won’t be lost: the game sets it aside, and you can bring it back from your account.
На цьому пристрої|On this device
Лишити цей|Keep this one
Відкладені сейви|Saves set aside
Повернеш один із них, і теперішній сейв ляже на його місце.|Bring one back, and the current save takes its place.
Був у хмарі|Was in the cloud
Був на цьому пристрої|Was on this device
Пароль: щонайменше 6 знаків і не надто простий|Password: at least 6 characters and not too simple
Пошти гра не питає, тому забутий пароль листом не повернути. Для цього гра дасть код порятунку.|The game never asks for an e-mail, so it can’t mail you a forgotten password. It gives you a rescue code instead.
У хмару йдуть лише нікнейм, відбиток пароля й герої.|Only your nickname, a password fingerprint and your heroes go to the cloud.
Герої в хмару|Heroes to the cloud
Акаунт у хмарі|Cloud account
Пароль для хмари|Password for the cloud
Віднести в хмару|Take to the cloud
Віднести героїв у хмару|Take heroes to the cloud
Нікнейм: від 3 до 16 українських чи латинських літер, цифр, _ або -|Nickname: 3 to 16 Latin or Ukrainian letters, digits, _ or -
На цьому пристрої такий нікнейм уже є|This nickname is already on this device
На цьому пристрої такий нікнейм уже є. Зайди в нього.|This nickname is already on this device. Sign in to it.
На цьому пристрої є інший акаунт із таким ніком. Спершу зайди в нього.|This device has another account with this nickname. Sign in to that one first.
Я вже маю акаунт у хмарі|I already have a cloud account
Увійти з хмари|Sign in from the cloud
Увійти в хмару знову|Sign in to the cloud again
Той самий нікнейм і пароль, що на іншому пристрої.|The same nickname and password as on your other device.
Не пам’ятаю пароль|Forgot password
Код порятунку|Rescue code
Код діє один раз. Після нього гра дасть новий, а решта пристроїв вийде з акаунта.|The code works once. Then the game gives you a new one, and your other devices are signed out.
Поставити новий пароль|Set a new password
Код записано|I wrote it down
Запиши його на папері або сфотографуй. Якщо забудеш пароль, повернути акаунт зможе тільки цей код. Більше гра його не покаже.|Write it down on paper or take a photo. If you forget your password, only this code can bring the account back. The game won’t show it again.
Перепиши код рукою|Copy it by hand
Теперішній пароль|Current password
Теперішній пароль не підходить|Wrong current password
Решта пристроїв вийде з акаунта, доки не введеш там новий пароль.|Your other devices are signed out until you enter the new password there.
Новий код порятунку|New rescue code
Старий код одразу перестане діяти.|The old code stops working at once.
Отримати код|Get the code
Хмара|Cloud
Зберігаю героїв…|Saving your heroes…
Зачекай…|Wait…
З цього пристрою: герої лишаться в хмарі, і до них можна ввійти знову.|From this device: your heroes stay in the cloud, and you can sign in to them again.
Увага: останні зміни ще не в хмарі, вони зникнуть.|Warning: the latest changes aren’t in the cloud yet and will be lost.
З хмари: там не лишиться нічого, а герої на цьому пристрої залишаться.|From the cloud: nothing stays there, but the heroes on this device do.
Прибрати з цього пристрою|Remove from this device
Видалити з хмари назавжди|Delete from the cloud forever
Видалити з хмари|Delete from the cloud
Сейв, нікнейм і код порятунку зникнуть із хмари назавжди. Інші пристрої лишаться зі своїми копіями.|The save, nickname and rescue code disappear from the cloud forever. Other devices keep their own copies.
Видалити назавжди|Delete forever
Де житимуть герої?|Where will your heroes live?
Лише тут|Only here
Заходиш за нікнеймом і паролем із будь-якого пристрою, і герої вже там. Без інтернету гра теж працює.|Sign in with a nickname and password on any device, and your heroes are there. The game works offline too.
Усе лишається в цьому браузері. На інший пристрій герої переходять кодом.|Everything stays in this browser. Heroes move to another device with a code.
Обрати сейв|Choose a save
Герої на кожному пристрої|Your heroes on every device
Можна тримати героїв у хмарі: заходиш за нікнеймом і паролем деінде, і вони вже там. Якщо ні, усе лишиться в цьому браузері, як було.|You can keep your heroes in the cloud: sign in anywhere with a nickname and password, and they are there. If not, everything stays in this browser as before.
Лишити тут|Keep them here
 год | h 
 хв| min
Рівні інших умінь цього древа додають по 3% шкоди.|Levels of other skills in this tree add 3% damage each.
Поверни телефон боком|Turn your phone sideways
Торкнись тут і тягни, щоб іти|Touch here and drag to walk
Тягнути|Pull
Зірвати|Pick
Одягти|Equip
Зняти|Take off
Вийняти|Take out
Впізнати сувоєм (є|Identify with a scroll (have
Продати за|Sell for
До скрині|To the stash
До куба|To the cube
До сумки|To the bag
Випити|Drink
З’їсти|Eat
Притулити до серця|Press to your heart
Стиснути в кулаці|Clench in your fist
Повернути очко за|Return the point for
Повернути вузол|Return the node
Взяти|Take
Взяти, очок|Take, points
Купити за|Buy for
Викинути|Drop
Підняти рівень|Raise the level
Вивчити|Learn
На кнопку|Put on a button
Сильна|Strong
Лівий палець|Left finger
ходити: торкнись ліворуч і тягни|walk: touch on the left and drag
Велика кнопка|Big button
звичайний удар, утримуй|normal attack, hold it
Кнопки довкола|Buttons around it
вміння, які ти поставив|the skills you put there
Потягни кнопку|Drag a button
ударити в той бік, інакше гра сама бере найближчого|strike that way, otherwise the game takes the nearest enemy
Чобіт|Boot
перекат крізь ворогів, три поспіль|roll through enemies, three in a row
Фляги|Flasks
здоров’я й мана|life and mana
Дотик|Tap
підняти річ, заговорити, відчинити|pick up an item, talk, open
Мапа вгорі|Map at the top
велика мапа з телепортами|the big map with waypoints
Завдання вгорі|Quests at the top
журнал|journal
Safari не вміє розгортати гру на весь екран, але іконка вміє.|Safari cannot show the game full screen, but an icon can.
У меню сторінки торкнись «Поширити», далі «На Початковий екран», «Відкрити як вебпрограму» й «Додати».|In the page menu tap Share, then Add to Home Screen, Open as Web App and Add.
Потім відкривай гру тією іконкою. Герої там свої: щоб перенести їх, увійди в той самий акаунт у хмарі.|Then open the game from that icon. It keeps its own heroes: to bring yours over, sign in to the same cloud account.
Цей браузер не вміє розгортати гру.|This browser cannot show the game full screen.
Мертвий. А світ розлазиться на шматки. Увесь.|He is. And the world is peeling apart. All of it.
Відкривай. Додому, зараз же!|Open it. Home, right now!
Короля вбито. Тоді здавалося, що це перемога.|The king was slain. Back then it felt like victory.
Але від його тіла пішли тріщини. Крізь табір, крізь вогонь, з якого все почалося.|But cracks ran out from his body. Through the camp, through the fire where it all began.
Північ, ліс, пустеля. Уся дорога посипалася вниз.|The north, the forest, the desert. The whole road came crumbling down.
Короля вбито. Але світ уже не спасти.|The king is slain. But the world can no longer be saved.
Світу більше немає. І тих, хто тримав його до останнього, теж.|The world is no more. Nor are those who held on to it until the very end.
Подивитися кінець ще раз|Watch the ending again
Фінал: падіння|Ending: the fall
Ні. Тільки не зараз. Він тріскає!|No. Not now. It is cracking!
Портал! Хоч кудись!|A portal! To anywhere!
Нікуди ж... Пробую!|There is nowhere... I am trying!
Ще трохи!|Almost there!
Не встигли.|Too late.
Я міг би злетіти. Та вже нікуди.|I could fly away. But there is nowhere left to go.
Тепер справді тихо.|Now it is truly quiet.
Фінал: безодня|Ending: abyss
Фінал: острів|Ending: island
Останній острів|The last island
Стати на печать (G)|Step on the seal (G)
Поставити бар’єр (G)|Raise the barrier (G)
Дім! Де всі?|Home! Where is everyone?
За вогнище! Біжи! Мені треба кілька вдихів!|Past the campfire! Run! I need a few breaths!
Зараз! Воно падає!|Now! It is falling!
Тут ти давав мені завдання.|This is where you gave me my tasks.
П’ять тисяч років я чекав тут. Тепер і чекати нема де.|I waited here for five thousand years. Now there is no place left to wait.
Печаті вистачить на один стрибок.|The seal has one jump left in it.
Стань на печать. Її вистачить на один стрибок.|Stand on the seal. It has one jump left in it.
Там є острів. Останній.|There is an island. The last one.
Сєво? Ти як тут?|Sieva? How did you get here?
Потім! Воно йде сюди. Каміння, швидко!|Later! It is coming here. The stones, quick!
Капітане... я тримав ворота.|Captain... I held the gate.
Ти повертаєшся... Я ж казав, що ти повернешся.|You came back... I told them you would.
Не чіпай мене. Розсиплюся.|Do not touch me. I will fall apart.
Тримає.|It holds.
Що там, за ним?|What is out there, behind it?
Нічого. Ні лісу, ні пустелі, ні півночі.|Nothing. No forest, no desert, no north.
І таверни.|No tavern either.
Ми ж перемогли. Він мертвий.|But we won. He is dead.
Він був порожнечею. І кришкою над нею теж. Ми витягли корок.|He was the void. And the lid over it, too. We pulled the cork.
Куди тепер?|Where to now?
Нікуди. П’ять тисяч років я завжди знав, де двері. Дверей більше немає.|Nowhere. For five thousand years I always knew where the door was. There are no more doors.
Отже, це кінець.|So this is the end.
Так. Це кінець.|Yes. This is the end.
Я не пив п’ять тисяч років.|I have not had a drink in five thousand years.
Лишаймося.|Let us stay.
Лишитися|Stay
За тих, хто був.|To those who were.
Біжи до духа|Run to the spirit
Стань на печать|Step on the seal
Постав бар’єр|Raise the barrier
Тримаю!|Holding!
Другий мій!|The second one is mine!
Бар’єр|Barrier
Печать|Seal
Вогнище|Campfire
Порталам більше нікуди вести|Portals have nowhere left to lead
Версії гри|Game versions
Оновити гру|Update the game
Оновлюю гру|Updating the game
Спробувати ще раз|Try again
Зачекай трохи, гра відкриється знову.|Wait a moment, the game will open again.
Нова версія не завантажилася. Перевір інтернет. Герой і ця версія нікуди не поділися.|The new version did not load. Check your internet. Your hero and this version are still here.
Браузер не дає зберегти героя, тому гра не оновлюється, щоб нічого не загубити.|The browser will not save your hero, so the game is not updating, to lose nothing.
Приціл: авто|Aim: auto
Приціл: квадратик|Aim: square
Приціл|Aim
Чутливість|Sensitivity
Менша чутливість|Lower sensitivity
Більша чутливість|Higher sensitivity
натисни кнопку, і гра вдарить найближчого ворога. Потягни її, і вдарить у той бік|press a button and the game strikes the nearest enemy. Drag it to strike that way
Натисни кнопку, і гра вдарить найближчого ворога. Потягни її, і вдарить у той бік.|Press a button and the game strikes the nearest enemy. Drag it to strike that way.
просто натисни, і герой вдарить найближчого ворога. Потягни кнопку, і удар полетить рівно у квадратик. Квадратик стоїть там, де ти його лишив|just press and the hero strikes the nearest enemy. Drag the button and the strike flies right into the square. The square stays where you left it
Просто натисни, і герой вдарить найближчого ворога. Потягни кнопку, і удар полетить рівно у квадратик. Квадратик стоїть там, де ти його лишив.|Just press and the hero strikes the nearest enemy. Drag the button and the strike flies right into the square. The square stays where you left it.
Кнопка з самоцвітом|The gem button
сила персня: бий ворогів, доки не засвітиться, і тисни|the power of the ring: strike enemies until it glows, then press
Сила персня|Power of the ring
Торкнись самоцвіту, коли він світиться. Силу дають удари по ворогах.|Tap the gem when it glows. Striking enemies charges it.
незвичайна|uncommon
легендарна|legendary
легендарна, з набору|legendary, from a set
Нова легендарна зброя|New legendary weapon
Останнє слово|The Last Word
Нічна варта|Night Watch
Голос із колодязя|Voice from the Well
Десять свідків|Ten Witnesses
Утікач із шибениці|Runaway from the Gallows
Тугий зашморг|Tight Noose
Шкура останнього вовка|Hide of the Last Wolf
Спрага|Thirst
Жало|Sting
Клятва|Oath
Слід|Trace
Шепіт|Whisper
Гнів|Wrath
Спокута|Penance
Вирок|Verdict
Тягар|Burden
сивого ворона|of the Grey Raven
гіркого полину|of Bitter Wormwood
порожнього трону|of the Empty Throne
вовчої зими|of the Wolf Winter
глухої води|of Still Water
старого боргу|of an Old Debt
сорока ночей|of Forty Nights
забутих імен|of Forgotten Names
чорного хліба|of Black Bread
останнього дзвону|of the Last Bell
німої дзвіниці|of the Silent Belfry
сліпого поводиря|of the Blind Guide
Синій камінь творення|Blue Stone of Making
Золотий камінь творення|Golden Stone of Making
Вогняний камінь творення|Fiery Stone of Making
Цей камінь лише для зброї, обладунків і прикрас|This stone works only on weapons, armour and jewellery
Рунне слово вже тримає цю річ|A rune word already holds this item
Ця річ уже легендарна|This item is already legendary
Цей камінь піднімає лише звичайну річ|This stone raises only a common item
Цей камінь піднімає лише незвичайну річ|This stone raises only an uncommon item
Цей камінь піднімає лише рідкісну річ|This stone raises only a rare item
Немає речі, яку підняв би цей камінь|You have no item this stone could raise
Яку річ підняти? Усе, що в ній є, залишиться.|Which item to raise? It keeps everything it has.
одягнено|worn
Річ стала незвичайною|The item became uncommon
Річ стала рідкісною|The item became rare
Річ стала легендарною|The item became legendary
Робить звичайну річ|Turns a common item
Робить незвичайну річ|Turns an uncommon item
Робить рідкісну річ|Turns a rare item
незвичайною|uncommon
рідкісною|rare
легендарною|legendary
Усе, що в речі є, залишиться|The item keeps everything it has
Права кнопка: підняти річ|Right-click: raise an item
Підняти річ|Raise an item
Рідкісна знахідка|A rare find
Легендарна річ|A legendary item
Робить рідкісну річ легендарною|Turns a rare item legendary
3 сині камені творення = золотий|3 blue stones of making = a golden one
4 золоті камені творення = вогняний|4 golden stones of making = a fiery one
3 персні = амулет найнижчого з їхніх рівнів|3 rings = an amulet of the lowest of their levels
3 амулети = перстень найнижчого з їхніх рівнів|3 amulets = a ring of the lowest of their levels
3 незвичайні речі = нова незвичайна, зрідка рідкісна|3 uncommon items = a new uncommon one, seldom a rare one
порожній|empty
готовий|ready
Особливі|Special
Особливе вміння|Special skill
Гак на ланцюзі|Chain Hook
Живий снаряд|Living Missile
Відскок|Spring Back
Порохові стріли|Powder Arrows
Призма|Prism
Ловчі чари|Snaring Spell
Крок у мерця|Corpse Step
Служи мені|Serve Me
Відсіч|Riposte
Дзвін віри|Bell of Faith
Чотири пори|Four Seasons
Хижа квітка|Devouring Bloom
Обмін місцями|Trading Places
Крадіжка|Theft
Стіна щита|Shield Wall
Двобій|Duel
Перезарядка|Cooldown
Твоя прибавка|Your gain
Шкода в двобої|Damage in the duel
На 5 рівні|At level 5
На 10 рівні|At level 10
Кожні два очки в будь-яких інших уміннях додають 3% шкоди.|Every two points in any other skills add 3% damage.
Гак нікого не дістає|The hook reaches no one
Підійди до ворога впритул|Get close to an enemy first
Нема з ким помінятися|No one to trade places with
Тут немає місця|There is no room here
Нема кого викликати|No one to challenge
Нові вміння у древі! Тобі дано 2 очки вмінь.|New skills in the tree! You are given 2 skill points.
Літо|Summer
Осінь|Autumn
Зима|Winter
Ланцюг із гаком витягує до тебе найдальшого ворога на лінії й глушить його. До боса підтягує тебе самого.|A hook on a chain drags the farthest enemy on the line to you and stuns it. Against a boss it pulls you in instead.
Гак чіпляє двох ворогів.|The hook catches two enemies.
Витягнутий ворог чотири секунди отримує на 20% більше шкоди.|The dragged enemy takes 20% more damage for four seconds.
Хапаєш ворога поруч і кидаєш ним в інших. Ватажка чи боса б’єш лобом.|You grab a nearby enemy and throw it at the others. A champion or a boss gets a headbutt.
Кинутий ворог відскакує ще в одного.|The thrown enemy bounces into one more.
Якщо кинутий гине, він вибухає.|If the thrown enemy dies, it explodes.
Відстрибуєш назад, а на землі лишаються шипи: ранять і сповільнюють тих, хто женеться.|You leap back and leave spikes on the ground that wound and slow anyone who gives chase.
У стрибку випускаєш три стріли.|You loose three arrows as you leap.
Шипи лишаються у двох місцях.|The spikes are left in two places.
Сім секунд твої стріли застрягають у ворогах, до п’яти в кожному. Натисни ще раз, і всі вибухнуть.|For seven seconds your arrows stick in enemies, up to five in each. Press again and they all explode.
У кожному ворогу до семи стріл.|Up to seven arrows in each enemy.
Хто загинув від вибуху, той перекидає його на сусідів.|Whoever dies in the blast passes it on to those nearby.
Ставиш кристал. Кожне твоє бойове закляття він повторює двома променями тієї ж стихії.|You set down a crystal. It repeats every combat spell you cast with two rays of the same element.
Променів стає три.|There are three rays.
Наприкінці кристал розлітається скалками.|In the end the crystal bursts into shards.
Дві секунди чужі снаряди довкола тебе застигають, а тоді летять назад у ворогів разом із трьома твоїми.|For two seconds enemy projectiles around you freeze, then fly back at the enemies together with three of your own.
Чари тримаються на секунду довше.|The spell holds a second longer.
Кожен спійманий снаряд дає трохи щита.|Every caught projectile gives a little shield.
Перетікаєш у тіло вбитого ворога, а твій прах на старому місці вибухає отрутою.|You flow into the body of a slain enemy, and the husk you leave behind bursts with poison.
Нове тіло додає 6% здоров’я.|The new body restores 6% of life.
Трупи довкола тебе теж вибухають.|Corpses around you explode too.
Найсильніший убитий ворог поруч встає у своїй подобі й б’ється за тебе. Босів не підняти.|The strongest slain enemy nearby rises in its own shape and fights for you. Bosses cannot be raised.
Слуга лишається на десять секунд довше.|The servant stays ten seconds longer.
Служать двоє.|Two serve you.
На пів секунди піднімаєш щит. Удар, що припав на цю мить, не ранить і повертається ворогу.|You raise your shield for half a second. A blow that lands in that moment does not wound you and returns to the enemy.
Відбитий удар дістає й сусідів.|The returned blow also reaches those nearby.
Вдала відсіч дає щит на три секунди.|A successful riposte gives a shield for three seconds.
Ставиш на землю дзвін. Кожен твій удар поруч пускає від нього хвилю світла, а кожна четверта валить ворогів.|You set a bell on the ground. Every strike of yours nearby sends a wave of light from it, and every fourth knocks enemies down.
Дзвін стоїть на три секунди довше.|The bell stands three seconds longer.
Кожна хвиля трохи лікує тебе.|Every wave heals you a little.
По черзі: весна лікує, літо палить, осінь відкидає, зима морозить. Значок показує, що буде далі.|In turn: spring heals, summer burns, autumn hurls away, winter freezes. The icon shows what comes next.
Кожна пора діє довкола ще дві секунди.|Every season lasts around you for two more seconds.
Після зими наступне коло на третину сильніше.|After winter the next round is a third stronger.
Садиш квітку, що кусає ворогів. Кожна смерть поруч її живить, і вона росте до трьох разів.|You plant a flower that bites enemies. Every death nearby feeds it, and it grows up to three times.
Ковтає цілком звичайного ворога, у якого лишилося мало здоров’я.|It swallows whole a common enemy that has little life left.
Коли в’яне, лишає плід, що лікує.|When it withers, it leaves a fruit that heals.
Міняєшся місцями з ворогом і глушиш його, а твій наступний удар критичний. Босу стаєш за спину.|You trade places with an enemy and stun it, and your next strike is critical. With a boss you appear behind its back.
На старому місці спрацьовують приховані леза.|Hidden blades spring up where you stood.
Дві секунди можна помінятися ще раз задарма.|For two seconds you can trade places once more for free.
Крадеш силу ворога поруч: він б’є слабше, а ти від стрільця береш швидкість, від бійця шкоду, від ватажка й боса обидві.|You steal the strength of a nearby enemy: it hits weaker, and you take speed from a shooter, damage from a fighter, and both from a champion or a boss.
Разом із силою забираєш ману.|You take mana along with the strength.
Крадеш одразу у двох.|You steal from two at once.
Ідеш за щитом і зсуваєш ворогів перед собою. Спереду тебе майже не ранять, а притиснутим до стіни боляче.|You walk behind your shield and push enemies before you. From the front you are barely hurt, and those pinned to a wall suffer.
Наприкінці щит відкидає всіх перед тобою.|In the end the shield hurls away everyone in front of you.
Снаряди відлітають від щита назад.|Projectiles fly back from the shield.
Викликаєш найсильнішого ворога: ви б’єте одне одного дужче, а решта ранить тебе слабше. Перемога лікує.|You challenge the strongest enemy: you both hit each other harder, and the rest wound you less. Victory heals.
Після перемоги можна одразу викликати наступного.|After a victory you can challenge the next one at once.
У двобої твої удари частіше критичні.|In the duel your strikes are critical more often.
Комплект|Set
Увесь комплект героя|The hero’s whole set
частина комплекту|part of a set
Частина комплекту|Part of a set
Перекувати|Reforge
Частину перековано|Part reforged
у сумці|in the bag
у скрині|in the stash
у кубі|in the cube
ще не знайдено|not found yet
діє|active
2 речі|2 pieces
3 речі|3 pieces
4 речі|4 pieces
2 речі:|2 pieces:
3 речі:|3 pieces:
4 речі:|4 pieces:
А частину комплекту перековує під твій рівень|And it reforges a part of a set to your level
Ця частина комплекту вже відповідає твоєму рівню|This part of the set already matches your level
Частину комплекту перековує лише золотий камінь|Only a golden stone can reforge a part of a set
Золотий камінь творення перековує частину під твій рівень.|A golden stone of making reforges a part to your level.
Частини зрідка лишають боси, починаючи з третього акту. У Кошмарі частіше, у Пеклі найчастіше.|Bosses seldom leave the parts, from the third act on. More often in Nightmare, most often in Hell.
Кривавий карб|The Blood Tally
Кожух боржника|The Debtor’s Sheepskin
Руки лихваря|The Usurer’s Hands
Пояс із карбами|The Notched Belt
Чоботи, що прийшли самі|Boots That Came Alone
На споді хтось рахував зими. Останню не дорахував.|On the lining someone counted winters. The last one was never finished.
Беруть охоче, віддають лише кулаком.|They take gladly and give back only with a fist.
Кожен карб чийсь борг. Вільного місця майже не лишилося.|Every notch is somebody’s debt. There is hardly any room left.
Уранці стояли біля порога. Власника так і не знайшли.|They stood at the door one morning. The owner was never found.
Половина кожної рани стає боргом і витікає поволі. Бий ворогів, і борг зникне, а прощений борг ударить усіх довкола.|Half of every wound becomes a debt and drains slowly. Strike enemies and the debt fades, and the debt forgiven hits everyone around you.
Журавлиний ключ|The Crane Skein
Сагайдак повернень|The Quiver of Returns
Пальці тятиви|Bowstring Fingers
Болотні ходаки|Marsh Walkers
Журавлине горло|The Crane’s Throat
Скільки не вистріляй, до ранку знову повний.|However many you shoot, by morning it is full again.
Пам’ятають кожен постріл, навіть той, що мимо.|They remember every shot, even the ones that missed.
Сліди від них затягує за мить.|Their tracks close over in a moment.
Журавлі восени летять геть. Ці щоразу вертаються.|Cranes fly away in autumn. These come back every time.
Твої стріли лишаються лежати на землі, до десяти. Перекат кличе їх назад, і вони летять до тебе крізь ворогів.|Your arrows stay on the ground, up to ten. A roll calls them back, and they fly to you through your enemies.
Три негоди|Three Foul Weathers
Куля трьох негод|The Orb of Three Weathers
Мантія негоди|The Mantle of Foul Weather
Перстень без пальця|The Ring Without a Finger
Крапля, що не впала|The Drop That Never Fell
Усередині завжди погано, зате щоразу по-різному.|It is always foul inside, but never the same way twice.
Сохне лише тоді, коли надворі дощ.|It dries only when it rains outside.
Знайшли на снігу. Сліди вели тільки туди.|Found on the snow. The tracks led only one way.
Висить уже сорок років. Під нею ніхто не стоїть.|It has hung for forty years. Nobody stands under it.
Три різні бойові закляття поспіль, і на ворогів падають вогонь, лід і блискавка. Частина мани вертається.|Three different attack spells in a row, and fire, ice and lightning fall on your enemies. Some of the mana returns.
Поминальний стіл|The Wake Table
Той, хто сидів скраю|The One Who Sat at the End
Ряса господаря столу|The Host’s Cassock
Рушник із труни|The Cloth from the Coffin
Перстень на двох|A Ring for Two
Прийшов останнім, пішов першим. Свічку забрав із собою.|He came last and left first. He took the candle with him.
Господар годує всіх. Сам не їв ні разу.|The host feeds everyone. He himself has never eaten.
Вишитий на весілля. До весілля не дожили обоє.|Embroidered for a wedding. Neither of the two lived to see it.
Другий, хто його носить, під землею.|The other one who wears it is under the ground.
Кожен живий слуга бере на себе десяту частину твоєї рани, разом до половини. Полеглий розлітається кістками, а його дух б’ється ще шість секунд.|Every living servant takes a tenth of your wound, up to half in all. A fallen servant bursts into bones, and its spirit fights for you for six more seconds.
Дві присяги|Two Oaths
Панцир першої присяги|The Plate of the First Oath
Щит другої присяги|The Shield of the Second Oath
Складені долоні|Folded Palms
Язик старого дзвону|The Tongue of the Old Bell
Перша присяга була людям.|The first oath was to people.
Другу він дав тому, про кого не розповідав.|The second he gave to someone he never spoke of.
Двом панам не служать. Він служив, і обидва ним пишалися.|No one serves two masters. He did, and both were proud of him.
Дзвін переплавили, а язик сховали. Він досі гуде перед бідою.|The bell was melted down, the tongue was hidden. It still hums before trouble comes.
Горять одразу дві аури, друга слабша. Увімкни одну, а потім ще одну.|Two auras burn at once, the second one weaker. Turn on one, then another.
Скинута шкура|The Shed Skin
Третя шкура|The Third Skin
Кігті навиворіт|Claws Inside Out
Слід, що йде назад|The Track That Leads Back
Молочний зуб|The Milk Tooth
Першу дала мати, другу ліс. Про третю він мовчав.|The first came from his mother, the second from the forest. Of the third he said nothing.
Дряпають того, хто носить. Решту теж.|They scratch the one who wears them. Everyone else too.
Мисливці дійшли по ньому до власного дому.|Hunters followed it to their own home.
Вовчий чи дитячий, уже не розібрати.|A wolf’s or a child’s, there is no telling now.
Зміни подобу, і стара шкура лишиться битися поруч дев’ять секунд.|Change your shape, and the old skin stays to fight beside you for nine seconds.
Сьомий стібок|The Seventh Stitch
Котушка без кінця|The Endless Spool
Наперстки швачки|The Seamstress’s Thimbles
Тихі підошви|Quiet Soles
Вушко голки|The Eye of the Needle
Нитка веде кудись униз. Тягнути не радять.|The thread leads somewhere down. Pulling it is not advised.
Вона шила савани. Замовлень ніколи не бракувало.|She sewed shrouds. There was never a lack of orders.
Скрипнули лише раз. Почути було вже нікому.|They creaked only once. No one was left to hear it.
Крізь нього видно того, хто стоїть за спиною.|Through it you can see who stands behind you.
Кожен твій удар лишає на ворогові стібок, до семи. Пройди крізь нього перекатом, ривком чи тінню, і нитка вирве всі разом: ворог удруге дістане чверть твоїх ударів.|Every blow of yours leaves a stitch on the enemy, up to seven. Pass through it with a roll, a dash or a shadow step, and the thread rips them all out: the enemy takes a quarter of your blows again.
Межа вістря|The Spearpoint Border
Щит межі|The Border Shield
Нагрудник з однією діркою|The Breastplate with One Hole
Пояс прикордонниці|The Border Guard’s Belt
Чоботи, що не відступали|Boots That Never Stepped Back
Далі цього щита ще ніхто не проходив.|No one has ever passed beyond this shield.
Діра спереду. Ззаду цілий.|The hole is in front. The back is whole.
На пряжці стерта назва країни, якої вже немає.|On the buckle is the worn name of a country that is gone.
Підошви стерті лише з носка.|The soles are worn only at the toes.
Удар самим вістрям, на всю довжину списа або здалеку, дужчий до третини. Ворога, що підійшов упритул, щит відкидає сам.|A blow with the very point, at full reach or from afar, is up to a third stronger. The shield hurls away an enemy that comes too close.`;
const LMAP=new Map(ENT.split('\n').map(l=>{const i=l.indexOf('|');return[l.slice(0,i),l.slice(i+1)]})),LLOW=new Map([...LMAP].map(([k,v])=>[k.toLowerCase(),v]));
const CYR=/[А-Яа-яҐґЄєІіЇї]/,LRX=new RegExp('(?<![\\p{L}’])(?:'+[...LLOW.keys()].sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&')).join('|')+')(?![\\p{L}’])','giu');
let LANG='uk';try{LANG=JSON.parse(localStorage.getItem('bg_lang'))||'uk'}catch(e){}
const LC=new Map();
function tr(s){if(LANG=='uk'||!s||!CYR.test(s))return s;let r=LC.get(s);if(r==null){r=s.replace(LRX,m=>{const v=LMAP.get(m)??LLOW.get(m.toLowerCase()),c=m[0];return c==c.toUpperCase()?v[0].toUpperCase()+v.slice(1):c!=c.toUpperCase()&&!LMAP.has(m)?v[0].toLowerCase()+v.slice(1):v});if(LC.size>4000)LC.clear();LC.set(s,r)}return r}
// вузли сторінки перекладаються самі, оригінал зберігається для перемикання назад
const LO=new WeakMap();
function lNode(n){if(n.nodeType==3){if(n.parentNode&&/^(SCRIPT|STYLE|PLAINTEXT)$/.test(n.parentNode.nodeName))return;const o=LO.get(n);if(o&&n.data===o.t&&o.l==LANG)return;const b=o&&n.data===o.t?o.b:n.data;if(!CYR.test(b))return;const t=tr(b);LO.set(n,{b,t,l:LANG});if(n.data!==t)n.data=t}else if(n.nodeType==1){if(n.tagName=='SCRIPT'||n.tagName=='STYLE')return;for(const a of['aria-label','title'])if(n.hasAttribute(a)){const k='l'+a[0],v=n.getAttribute(a),b=n[k]&&n[k].t==v?n[k].b:v,t=tr(b);n[k]={b,t};if(t!=v)n.setAttribute(a,t)}for(const c of n.childNodes)lNode(c)}}
new MutationObserver(l=>{for(const m of l){if(m.type=='childList')m.addedNodes.forEach(lNode);else lNode(m.target)}}).observe(document.body,{childList:true,subtree:true,characterData:true});
function setLang(l){LANG=l;LC.clear();document.documentElement.lang=l;try{localStorage.setItem('bg_lang',JSON.stringify(l))}catch(e){}lNode(document.body);if(typeof langUI=='function')langUI()}
if(LANG!='uk')setLang(LANG);
