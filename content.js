/* Tuples contain prepared English and Simplified Chinese copy in that order. */
const portfolio = {
  individual: [
    'hills-and-water', 'rainbow-checkerboard',
    'bubble-tea-crown', 'bubble-tea-axolotl',
    'rainbow-character', 'unicorn',
    'dj-cat',
  ],
  works: {
    'hills-and-water': {
      title: ['Hills and Water', '山丘与水'],
      alt: ['Blue and turquoise bands meet green hills, with short, dark brushstrokes across the canvas.', '蓝色和青绿色的色带与绿色山丘相接，画布上散布着深色短笔触。'],
      size: [1760, 1320],
      thumbnail: [900, 713],
    },
    'rainbow-checkerboard': {
      title: ['Rainbow Checkerboard', '彩虹棋盘'],
      alt: ['A wavy grid of black and rainbow-striped squares bends around a white oval.', '黑色与彩虹条纹方格组成起伏的网格，围绕着中间的白色椭圆。'],
      size: [1760, 1320],
      thumbnail: [900, 707],
    },
    'bubble-tea-crown': {
      title: ['Me and My Bubble Tea', '喝奶茶的我'],
      alt: ['Avery’s self-portrait with big eyes, pink ears, dangling earrings, a tiny crown, and a cup of bubble tea.', 'Avery 的自画像，画里有大眼睛、粉色耳朵、垂下来的耳环、小皇冠和一杯珍珠奶茶。'],
      size: [1320, 1760],
      thumbnail: [675, 900],
      context: [
        'That day, Avery wore a little crown hair clip and earrings and sipped bubble tea. She was so happy that she drew herself just like that.',
        '那天，Avery 戴着小皇冠发夹和耳环，喝着珍珠奶茶。她觉得好开心，就把那一刻的自己画了下来。',
      ],
    },
    'rainbow-character': {
      title: ['Rainbow Wonderland', '彩虹仙境'],
      alt: [
        'A big-eyed character in a crown, with a rainbow and large handwritten letters behind it.',
        '戴着皇冠的大眼睛角色，身后有彩虹和大大的手写字母。',
      ],
      size: [1378, 1760],
      thumbnail: [647, 840],
    },
    'bubble-tea-axolotl': {
      title: ['Bubble Axolotl', '泡泡蝾螈'],
      alt: [
        'A pink axolotl sips bubble tea beneath rainbows in a blue-green sky.',
        '粉色的蝾螈在蓝绿色天空的彩虹下喝珍珠奶茶。',
      ],
      size: [1353, 1760],
      thumbnail: [641, 840],
    },
    unicorn: {
      title: ['Unicorn Rainbow Land', '独角兽彩虹乐园'],
      alt: [
        'A white unicorn with a large purple eye and a colorful curled mane.',
        '白色独角兽长着一只紫色大眼睛，有一头彩色的卷鬃毛。',
      ],
      size: [1395, 1760],
      thumbnail: [656, 840],
    },
    'dj-cat': {
      title: ['DJ Cat', 'DJ 猫'],
      alt: [
        'An orange cat in dark glasses under a yellow spotlight, with two handwritten speech bubbles.',
        '戴墨镜的橘猫站在黄色聚光灯下，旁边有两个手写对话框。',
      ],
      size: [1343, 1760],
      thumbnail: [630, 840],
    },
    'birthday-bunnies': {
      title: ['Happy Birthday', '生日快乐'],
      alt: [
        'Three rabbits behind a birthday cake with candles, rainbow stripes, and blue gems.',
        '三只小兔在生日蛋糕后面，画中还有蜡烛、彩虹条纹和蓝色宝石。',
      ],
      size: [1181, 1760],
      thumbnail: [553, 840],
      context: [
        'We celebrated Dad’s birthday together. Can you guess which bunny is Avery, which one is Dad, and which one is Mom?',
        '我们一起给爸爸庆祝生日。猜猜哪一只小兔是 Avery，哪一只是爸爸，哪一只是妈妈？',
      ],
    },
    'mothers-day-bunnies': {
      title: ["Mother’s Day Bunnies", "母亲节小兔"],
      alt: ["Two rabbits beneath a large pink heart on a green background.", "浅绿色背景上，两只小兔站在一颗粉红色大爱心下方。"],
      size: [1320, 1760],
      thumbnail: [529, 840],
      context: [
        'For Mother’s Day, Avery gave her mom flowers. That’s the moment behind this drawing.',
        '母亲节那天，Avery 给妈妈送了花。这幅画就来自那个时刻。',
      ],
    },
    'fashion-bunny': {
      title: ["Fashion Bunny", "时装小兔"],
      alt: ["A rabbit wearing a brown hat stands between red curtains.", "一只戴棕色帽子的小兔站在红色幕布之间。"],
      size: [1320, 1760],
      thumbnail: [530, 840],
      context: [
        'Avery loves designing and making clothes for her Barbies. That’s where the fashion bunny came from.',
        'Avery 喜欢给芭比娃娃设计衣服，还会亲手做出来。时装小兔的灵感就来自这里。',
      ],
    },
    'rabbit-chef': {
      title: ["Rabbit Chef", "兔子厨师"],
      alt: ["A rabbit in a chef’s hat stands behind a pink counter with bowls.", "一只戴厨师帽的兔子站在粉色台面后，面前摆着碗。"],
      size: [1320, 1760],
      thumbnail: [523, 840],
      context: [
        'After watching a Disney movie, Avery had an idea for a rabbit who’s a chef.',
        '看完一部迪士尼电影后，Avery 想到让一只小兔当厨师。',
      ],
    },
    'watermelon-bunnies': {
      title: ["Watermelon Bunnies", "西瓜小兔"],
      alt: ["Rabbits sit in a watermelon beneath a sun and a palm tree.", "几只小兔坐在西瓜里，旁边画着太阳和棕榈树。"],
      size: [1320, 1760],
      thumbnail: [531, 840],
      context: [
        'Avery loves hot tubs, so she imagined one inside a watermelon. She’s the one climbing up the ladder.',
        'Avery 喜欢泡热水浴，就想象了一个西瓜做的热水浴池。画里正在爬梯子的就是她。',
      ],
    },
    'bunny-detective': {
      title: ["Bunny Detective", "兔子侦探"],
      alt: ["A rabbit holds a magnifying glass beside a green question mark.", "一只拿着放大镜的小兔，旁边画着绿色问号。"],
      size: [1209, 1760],
      thumbnail: [552, 840],
      context: [
        'Avery drew Bunny Detective after playing the board game Clue with her family.',
        '和家人一起玩了桌游《妙探寻凶》后，Avery 画了这只兔子侦探。',
      ],
    },
    'mario-bunnies': {
      title: ["Mario Bunnies", "马力欧小兔"],
      alt: ["Two rabbits in red and green caps stand on a yellow background.", "黄色背景上，两只小兔分别戴着红色和绿色帽子。"],
      size: [1320, 1760],
      thumbnail: [590, 840],
      context: [
        'Playing a Mario video game with her family gave Avery the idea for her Mario bunnies.',
        '和家人一起玩马力欧游戏时，Avery 想出了画里的马力欧小兔。',
      ],
    },
    'brownie-falls-asleep': {
      title: ['Brownie Falls Asleep', '布朗尼睡着了'],
      alt: ['A bear cub sleeps beneath colorful handwritten Dream lettering, surrounded by hearts and stars.', '彩色手写字 Dream 下，小熊睡着了，周围有爱心和星星。'],
      size: [1387, 1760],
      thumbnail: [653, 840],
      context: ['Brownie the bear cub falls asleep and has a lovely dream.', '小熊布朗尼睡着了，做了一个很美的梦。'],
    },
    'brownies-dream-party': {
      title: ['A Party in the Dream', '梦里的派对'],
      alt: ['A squirrel with a curled tail sits beneath party bunting beside a steaming cup and a plate of treats.', '一只卷尾巴的小松鼠坐在彩旗下，旁边的桌上有一杯冒着热气的饮料和一盘点心。'],
      size: [1389, 1760],
      thumbnail: [652, 840],
      context: ['In the dream, Brownie thinks of his friend Master Coco, a squirrel enjoying treats at a party.', '梦里，布朗尼想起了好朋友 Master Coco。这只小松鼠正在派对上吃好吃的点心。'],
    },
    'lilys-island-vacation': {
      title: ['Lily’s Island Vacation', '莉莉的海岛假期'],
      alt: ['Lily relaxes under a striped umbrella above the colorful handwritten word Dream.', '莉莉在条纹遮阳伞下休息，画的下方写着彩色的 Dream。'],
      size: [1372, 1760],
      thumbnail: [650, 840],
      context: ['Brownie also thinks of his friend Lily, who’s on vacation on an island.', '布朗尼也想起了好朋友莉莉。莉莉正在一座海岛上度假。'],
    },
  },
  series: {
    dream: {
      title: ['Dream', '梦'],
      introduction: [
        'Brownie the little bear falls asleep and has a lovely dream. In his dream, he sees his good friends Master Coco and Lily. Master Coco is savoring delicious treats at a fancy party, and Lily is enjoying a vacation on a warm island.',
        '小熊 Brownie 睡着了，做了一个很美的梦。梦里，他见到了好朋友 Master Coco 和 Lily。Master Coco 正在一场华丽的派对上津津有味地吃着点心，Lily 则在一座温暖的海岛上悠闲地度假。',
      ],
      cover: 'brownie-falls-asleep',
      members: ['brownie-falls-asleep', 'brownies-dream-party', 'lilys-island-vacation'],
    },
    lily: {
      title: ['Lily', 'Lily'],
      introduction: [
        'Avery turns these everyday moments into bunny stories with a sprinkle of imagination. In her drawings, even the hot tub can be a giant watermelon!',
        '加上一点想象力，Avery 把日常里的点滴变成了小兔子的故事。在她的画里，连热水浴池都可以是一个大西瓜！',
      ],
      cover: 'birthday-bunnies',
      members: [
        'birthday-bunnies',
        'mothers-day-bunnies',
        'fashion-bunny',
        'rabbit-chef',
        'watermelon-bunnies',
        'bunny-detective',
        'mario-bunnies',
      ],
    },
  },
};
