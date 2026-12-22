/**
 * Curated morning lines and legacy sleep reflections.
 *
 * Daily rewards draw only from `morning: true` entries: mindfulness lines,
 * Li Xinpin frequency-tuning excerpts, and a few prompts written for this
 * page. Every entry carries a source label. The one reader-note quote is
 * labelled as such, and translated lines say so in their source. Quotes are
 * bundled with the plugin and never fetched at runtime.
 */
export const QUOTES = Object.freeze([
  {
    id: 'liji-zaji-xia',
    kind: 'awareness',
    text: '张而不弛，文武弗能也；弛而不张，文武弗为也；一张一弛，文武之道也。',
    source: '《礼记·杂记下》',
    url: 'https://zh.wikisource.org/wiki/禮記/雜記下',
  },
  {
    id: 'liji-daxue',
    kind: 'awareness',
    text: '知止而后有定，定而后能静，静而后能安，安而后能虑，虑而后能得。',
    source: '《礼记·大学》',
    url: 'https://zh.wikisource.org/wiki/禮記註疏/大學',
  },
  {
    id: 'zhuangzi-rangwang',
    kind: 'awareness',
    text: '日出而作，日入而息，逍遥于天地之间，而心意自得。',
    source: '《庄子·让王》',
  },
  {
    id: 'daodejing-23',
    kind: 'awareness',
    text: '飘风不终朝，骤雨不终日。',
    source: '《老子》第二十三章',
    url: 'https://zh.wikisource.org/wiki/道德經',
  },
  {
    id: 'daodejing-16',
    kind: 'awareness',
    text: '致虚极，守静笃。',
    source: '《老子》第十六章',
    url: 'https://zh.wikisource.org/wiki/道德經',
  },
  {
    id: 'wangwei-zhongnan',
    kind: 'awareness',
    text: '行到水穷处，坐看云起时。',
    source: '王维《终南别业》',
    url: 'https://zh.wikisource.org/wiki/終南別業',
  },
  {
    id: 'wangwei-niaomingjian',
    kind: 'awareness',
    text: '人闲桂花落，夜静春山空。',
    source: '王维《鸟鸣涧》',
  },
  {
    id: 'sushi-dingfengbo',
    kind: 'awareness',
    text: '回首向来萧瑟处，归去，也无风雨也无晴。',
    source: '苏轼《定风波·莫听穿林打叶声》',
    url: 'https://zh.wikisource.org/wiki/定風波_(莫聽穿林打葉聲)',
  },
  {
    id: 'sushi-huanxisha',
    kind: 'energy',
    text: '人间有味是清欢。',
    source: '苏轼《浣溪沙·细雨斜风作晓寒》',
  },
  {
    id: 'sushi-nanhai',
    kind: 'awareness',
    text: '此心安处是吾乡。',
    source: '苏轼《定风波·南海归赠王定国侍人寓娘》',
  },
  {
    id: 'tao-yinjiu',
    kind: 'awareness',
    text: '采菊东篱下，悠然见南山。',
    source: '陶渊明《饮酒·其五》',
  },
  {
    id: 'luyou-youshanxicun',
    kind: 'energy',
    text: '山重水复疑无路，柳暗花明又一村。',
    source: '陆游《游山西村》',
  },
  {
    id: 'marcus-meditations-7-8',
    kind: 'awareness',
    text: '不要让未来扰乱你。若必须面对它，你会用今天用来抵御现在的同样理性来面对它。',
    source: '马可·奥勒留《沉思录》第七卷 §8（George Long 英译，本站中译）',
    url: 'https://www.gutenberg.org/files/15877/15877-h/15877-h.htm',
  },
  {
    id: 'seneca-letter-13',
    kind: 'awareness',
    text: '我们常常是受惊多于受伤；想象带给我们的痛苦，多于现实。',
    source: '塞涅卡《致卢西利乌斯道德书简》第 13 封（Richard Mott Gummere 英译，本站中译）',
    url: 'https://en.wikisource.org/wiki/Moral_letters_to_Lucilius/Letter_13',
  },
  {
    id: 'original-rest-not-reward',
    kind: 'energy',
    text: '休息不是奖励，是你本来就需要的。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'original-enough-today',
    kind: 'energy',
    text: '今天已经够长了。现在，把力气留给休息。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'original-not-a-verdict',
    kind: 'energy',
    text: '睡得少，不等于你做得不够。今晚先照顾好自己。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'original-not-perfect-week',
    kind: 'energy',
    text: '你不需要用完美的一周，来证明自己值得被照顾。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'original-just-one-breath',
    kind: 'awareness',
    text: '如果今晚很难入睡，先只留意一次呼吸的进出，不必要求自己马上睡着。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'original-leave-tomorrow',
    kind: 'awareness',
    text: '不必今晚就想明白所有事。把明天留给明天。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'original-record-to-see',
    kind: 'awareness',
    text: '记录是为了看见，而不是为了审判。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'original-allow-now',
    kind: 'awareness',
    text: '你可以先不放松。允许自己按现在的样子待一会儿。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'original-no-chase-sleep',
    kind: 'awareness',
    text: '不必追赶睡意。让身体按自己的速度慢下来。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'original-already-caring',
    kind: 'energy',
    text: '今晚能记下这一晚，就已经是在照顾自己。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'hanh-waiting-day',
    kind: 'awareness',
    collection: 'mindful',
    morning: true,
    text: '你一直在等待的那天就是今天；你一直在等待的时刻就是此刻。',
    source: '一行禅师《怎么专注》｜大块文化书摘（繁转简）',
    url: 'https://www.locuspublishing.com/news/detail/239',
  },
  {
    id: 'hanh-now-find',
    kind: 'awareness',
    collection: 'mindful',
    morning: true,
    text: '在当下，你会找到一直寻找的事物。',
    source: '一行禅师《怎么专注》｜大块文化书摘（繁转简）',
    url: 'https://www.locuspublishing.com/news/detail/239',
  },
  {
    id: 'hanh-breath-free',
    kind: 'awareness',
    collection: 'mindful',
    morning: true,
    text: '当我们吸气与呼气，从头到尾跟随自己的呼吸，就得到了自由，不再被焦虑和渴望所支配。',
    source: '一行禅师《怎么专注》｜大块文化书摘（繁转简）',
    url: 'https://www.locuspublishing.com/news/detail/239',
  },
  {
    id: 'hanh-breath-whole',
    kind: 'awareness',
    collection: 'mindful',
    morning: true,
    text: '我们以正念呼吸，回到自己，恢复身心合一，再次变得完整。',
    source: '一行禅师《怎么专注》｜大块文化书摘（繁转简）',
    url: 'https://www.locuspublishing.com/news/detail/239',
  },
  {
    id: 'hanh-wake-smile',
    kind: 'energy',
    collection: 'mindful',
    morning: true,
    text: '今晨醒来，我微笑。崭新的一天，二十四小时都在眼前。我愿活在每一个当下，以慈悲的眼光看待一切。',
    source: '一行禅师晨起偈｜梅村（本站译）',
    url: 'https://plumvillage.org/zh-hant/%e6%a2%85%e6%9d%91%e5%9f%ba%e6%9c%ac%e4%bf%ae%e7%bf%92',
  },
  {
    id: 'kabatzinn-definition',
    kind: 'awareness',
    collection: 'mindful',
    morning: true,
    text: '正念意味着以一种特殊的方式集中注意力：有意识地、不予评判地专注当下。',
    source: '乔·卡巴金《正念：此刻是一枝花》｜机械工业出版社，2015',
    url: 'https://www.sohu.com/a/430828108_286132',
  },
  {
    id: 'kabatzinn-clarity',
    kind: 'awareness',
    collection: 'mindful',
    morning: true,
    text: '这种专注使我们对当下的现实更自觉、更清明、更接纳。',
    source: '乔·卡巴金《正念：此刻是一枝花》｜机械工业出版社，2015',
    url: 'https://www.sohu.com/a/430828108_286132',
  },
  {
    id: 'kabatzinn-now',
    kind: 'awareness',
    collection: 'mindful',
    morning: true,
    text: '时时提醒自己：当下即是。',
    source: '乔·卡巴金《正念：此刻是一枝花》｜机械工业出版社，2015',
    url: 'https://www.sohu.com/a/430828108_286132',
  },
  {
    id: 'kabatzinn-pause',
    kind: 'awareness',
    collection: 'mindful',
    morning: true,
    text: '在一天中，不时抽时间停下来，坐下，感受自己的呼吸。你可以抽5分钟，或甚至几秒。',
    source: '乔·卡巴金《正念：此刻是一枝花》｜机械工业出版社，2015',
    url: 'https://www.sohu.com/a/430828108_286132',
  },
  {
    id: 'kabatzinn-kind',
    kind: 'awareness',
    collection: 'mindful',
    morning: true,
    text: '正念修习的全部要旨在于温和、欣赏和滋养。',
    source: '乔·卡巴金《正念：此刻是一枝花》｜机械工业出版社，2015',
    url: 'https://www.sohu.com/a/430828108_286132',
  },
  {
    id: 'kabatzinn-river',
    kind: 'awareness',
    collection: 'mindful',
    morning: true,
    text: '冥想意味着学习如何从这洪流中脱身，坐在思想之河的岸边，聆听它的声音，从中学习，然后让它的力量指引而不是奴役我们。',
    source: '乔·卡巴金《正念：此刻是一枝花》｜机械工业出版社，2015',
    url: 'https://www.sohu.com/a/430828108_286132',
  },
  {
    id: 'kabatzinn-special',
    kind: 'awareness',
    collection: 'mindful',
    morning: true,
    text: '每一个时刻都是特殊的。',
    source: '乔·卡巴金《正念：此刻是一枝花》｜机械工业出版社，2015',
    url: 'https://www.sohu.com/a/430828108_286132',
  },
  {
    id: 'pema-sky',
    kind: 'awareness',
    collection: 'mindful',
    morning: true,
    text: '你是天空，其余一切都只是天气。',
    source: '佩玛·丘卓｜Goodreads 收录（本站译）',
    url: 'https://www.goodreads.com/author/quotes/8052.Pema_Ch_dr_n',
  },
  {
    id: 'lixinpin-feeling-frequency',
    kind: 'energy',
    collection: 'frequency',
    morning: true,
    text: '你的心情就是最好的创造频率，这频率会像涟漪般扩散，与这频率相对应的人事物，会自动进到这频率波中，加大这频率波的显化力量与速度！',
    source: '李欣频《秘密副作用》｜二手书摘（可能非逐字稿）',
    url: 'https://xinli.neepu.edu.cn/info/1098/1273.htm',
  },
  {
    id: 'lixinpin-today-version',
    kind: 'awareness',
    collection: 'frequency',
    morning: true,
    text: '今天吸引了什么？这就是我所选定的版本！',
    source: '李欣频《秘密副作用》｜二手书摘（可能非逐字稿）',
    url: 'https://xinli.neepu.edu.cn/info/1098/1273.htm',
  },
  {
    id: 'lixinpin-feel-not-think',
    kind: 'awareness',
    collection: 'frequency',
    morning: true,
    text: '真正启动‘弦能量线’的，并非你在想什么，而是你在感觉什么。',
    source: '李欣频《秘密副作用》｜二手书摘（可能非逐字稿）',
    url: 'https://xinli.neepu.edu.cn/info/1098/1273.htm',
  },
  {
    id: 'lixinpin-neutral',
    kind: 'awareness',
    collection: 'frequency',
    morning: true,
    text: '没有所谓‘正面’的人事物，所有的人事物都是中性的、未被标签化的，你心情不同解读也会不同。',
    source: '李欣频《秘密副作用》｜二手书摘（可能非逐字稿）',
    url: 'https://xinli.neepu.edu.cn/info/1098/1273.htm',
  },
  {
    id: 'lixinpin-observer',
    kind: 'awareness',
    collection: 'frequency',
    morning: true,
    text: '观察者决定观察结果。',
    source: '李欣频 2015 演讲｜二手笔记（笔记侠整理，非逐字稿）',
    url: 'https://www.digitaling.com/articles/19362.html',
  },
  {
    id: 'lixinpin-adjust-first',
    kind: 'awareness',
    collection: 'frequency',
    morning: true,
    text: '清楚所处的频率带之后，你要调整自己的频率带，再开始说话、写字，那个时候的状态才会完全不同。',
    source: '李欣频 2015 演讲｜二手笔记（笔记侠整理，非逐字稿）',
    url: 'https://www.digitaling.com/articles/19362.html',
  },
  {
    id: 'lixinpin-stop',
    kind: 'energy',
    collection: 'frequency',
    morning: true,
    text: '宁肯停下来花点时间调整情绪，调整频率。',
    source: '李欣频 2015 演讲｜二手笔记（笔记侠整理，非逐字稿）',
    url: 'https://www.digitaling.com/articles/19362.html',
  },
  {
    id: 'lixinpin-no-expect',
    kind: 'awareness',
    collection: 'frequency',
    morning: true,
    text: '不要期待，期待会把你带离当下，把自己放在正在进行的频率状态中。',
    source: '李欣频 2015 演讲｜二手笔记（笔记侠整理，非逐字稿）',
    url: 'https://www.digitaling.com/articles/19362.html',
  },
  {
    id: 'lixinpin-write-date',
    kind: 'energy',
    collection: 'frequency',
    morning: true,
    text: '写下的那一刻，我知道今天属于我自己，我希望今天处在什么样的状态，我希望这一天的所有全部都属于我，因为这个日期是我写下来的。',
    source: '李欣频 2015 演讲｜二手笔记（笔记侠整理，非逐字稿）',
    url: 'https://www.digitaling.com/articles/19362.html',
  },
  {
    id: 'lixinpin-destination',
    kind: 'energy',
    collection: 'frequency',
    morning: true,
    text: '当你确定把频率调到目的地，你就已经到目的地了。',
    source: '李欣频 2015 演讲｜二手笔记（笔记侠整理，非逐字稿）',
    url: 'https://www.digitaling.com/articles/19362.html',
  },
  {
    id: 'lixinpin-tune-first',
    kind: 'energy',
    collection: 'frequency',
    morning: true,
    text: '先调频，再做事。',
    source: '李欣频《量子天命》｜二手读者摘记（非逐字稿）',
    url: 'https://book.douban.com/people/221442582/annotation/35444388/',
  },
  {
    id: 'lixinpin-morning-eyes',
    kind: 'energy',
    collection: 'frequency',
    morning: true,
    text: '早上起来第一睁眼就决定你的频率，选一个让自己开心能够起床的音乐。',
    source: '李欣频分享｜二手读者笔记（简书，非逐字稿）',
    url: 'https://www.jianshu.com/p/59ce95840e79',
  },
  {
    id: 'lixinpin-pick-channel',
    kind: 'energy',
    collection: 'frequency',
    morning: true,
    text: '我们今天可以像选电视台一样，选一个自己的频道。决定我今天要用什么样的方式过今天。',
    source: '李欣频分享｜二手读者笔记（简书，非逐字稿）',
    url: 'https://www.jianshu.com/p/59ce95840e79',
  },
  {
    id: 'original-morning-one-breath',
    kind: 'energy',
    collection: 'original',
    morning: true,
    text: '新的一天，不需要从满分开始。先从一呼一吸开始。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'original-morning-meet',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '醒来不是起跑线，是重新和自己见面。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'original-morning-presence',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '今天不必赢过谁，先好好在场。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-01',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '允许自己睡不好——这件事，从来不是你的错。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-02',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '我可以想睡个好觉，也可以允许今晚不完美。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-03',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '睡少了，不等于我做得不够好。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-04',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '今晚没睡好，今天我依然可以对自己温柔一点。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-05',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '我不必用“睡得好”来证明自己够努力。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-06',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '情绪来了，就让它待一会儿；我不必立刻把它赶走。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-07',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '不强迫、不内疚。我先接住此刻的自己。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-08',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '一个晚上只是一个数据点，不是对我的判决。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-09',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '我可以放下今天的失误，它们不定义我。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-10',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '今天还没做到的事，不妨碍我值得被善待。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-11',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '念头飘走了，就发现它，再轻轻回到一呼一吸。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-12',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '此刻，我只需要照顾好这一次呼吸。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-13',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '想法是想法，它不一定是事实。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-14',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '我看见自己正在担心——看见，就已经在回到当下。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-15',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '今天，把注意力放在正在做的这一件事上。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-16',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '身体哪里紧着？先看见它，再允许它松一点。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-17',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '我不必想清楚所有事，才配拥有这一刻的平静。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-18',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '我看见你了。我允许这些发生，也给你支持。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-19',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '错过了一个睡眠窗口，还有下一个 90 分钟。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-20',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '困意来的时候，我就去接住它。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-21',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '看周平均，不纠结某一晚。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-22',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '不要一下子变好，我们先学会稳定下来。',
    source: '睡眠疗愈原创｜第一期睡眠陪伴营资料包',
  },
  {
    id: 'kernel-morning-23',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '先固定起床时间，再让身体慢慢找到节律。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-24',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '睡前半小时放下手机，是给今晚留一盏暗下来的灯。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-25',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '睡多睡少，都从接纳开始调整；不追求一步到位。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-26',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '醒来后的第一个 90 分钟，留给重要且不紧急的事。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-27',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '白天困了，也可以安心休息一会儿。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-28',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '日出而作，日落而息；我慢慢找回自己的节律。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-29',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '今天醒来，先对自己说一声：辛苦了。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-30',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '早起的黄金一小时，留给真正想去做的事。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-31',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '今天先把最重要的一件事，放进黄金一小时。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-32',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '今天有三件值得感谢的小事，哪怕都很小。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-33',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '今天我做成的那一点，也值得写进成功日记。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-34',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '我不用等到变好，才配记下自己的进步。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-35',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '我也谢谢今天努力撑过来的自己。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-36',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '三分钟，写下我想去的未来，然后做今天能做的一步。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-37',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '我想成为的样子，藏在今天这一小步里。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-38',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '我允许自己向往更好的生活，也允许它慢慢来。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-39',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '先调频，再做事：做之前，先深呼吸三次。',
    source: '睡眠疗愈原创',
  },
  {
    id: 'kernel-morning-40',
    kind: 'awareness',
    collection: 'original',
    morning: true,
    text: '低谷是此刻的位置，不是我一生的样子。',
    source: '睡眠疗愈原创',
  },
])

