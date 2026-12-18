import type { Site } from './types';

const PC_REPO = 'https://github.com/Karimov-Akbar/sa-coop';
const ANDROID_REPO = 'https://github.com/Karimov-Akbar/sa-coop-android';

export const site: Site = {
  version: '1.0',
  siteUrl: 'https://karimov-akbar.github.io/sa-coop-landing/',

  meta: {
    title: 'SA:COOP',
    description: {
      ru: 'Мод для GTA San Andreas на ПК и Android: сюжет вдвоём, втроём или вчетвером по сети. Телефоны и компьютеры играют вместе.',
      en: 'A GTA San Andreas mod for PC and Android: go through the story with two, three or four players over the network. Phones and computers play together.',
    },
    ogImage: 'assets/img/og.jpg',
  },

  images: {
    logo: 'assets/img/logo.webp',
    logoAndroid: 'assets/img/logo-android.webp',
    menuArt: 'assets/img/bg/back8.webp',
    splashArt: [2, 3, 4, 6, 7].map((n) => `assets/img/bg/back${n}.webp`),
    icons: 'assets/img/icons/',
    gallery: 'assets/img/gallery/',
  },

  ui: {
    mainMenu: { ru: 'Главное меню', en: 'Main Menu' },
    back: { ru: 'Назад', en: 'Back' },
    showMore: { ru: 'Показать больше', en: 'Show more' },
    showLess: { ru: 'Свернуть', en: 'Show less' },
    close: { ru: 'Закрыть', en: 'Close' },
    prev: { ru: 'Предыдущая', en: 'Previous' },
    next: { ru: 'Следующая', en: 'Next' },
    opensNewTab: { ru: 'откроется в новой вкладке', en: 'opens in a new tab' },
    helpSelect: { ru: 'ЛКМ / ENTER - ВЫБОР', en: 'CLICK LMB / RETURN - SELECT' },
    helpBack: { ru: 'ЛКМ / ENTER - НАЗАД', en: 'CLICK LMB / RETURN - BACK' },
    helpChange: { ru: 'ВЛЕВО / ВПРАВО - ИЗМЕНИТЬ', en: 'LEFT / RIGHT - ADJUST' },
  },

  menu: [
    { id: 'download', label: { ru: 'Начать игру', en: 'Start game' } },
    { id: 'briefing', label: { ru: 'Брифинг', en: 'Briefing' } },
    { id: 'stats', label: { ru: 'Статистика', en: 'Stats' } },
    { id: 'gallery', label: { ru: 'Галерея', en: 'Gallery' } },
    { id: 'install', label: { ru: 'Установка', en: 'Installation' } },
    { id: 'faq', label: { ru: 'Вопросы', en: 'Questions' } },
    { id: 'community', label: { ru: 'Сообщество', en: 'Community' } },
    { id: 'changelog', label: { ru: 'Обновления', en: 'Updates' } },
    { id: 'settings', label: { ru: 'Настройки', en: 'Options' } },
  ],

  splash: {
    loading: { ru: 'Загрузка', en: 'Loading' },
    pressKey: { ru: 'Нажмите любую клавишу', en: 'Press any key' },
    tapScreen: { ru: 'Коснитесь экрана', en: 'Tap the screen' },
    tip: { ru: 'Совет', en: 'Tip' },
    tips: [
      { ru: 'Клавиша F9 открывает окно SA:COOP. Там создают игру и подключаются по коду.', en: 'F9 opens the SA:COOP window. That is where you host a game or join one with a code.' },
      { ru: 'Клавиша U открывает 234 анимации. 16 из них для двоих.', en: 'U opens 234 animations, 16 of them for two.' },
      { ru: 'Клавиша F4 открывает окно скинов. Надетый скин видят все игроки.', en: 'F4 opens the skins window. All players see the skin you wear.' },
      { ru: 'Клавиша G сажает пассажиром в ближайшую машину.', en: 'G gets you into the nearest car as a passenger.' },
      { ru: 'Катсцену пропускают только все вместе: один жмёт Enter, остальные соглашаются тем же Enter.', en: 'A cutscene is skipped only by everyone: one presses Enter, the others agree with Enter.' },
      { ru: 'Нажмите Y в первые 20 секунд подработки, и другим игрокам придёт приглашение.', en: 'Press Y within a side job’s first 20 seconds, and the other players get an invitation.' },
      { ru: 'Hamachi и Radmin не нужны. Сервер сам открывает порт или пробивает NAT.', en: 'You need no Hamachi or Radmin. The server opens its port or punches through NAT.' },
      { ru: 'Профиль напарника хранится у хоста под его ником. С другим ником всё начнётся заново.', en: 'The host keeps the partner’s profile under their nickname. With another nickname everything starts over.' },
      { ru: 'Обновиться нужно всем игрокам: разные версии мода друг к другу не подключаются.', en: 'All players need to update: different versions of the mod do not connect.' },
      { ru: 'Клавиша B включает голос, пока зажата. Чем дальше напарник, тем тише его слышно.', en: 'B turns on your voice while held. The farther the partner, the quieter they sound.' },
    ],
  },

  briefing: {
    title: { ru: 'Брифинг', en: 'Briefing' },
    art: 'assets/img/bg/back2.webp',
    mission: { ru: 'Задание: пройти сюжет вместе', en: 'Objective: go through the story together' },
    paragraphs: [
      {
        ru: 'С модом SA:COOP сюжет GTA San Andreas можно пройти вдвоём, втроём или вчетвером по сети.',
        en: 'SA:COOP is a mod for GTA San Andreas that lets two, three or four players go through the story together over the network.',
      },
      {
        ru: 'Один игрок становится хостом: игра идёт по его сохранению, и миссии запускает он. Остальные подключаются к нему и играют в том же мире своими персонажами, со своими деньгами, навыками и внешностью.',
        en: 'One player is the host: the game runs on their save, and they start the missions. The others connect to them and play in the same world as characters of their own, with their own money, skills and look.',
      },
      {
        ru: 'Для телефонов есть SA:COOP для Android, тот же мод для GTA San Andreas на Android. Телефоны и компьютеры играют вместе, а хостом может быть и телефон, и ПК.',
        en: 'For phones there is SA:COOP for Android, the same mod for GTA San Andreas on Android. Phones and computers play together, and the host can be a phone or a PC.',
      },
    ],
    facts: [
      { label: { ru: 'Игроков', en: 'Players' }, value: '2-4' },
      { label: { ru: 'ПК', en: 'PC' }, value: 'GTA San Andreas 1.0 US' },
      { label: { ru: 'Телефон', en: 'Phone' }, value: { ru: 'Android 9 и новее, arm64', en: 'Android 9 or newer, arm64' } },
      { label: { ru: 'Связь', en: 'Network' }, value: { ru: 'код приглашения, без Hamachi', en: 'an invite code, no Hamachi' } },
      { label: { ru: 'Языки', en: 'Languages' }, value: { ru: 'русский и английский', en: 'Russian and English' } },
      { label: { ru: 'Лицензия', en: 'License' }, value: 'MIT' },
    ],
  },

  stats: {
    title: { ru: 'Статистика', en: 'Stats' },
    art: 'assets/img/bg/back4.webp',
    items: [
      {
        icon: 'cj',
        title: { ru: 'Сюжет вместе', en: 'The story together' },
        text: {
          ru: 'Миссию запускает хост, а начинается она, когда в маркер встали все. Напарники видят те же тексты, метки и таймеры, получают оружие миссии и награду.',
          en: 'The host starts a mission, and it begins once everyone stands in the marker. The partners see the same texts, blips and timers and get the mission’s weapons and reward.',
        },
        stat: { label: { ru: 'Игроков', en: 'Players' }, value: '2-4' },
      },
      {
        icon: 'bigsmoke',
        title: { ru: 'Катсцены', en: 'Cutscenes' },
        text: {
          ru: 'Катсцены идут у всех одновременно, и напарник ходит рядом с CJ. Пропустить сцену можно только всем вместе.',
          en: 'Cutscenes play for everyone at the same time, and the partner walks beside CJ. A cutscene is skipped only by everyone together.',
        },
        stat: { label: { ru: 'Катсцен с напарником', en: 'Cutscenes with the partner' }, value: '130' },
      },
      {
        icon: 'gangg',
        title: { ru: 'Общий мир', en: 'A shared world' },
        text: {
          ru: 'У всех одни прохожие, машины и полиция, одно время суток и погода. Сбитые фонари, огонь и территории банд выглядят у всех одинаково.',
          en: 'Everyone has the same pedestrians, cars and police, the same time of day and weather. Knocked-down lamp posts, fire and gang territories look the same for all.',
        },
        stat: { label: { ru: 'Время и погода', en: 'Time and weather' }, value: { ru: 'общие', en: 'shared' } },
      },
      {
        icon: 'impound',
        title: { ru: 'Машины', en: 'Cars' },
        text: {
          ru: 'Каждый водит сам или едет пассажиром и стреляет из окна. Радио в машине у всех одно, а клавиша G сажает на борт самолёта, вертолёта или лодки без свободных мест.',
          en: 'Each player drives or rides as a passenger and shoots from the window. Everyone in a car hears one radio, and the G key takes you aboard a plane, helicopter or boat with no seat left.',
        },
        stat: { label: { ru: 'На борт без мест', en: 'Aboard without seats' }, value: 'G' },
      },
      {
        icon: 'gym',
        title: { ru: 'Своя прокачка', en: 'Your own progress' },
        text: {
          ru: 'Еда, спортзал, навыки оружия, одежда, тату и деньги у каждого свои. Друг приходит в мир хоста своим CJ, и хост сохраняет его прогресс вместе со своим.',
          en: 'Food, the gym, weapon skills, clothes, tattoos and money are separate for each player. A friend comes into the host’s world as their own CJ, and the host’s save keeps the friend’s progress too.',
        },
        stat: { label: { ru: 'Деньги и навыки', en: 'Money and skills' }, value: { ru: 'свои', en: 'your own' } },
      },
      {
        icon: 'ammugun',
        title: { ru: 'Урон по напарнику', en: 'Friendly fire' },
        text: {
          ru: 'Хост включает его галочкой в окне F9. С галочкой «Общая жизнь» гибель любого игрока проваливает миссию.',
          en: 'The host turns it on with a box in the F9 window. With the Shared life box any player’s death fails the mission.',
        },
        stat: { label: { ru: 'Галочка в окне', en: 'A box in the window' }, value: 'F9' },
      },
      {
        icon: 'datedisco',
        title: { ru: 'Анимации', en: 'Animations' },
        text: {
          ru: 'Клавиша U открывает эмоции, позы, действия и танцы. Среди них 16 анимаций вдвоём и 72 из паков других авторов.',
          en: 'The U key opens emotions, poses, actions and dances. Among them are 16 animations for two and 72 from other authors’ packs.',
        },
        stat: { label: { ru: 'Анимаций', en: 'Animations' }, value: '234' },
      },
      {
        icon: 'tshirt',
        title: { ru: 'Скины', en: 'Skins' },
        text: {
          ru: 'Клавиша F4 открывает людей игры, паки других авторов и ваши свои скины. Надетый скин видят все, а в катсценах у героя в скине свой голос.',
          en: 'The F4 key opens the game’s people, other authors’ packs and your own skins. Everyone sees the skin you wear, and in cutscenes a hero in a skin has a voice of their own.',
        },
        stat: { label: { ru: 'Скинов в паках', en: 'Skins in packs' }, value: '266' },
      },
      {
        icon: 'truck',
        title: { ru: 'Подработки вместе', en: 'Side jobs together' },
        text: {
          ru: 'Такси, скорую, пожарных, курьера, гонки и тир можно пройти вместе. В первые 20 секунд нажмите Y, и другим придёт приглашение.',
          en: 'Taxi, paramedic, firefighter and courier jobs, races and the shooting range can be played together. Press Y within the first 20 seconds, and the others get an invitation.',
        },
        stat: { label: { ru: 'Время на приглашение', en: 'Time to invite' }, value: { ru: '20 с', en: '20 s' } },
      },
      {
        icon: 'race',
        title: { ru: 'Соревнования', en: 'Contests' },
        text: {
          ru: 'Клавиша U в первые 20 секунд занятия бросает вызов. Баскетбол, бильярд, блэкджек, рулетка, колесо фортуны, танцы, лоурайдеры, стадионы, гонки и триатлон.',
          en: 'The U key within an activity’s first 20 seconds sends a challenge. Basketball, pool, blackjack, roulette, the wheel of fortune, dancing, lowriders, stadiums, races and triathlons.',
        },
        stat: { label: { ru: 'Видов', en: 'Kinds' }, value: '10' },
      },
      {
        icon: 'waypoint',
        title: { ru: 'Чат, голос и метки', en: 'Chat, voice and waypoints' },
        text: {
          ru: 'Есть текстовый чат и голос, и чем дальше напарник, тем тише его слышно. Метку на карте другие игроки видят у себя на радаре.',
          en: 'There is text and voice chat, and the farther the partner, the quieter they sound. The others see your map waypoint on their radar.',
        },
        stat: { label: { ru: 'Клавиша голоса', en: 'Voice key' }, value: 'B' },
      },
      {
        icon: 'light',
        title: { ru: 'Телефоны и ПК', en: 'Phones and PCs' },
        text: {
          ru: 'SA:COOP для Android играет вместе с ПК по тому же коду приглашения. Без интернета телефоны играют через точку доступа.',
          en: 'SA:COOP for Android plays with PCs using the same invite code. Without internet, phones play over a hotspot.',
        },
        stat: { label: { ru: 'Игра на телефоне', en: 'Phone game version' }, value: '2.11.311' },
      },
    ],
  },

  gallery: {
    title: { ru: 'Галерея', en: 'Gallery' },
    art: 'assets/img/bg/back7.webp',
    step: 12,
    show: { ru: 'Показать', en: 'Show' },
    all: { ru: 'Все', en: 'All' },
    platform: { pc: { ru: 'ПК', en: 'PC' }, android: { ru: 'Android', en: 'Android' } },
    youtube: { id: '[ВСТАВИТЬ ID РОЛИКА YOUTUBE]', title: { ru: 'Ролик о моде', en: 'A video about the mod' } },
    items: [
      { file: 'pc-hero', platform: 'pc', animated: false, caption: { ru: 'CJ и напарник в зелёной куртке у стены, которую они закрасили граффити', en: 'CJ and the partner in a green jacket at a wall they have just tagged' } },
      { file: 'and-together', platform: 'android', animated: true, caption: { ru: 'Миссия Биг Смоука на ПК хоста и на телефоне в один момент: хост и игрок с телефона бегут рядом за бандитом', en: 'Big Smoke’s mission on the host’s PC and on the phone at the same moment: the host and the phone player run side by side after a gang member' } },
      { file: 'pc-cutscenes', platform: 'pc', animated: true, caption: { ru: 'Напарник в зелёной куртке рядом с CJ в трёх катсценах', en: 'The partner in a green jacket next to CJ in three cutscenes' } },
      { file: 'pc-jetpack', platform: 'pc', animated: true, caption: { ru: 'Хост и напарник с реактивными ранцами взлетают из шахты в «Black Project»', en: 'The host and the partner fly up the shaft with jetpacks in Black Project' } },
      { file: 'and-drive', platform: 'android', animated: true, caption: { ru: 'Хост на ПК ведёт машину Биг Смоука, игрок с телефона едет в ней и целится из окна', en: 'The host drives Big Smoke’s car on the PC, and the phone player rides in it and aims from the window' } },
      { file: 'pc-skin-cutscene', platform: 'pc', animated: true, caption: { ru: 'Катсцена с Биг Смоуком: в роли CJ хост в женском скине, рядом напарники в своих скинах', en: 'A cutscene with Big Smoke: the host plays CJ in a woman’s skin, the partners stand by in their own skins' } },
      { file: 'pc-animations', platform: 'pc', animated: true, caption: { ru: 'Окно анимаций с копией CJ, потом CJ танцует на Грув-стрит', en: 'The animations window with a copy of CJ, then CJ dances on Grove Street' } },
      { file: 'pc-drive-by', platform: 'pc', animated: true, caption: { ru: 'CJ за рулём и напарник рядом, потом из окон машины стреляют на ходу', en: 'CJ drives with the partner beside him, then guns fire from the car’s windows on the move' } },
      { file: 'and-showroom', platform: 'android', animated: true, caption: { ru: 'Автосалон на телефоне: машины на полу студии, цвета, лента картинок и данные машины', en: 'The showroom on the phone: cars on a studio floor, the colours, the strip of pictures and the car’s data' } },
      { file: 'pc-firefighters', platform: 'pc', animated: true, caption: { ru: 'Две пожарные машины игроков тушат горящую машину', en: 'The players’ two fire trucks put out a burning car' } },
      { file: 'pc-club', platform: 'pc', animated: true, caption: { ru: 'Соревнование в танцах: хост и напарник танцуют в клубе, вверху очки обоих', en: 'A dance contest: the host and the partner dance in a club, both scores at the top' } },
      { file: 'and-skygfx', platform: 'android', animated: false, caption: { ru: 'CJ на закате в Лос-Сантосе с включённым SkyGFX, за ним полицейские машины', en: 'CJ at sunset in Los Santos with SkyGFX on, police cars behind him' } },
      { file: 'and-hero', platform: 'android', animated: false, caption: { ru: 'Один и тот же момент на ПК хоста и на телефоне напарника: игроки идут к машине Биг Смоука на Грув-стрит', en: 'The same moment on the host’s PC and on a partner’s phone: the players walk to Big Smoke’s car on Grove Street' } },
      { file: 'pc-rc-plane', platform: 'pc', animated: true, caption: { ru: 'Самолётик напарника на радиоуправлении летит над улицей Сан-Фиерро в миссии Зеро', en: 'The partner’s radio-controlled plane flies over a San Fierro street in a mission for Zero' } },
      { file: 'pc-lowrider', platform: 'pc', animated: true, caption: { ru: 'Конкурс лоурайдеров на экране напарника: прыгает его лоурайдер, за ним лоурайдер хоста', en: 'The lowrider contest on the partner’s screen: their lowrider hops, the host’s lowrider is behind it' } },
      { file: 'pc-dance', platform: 'pc', animated: true, caption: { ru: 'Хост и напарник танцуют рядом на пляже', en: 'The host and the partner dance side by side on the beach' } },
      { file: 'pc-drift', platform: 'pc', animated: true, caption: { ru: 'Чёрная спортивная машина срывается с места и идёт в занос на повороте', en: 'A black sports car pulls away and drifts through a bend' } },
      { file: 'pc-boxing', platform: 'pc', animated: false, caption: { ru: 'Напарник в своей одежде боксирует в спортзале', en: 'The partner in their own clothes boxes at the gym' } },
      { file: 'pc-skins', platform: 'pc', animated: true, caption: { ru: 'Окно скинов F4: превью скинов из паков, потом выбранный скин Families на CJ в его доме', en: 'The F4 skins window: previews of pack skins, then the chosen Families skin on CJ in his house' } },
      { file: 'and-skins', platform: 'android', animated: true, caption: { ru: 'Окно скинов на телефоне: превью людей игры по вкладкам, потом CJ в выбранном скине Families у себя дома', en: 'The Skins window on the phone: previews of the game’s people by tabs, then CJ in the chosen Families skin in his house' } },
      { file: 'and-animations', platform: 'android', animated: true, caption: { ru: 'Игрок с телефона выбирает рукопожатие в окне анимаций, на ПК хоста появляется предложение, и оба жмут руки на Грув-стрит', en: 'The phone player picks Handshake in the animations window, the host’s PC shows the offer, and both shake hands on Grove Street' } },
      { file: 'and-cutscenes', platform: 'android', animated: true, caption: { ru: 'Катсцена с Биг Смоуком на ПК хоста с русскими субтитрами и на телефоне напарника с английскими', en: 'A cutscene with Big Smoke on the host’s PC with Russian subtitles and on the partner’s phone with English subtitles' } },
      { file: 'pc-pool', platform: 'pc', animated: true, caption: { ru: 'Хост и напарник играют в бильярд', en: 'The host and the partner play pool' } },
      { file: 'and-pool', platform: 'android', animated: true, caption: { ru: 'Одна партия бильярда на ПК и на телефоне: игрок с телефона разбивает, и шары катятся одинаково на обоих экранах', en: 'One game of pool on the PC and on the phone: the phone player breaks, and the balls roll the same way on both screens' } },
      { file: 'pc-ambulance', platform: 'pc', animated: true, caption: { ru: 'Скорая напарника привозит больного к больнице, рядом стоит вторая скорая', en: 'The partner’s ambulance brings a patient to the hospital, a second ambulance stands nearby' } },
      { file: 'pc-courier', platform: 'pc', animated: true, caption: { ru: 'Напарник на BMX развозит пакеты курьером по Лос-Сантосу', en: 'The partner delivers packages on a BMX as a courier in Los Santos' } },
      { file: 'pc-8-track', platform: 'pc', animated: true, caption: { ru: 'Соревнование на стадионе 8-Track: напарник в гонке, вверху табло, потом машина хоста', en: 'An 8-Track stadium contest: the partner races with the contest board at the top, then the host’s car' } },
      { file: 'and-chase', platform: 'android', animated: true, caption: { ru: 'Миссия Big Smoke на телефоне: игрок с телефона гонится за бандитом вместе с хостом и вторым напарником', en: 'The Big Smoke mission on the phone: the phone player chases a gang member together with the host and the other partner' } },
      { file: 'and-race', platform: 'android', animated: true, caption: { ru: 'Гонка Сесара на телефоне: напарник едет на лоурайдере, место хоста видно вверху', en: 'Cesar’s race on the phone: the partner races in a lowrider, and the host’s place shows at the top' } },
      { file: 'and-cheats', platform: 'android', animated: true, caption: { ru: 'Окно чит-кодов на телефоне: вкладки и коды, включённые касанием', en: 'The cheats window on the phone: its tabs, and cheats turned on with a tap' } },
      { file: 'pc-chat', platform: 'pc', animated: false, caption: { ru: 'Чат игроков и подпись над другим игроком со здоровьем и оружием', en: 'The players’ chat and the name tag over another player with their health and weapon' } },
      { file: 'pc-menu', platform: 'pc', animated: false, caption: { ru: 'Окно SA:COOP: вкладка «Создать игру», выбрано 4 игрока', en: 'The SA:COOP window in Russian: the Host a game tab with 4 players chosen' } },
      { file: 'pc-players', platform: 'pc', animated: false, caption: { ru: 'Окно F2: хост и три напарника с номерами, деньгами и кнопками', en: 'The F2 window in Russian: the host and three partners with their numbers, money and buttons' } },
      { file: 'and-menu', platform: 'android', animated: false, caption: { ru: 'Главное меню игры на телефоне с плиткой SA:COOP', en: 'The game’s main menu on the phone with the SA:COOP tile' } },
      { file: 'and-players', platform: 'android', animated: false, caption: { ru: 'Окно SA:COOP на телефоне: три игрока с деньгами и пингом и кнопки оружия, денег, /tp и /tphere', en: 'The SA:COOP window on the phone: three players with their money and ping and the buttons for weapons, money, /tp and /tphere' } },
    ],
  },

  downloads: {
    title: { ru: 'Начать игру', en: 'Start game' },
    art: 'assets/img/bg/back3.webp',
    forYou: { ru: 'Для вашей системы', en: 'For your system' },
    version: { ru: 'Версия', en: 'Version' },
    size: { ru: 'Размер', en: 'Size' },
    date: { ru: 'Дата', en: 'Date' },
    file: { ru: 'Файл', en: 'File' },
    hash: 'SHA-256',
    units: { mb: { ru: 'МБ', en: 'MB' }, gb: { ru: 'ГБ', en: 'GB' } },
    needs: { ru: 'Что нужно', en: 'Requirements' },
    allReleases: { ru: 'Все версии на GitHub', en: 'All versions on GitHub' },
    sameVersion: {
      ru: 'Версия мода нужна одна у всех игроков, на телефонах и на ПК: разные версии друг к другу не подключаются.',
      en: 'All players need the same mod version, on phones and on PCs: different versions do not connect to each other.',
    },
    banner: {
      title: { ru: 'Миссия выполнена!', en: 'Mission passed!' },
      text: { ru: 'Загрузка началась', en: 'Download started' },
      respect: { ru: 'Респект +', en: 'Respect +' },
    },
    items: [
      {
        id: 'pc',
        title: { ru: 'ПК (Windows)', en: 'PC (Windows)' },
        button: { ru: 'Скачать для ПК', en: 'Download for PC' },
        version: '0.3.6',
        size: { ru: '10 МБ', en: '10 MB' },
        date: '2026-12-18',
        file: 'SA-COOP.exe',
        url: `${PC_REPO}/releases/latest/download/SA-COOP.exe`,
        manual: {
          label: { ru: 'Архив для ручной установки', en: 'Archive for manual installation' },
          url: `${PC_REPO}/releases/latest/download/SA-COOP.zip`,
        },
        releases: `${PC_REPO}/releases`,
        mirror: {
          label: { ru: 'Зеркало на LibertyCity', en: 'Mirror on LibertyCity' },
          url: 'https://libertycity.ru/files/245101-sacoop-prokhozhdenie-sjuzheta-vdvojom.html',
        },
        requirements: [
          { ru: 'GTA San Andreas 1.0 US, чистая или сборка с модами', en: 'GTA San Andreas 1.0 US, clean or a modded build' },
          {
            ru: 'Игру из Steam или Rockstar Games Launcher сначала откатите до 1.0 US, например программой GTA SA Downgrader',
            en: 'A copy from Steam or the Rockstar Games Launcher is downgraded to 1.0 US first, for example with GTA SA Downgrader',
          },
          { ru: 'Hamachi и Radmin не нужны', en: 'No Hamachi or Radmin needed' },
        ],
      },
      {
        id: 'android',
        title: { ru: 'Android (APK)', en: 'Android (APK)' },
        button: { ru: 'Скачать для Android', en: 'Download for Android' },
        version: '0.3.6',
        size: { ru: '62 МБ', en: '62 MB' },
        date: '2026-12-18',
        file: 'SA-COOP-Android-Launcher-0.3.6.apk',
        url: `${ANDROID_REPO}/releases/download/v0.3.6/SA-COOP-Android-Launcher-0.3.6.apk`,
        manual: {
          label: { ru: 'Архив для ручной установки', en: 'Archive for manual installation' },
          url: `${ANDROID_REPO}/releases/download/v0.3.6/SA-COOP-Android-0.3.6.zip`,
          file: 'SA-COOP-Android-0.3.6.zip',
        },
        releases: `${ANDROID_REPO}/releases`,
        mirror: {
          label: { ru: 'Зеркало на LibertyCity', en: 'Mirror on LibertyCity' },
          url: 'https://libertycity.ru/files/249104-sacoop-dlja-android-prokhozhdenie.html',
        },
        requirements: [
          { ru: '64-битный телефон (arm64-v8a) с Android 9 или новее', en: 'A 64-bit phone (arm64-v8a) with Android 9 or newer' },
          {
            ru: 'Лаунчер сам скачает игру, около 2,8 ГБ: нужно около 3,5 ГБ свободного места',
            en: 'The launcher downloads the game by itself, about 2.8 GB: about 3.5 GB of free space is needed',
          },
          {
            ru: 'В архиве для ручной установки вся игра сразу, около 2 ГБ: распакуйте его ZArchiver',
            en: 'The archive for manual installation holds the whole game, about 2 GB: unpack it with ZArchiver',
          },
        ],
      },
    ],
  },

  install: {
    title: { ru: 'Установка', en: 'Installation' },
    art: 'assets/img/bg/back6.webp',
    platform: { ru: 'Платформа', en: 'Platform' },
    tabs: {
      pc: {
        label: { ru: 'ПК', en: 'PC' },
        steps: [
          {
            ru: 'Нужна GTA San Andreas 1.0 US, чистая или сборка с модами. Игру из Steam или Rockstar Games Launcher сначала откатите до 1.0 US, например программой GTA SA Downgrader.',
            en: 'You need GTA San Andreas 1.0 US, clean or a modded build. If your game comes from Steam or the Rockstar Games Launcher, downgrade it to 1.0 US first, for example with GTA SA Downgrader.',
          },
          {
            ru: 'Скачайте лаунчер `SA-COOP.exe` и запустите его. Если Windows покажет окно «Система Windows защитила ваш компьютер», нажмите «Подробнее», потом «Выполнить в любом случае».',
            en: 'Download the launcher, `SA-COOP.exe`, and run it. If Windows shows “Windows protected your PC”, click More info, then Run anyway.',
          },
          {
            ru: 'Лаунчер сам найдёт игру. Если не нашёл, выберите папку, где лежит `gta_sa.exe`. Нажмите «Установить» и дождитесь конца загрузки.',
            en: 'The launcher finds the game by itself. If it does not, choose the folder with `gta_sa.exe`. Click Install and wait for the download to finish.',
          },
          {
            ru: 'Нажмите «Начать игру». Окно SA:COOP откроется в главном меню, потом его вызывает клавиша `F9`. Впишите ник.',
            en: 'Click Start game. The SA:COOP window opens in the main menu, and later you bring it up with `F9`. Enter your nickname.',
          },
          {
            ru: 'Хост открывает вкладку «Создать игру», выбирает сохранение и число игроков и нажимает «Создать сервер». Код вида `XXXXX-XXXXX-XXXXX-XXXXX` он отправляет друзьям.',
            en: 'The host opens the Host a game tab, picks a save and the number of players and clicks Start the server. The host sends the code like `XXXXX-XXXXX-XXXXX-XXXXX` to the friends.',
          },
          {
            ru: 'Друг на вкладке «Подключиться» вставляет код и нажимает «Подключиться». У него загрузится мир хоста.',
            en: 'The friend opens the Join a game tab, pastes the code and clicks Connect. The host’s world then loads on the friend’s side.',
          },
        ],
        notes: [
          {
            ru: 'В коде зашит внешний IP хоста, поэтому отправляйте его только тем, с кем играете.',
            en: 'The code contains the host’s external IP address, so only send it to the people you play with.',
          },
          {
            ru: 'Новые версии мода ставит лаунчер.',
            en: 'The launcher installs new versions of the mod.',
          },
          {
            ru: 'Можно и без лаунчера. Распакуйте архив `SA-COOP.zip` в папку игры, чтобы `coop.asi`, `install.bat` и папка `coop` оказались рядом с `gta_sa.exe`, и запустите `install.bat`. Новую версию распаковывайте поверх старых файлов.',
            en: 'You can do without the launcher. Unpack `SA-COOP.zip` into the game folder so that `coop.asi`, `install.bat` and the `coop` folder end up next to `gta_sa.exe`, and run `install.bat`. Unpack a new version over the old files.',
          },
          {
            ru: 'Подробная инструкция лежит в архиве в файле `Инструкция.txt`.',
            en: 'The archive also holds a detailed guide, `Guide.txt`.',
          },
        ],
      },
      android: {
        label: { ru: 'Телефон', en: 'Phone' },
        steps: [
          { ru: 'Нужен 64-битный телефон (arm64-v8a) с Android 9 или новее.', en: 'You need a 64-bit phone (arm64-v8a) with Android 9 or newer.' },
          {
            ru: 'Скачайте лаунчер `SA-COOP-Android-Launcher-<версия>.apk`, около 65 МБ. После установки он сам скачает игру, около 2,8 ГБ, а после обрыва продолжит с того же места.',
            en: 'Download the launcher, `SA-COOP-Android-Launcher-<version>.apk`, about 65 MB. Once installed, it downloads the game by itself, about 2.8 GB, and goes on from the same place after a break.',
          },
          {
            ru: 'SA:COOP прошлой версии обновляется этим APK поверх, и сохранения остаются. Если стоит обычная игра, скопируйте свои сохранения, файлы `GTASAsf*.b` из `Android/data/com.rockstargames.gtasa/files`. APK подписан другим ключом и поверх игры не встанет, а удаление игры стирает эту папку.',
            en: 'An older SA:COOP updates over to this APK, and the saves stay. If you have the ordinary game, copy your saves, the `GTASAsf*.b` files from `Android/data/com.rockstargames.gtasa/files`. The APK is signed with another key and does not install over the game, and removing the game removes that folder.',
          },
          { ru: 'Удалите обычную игру, установите APK и верните сохранения на место.', en: 'Remove the ordinary game, install the APK and put the saves back.' },
          {
            ru: 'Откройте SA:COOP. Сначала появится лаунчер, в нём нажмите «Начать игру». Плитка SA:COOP в главном меню открывает окно мода, а в игре это кнопка SA:COOP вверху экрана. Впишите ник.',
            en: 'Open SA:COOP. The launcher comes first, and there you tap Start the game. The SA:COOP tile in the main menu opens the mod’s window, and in the game it is the SA:COOP button at the top. Enter your nickname.',
          },
          {
            ru: 'Хост создаёт игру на вкладке «Создать игру», а друг вставляет код на вкладке «Подключиться». Без интернета хост включает точку доступа, а остальные подключаются к его Wi-Fi и нажимают «Найти игру рядом».',
            en: 'The host creates a game on the Host a game tab, and the friend pastes the code on the Join a game tab. Without internet the host turns on the hotspot, and the others join its Wi-Fi and tap Find a game nearby.',
          },
        ],
        notes: [
          {
            ru: 'Можно и без скачивания игры в лаунчере. Возьмите архив для ручной установки `SA-COOP-Android-<версия>.zip`, около 2 ГБ, и распакуйте его ZArchiver: внутри APK со всей игрой. Если распаковка остановилась с ошибкой, архив скачался не целиком: скачайте его заново, лучше без VPN и ускорителей загрузки.',
            en: 'You can do without the launcher’s download too. Take the archive for manual installation, `SA-COOP-Android-<version>.zip`, about 2 GB, and unpack it with ZArchiver: inside is an APK with the whole game. If unpacking stops with an error, the archive did not download whole: download it again, best without a VPN or a download accelerator.',
          },
          {
            ru: 'Новый APK SA:COOP ставится поверх старого, и сохранения с настройками остаются.',
            en: 'A newer SA:COOP APK installs over the old one, and the saves and settings stay.',
          },
          {
            ru: 'Свёрнутая игра по сети не теряет связь, пока в шторке висит уведомление SA:COOP. При первом запуске разрешите лаунчеру уведомления.',
            en: 'A minimised online game keeps its connection while the SA:COOP notification is in the shade. Allow the launcher to show notifications at the first start.',
          },
        ],
      },
    },
  },

  faq: {
    title: { ru: 'Вопросы', en: 'Questions' },
    art: 'assets/img/bg/back4.webp',
    platform: { ru: 'Платформа', en: 'Platform' },
    names: { pc: { ru: 'ПК', en: 'PC' }, android: { ru: 'Телефон', en: 'Phone' } },
    items: {
      pc: [
        {
          q: { ru: 'Какая версия игры нужна?', en: 'Which version of the game do I need?' },
          a: {
            ru: 'GTA San Andreas 1.0 US, чистая или сборка с модами. Игру из Steam или Rockstar Games Launcher сначала откатывают до 1.0 US, например программой GTA SA Downgrader.',
            en: 'GTA San Andreas 1.0 US, clean or a modded build. A copy from Steam or the Rockstar Games Launcher is downgraded to 1.0 US first, for example with GTA SA Downgrader.',
          },
        },
        {
          q: { ru: 'Нужны ли Hamachi или Radmin?', en: 'Do I need Hamachi or Radmin?' },
          a: {
            ru: 'Нет. Сервер сам открывает порт через UPnP или пробивает NAT. Если у провайдеров не проходит ни то, ни другое, хост включает ретранслятор metered.ca строкой `turn` в `coop\\server.ini`. Как её получить, написано в `Инструкция.txt` в архиве.',
            en: 'No. The server opens its port through UPnP or punches through NAT. If neither works with your internet providers, the host turns on a metered.ca relay with the `turn` line in `coop\\server.ini`. The Russian guide `Инструкция.txt` in the archive shows how to get that line.',
          },
        },
        {
          q: { ru: 'Сколько человек может играть?', en: 'How many people can play?' },
          a: {
            ru: 'Двое, трое или четверо. Хост выбирает число в окне F9 рядом с паролем, перед тем как создать игру.',
            en: 'Two, three or four. The host picks the number in the F9 window beside the password before creating the game.',
          },
        },
        {
          q: { ru: 'Могут ли играть вместе телефон и компьютер?', en: 'Can a phone and a computer play together?' },
          a: {
            ru: 'Да. Телефон подключается к хосту на ПК по тому же коду приглашения, а ПК так же подключается к хосту на телефоне. Сохранения двух версий игры друг в друге не загружаются, поэтому напарник получает сюжет хоста значениями его сохранения.',
            en: 'Yes. A phone joins a PC host with the same invite code, and a PC joins a phone host the same way. Saves of the two versions do not load in each other, so the partner gets the host’s story as values of the host’s save.',
          },
        },
        {
          q: { ru: 'Что будет с моим прогрессом?', en: 'What happens to my progress?' },
          a: {
            ru: 'Деньги, навыки, оружие и внешность у каждого свои. Профиль напарника хранится у хоста под его ником, и когда хост сохраняет игру, прогресс напарника сохраняется тоже. С другим ником деньги и навыки начнутся заново.',
            en: 'Money, skills, weapons and look are each player’s own. The host keeps the partner’s profile under the partner’s nickname, and when the host saves, the partner’s progress is saved too. With a different nickname, money and skills start over.',
          },
        },
        {
          q: { ru: 'Друг видит «Сервер не отвечает». Что делать?', en: 'My friend sees “The server does not answer”. What now?' },
          a: {
            ru: 'Когда хост создаёт игру, мод проверяет брандмауэр Windows. Если Windows спросит разрешение на изменения, ответьте «Да». Если антивирус удалил или заблокировал `coop.asi` или `coop-server.exe`, добавьте папку игры в исключения и распакуйте архив заново.',
            en: 'When the host creates a game, the mod checks Windows Firewall. If Windows asks to allow changes, answer Yes. If an antivirus removed or blocked `coop.asi` or `coop-server.exe`, add the game folder to its exclusions and unpack the archive again.',
          },
        },
        {
          q: { ru: 'Окно SA:COOP не появляется, и F9 не работает. Что делать?', en: 'The SA:COOP window does not show up and F9 does nothing. What now?' },
          a: {
            ru: 'Скорее всего, не запущен `install.bat` или файлы лежат не рядом с `gta_sa.exe`. Распакуйте архив в папку игры заново и запустите `install.bat`.',
            en: 'Most likely `install.bat` was not run, or the files are not next to `gta_sa.exe`. Unpack the archive into the game folder again and run `install.bat`.',
          },
        },
        {
          q: { ru: 'Мир хоста не загружается у друга. Почему?', en: 'The host’s world does not load for my friend. Why?' },
          a: {
            ru: 'У вас разные версии игры или модов. Если чат пишет про `main.scm`, у вас отличается файл сюжета `data\\script\\main.scm`. Возьмите папку игры у хоста.',
            en: 'Your versions of the game or the mods differ. If the chat mentions `main.scm`, your story file `data\\script\\main.scm` is not the same. Take the game folder from the host.',
          },
        },
        {
          q: { ru: 'Друга не слышно. Что делать?', en: 'I cannot hear my friend. What now?' },
          a: {
            ru: 'Говорить нужно с зажатой клавишей `B`. Пока она зажата, слева на экране горит «Микрофон». Клавишу и режим голосовой связи меняет кнопка «Клавиши» в окне F9. Если микрофон не открылся или передаёт тишину, игра напишет об этом в чат. Тогда в Windows откройте Параметры > Конфиденциальность > Микрофон, разрешите доступ классическим приложениям и выберите нужный микрофон устройством записи по умолчанию.',
            en: 'Hold `B` while you talk. While it is held, Mic shows on the left of the screen. The Keys button in the F9 window changes the key and the voice chat mode. If the microphone did not open or sends silence, the game says so in the chat. Then open Settings > Privacy > Microphone in Windows, let desktop apps use it and set the right microphone as the default recording device.',
          },
        },
        {
          q: { ru: 'Работает ли мод с другими модами?', en: 'Does it work with other mods?' },
          a: {
            ru: 'Да: CLEO, SilentPatch, лимит-аджастер fastman92, моды через modloader и мод вида от первого лица работают. Сам SA:COOP кладите в папку игры, а не в modloader. Моды, которые меняют сюжет или сохранения, нужны всем игрокам. Если игру запускает SA-MP, мод выключается сам.',
            en: 'Yes: CLEO, SilentPatch, fastman92’s limit adjuster, modloader mods and the first-person mod work. Put SA:COOP itself into the game folder, not into modloader. Mods that change the story or the saves are needed by every player. If SA-MP starts the game, the mod turns itself off.',
          },
        },
        {
          q: { ru: 'Можно ли начать сюжет с самого начала?', en: 'Can we start the story from the very beginning?' },
          a: {
            ru: 'Да. Последний пункт в списке сохранений называется «Новая игра». Пролог хост проходит один, а друг появляется рядом, когда CJ сядет на велосипед.',
            en: 'Yes. The last item in the save list is New game. The host plays the prologue alone, and the friend appears next to CJ when he gets on the bike.',
          },
        },
        {
          q: { ru: 'Нужно ли обновляться всем?', en: 'Does everyone need to update?' },
          a: {
            ru: 'Да. Разные версии мода друг к другу не подключаются, и у телефонов должна быть та же версия. Новую версию ставит лаунчер. Без лаунчера распакуйте новый архив поверх старых файлов, `install.bat` второй раз запускать не нужно.',
            en: 'Yes. Different versions of the mod do not connect to each other, and phones need the same version too. The launcher installs the new version. Without it, unpack the new archive over the old files, and you don’t need to run `install.bat` again.',
          },
        },
        {
          q: { ru: 'Как переключить язык мода?', en: 'How do I switch the mod’s language?' },
          a: {
            ru: 'Вверху окна SA:COOP, там, где RU и EN. Каждый выбирает язык себе сам: у хоста может быть русский, а у напарника английский.',
            en: 'At the top of the SA:COOP window, where RU and EN are. Each player picks their own: the host can play in Russian while the partner plays in English.',
          },
        },
        {
          q: { ru: 'Windows не даёт запустить SA-COOP.exe. Что делать?', en: 'Windows does not let me run SA-COOP.exe. What now?' },
          a: {
            ru: 'У лаунчера нет цифровой подписи, поэтому Windows предупреждает о нём. Нажмите «Подробнее», потом «Выполнить в любом случае». Если не хочется запускать лаунчер, скачайте архив и поставьте мод вручную.',
            en: 'The launcher has no digital signature, so Windows warns about it. Click More info, then Run anyway. If you would rather not run the launcher, download the archive and install the mod by hand.',
          },
        },
        {
          q: { ru: 'Как проверить, что файл настоящий?', en: 'How do I check that the file is genuine?' },
          a: {
            ru: 'Скачивайте мод только с этого сайта или со страницы релизов на GitHub. На экране «Начать игру» указан SHA-256 лаунчера, а у скачанного файла его покажет команда `certutil -hashfile SA-COOP.exe SHA256`. Если строки не совпадают, файл подменён. SHA-256 архива `SA-COOP.zip` указан на странице релиза.',
            en: 'Download the mod only from this site or from the releases page on GitHub. The Start game screen shows the launcher’s SHA-256, and the command `certutil -hashfile SA-COOP.exe SHA256` prints it for the downloaded file. If the two do not match, the file has been replaced. The SHA-256 of `SA-COOP.zip` is on the release page.',
          },
        },
        {
          q: { ru: 'Куда писать об ошибках?', en: 'Where do I report bugs?' },
          a: {
            ru: 'В Issues версии для ПК на GitHub или в группу в Telegram. Приложите `coop\\coop.log` того, у кого случилась ошибка. Если игра вылетела, нужен ещё `coop\\crash.log`, а если после вылета её уже запускали, то и `coop\\coop.old.log`. Если не получается подключиться, нужен `coop\\server-data\\server.log` хоста.',
            en: 'In the PC version’s GitHub Issues or the Telegram group. Attach `coop\\coop.log` of the player who had the problem. If the game crashed, also attach `coop\\crash.log`, and `coop\\coop.old.log` if the game was started again after the crash. If you cannot connect, attach the host’s `coop\\server-data\\server.log`.',
          },
        },
      ],
      android: [
        {
          q: { ru: 'Какой нужен телефон?', en: 'Which phone do I need?' },
          a: {
            ru: '64-битный (arm64-v8a) с Android 9 или новее. Версии для 32-битных телефонов нет. Игра уже внутри APK мода: это GTA San Andreas для Android 2.11.311, и мод работает только с ней.',
            en: 'A 64-bit one (arm64-v8a) with Android 9 or newer. There is no version for 32-bit phones. The game is already inside the mod’s APK: it is GTA San Andreas for Android 2.11.311, and the mod works only with it.',
          },
        },
        {
          q: { ru: 'Распаковка архива остановилась с ошибкой. Что делать?', en: 'Unpacking the archive stops with an error. What now?' },
          a: {
            ru: 'Архив скачался не целиком. Скачайте его заново, лучше без VPN и ускорителей загрузки, и распакуйте файловым менеджером телефона или ZArchiver.',
            en: 'The archive did not download whole. Download it again, best without a VPN or a download accelerator, and unpack it with the phone’s file manager or ZArchiver.',
          },
        },
        {
          q: { ru: 'APK не устанавливается. Почему?', en: 'The APK does not install. Why?' },
          a: {
            ru: 'Если стоит обычная игра, APK поверх неё не встанет: он подписан другим ключом. Удаление игры стирает её папку, поэтому сначала скопируйте свои сохранения, файлы `GTASAsf*.b` из `Android/data/com.rockstargames.gtasa/files`. Потом удалите игру, установите APK и верните сохранения на место.',
            en: 'If you have the ordinary game, the APK does not go over it: it is signed with another key. Removing the game removes its folder, so first copy your saves, the `GTASAsf*.b` files from `Android/data/com.rockstargames.gtasa/files`. Then remove the game, install the APK and put the saves back.',
          },
        },
        {
          q: { ru: 'Нужно ли обновляться всем?', en: 'Does everyone need to update?' },
          a: {
            ru: 'Да. Разные версии мода друг к другу не подключаются, в том числе телефон и ПК. Новый APK SA:COOP ставится поверх старого, и сохранения с настройками остаются.',
            en: 'Yes. Different versions of the mod do not connect to each other, phones and PCs included. A newer SA:COOP APK installs over the old one, and the saves and settings stay.',
          },
        },
        {
          q: { ru: 'Сколько человек может играть?', en: 'How many people can play?' },
          a: {
            ru: 'Двое, трое или четверо. Хост выбирает число на вкладке «Создать игру» окна SA:COOP, перед тем как создать игру.',
            en: 'Two, three or four. The host picks the number on the Host a game tab of the SA:COOP window before creating the game.',
          },
        },
        {
          q: { ru: 'Могут ли играть вместе телефон и компьютер?', en: 'Can a phone and a computer play together?' },
          a: {
            ru: 'Да. Телефон подключается к хосту на ПК по тому же коду приглашения, а ПК так же подключается к хосту на телефоне. Сохранения двух версий игры друг в друге не загружаются, поэтому напарник получает сюжет хоста значениями его сохранения.',
            en: 'Yes. A phone joins a PC host with the same invite code, and a PC joins a phone host the same way. Saves of the two versions do not load in each other, so the partner gets the host’s story as values of the host’s save.',
          },
        },
        {
          q: { ru: 'Можно ли играть без интернета?', en: 'Can we play without internet?' },
          a: {
            ru: 'Да. Хост включает точку доступа в настройках телефона и создаёт игру. Остальные подключаются к его Wi-Fi, очищают поле адреса и нажимают «Найти игру рядом». Если телефон спросит, оставаться ли в сети без интернета, ответьте «Да».',
            en: 'Yes. The host turns on the hotspot in the phone’s settings and creates the game. The others join its Wi-Fi, clear the address field and tap Find a game nearby. If the phone asks whether to stay on a network without internet, answer Yes.',
          },
        },
        {
          q: { ru: 'Друг не может подключиться по коду. Что делать?', en: 'My friend cannot join with the code. What now?' },
          a: {
            ru: 'Если хост и друг оба за «симметричным» NAT (так бывает в мобильном интернете), по коду без ретранслятора не подключиться. Хост на телефоне включает его строкой `turn` в разделе `[server]` файла `Android/data/com.rockstargames.gtasa/files/coop/coop.ini`, а хост на ПК строкой `turn` в `coop\\server.ini`. Если вы рядом, играйте через точку доступа.',
            en: 'If both the host and the friend are behind a “symmetric” NAT (this happens on mobile internet), the code does not connect without a relay. A phone host turns it on with the `turn` line in the `[server]` section of `Android/data/com.rockstargames.gtasa/files/coop/coop.ini`, and a PC host with the `turn` line in `coop\\server.ini`. If you are close to each other, play over the hotspot.',
          },
        },
        {
          q: { ru: 'Почему меня отключает от игры?', en: 'Why does the game drop me?' },
          a: {
            ru: 'Android останавливает игру, если её свернуть или погасить экран, и через 15-20 секунд сервер отключает такого игрока. Если экран гаснет сам, увеличьте время до отключения экрана в настройках телефона.',
            en: 'Android stops a game that is minimized or whose screen goes off, and the server drops such a player after 15-20 seconds. If the screen goes off by itself, make the screen timeout longer in the phone’s settings.',
          },
        },
        {
          q: { ru: 'Что будет с моим прогрессом?', en: 'What happens to my progress?' },
          a: {
            ru: 'Деньги, навыки, оружие и внешность у каждого свои. Профиль напарника хранится у хоста под его ником, и с другим ником деньги и навыки начнутся заново. Когда напарник подключается, его игра загружает последнее ручное сохранение (слоты 1-8), без него «Возобновить», а без него новую игру, и в неё приходит мир хоста.',
            en: 'Money, skills, weapons and look are each player’s own. The host keeps the partner’s profile under the partner’s nickname, and with a different nickname money and skills start over. When a partner joins, the partner’s game loads its latest manual save (slots 1-8), or Resume without one, or a new game without that, and the host’s world comes into it.',
          },
        },
        {
          q: { ru: 'Где окно мода, чат и голосовой чат?', en: 'Where are the mod’s window, the chat and the voice chat?' },
          a: {
            ru: 'Окно SA:COOP открывает плитка SA:COOP в главном меню, а в игре кнопка SA:COOP вверху экрана. В окне игра, игроки, скины, анимации и чит-коды. Чат открывается касанием строк чата, а голосовой чат включает круглая кнопка с микрофоном. Чем дальше напарник, тем тише его слышно.',
            en: 'The SA:COOP tile in the main menu opens the SA:COOP window, and in the game it is the SA:COOP button at the top. The window holds the game, the players, skins, animations and cheats. A tap on the chat lines opens the chat, and the round microphone button turns on the voice chat. The farther the partner, the quieter they sound.',
          },
        },
        {
          q: { ru: 'Как вводить чит-коды?', en: 'How do I enter cheats?' },
          a: {
            ru: 'Набор кодов с клавиатуры в этой версии игры не работает, поэтому в окне SA:COOP есть «Чит-коды»: каждый код включается касанием. Чит-коды на погоду, трафик и прохожих действуют у всех, а хост может запретить чит-коды напарникам.',
            en: 'Typing codes does not work in this version of the game, so the SA:COOP window has Cheats: each code turns on with a tap. Cheats for weather, traffic and pedestrians work for everyone, and the host can forbid cheats for partners.',
          },
        },
        {
          q: { ru: 'Что такое SkyGFX и как его выключить?', en: 'What is SkyGFX and how do I turn it off?' },
          a: {
            ru: 'В APK лежит SkyGFX Mobile от RusJJ, сделанный для версии игры 2.10. Мод подгоняет под 2.11.311 его погоду, пост-эффекты, отражения, солнце, цвет воды и цветовой фильтр, а луна, фары, зеркало и его обработка машин и зданий не работают. Кнопка «Цвета» рядом выбирает фильтр: как на PS2, как на ПК, как в телефонной версии или без него. Кнопка «SkyGFX: вкл / выкл» внизу окна SA:COOP в главном меню включает и выключает его со следующего запуска. Если игра вылетела, пока SkyGFX запускался, следующий запуск идёт без него.',
            en: 'The APK holds SkyGFX Mobile by RusJJ, made for version 2.10 of the game. The mod fits its weather, post effects, reflections, sun, water colour and colour filter to 2.11.311, while its moon, headlights, mirror and its drawing of cars and buildings do not work. The Colours button beside it picks the filter: as on the PS2, as on the PC, as in the phone’s game, or none. The SkyGFX: on / off button at the bottom of the SA:COOP window in the main menu turns it on or off from the next start. If the game crashed while SkyGFX was starting, the next start goes without it.',
          },
        },
        {
          q: { ru: 'Работают ли другие моды?', en: 'Do other mods work?' },
          a: {
            ru: 'Да. Текстуры, модели и звуки, например PC Assets, добавляются в лаунчере: «Настройки», «Графика», «Моды графики». Многие 64-битные моды AML для 2.10 работают, их файлы кладут в `Android/data/com.rockstargames.gtasa/mods`. Моды для 2.00 и CLEO не работают. Свои скины можно положить в `Android/data/com.rockstargames.gtasa/files/coop/skins` парой файлов .dff и .txd с одним именем. Другой игрок видит такой скин, если у него лежат те же файлы.',
            en: 'Yes. Textures, models and sounds, PC Assets for example, are added in the launcher: Settings, Picture, Graphics mods. Many 64-bit AML mods for 2.10 work, and their files go into `Android/data/com.rockstargames.gtasa/mods`. Mods for 2.00 and CLEO do not work. Your own skins go into `Android/data/com.rockstargames.gtasa/files/coop/skins` as a .dff and .txd pair with one name. Another player sees such a skin if the same files are on their phone.',
          },
        },
        {
          q: { ru: 'Как переключить язык мода?', en: 'How do I switch the mod’s language?' },
          a: {
            ru: 'Вверху окна SA:COOP, там, где RU и EN. Каждый выбирает язык себе сам: у хоста может быть русский, а у напарника английский.',
            en: 'At the top of the SA:COOP window, where RU and EN are. Each player picks their own: the host can play in Russian while the partner plays in English.',
          },
        },
        {
          q: { ru: 'Как проверить, что архив настоящий?', en: 'How do I check that the archive is genuine?' },
          a: {
            ru: 'Скачивайте мод только с этого сайта или со страницы релизов на GitHub. На экране «Начать игру» указан SHA-256 файла, а у скачанного архива его посчитает любое приложение для хешей. Если строки не совпадают, файл подменён.',
            en: 'Download the mod only from this site or from the releases page on GitHub. The Start game screen shows the file’s SHA-256, and any hash app on the phone computes it for the downloaded archive. If the two do not match, the file has been replaced.',
          },
        },
        {
          q: { ru: 'Куда писать об ошибках?', en: 'Where do I report bugs?' },
          a: {
            ru: 'В Issues версии для Android на GitHub или в группу в Telegram, где напишите, что играете на телефоне. Приложите логи из `Android/data/com.rockstargames.gtasa/files`: `coop/coop.log`, `coop/coop.old.log`, `coop/coop.old2.log` и `coop/coop.old3.log` (четыре последних запуска), `sacoop-loader.log` и `aml_crashlog.txt`, который появляется после вылета. После вылета запустите игру ещё раз и дойдите до главного меню: тогда в новом `coop.log` будет написано, где упала игра.',
            en: 'In the Android version’s GitHub Issues or the Telegram group, where you say that you play on a phone. Attach the logs from `Android/data/com.rockstargames.gtasa/files`: `coop/coop.log`, `coop/coop.old.log`, `coop/coop.old2.log` and `coop/coop.old3.log` (the last four starts), `sacoop-loader.log` and `aml_crashlog.txt`, which shows up after a crash. After a crash, start the game again and get to the main menu: then the new `coop.log` says where the game crashed.',
          },
        },
      ],
    },
  },

  community: {
    title: { ru: 'Сообщество', en: 'Community' },
    art: 'assets/img/bg/back7.webp',
    items: [
      { icon: 'telegram.svg', title: { ru: 'Новости в Telegram', en: 'News on Telegram' }, text: { ru: 'Выход новых версий', en: 'New versions as they come out' }, url: 'https://t.me/cavalier_mods' },
      { icon: 'telegram.svg', title: { ru: 'Группа в Telegram', en: 'Telegram group' }, text: { ru: 'Вопросы и ошибки, если не получается написать на GitHub', en: 'Questions and bugs if GitHub does not work for you' }, url: 'https://t.me/sacoop_forum' },
      { icon: 'github.svg', title: 'SA:COOP', text: { ru: 'Исходный код, релизы и Issues версии для ПК', en: 'Source code, releases and Issues of the PC version' }, url: PC_REPO },
      { icon: 'github.svg', title: 'SA:COOP Android', text: { ru: 'Исходный код, релизы и Issues версии для Android', en: 'Source code, releases and Issues of the Android version' }, url: ANDROID_REPO },
      { icon: 'libertycity.png', title: { ru: 'LibertyCity: ПК', en: 'LibertyCity: PC' }, text: { ru: 'Страница мода и зеркало файла', en: 'The mod’s page and a file mirror' }, url: 'https://libertycity.ru/files/245101-sacoop-prokhozhdenie-sjuzheta-vdvojom.html' },
      { icon: 'libertycity.png', title: { ru: 'LibertyCity: Android', en: 'LibertyCity: Android' }, text: { ru: 'Страница версии для Android и зеркало файла', en: 'The Android version’s page and a file mirror' }, url: 'https://libertycity.ru/files/249104-sacoop-dlja-android-prokhozhdenie.html' },
      { icon: 'youtube.svg', title: 'YouTube', text: { ru: 'Ролики о моде', en: 'Videos about the mod' }, url: '[ВСТАВИТЬ ССЫЛКУ]' },
      { icon: 'discord.svg', title: 'Discord', text: { ru: 'Сервер сообщества', en: 'The community server' }, url: '[ВСТАВИТЬ ССЫЛКУ]' },
      { icon: 'donationalerts.png', title: 'DonationAlerts', text: { ru: 'Поддержать проект', en: 'Support the project' }, url: 'https://dalink.to/itscavalier' },
      { icon: 'githubsponsors.svg', title: 'GitHub Sponsors', text: { ru: 'Поддержать проект', en: 'Support the project' }, url: 'https://github.com/sponsors/Karimov-Akbar' },
    ],
  },

  changelog: {
    title: { ru: 'Обновления', en: 'Updates' },
    art: 'assets/img/bg/back2.webp',
    shown: 4,
    details: { ru: 'Подробно на GitHub', en: 'Details on GitHub' },
    platform: { ru: 'Платформа', en: 'Platform' },
    names: { pc: { ru: 'ПК', en: 'PC' }, android: { ru: 'Android', en: 'Android' } },
    items: {
      pc: [
        {
          version: '0.3.6',
          date: '2026-12-18',
          url: `${PC_REPO}/releases/tag/v0.3.6`,
          items: {
            ru: ['Лаунчер SA-COOP.exe', 'Вход по ссылке', 'Приглашение через Steam', 'Открытые игры', 'Вернуться к хосту', 'Шифрование', 'Громкость каждого игрока', 'Статус в Discord', 'Кузов пикапа', 'Магнит у напарника-пилота', 'Перенос вместе с машиной', 'Тюнинг и нитро'],
            en: ['The SA-COOP.exe launcher', 'Joining by a link', 'Steam invites', 'Open games', 'Back to the host', 'Encryption', 'Volume for every player', 'Discord status', 'The pickup bed', 'The magnet for a partner pilot', 'Teleporting with the car', 'Tuning and nitro'],
          },
        },
        {
          version: '0.3.5',
          date: '2026-12-04',
          url: `${PC_REPO}/releases/tag/v0.3.5`,
          note: { ru: 'В тот же день вышел SA:COOP для Android 0.3.5.', en: 'SA:COOP for Android 0.3.5 came out the same day.' },
          items: {
            ru: ['Голос по расстоянию', 'Игра в одной сети', 'Код приглашения надёжнее', 'Оружие модов', 'Лица в сценах миссий', 'Речь людей без имени CJ', 'Самолёт хоста в воздухе', 'Краны и лебёдка', 'Мотоцикл вдвоём', 'Подработки вдвоём', 'Нож со спины', 'Поезда и ящики', 'Мод в папке modloader', 'Отчёты о вылетах'],
            en: ['Voice by distance', 'Playing on one network', 'Safer invite codes', 'Weapons from mods', 'Faces in mission scenes', 'People’s speech without CJ’s name', 'The host’s plane in the air', 'Cranes and the winch', 'Two on a bike', 'Side jobs together', 'Stealth kills', 'Trains and crates', 'The mod in the modloader folder', 'Crash reports'],
          },
        },
        {
          version: '0.3.4',
          date: '2026-11-16',
          url: `${PC_REPO}/releases/tag/v0.3.4`,
          items: {
            ru: ['Скины, клавиша F4', 'Голос героя в скине', 'На борт без мест, клавиша G', 'Кого ждёт миссия', 'Цвет игрока', 'Геймпад', 'Чит-коды', 'Предметы в анимациях', 'Гонки Сезара', 'Втроём и вчетвером в одной машине', 'Пулемёты', 'Совместимость', 'Угол экрана'],
            en: ['Skins, F4 key', 'The hero’s voice in a skin', 'Aboard without seats, G key', 'Who the mission waits for', 'Player colour', 'Gamepad', 'Cheat codes', 'Props in animations', 'Cesar’s races', 'Three or four in one car', 'Machine guns', 'Compatibility', 'Screen corner'],
          },
        },
        {
          version: '0.3.3',
          date: '2026-11-08',
          url: `${PC_REPO}/releases/tag/v0.3.3`,
          items: {
            ru: ['Трое и четверо', 'Напарник в катсценах ходит вместе с CJ', 'Окно анимаций, клавиша U', 'Миссии Зеро', 'Второй стрелок', 'Напарник участвует в миссиях', 'Свой транспорт', 'Миссия ждёт напарника', 'Общая жизнь', 'Гонки вдвоём', 'Бильярд на деньги', 'Вместе вне миссий', 'Стрельба из машины', 'Одно радио в машине', 'Окна и клавиши', 'Свой прогресс в каждой игре', 'Розыск в миссиях'],
            en: ['Three and four players', 'The partner walks with CJ in cutscenes', 'Animations window, U key', 'Zero’s missions', 'Second gunner', 'The partner takes part in missions', 'A vehicle of their own', 'The mission waits for the partner', 'Shared life', 'Races for two', 'Pool for money', 'Together outside missions', 'Shooting from vehicles', 'One radio per car', 'Windows and keys', 'Your own progress in each game', 'Wanted level in missions'],
          },
        },
        {
          version: '0.3.2',
          date: '2026-10-29',
          url: `${PC_REPO}/releases/tag/v0.3.2`,
          items: {
            ru: ['Бильярд вдвоём', 'Соревнования', 'Подработки вдвоём по-настоящему', 'Новые занятия на двоих', 'Окно игроков F2', 'Стрелка на радаре', 'Маршрут на радаре', 'Оружие пассажира', 'Попутчики', 'Значок микрофона', 'Названия сохранений', 'Стрельба из машин из другого мода'],
            en: ['Pool for two', 'Contests', 'Odd jobs truly for two', 'New activities for two', 'Players window, F2', 'Radar arrow', 'Route on the radar', 'Passenger weapons', 'Followers', 'Microphone icon', 'Save names', 'Shooting from cars with another mod'],
          },
        },
        {
          version: '0.3.1',
          date: '2026-10-25',
          url: `${PC_REPO}/releases/tag/v0.3.1`,
          items: {
            ru: ['Сцены на движке игры', 'Лоурайдеры и танец на пляже вдвоём', '«Home Invasion» вдвоём', 'Миссию может начать напарник', 'Без чёрного экрана после миссии', 'Общие навыки и статистика', 'Своя война за территорию', 'Транспорт для напарника', 'Пассажир с геймпада'],
            en: ['In-game scenes', 'Lowriders and the beach dance for two', 'Home Invasion for two', 'The partner can start a mission', 'No black screen after a mission', 'Shared skills and stats', 'A gang war of your own', 'A vehicle for the partner', 'Passenger with a gamepad'],
          },
        },
        {
          version: '0.3.0',
          date: '2026-10-24',
          url: `${PC_REPO}/releases/tag/v0.3.0`,
          items: {
            ru: ['Подработки и гонки вдвоём', 'Напарник в катсценах', 'Субтитры катсцен', 'Брандмауэр', 'Антивирусы', 'Движения второго игрока', 'Напарник дальше 20 метров', 'Точки начала миссий', 'Сцены на движке игры', 'Прогресс побочных занятий', 'Фотоаппарат', 'Мир', 'Настройки'],
            en: ['Odd jobs and races together', 'The partner in cutscenes', 'Cutscene subtitles', 'Firewall', 'Antivirus software', 'The other player’s moves', 'A partner beyond 20 metres', 'Mission start points', 'In-game scenes', 'Side activity progress', 'Camera', 'The world', 'Settings'],
          },
        },
        {
          version: '0.2.7',
          date: '2026-10-22',
          url: `${PC_REPO}/releases/tag/v0.2.7`,
          items: {
            ru: ['Предметы в руках', 'Телефон', 'Речь прохожих', 'Полицейские заграждения', 'Сюжетные персонажи как модель игрока', 'Время после смерти', 'Быстрое переподключение'],
            en: ['Objects in hand', 'Phone', 'Pedestrian speech', 'Police roadblocks', 'Story characters as the player model', 'Time after death', 'Quick reconnect'],
          },
        },
        {
          version: '0.2.6',
          date: '2026-10-21',
          url: `${PC_REPO}/releases/tag/v0.2.6`,
          items: {
            ru: ['Реплики в миссиях', 'Занятия видны второму игроку', 'Общие люди внутри зданий', 'Машины', 'Ворота мастерских', 'Красные маркеры и значки миссий', 'Модель игрока'],
            en: ['Mission speech', 'Activities are shared', 'The same people inside buildings', 'Cars', 'Shop garage doors', 'Red markers and mission icons', 'Player model'],
          },
        },
        {
          version: '0.2.5',
          date: '2026-10-21',
          url: `${PC_REPO}/releases/tag/v0.2.5`,
          items: {
            ru: ['Взрывы, снаряды и вода у обоих', 'Поезда и радиоуправляемые модели', 'Стрельба с пассажирского места', 'Война банд вдвоём', 'Звёзды розыска над головой'],
            en: ['Explosions, projectiles and water for both players', 'Trains and RC vehicles', 'Drive-by shooting', 'Two-player gang wars', 'Wanted stars above players’ heads'],
          },
        },
        {
          version: '0.2.0',
          date: '2026-10-19',
          url: `${PC_REPO}/releases/tag/v0.2.0`,
          items: {
            ru: ['Урон по напарнику', 'Английский язык', 'Моды'],
            en: ['Friendly fire', 'English language support', 'Mod compatibility'],
          },
        },
        {
          version: '0.1.0',
          date: '2026-10-18',
          url: `${PC_REPO}/releases/tag/v0.1.0`,
          items: {
            ru: ['Первая версия: сюжет GTA San Andreas 1.0 US вдвоём по сети'],
            en: ['The first version: the GTA San Andreas 1.0 US story for two over the network'],
          },
        },
      ],
      android: [
        {
          version: '0.3.6',
          date: '2026-12-18',
          url: `${ANDROID_REPO}/releases/tag/v0.3.6`,
          items: {
            ru: ['Лаунчер', 'Вход по ссылке', 'Открытые игры', 'Шифрование', 'Громкость каждого игрока', 'Телепорт к метке', 'Ручная стрельба из машины', 'Цвета SkyGFX', 'Картинки как на ПК', 'Моды графики', 'Моды AML для 2.10', 'Игра в свёрнутом виде'],
            en: ['The launcher', 'Joining by a link', 'Open games', 'Encryption', 'Volume for every player', 'Teleport to the marker', 'Manual drive-by', 'SkyGFX colours', 'Pictures as on the PC', 'Graphics mods', 'AML mods for 2.10', 'Playing minimised'],
          },
        },
        {
          version: '0.3.5',
          date: '2026-12-04',
          url: `${ANDROID_REPO}/releases/tag/v0.3.5`,
          items: {
            ru: ['Сюжет вместе', 'Подработки и занятия', 'Общение', 'Меню чит-кодов', 'Вход'],
            en: ['The story together', 'Side jobs and activities', 'Talking', 'A cheat menu', 'Joining'],
          },
        },
      ],
    },
  },

  footer: {
    disclaimer: {
      ru: 'Фанатский проект. Не связан с Rockstar Games и Take-Two Interactive. Grand Theft Auto и San Andreas — товарные знаки их владельцев.',
      en: 'A fan project. Not affiliated with Rockstar Games or Take-Two Interactive. Grand Theft Auto and San Andreas are trademarks of their respective owners.',
    },
    copyright: '© 2026 Karimov-Akbar',
    license: { ru: 'Код мода под лицензией MIT', en: 'The mod’s code is under the MIT license' },
    licenseUrl: `${PC_REPO}/blob/main/LICENSE`,
    credits: {
      ru: 'Скриншоты, фоны меню и значки радара взяты из GTA San Andreas. Авторы паков анимаций и скинов перечислены в README.',
      en: 'Screenshots, menu backgrounds and radar icons come from GTA San Andreas. The authors of the animation and skin packs are listed in the README.',
    },
    creditsUrl: `${PC_REPO}#third-party-code`,
    testers: {
      title: { ru: 'Спасибо тестерам:', en: 'Thanks to the testers:' },
      people: [
        { name: '@Thomas_Ackles', url: 'https://t.me/Thomas_Ackles' },
        { name: '@C0pusta', url: 'https://t.me/C0pusta' },
        { name: '@MozzisRus', url: 'https://t.me/MozzisRus' },
      ],
    },
    siteVersion: { ru: 'Версия сайта', en: 'Site version' },
  },

  join: {
    title: { ru: 'Приглашение', en: 'Invite' },
    art: 'assets/img/bg/back6.webp',
    lead: { ru: 'Друг зовёт вас в свою игру SA:COOP.', en: 'A friend invites you to their SA:COOP game.' },
    open: { ru: 'Открыть в SA:COOP', en: 'Open in SA:COOP' },
    chrome: { ru: 'Если ничего не открылось, откройте эту ссылку в Chrome.', en: 'If nothing opens, open this link in Chrome.' },
    paste: {
      ru: 'Ничего не открылось? Скопируйте ссылку и вставьте её в лаунчере или в окне F9 вместо кода.',
      en: 'Nothing opened? Copy the link and paste it in the launcher or in the F9 window instead of a code.',
    },
    copy: { ru: 'Скопировать ссылку', en: 'Copy link' },
    copied: { ru: 'Скопировано', en: 'Copied' },
    version: { ru: 'Нужен SA:COOP 0.3.6 или новее.', en: 'You need SA:COOP 0.3.6 or newer.' },
    tab: { ru: 'Открыть в новой вкладке', en: 'Open in a new tab' },
    other: {
      ru: 'Ссылка открывается на компьютере с Windows и на телефоне Android, где стоит SA:COOP.',
      en: 'This link opens on a Windows PC or an Android phone with SA:COOP installed.',
    },
    old: { ru: 'Ссылка устарела. Попросите у друга новую.', en: 'This link is out of date. Ask your friend for a new one.' },
    broken: { ru: 'Ссылка повреждена. Попросите друга прислать её ещё раз.', en: 'The link is damaged. Ask your friend to send it again.' },
  },

  settings: {
    title: { ru: 'Настройки', en: 'Options' },
    art: 'assets/img/bg/back5.webp',
    sound: { ru: 'Звуки', en: 'SFX' },
    volume: { ru: 'Громкость', en: 'Volume' },
    language: { ru: 'Язык', en: 'Language' },
    on: { ru: 'Вкл.', en: 'On' },
    off: { ru: 'Выкл.', en: 'Off' },
    languages: { ru: 'Русский', en: 'English' },
  },

  sounds: {
    highlight: 'assets/audio/highlight.wav',
    select: 'assets/audio/select.wav',
    back: 'assets/audio/back.wav',
    error: 'assets/audio/error.wav',
    noise: 'assets/audio/noise.wav',
    start: 'assets/audio/start.wav',
    mission: 'assets/audio/mission.wav',
  },
};