/**
 * All morning lines, including the frequency-tuning excerpts kept for the
 * "wish fulfilled" corner / later weeks.
 */
export const MORNING_QUOTES = Object.freeze(QUOTES.filter(quote => quote.morning === true))

/**
 * The after-save default pool: mindful, original and kernel lines. The
 * frequency-tuning excerpts stay in MORNING_QUOTES but are not mixed into
 * the moment right after pressing save.
 */
export const AFTER_SAVE_QUOTES = Object.freeze(MORNING_QUOTES.filter(quote => quoteCollection(quote) !== 'frequency'))

/**
 * Original, present-tense frequency-tuning lines for the date card.
 * They borrow the direct, choice-led cadence of Li Xinpin-style tuning
 * prompts, but are not quoted from her or attributed to her. The sequence is
 * deterministic: each local date maps to one line, and consecutive days never
 * repeat a line inside the 30-day cycle.
 */
export const DAILY_TUNING_LINES = Object.freeze([
  '今天，我先把注意力调到自己想去的方向。',
  '我想要的频率，不必等准备好了才开始。',
  '把注意力收回今天，我要的答案正在路上。',
  '先把自己调到喜欢的频道，再迎接今天。',
  '今天的好运，从我愿意相信的那一刻开始。',
  '我不等状态变好，我先发出好状态的频率。',
  '今天，我选择让自己发光，也允许别人看见。',
  '把心调到热爱上，今天会遇见同频的人和事。',
  '我值得的那些好事，正在向我的频率靠近。',
  '此刻的我，就已经足够开启闪闪发光的一天。',
  '我做回自己，世界会为这个频率让路。',
  '今天，我愿意把时间用在让我眼睛发亮的事情上。',
  '我想遇见怎样的世界，就先把自己活成那道风景。',
  '今天的我，不追着好运跑，我让自己成为好磁场。',
  '让好事不按我的时间表，却按我的心意抵达。',
  '今天，我把能量放在可能性上，而不是担心上。',
  '我轻轻一转念，今天就有了新的方向。',
  '我不是在等灵感，我正活成灵感本身。',
  '今天，我允许自己快乐，也允许快乐不请自来。',
  '我选择看见丰盛，于是丰盛开始向我显形。',
  '把喜欢的一天，从心里先过起来。',
  '今天，我要把最好奇的那颗心，带到每一件事里。',
  '我越清楚自己要什么，今天就越愿意为我开门。',
  '我不需要讨好世界，我只需要把自己的频率调准。',
  '今天，我选择全心投入，不着急，但一直向前。',
  '我先点亮自己，再让今天看见我。',
  '我的下一个好消息，正在和我对频。',
  '今天，我愿意为热爱留出位置，热爱就会回应我。',
  '我把相信放在前面，把顾虑轻轻放好。',
  '我此刻的选择，正在为今天写出新的剧本。',
])

/** Pick the tune-in line for a YYYY-MM-DD local calendar date. */
export function dailyTuningLine(date) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(date ?? ''))
  if (!match) return DAILY_TUNING_LINES[0]
  const [, year, month, day] = match
  const stamp = Date.UTC(Number(year), Number(month) - 1, Number(day))
  const canonical = new Date(stamp).toISOString().slice(0, 10)
  if (canonical !== date) return DAILY_TUNING_LINES[0]
  const dayNumber = Math.floor(stamp / 86400000)
  return DAILY_TUNING_LINES[((dayNumber % DAILY_TUNING_LINES.length) + DAILY_TUNING_LINES.length) % DAILY_TUNING_LINES.length]
}

export function quoteById(id) {
  return QUOTES.find(quote => quote.id === id) ?? null
}

/**
 * Short attribution for share cards and dialogs: an author name, plus the book
 * title when there is one. Second-hand notes, translators and chapter/edition
 * details stay in `quote.source` (the full provenance) and are not shown here.
 */
export function quoteSourceLabel(quote) {
  let label = String(quote?.source ?? '').split('｜')[0].trim()
  for (;;) {
    const next = label.replace(/\s*（[^（）]*）\s*$/u, '').trim()
    if (next === label) break
    label = next
  }

  const book = label.match(/^(.*?《[^》]+》)/u)
  if (book) return book[1].trim()

  return label
    .replace(/\s*(?:(?:19|20)\d{2}\s*年?\s*)?(?:分享|演讲|开示|访谈|讲座|晨起偈)$/u, '')
    .trim()
}

/** A display category for both new morning lines and the legacy quotes. */
export function quoteCollection(quote) {
  if (quote?.collection) return quote.collection
  if (typeof quote?.source === 'string' && quote.source.includes('原创')) return 'original'
  return 'classic'
}

/**
 * Pick a random morning quote, preferring lines not already given for another
 * date. Legacy quotes don't consume the morning pool.
 * Pass a deterministic `random` (0 ≤ r < 1) in tests.
 */
export function pickQuote(quotesByDate, random = Math.random) {
  const used = new Set(Object.values(quotesByDate || {}))
  const unused = AFTER_SAVE_QUOTES.filter(quote => !used.has(quote.id))
  const pool = unused.length > 0 ? unused : AFTER_SAVE_QUOTES
  const index = Math.max(0, Math.min(pool.length - 1, Math.floor(random() * pool.length)))
  return pool[index]
}
