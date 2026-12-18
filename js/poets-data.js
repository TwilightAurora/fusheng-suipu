/**
 * 《浮生岁谱》中国古代诗人词人享年数据集（共 54 位，16 岁至 88 岁）
 * 口径说明：
 * - age：统一采用现代周岁（卒年减生年）与用户输入年龄作公平比对
 * - traditionalAgeText：标注古籍/文学史常见传统虚岁享年及生卒约年说明
 * - chronologyYear：按生年排序用于「历史朝代轴」（公元前为负数）
 */
window.POETS_DATA = [
  {
    id: "xia-wanchun",
    name: "夏完淳",
    courtesy: "字存古",
    dynasty: "明",
    dynastyDetail: "明末",
    chronologyYear: 1631,
    yearsText: "1631 – 1647 年",
    age: 16,
    traditionalAgeText: "虚岁十七",
    portrait: "assets/portraits/xia-wanchun.jpg",
    bio: "五岁知五经、十四岁随父起兵抗清的江南神童，十六岁被俘于南京慷慨就义，留下泣血千古的少年绝唱。",
    resonanceQuote: {
      text: "三年羁旅客，今日又南冠。无限山河泪，谁言天地宽。",
      work: "《别云间》"
    },
    quotes: [
      {
        text: "三年羁旅客，今日又南冠。无限山河泪，谁言天地宽。",
        work: "《别云间》"
      },
      {
        text: "已知泉路近，欲别故乡难。毅魄归来日，灵旗空际看。",
        work: "《别云间》"
      }
    ]
  },
  {
    id: "wang-bo",
    name: "王勃",
    courtesy: "字子安 · 初唐四杰之首",
    dynasty: "唐",
    dynastyDetail: "初唐",
    chronologyYear: 650,
    yearsText: "约 650 – 676 年",
    age: 26,
    traditionalAgeText: "虚岁二十七",
    portrait: "assets/portraits/wang-bo.jpg",
    bio: "上元三年南下交趾探父，渡海溺水惊悸而逝，那篇惊艳千古的《滕王阁序》成为他青春的绝响。",
    resonanceQuote: {
      text: "闲云潭影日悠悠，物换星移几度秋。",
      work: "《滕王阁诗》"
    },
    quotes: [
      {
        text: "闲云潭影日悠悠，物换星移几度秋。阁中帝子今何在？槛外长江空自流。",
        work: "《滕王阁诗》"
      },
      {
        text: "天高地迥，觉宇宙之无穷；兴尽悲来，识盈虚之有数。",
        work: "《滕王阁序》"
      },
      {
        text: "盛筵难再，兰亭已矣，梓泽丘墟。",
        work: "《滕王阁序》"
      }
    ]
  },
  {
    id: "li-he",
    name: "李贺",
    courtesy: "字长吉 · 诗鬼",
    dynasty: "唐",
    dynastyDetail: "中唐",
    chronologyYear: 790,
    yearsText: "790 – 816 年",
    age: 26,
    traditionalAgeText: "虚岁二十七",
    portrait: "assets/portraits/li-he.jpg",
    bio: "每日骑驴觅句、呕心沥血投囊，年仅廿六便在病榻上恍见绯衣人召其赴天上作记，英年早夭。",
    resonanceQuote: {
      text: "况是青春日将暮，桃花乱落如红雨。",
      work: "《将进酒》"
    },
    quotes: [
      {
        text: "况是青春日将暮，桃花乱落如红雨。",
        work: "《将进酒》"
      },
      {
        text: "衰兰送客咸阳道，天若有情天亦老。",
        work: "《金铜仙人辞汉歌》"
      },
      {
        text: "少年心事当拏云，谁念幽寒坐呜呃。",
        work: "《致酒行》"
      }
    ]
  },
  {
    id: "yu-xuanji",
    name: "鱼玄机",
    courtesy: "字幼微 · 又字蕙兰",
    dynasty: "唐",
    dynastyDetail: "晚唐",
    chronologyYear: 844,
    yearsText: "约 844 – 约 871 年",
    age: 27,
    traditionalAgeText: "虚岁约二十八",
    portrait: "assets/portraits/yu-xuanji.jpg",
    bio: "晚唐才貌双绝的女冠诗人，与温庭筠诗酒唱和，留下“易求无价宝”的千古浩叹，年仅廿七便香消玉殒于长安。",
    resonanceQuote: {
      text: "易求无价宝，难得有情郎。枕上潜垂泪，花间暗断肠。",
      work: "《赠邻女》"
    },
    quotes: [
      {
        text: "易求无价宝，难得有情郎。枕上潜垂泪，花间暗断肠。",
        work: "《赠邻女》"
      },
      {
        text: "忆君心似西江水，日夜东流无歇时。",
        work: "《江陵愁望寄子安》"
      }
    ]
  },
  {
    id: "liu-xiyi",
    name: "刘希夷",
    courtesy: "字延之",
    dynasty: "唐",
    dynastyDetail: "初唐",
    chronologyYear: 651,
    yearsText: "约 651 – 约 679 年",
    age: 28,
    traditionalAgeText: "虚岁约二十九",
    portrait: "assets/portraits/liu-xiyi.jpg",
    bio: "因一句“岁岁年年人不同”道尽青春易老之痛，相传一语成谶，未及而立之年便惨遭横祸早逝。",
    resonanceQuote: {
      text: "年年岁岁花相似，岁岁年年人不同。",
      work: "《代悲白头翁》"
    },
    quotes: [
      {
        text: "年年岁岁花相似，岁岁年年人不同。寄言全盛红颜子，应怜半死白头翁。",
        work: "《代悲白头翁》"
      },
      {
        text: "洛阳城东桃李花，飞来飞去落谁家？洛阳女儿好颜色，坐见落花长叹息。",
        work: "《代悲白头翁》"
      }
    ]
  },
  {
    id: "nalan-xingde",
    name: "纳兰性德",
    courtesy: "字容若 · 号楞伽山人",
    dynasty: "清",
    dynastyDetail: "清初",
    chronologyYear: 1655,
    yearsText: "1655 – 1685 年",
    age: 30,
    traditionalAgeText: "虚岁三十一",
    portrait: "assets/portraits/nalan-xingde.jpg",
    bio: "满清第一词人，虽身处宰相府第、扈从御前，却一生为情深与悼亡所困，三十岁染寒疾骤逝。",
    resonanceQuote: {
      text: "被酒莫惊春睡重，赌书消得泼茶香，当时只道是寻常。",
      work: "《浣溪沙》"
    },
    quotes: [
      {
        text: "被酒莫惊春睡重，赌书消得泼茶香，当时只道是寻常。",
        work: "《浣溪沙》"
      },
      {
        text: "人生若只如初见，何事秋风悲画扇。等闲变却故人心，却道故人心易变。",
        work: "《木兰花·拟古决绝词柬友》"
      },
      {
        text: "我是人间惆怅客，知君何事泪纵横，断肠声里忆平生。",
        work: "《浣溪沙》"
      }
    ]
  },
  {
    id: "jia-yi",
    name: "贾谊",
    courtesy: "世称贾生 · 洛阳才子",
    dynasty: "汉",
    dynastyDetail: "西汉",
    chronologyYear: -200,
    yearsText: "前 200 – 前 168 年",
    age: 32,
    traditionalAgeText: "虚岁三十三",
    portrait: "assets/portraits/jia-yi.jpg",
    bio: "二十岁受汉文帝召为博士，才冠一时却遭外放长沙，后因梁怀王坠马自责哭泣年余，三十二岁忧伤早逝。",
    resonanceQuote: {
      text: "其生若浮兮，其死若休；澹乎若深渊之静，泛乎若不系之舟。",
      work: "《鵩鸟赋》"
    },
    quotes: [
      {
        text: "其生若浮兮，其死若休；澹乎若深渊之静，泛乎若不系之舟。",
        work: "《鵩鸟赋》"
      },
      {
        text: "天地为炉兮，造化为工；阴阳为炭兮，万物为铜。",
        work: "《鵩鸟赋》"
      }
    ]
  },
  {
    id: "huang-jingren",
    name: "黄景仁",
    courtesy: "字汉镛 · 号仲则",
    dynasty: "清",
    dynastyDetail: "清中期",
    chronologyYear: 1749,
    yearsText: "1749 – 1783 年",
    age: 34,
    traditionalAgeText: "虚岁三十五",
    portrait: "assets/portraits/huang-jingren.jpg",
    bio: "乾隆年间惊才绝艳的寒士诗人，半生饥驱奔走，三十四岁抱病出关筹资，风雪中客死解州旅舍。",
    resonanceQuote: {
      text: "似此星辰非昨夜，为谁风露立中宵。",
      work: "《绮怀·其十五》"
    },
    quotes: [
      {
        text: "似此星辰非昨夜，为谁风露立中宵。",
        work: "《绮怀·其十五》"
      },
      {
        text: "十有九人堪白眼，百无一用是书生。",
        work: "《杂感》"
      },
      {
        text: "莫因诗卷愁成谶，春鸟秋虫自作声。",
        work: "《少年行》"
      }
    ]
  },
  {
    id: "xie-tiao",
    name: "谢朓",
    courtesy: "字玄晖 · 世称小谢",
    dynasty: "南北朝",
    dynastyDetail: "南朝齐",
    chronologyYear: 464,
    yearsText: "464 – 499 年",
    age: 35,
    traditionalAgeText: "虚岁三十六",
    portrait: "assets/portraits/xie-tiao.jpg",
    bio: "令李白一生倾倒的“中间小谢又清发”，以清新澄澈的山水诗惊艳齐梁，三十五岁卷入朝堂政争下狱含冤而死。",
    resonanceQuote: {
      text: "余霞散成绮，澄江静如练。",
      work: "《晚登三山还望京邑》"
    },
    quotes: [
      {
        text: "余霞散成绮，澄江静如练。喧鸟覆春洲，杂英满芳甸。",
        work: "《晚登三山还望京邑》"
      },
      {
        text: "天际识归舟，云中辨江树。",
        work: "《之宣城郡出新林浦向板桥》"
      }
    ]
  },
  {
    id: "gao-qi",
    name: "高启",
    courtesy: "字季迪 · 号青丘子",
    dynasty: "明",
    dynastyDetail: "明初",
    chronologyYear: 1336,
    yearsText: "1336 – 1374 年",
    age: 38,
    traditionalAgeText: "虚岁三十九",
    portrait: "assets/portraits/gao-qi.jpg",
    bio: "被推为有明一代诗人之冠，辞官归隐苏州青丘授徒自给，却因替魏观撰上梁文触怒朱元璋，三十八岁惨遭腰斩于南京。",
    resonanceQuote: {
      text: "雪满山中高士卧，月明林下美人来。",
      work: "《梅花九首·其一》"
    },
    quotes: [
      {
        text: "雪满山中高士卧，月明林下美人来。",
        work: "《梅花九首·其一》"
      },
      {
        text: "渡水复渡水，看花还看花。春风江上路，不觉到君家。",
        work: "《寻胡隐君》"
      }
    ]
  },
  {
    id: "yue-fei",
    name: "岳飞",
    courtesy: "字鹏举 · 谥武穆",
    dynasty: "宋",
    dynastyDetail: "南宋",
    chronologyYear: 1103,
    yearsText: "1103 – 1142 年",
    age: 39,
    traditionalAgeText: "虚岁四十",
    portrait: "assets/portraits/yue-fei.jpg",
    bio: "文武双全的抗金名将，写下千古最强惜时呐喊“莫等闲、白了少年头”，却在北伐功成前夕蒙冤，三十九岁命陨风波亭。",
    resonanceQuote: {
      text: "莫等闲、白了少年头，空悲切！",
      work: "《满江红》"
    },
    quotes: [
      {
        text: "三十功名尘与土，八千里路云和月。莫等闲、白了少年头，空悲切！",
        work: "《满江红》"
      },
      {
        text: "欲将心事付瑶琴。知音少，弦断有谁听。",
        work: "《小重山》"
      }
    ]
  },
  {
    id: "cao-zhi",
    name: "曹植",
    courtesy: "字子建 · 陈思王",
    dynasty: "三国·魏",
    dynastyDetail: "建安",
    chronologyYear: 192,
    yearsText: "192 – 232 年",
    age: 40,
    traditionalAgeText: "虚岁四十一",
    portrait: "assets/portraits/cao-zhi.jpg",
    bio: "才高八斗的少年贵公子，后半生屡遭猜忌迁封，壮志难酬，刚满不惑之年便在孤寂抑郁中病逝。",
    resonanceQuote: {
      text: "惊风飘白日，光景驰西流。",
      work: "《箜篌引》"
    },
    quotes: [
      {
        text: "惊风飘白日，光景驰西流。",
        work: "《箜篌引》"
      },
      {
        text: "天地无终极，人命若朝霜。",
        work: "《送应氏·其二》"
      },
      {
        text: "盛年处房室，中夜起长叹。",
        work: "《美女篇》"
      }
    ]
  },
  {
    id: "li-yu",
    name: "李煜",
    courtesy: "字重光 · 南唐后主",
    dynasty: "五代·南唐",
    dynastyDetail: "五代十国",
    chronologyYear: 937,
    yearsText: "937 – 978 年",
    age: 41,
    traditionalAgeText: "虚岁四十二",
    portrait: "assets/portraits/li-yu.jpg",
    bio: "从江南风流词帝沦为汴京阶下囚徒，四十一岁七夕生辰作《虞美人》追怀故国朱颜，旋即命陨异乡。",
    resonanceQuote: {
      text: "林花谢了春红，太匆匆。无奈朝来寒雨晚来风。",
      work: "《相见欢》"
    },
    quotes: [
      {
        text: "林花谢了春红，太匆匆。无奈朝来寒雨晚来风。",
        work: "《相见欢》"
      },
      {
        text: "雕栏玉砌应犹在，只是朱颜改。问君能有几多愁？恰似一江春水向东流。",
        work: "《虞美人》"
      },
      {
        text: "流水落花春去也，天上人间。",
        work: "《浪淘沙令》"
      }
    ]
  },
  {
    id: "chen-ziang",
    name: "陈子昂",
    courtesy: "字伯玉 · 陈拾遗",
    dynasty: "唐",
    dynastyDetail: "初唐",
    chronologyYear: 659,
    yearsText: "约 659 – 702 年",
    age: 43,
    traditionalAgeText: "虚岁约四十四",
    portrait: "assets/portraits/chen-ziang.jpg",
    bio: "登幽州台一哭振起盛唐风骨的诗歌革新先驱，辞官归乡侍父期间遭县令罗织构陷，四十三岁愤懑死于狱中。",
    resonanceQuote: {
      text: "前不见古人，后不见来者。念天地之悠悠，独怆然而涕下！",
      work: "《登幽州台歌》"
    },
    quotes: [
      {
        text: "前不见古人，后不见来者。念天地之悠悠，独怆然而涕下！",
        work: "《登幽州台歌》"
      },
      {
        text: "兰若生春夏，芊蔚何青青……白日每不归，青阳时暮矣！",
        work: "《感遇诗三十八首·其二》"
      }
    ]
  },
  {
    id: "li-shangyin",
    name: "李商隐",
    courtesy: "字义山 · 号玉谿生",
    dynasty: "唐",
    dynastyDetail: "晚唐",
    chronologyYear: 813,
    yearsText: "约 813 – 约 858 年",
    age: 45,
    traditionalAgeText: "虚岁约四十六",
    portrait: "assets/portraits/li-shangyin.jpg",
    bio: "身陷晚唐朋党夹缝，一生漂泊幕府、痛失爱侣，四十五岁罢职归郑州，在“一弦一柱思华年”的追忆中病故。",
    resonanceQuote: {
      text: "向晚意不适，驱车登古原。夕阳无限好，只是近黄昏。",
      work: "《登乐游原》"
    },
    quotes: [
      {
        text: "向晚意不适，驱车登古原。夕阳无限好，只是近黄昏。",
        work: "《登乐游原》"
      },
      {
        text: "锦瑟无端五十弦，一弦一柱思华年。",
        work: "《锦瑟》"
      },
      {
        text: "春心莫共花争发，一寸相思一寸灰。",
        work: "《无题·飒飒东风细雨来》"
      }
    ]
  },
  {
    id: "liu-zongyuan",
    name: "柳宗元",
    courtesy: "字子厚 · 柳河东",
    dynasty: "唐",
    dynastyDetail: "中唐",
    chronologyYear: 773,
    yearsText: "773 – 819 年",
    age: 46,
    traditionalAgeText: "虚岁四十七",
    portrait: "assets/portraits/liu-zongyuan.jpg",
    bio: "永贞革新败后贬谪永州、柳州十四载，将满腔孤愤化入山水奇文，四十六岁病逝于荒远柳州任上。",
    resonanceQuote: {
      text: "千山鸟飞绝，万径人踪灭。孤舟蓑笠翁，独钓寒江雪。",
      work: "《江雪》"
    },
    quotes: [
      {
        text: "千山鸟飞绝，万径人踪灭。孤舟蓑笠翁，独钓寒江雪。",
        work: "《江雪》"
      },
      {
        text: "城上高楼接大荒，海天愁思正茫茫。惊风乱飐芙蓉水，密雨斜侵薜荔墙。",
        work: "《登柳州城楼寄漳汀封连四州》"
      }
    ]
  },
  {
    id: "wen-tianxiang",
    name: "文天祥",
    courtesy: "字宋瑞 · 号文山",
    dynasty: "宋",
    dynastyDetail: "南宋末",
    chronologyYear: 1236,
    yearsText: "1236 – 1283 年",
    age: 47,
    traditionalAgeText: "虚岁四十八",
    portrait: "assets/portraits/wen-tianxiang.jpg",
    bio: "状元及第的南宋末代右丞相，兵败被囚元大都土牢四年威武不屈，四十七岁从容南拜赴死，正气长存天地。",
    resonanceQuote: {
      text: "山河破碎风飘絮，身世浮沉雨打萍。",
      work: "《过零丁洋》"
    },
    quotes: [
      {
        text: "山河破碎风飘絮，身世浮沉雨打萍……人生自古谁无死？留取丹心照汗青。",
        work: "《过零丁洋》"
      },
      {
        text: "风檐展书读，古道照颜色。",
        work: "《正气歌》"
      }
    ]
  },
  {
    id: "xie-lingyun",
    name: "谢灵运",
    courtesy: "小名客儿 · 谢康乐",
    dynasty: "南北朝",
    dynastyDetail: "南朝宋",
    chronologyYear: 385,
    yearsText: "385 – 433 年",
    age: 48,
    traditionalAgeText: "虚岁四十九",
    portrait: "assets/portraits/xie-lingyun.jpg",
    bio: "中国山水诗开山鼻祖，才高气傲纵情山水，晚岁屡遭贬斥，四十八岁于广州弃市前犹慷慨作临终诗，神色自若。",
    resonanceQuote: {
      text: "明月照积雪，朔风劲且哀。运往无淹物，年逝觉已催。",
      work: "《岁暮》"
    },
    quotes: [
      {
        text: "明月照积雪，朔风劲且哀。运往无淹物，年逝觉已催。",
        work: "《岁暮》"
      },
      {
        text: "池塘生春草，园柳变鸣禽。",
        work: "《登池上楼》"
      }
    ]
  },
  {
    id: "du-mu",
    name: "杜牧",
    courtesy: "字牧之 · 小杜",
    dynasty: "唐",
    dynastyDetail: "晚唐",
    chronologyYear: 803,
    yearsText: "803 – 852 年",
    age: 49,
    traditionalAgeText: "虚岁五十",
    portrait: "assets/portraits/du-mu.jpg",
    bio: "曾策马扬州春风十里，亦怀经邦论兵之志；年近半百预知大限将至，自撰墓志、焚尽大半诗稿后潇洒辞世。",
    resonanceQuote: {
      text: "公道世间惟白发，贵人头上不曾饶。",
      work: "《送隐者一绝》"
    },
    quotes: [
      {
        text: "公道世间惟白发，贵人头上不曾饶。",
        work: "《送隐者一绝》"
      },
      {
        text: "十年一觉扬州梦，赢得青楼薄幸名。",
        work: "《遣怀》"
      },
      {
        text: "砌下梨花一堆雪，明年谁此凭栏干。",
        work: "《初冬夜饮》"
      }
    ]
  },
  {
    id: "cui-hao",
    name: "崔颢",
    courtesy: "汴州才子",
    dynasty: "唐",
    dynastyDetail: "盛唐",
    chronologyYear: 704,
    yearsText: "约 704 – 754 年",
    age: 50,
    traditionalAgeText: "虚岁约五十一",
    portrait: "assets/portraits/cui-hao.jpg",
    bio: "凭一首《黄鹤楼》令李白搁笔叹服“崔颢题诗在上头”，刚满知天命之年便于长安病逝。",
    resonanceQuote: {
      text: "黄鹤一去不复返，白云千载空悠悠。",
      work: "《黄鹤楼》"
    },
    quotes: [
      {
        text: "昔人已乘黄鹤去，此地空余黄鹤楼。黄鹤一去不复返，白云千载空悠悠。",
        work: "《黄鹤楼》"
      },
      {
        text: "日暮乡关何处是？烟波江上使人愁。",
        work: "《黄鹤楼》"
      }
    ]
  },
  {
    id: "meng-haoran",
    name: "孟浩然",
    courtesy: "字浩然 · 孟襄阳",
    dynasty: "唐",
    dynastyDetail: "盛唐",
    chronologyYear: 689,
    yearsText: "689 – 740 年",
    age: 51,
    traditionalAgeText: "虚岁五十二",
    portrait: "assets/portraits/meng-haoran.jpg",
    bio: "终身布衣隐居鹿门山，风流潇洒为李白所倾慕；五十一岁好友王昌龄途经襄阳，欢饮食鲜引动背疽疾发而逝。",
    resonanceQuote: {
      text: "人事有代谢，往来成古今。江山留胜迹，我辈复登临。",
      work: "《与诸子登岘山》"
    },
    quotes: [
      {
        text: "人事有代谢，往来成古今。江山留胜迹，我辈复登临。",
        work: "《与诸子登岘山》"
      },
      {
        text: "日暮征帆何处泊？天涯一望断人肠。",
        work: "《送杜十四之江南》"
      }
    ]
  },
  {
    id: "qin-guan",
    name: "秦观",
    courtesy: "字少游 · 号淮海居士",
    dynasty: "宋",
    dynastyDetail: "北宋",
    chronologyYear: 1049,
    yearsText: "1049 – 1100 年",
    age: 51,
    traditionalAgeText: "虚岁五十二",
    portrait: "assets/portraits/qin-guan.jpg",
    bio: "苏门四学士中最是多情婉约的词心，晚岁连遭远贬横州、雷州，北归途中于藤州光华亭索水欲饮，含笑而卒。",
    resonanceQuote: {
      text: "韶华不为少年留。恨悠悠，几时休。",
      work: "《江城子》"
    },
    quotes: [
      {
        text: "韶华不为少年留。恨悠悠，几时休。飞絮落花时候、一登楼。",
        work: "《江城子》"
      },
      {
        text: "两情若是久长时，又岂在朝朝暮暮。",
        work: "《鹊桥仙》"
      },
      {
        text: "雾失楼台，月迷津渡。桃源望断无寻处。",
        work: "《踏莎行·郴州旅舍》"
      }
    ]
  },
  {
    id: "yuan-zhen",
    name: "元稹",
    courtesy: "字微之",
    dynasty: "唐",
    dynastyDetail: "中唐",
    chronologyYear: 779,
    yearsText: "779 – 831 年",
    age: 52,
    traditionalAgeText: "虚岁五十三",
    portrait: "assets/portraits/yuan-zhen.jpg",
    bio: "与白居易并称“元白”的深情才子，写尽天下悼亡之痛，五十二岁暴疾卒于武昌任上，令白居易苦叹“君埋泉下泥销骨”。",
    resonanceQuote: {
      text: "曾经沧海难为水，除却巫山不是云。",
      work: "《离思五首·其四》"
    },
    quotes: [
      {
        text: "曾经沧海难为水，除却巫山不是云。取次花丛懒回顾，半缘修道半缘君。",
        work: "《离思五首·其四》"
      },
      {
        text: "惟将终夜长开眼，报答平生未展眉。",
        work: "《遣悲怀三首·其三》"
      }
    ]
  },
  {
    id: "liu-guo",
    name: "刘过",
    courtesy: "字改之 · 号龙洲道人",
    dynasty: "宋",
    dynastyDetail: "南宋",
    chronologyYear: 1154,
    yearsText: "1154 – 1206 年",
    age: 52,
    traditionalAgeText: "虚岁五十三",
    portrait: "assets/portraits/liu-guo.jpg",
    bio: "辛弃疾门下豪侠狂逸的布衣词客，一句“终不似，少年游”道尽古今中年人的青春怅惘，五十二岁客死昆山。",
    resonanceQuote: {
      text: "欲买桂花同载酒，终不似，少年游。",
      work: "《唐多令·芦叶满汀洲》"
    },
    quotes: [
      {
        text: "欲买桂花同载酒，终不似，少年游。",
        work: "《唐多令·芦叶满汀洲》"
      },
      {
        text: "芦叶满汀洲，寒沙带浅流。二十年重过南楼。柳下系船犹未稳，能几日，又中秋。",
        work: "《唐多令·芦叶满汀洲》"
      }
    ]
  },
  {
    id: "tang-yin",
    name: "唐寅",
    courtesy: "字伯虎 · 号六如居士",
    dynasty: "明",
    dynastyDetail: "明中期",
    chronologyYear: 1470,
    yearsText: "1470 – 1524 年",
    age: 54,
    traditionalAgeText: "实满五十三周岁 · 虚岁五十四",
    portrait: "assets/portraits/tang-yin.jpg",
    bio: "二十九岁遭科场案牵连削籍，自此绝意仕途，于苏州桃花坞卖画买醉，五十四岁贫病中留绝笔“生在阳间有散场”归去。",
    resonanceQuote: {
      text: "古人今人若流水，共看明月皆如此。",
      work: "《把酒对月歌》"
    },
    quotes: [
      {
        text: "古人今人若流水，共看明月皆如此。唯愿当歌对酒时，月光长照金樽里。",
        work: "《把酒对月歌》"
      },
      {
        text: "但愿老死花酒间，不愿鞠躬车马前……不见五陵豪杰墓，无花无酒锄作田。",
        work: "《桃花庵歌》"
      }
    ]
  },
  {
    id: "cen-shen",
    name: "岑参",
    courtesy: "岑嘉州",
    dynasty: "唐",
    dynastyDetail: "盛唐",
    chronologyYear: 715,
    yearsText: "约 715 – 770 年",
    age: 55,
    traditionalAgeText: "虚岁约五十六",
    portrait: "assets/portraits/cen-shen.jpg",
    bio: "两度出塞纵马天山奇寒的盛唐边塞诗雄，晚岁罢嘉州刺史东归受阻兵乱，五十五岁客死成都旅舍。",
    resonanceQuote: {
      text: "故园东望路漫漫，双袖龙钟泪不干。",
      work: "《逢入京使》"
    },
    quotes: [
      {
        text: "故园东望路漫漫，双袖龙钟泪不干。马上相逢无纸笔，凭君传语报平安。",
        work: "《逢入京使》"
      },
      {
        text: "忽如一夜春风来，千树万树梨花开。",
        work: "《白雪歌送武判官归京》"
      }
    ]
  },
  {
    id: "jiang-jie",
    name: "蒋捷",
    courtesy: "字胜欲 · 号竹山",
    dynasty: "宋",
    dynastyDetail: "宋末元初",
    chronologyYear: 1245,
    yearsText: "约 1245 – 约 1301 年",
    age: 56,
    traditionalAgeText: "虚岁约五十七",
    portrait: "assets/portraits/jiang-jie.jpg",
    bio: "刚中进士五年便逢南宋覆亡，从此隐居太湖竹山终生不仕元朝，在孤舟僧庐的听雨声中写尽一生流光。",
    resonanceQuote: {
      text: "流光容易把人抛，红了樱桃，绿了芭蕉。",
      work: "《一剪梅·舟过吴江》"
    },
    quotes: [
      {
        text: "流光容易把人抛，红了樱桃，绿了芭蕉。",
        work: "《一剪梅·舟过吴江》"
      },
      {
        text: "少年听雨歌楼上，红烛昏罗帐。壮年听雨客舟中，江阔云低、断雁叫西风。而今听雨僧庐下，鬓已星星也。",
        work: "《虞美人·听雨》"
      }
    ]
  },
  {
    id: "feng-yansi",
    name: "冯延巳",
    courtesy: "字正中",
    dynasty: "五代·南唐",
    dynastyDetail: "五代十国",
    chronologyYear: 903,
    yearsText: "903 – 960 年",
    age: 57,
    traditionalAgeText: "虚岁五十八",
    portrait: "assets/portraits/feng-yansi.jpg",
    bio: "官至南唐宰相的词坛大家，上承花间、下启北宋晏欧，在南唐暮春里写尽“镜里朱颜瘦”的幽愁，五十七岁病卒。",
    resonanceQuote: {
      text: "日日花前常病酒，敢辞镜里朱颜瘦。",
      work: "《鹊踏枝》"
    },
    quotes: [
      {
        text: "日日花前常病酒，敢辞镜里朱颜瘦。",
        work: "《鹊踏枝》"
      },
      {
        text: "风乍起，吹皱一池春水。",
        work: "《谒金门》"
      }
    ]
  },
  {
    id: "du-fu",
    name: "杜甫",
    courtesy: "字子美 · 诗圣",
    dynasty: "唐",
    dynastyDetail: "盛唐",
    chronologyYear: 712,
    yearsText: "712 – 770 年",
    age: 58,
    traditionalAgeText: "虚岁五十九",
    portrait: "assets/portraits/du-fu.jpg",
    bio: "一生见证开元全盛与安史山河破碎，感叹“人生七十古来稀”，自己却在五十八岁冬病逝于湘江漂泊的一叶孤舟之上。",
    resonanceQuote: {
      text: "少壮能几时，鬓发各已苍！",
      work: "《赠卫八处士》"
    },
    quotes: [
      {
        text: "酒债寻常行处有，人生七十古来稀。",
        work: "《曲江二首·其二》"
      },
      {
        text: "少壮能几时，鬓发各已苍！访旧半为鬼，惊呼热中肠。",
        work: "《赠卫八处士》"
      },
      {
        text: "无边落木萧萧下，不尽长江滚滚来。万里悲秋常作客，百年多病独登台。",
        work: "《登高》"
      }
    ]
  },
  {
    id: "wang-wei",
    name: "王维",
    courtesy: "字摩诘 · 诗佛",
    dynasty: "唐",
    dynastyDetail: "盛唐",
    chronologyYear: 701,
    yearsText: "约 701 – 761 年",
    age: 60,
    traditionalAgeText: "虚岁六十一（一说六十三）",
    portrait: "assets/portraits/wang-wei.jpg",
    bio: "少年曾赋豪侠意气，晚岁半官半隐辋川山林参禅悟道，六十岁临终从容作书辞别亲友，停笔安然而逝。",
    resonanceQuote: {
      text: "行到水穷处，坐看云起时。",
      work: "《终南别业》"
    },
    quotes: [
      {
        text: "晚年惟好静，万事不关心。",
        work: "《酬张少府》"
      },
      {
        text: "行到水穷处，坐看云起时。",
        work: "《终南别业》"
      },
      {
        text: "君自故乡来，应知故乡事。来日绮窗前，寒梅著花未？",
        work: "《杂诗·其二》"
      }
    ]
  },
  {
    id: "huang-tingjian",
    name: "黄庭坚",
    courtesy: "字鲁直 · 号山谷道人",
    dynasty: "宋",
    dynastyDetail: "北宋",
    chronologyYear: 1045,
    yearsText: "1045 – 1105 年",
    age: 60,
    traditionalAgeText: "虚岁六十一",
    portrait: "assets/portraits/huang-tingjian.jpg",
    bio: "与苏轼并称“苏黄”的江西诗派宗祖，一句“江湖夜雨十年灯”道尽半生契阔，花甲之年远贬宜州戍楼安然病逝。",
    resonanceQuote: {
      text: "桃李春风一杯酒，江湖夜雨十年灯。",
      work: "《寄黄几复》"
    },
    quotes: [
      {
        text: "桃李春风一杯酒，江湖夜雨十年灯。",
        work: "《寄黄几复》"
      },
      {
        text: "春归何处？寂寞无行路。若有人知春去处，唤取归来同住。",
        work: "《清平乐》"
      }
    ]
  },
  {
    id: "li-bai",
    name: "李白",
    courtesy: "字太白 · 号青莲居士 · 诗仙",
    dynasty: "唐",
    dynastyDetail: "盛唐",
    chronologyYear: 701,
    yearsText: "701 – 762 年",
    age: 61,
    traditionalAgeText: "虚岁六十二",
    portrait: "assets/portraits/li-bai.jpg",
    bio: "仗剑去国、绣口一吐便是半个盛唐，暮年历经流放夜郎遇赦，六十一岁在安徽当涂病逝，留下“水中捉月”的浪漫传说。",
    resonanceQuote: {
      text: "君不见高堂明镜悲白发，朝如青丝暮成雪。",
      work: "《将进酒》"
    },
    quotes: [
      {
        text: "君不见高堂明镜悲白发，朝如青丝暮成雪。人生得意须尽欢，莫使金樽空对月。",
        work: "《将进酒》"
      },
      {
        text: "弃我去者，昨日之日不可留；乱我心者，今日之日多烦忧。",
        work: "《宣州谢朓楼饯别校书叔云》"
      },
      {
        text: "夫天地者，万物之逆旅也；光阴者，百代之过客也。而浮生若梦，为欢几何？",
        work: "《春夜宴从弟桃花园序》"
      }
    ]
  },
  {
    id: "qu-yuan",
    name: "屈原",
    courtesy: "名平 · 字原 · 楚辞之祖",
    dynasty: "先秦",
    dynastyDetail: "战国·楚",
    chronologyYear: -340,
    yearsText: "约前 340 – 前 278 年",
    age: 62,
    traditionalAgeText: "虚岁约六十三",
    portrait: "assets/portraits/qu-yuan.jpg",
    bio: "中国浪漫主义诗歌源头，最早写下“恐美人之迟暮”的时间焦虑；六十二岁闻秦军破郢都，怀石自沉汨罗江以身殉国。",
    resonanceQuote: {
      text: "日月忽其不淹兮，春与秋其代序。惟草木之零落兮，恐美人之迟暮。",
      work: "《离骚》"
    },
    quotes: [
      {
        text: "日月忽其不淹兮，春与秋其代序。惟草木之零落兮，恐美人之迟暮。",
        work: "《离骚》"
      },
      {
        text: "老冉冉其将至兮，恐修名之不立。",
        work: "《离骚》"
      },
      {
        text: "路曼曼其修远兮，吾将上下而求索。",
        work: "《离骚》"
      }
    ]
  },
  {
    id: "tao-yuanming",
    name: "陶渊明",
    courtesy: "字元亮 · 号五柳先生",
    dynasty: "魏晋",
    dynastyDetail: "东晋",
    chronologyYear: 365,
    yearsText: "约 365 – 427 年",
    age: 62,
    traditionalAgeText: "虚岁六十三",
    portrait: "assets/portraits/tao-yuanming.jpg",
    bio: "四十一岁辞彭泽令归隐南山，躬耕饮酒二十余载，六十二岁自写《挽歌诗》“亲戚或余悲，他人亦已歌”坦然谢世。",
    resonanceQuote: {
      text: "盛年不重来，一日难再晨。及时当勉励，岁月不待人。",
      work: "《杂诗·其一》"
    },
    quotes: [
      {
        text: "盛年不重来，一日难再晨。及时当勉励，岁月不待人。",
        work: "《杂诗·其一》"
      },
      {
        text: "寓形宇内复几时，曷不委心任去留？",
        work: "《归去来兮辞》"
      },
      {
        text: "采菊东篱下，悠然见南山。",
        work: "《饮酒·其五》"
      }
    ]
  },
  {
    id: "fan-zhongyan",
    name: "范仲淹",
    courtesy: "字希文 · 范文正公",
    dynasty: "宋",
    dynastyDetail: "北宋",
    chronologyYear: 989,
    yearsText: "989 – 1052 年",
    age: 63,
    traditionalAgeText: "虚岁六十四",
    portrait: "assets/portraits/fan-zhongyan.jpg",
    bio: "出将入相、戍守西北边塞写下“将军白发征夫泪”，一生先忧后乐，六十三岁扶疾赴颍州途中病逝于徐州。",
    resonanceQuote: {
      text: "羌管悠悠霜满地，人不寐，将军白发征夫泪。",
      work: "《渔家傲·秋思》"
    },
    quotes: [
      {
        text: "浊酒一杯家万里，燕然未勒归无计。羌管悠悠霜满地，人不寐，将军白发征夫泪。",
        work: "《渔家傲·秋思》"
      },
      {
        text: "碧云天，黄叶地，秋色连波，波上寒烟翠……明月楼高休独倚，酒入愁肠，化作相思泪。",
        work: "《苏幕遮·怀旧》"
      }
    ]
  },
  {
    id: "yan-shu",
    name: "晏殊",
    courtesy: "字同叔 · 临川先生",
    dynasty: "宋",
    dynastyDetail: "北宋",
    chronologyYear: 991,
    yearsText: "991 – 1055 年",
    age: 64,
    traditionalAgeText: "虚岁六十五",
    portrait: "assets/portraits/yan-shu.jpg",
    bio: "十四岁以神童入仕，官至北宋宰相、提携范仲淹与欧阳修，一生富贵顺遂，却把有限年光叹得最是温婉深沉。",
    resonanceQuote: {
      text: "无可奈何花落去，似曾相识燕归来。",
      work: "《浣溪沙》"
    },
    quotes: [
      {
        text: "无可奈何花落去，似曾相识燕归来。小园香径独徘徊。",
        work: "《浣溪沙》"
      },
      {
        text: "一向年光有限身，等闲离别易销魂，酒筵歌席莫辞频。满目山河空念远，落花风雨更伤春，不如怜取眼前人。",
        work: "《浣溪沙》"
      }
    ]
  },
  {
    id: "su-shi",
    name: "苏轼",
    courtesy: "字子瞻 · 号东坡居士",
    dynasty: "宋",
    dynastyDetail: "北宋",
    chronologyYear: 1037,
    yearsText: "1037 – 1101 年",
    age: 64,
    traditionalAgeText: "虚岁六十六",
    portrait: "assets/portraits/su-shi.jpg",
    bio: "半生贬谪黄州、惠州、儋州直到天涯海角，仍高歌“诗酒趁年华”；六十四岁遇赦北归途中病逝常州，留下“着力即差”四字潇洒离场。",
    resonanceQuote: {
      text: "休对故人思故国，且将新火试新茶。诗酒趁年华。",
      work: "《望江南·超然台作》"
    },
    quotes: [
      {
        text: "休对故人思故国，且将新火试新茶。诗酒趁年华。",
        work: "《望江南·超然台作》"
      },
      {
        text: "人生如逆旅，我亦是行人。",
        work: "《临江仙·送钱穆父》"
      },
      {
        text: "世事一场大梦，人生几度秋凉？夜来风叶已鸣廊，看取眉头鬓上。",
        work: "《西江月》"
      }
    ]
  },
  {
    id: "cao-cao",
    name: "曹操",
    courtesy: "字孟德 · 魏武帝",
    dynasty: "汉末三国",
    dynastyDetail: "东汉末",
    chronologyYear: 155,
    yearsText: "155 – 220 年",
    age: 65,
    traditionalAgeText: "虚岁六十六",
    portrait: "assets/portraits/cao-cao.jpg",
    bio: "横槊赋诗的一代枭雄，既悲叹“譬如朝露，去日苦多”，又高唱“烈士暮年，壮心不已”，六十五岁病逝洛阳，遗令分香卖履。",
    resonanceQuote: {
      text: "对酒当歌，人生几何！譬如朝露，去日苦多。",
      work: "《短歌行》"
    },
    quotes: [
      {
        text: "对酒当歌，人生几何！譬如朝露，去日苦多。",
        work: "《短歌行》"
      },
      {
        text: "老骥伏枥，志在千里；烈士暮年，壮心不已。",
        work: "《龟虽寿》"
      }
    ]
  },
  {
    id: "ouyang-xiu",
    name: "欧阳修",
    courtesy: "字永叔 · 号醉翁、六一居士",
    dynasty: "宋",
    dynastyDetail: "北宋",
    chronologyYear: 1007,
    yearsText: "1007 – 1072 年",
    age: 65,
    traditionalAgeText: "虚岁六十六",
    portrait: "assets/portraits/ouyang-xiu.jpg",
    bio: "北宋文坛领袖，晚年退居颍州，于万卷藏书、金石琴棋与一壶酒中自号“六一居士”，六十五岁安然辞世。",
    resonanceQuote: {
      text: "今年花胜去年红。可惜明年花更好，知与谁同？",
      work: "《浪淘沙·把酒祝东风》"
    },
    quotes: [
      {
        text: "今年花胜去年红。可惜明年花更好，知与谁同？",
        work: "《浪淘沙·把酒祝东风》"
      },
      {
        text: "尊前拟把归期说，未语春容先惨咽。人生自是有情痴，此恨不关风与月。",
        work: "《玉楼春》"
      },
      {
        text: "离愁渐远渐无穷，迢迢不断如春水。",
        work: "《踏莎行》"
      }
    ]
  },
  {
    id: "wang-anshi",
    name: "王安石",
    courtesy: "字介甫 · 号半山",
    dynasty: "宋",
    dynastyDetail: "北宋",
    chronologyYear: 1021,
    yearsText: "1021 – 1086 年",
    age: 65,
    traditionalAgeText: "虚岁六十六",
    portrait: "assets/portraits/wang-anshi.jpg",
    bio: "变法震动天下的北宋名相，晚岁退居江宁半山园骑驴穿行钟山林壑，于六十五岁春暮看破荣辱淡然长逝。",
    resonanceQuote: {
      text: "春风又绿江南岸，明月何时照我还。",
      work: "《泊船瓜洲》"
    },
    quotes: [
      {
        text: "春风又绿江南岸，明月何时照我还。",
        work: "《泊船瓜洲》"
      },
      {
        text: "爆竹声中一岁除，春风送暖入屠苏。",
        work: "《元日》"
      }
    ]
  },
  {
    id: "jiang-kui",
    name: "姜夔",
    courtesy: "字尧章 · 号白石道人",
    dynasty: "宋",
    dynastyDetail: "南宋",
    chronologyYear: 1155,
    yearsText: "约 1155 – 约 1221 年",
    age: 66,
    traditionalAgeText: "虚岁约六十七",
    portrait: "assets/portraits/jiang-kui.jpg",
    bio: "终身布衣漫游江湖的清空词仙与音乐家，如野云孤飞一世清贫，六十六岁卒于杭州，赖好友捐资方葬于西湖马塍。",
    resonanceQuote: {
      text: "二十四桥仍在，波心荡、冷月无声。念桥边红药，年年知为谁生。",
      work: "《扬州慢》"
    },
    quotes: [
      {
        text: "二十四桥仍在，波心荡、冷月无声。念桥边红药，年年知为谁生。",
        work: "《扬州慢》"
      },
      {
        text: "自作新词韵最娇，小红低唱我吹箫。曲终过尽松陵路，回首烟波十四桥。",
        work: "《过垂虹》"
      }
    ]
  },
  {
    id: "xin-qiji",
    name: "辛弃疾",
    courtesy: "字幼安 · 号稼轩",
    dynasty: "宋",
    dynastyDetail: "南宋",
    chronologyYear: 1140,
    yearsText: "1140 – 1207 年",
    age: 67,
    traditionalAgeText: "虚岁六十八",
    portrait: "assets/portraits/xin-qiji.jpg",
    bio: "二十一岁率五十骑突袭金营的少年英雄，南归后闲置山林二十载，白发挑灯看剑，六十七岁临终犹大呼“杀贼”数声而逝。",
    resonanceQuote: {
      text: "少年不识愁滋味，爱上层楼……欲说还休，却道天凉好个秋！",
      work: "《丑奴儿·书博山道中壁》"
    },
    quotes: [
      {
        text: "少年不识愁滋味，爱上层楼……而今识尽愁滋味，欲说还休。欲说还休，却道天凉好个秋！",
        work: "《丑奴儿·书博山道中壁》"
      },
      {
        text: "醉里挑灯看剑，梦回吹角连营……可怜白发生！",
        work: "《破阵子·为陈同甫赋壮词以寄之》"
      },
      {
        text: "可惜流年，忧愁风雨，树犹如此！",
        work: "《水龙吟·登建康赏心亭》"
      }
    ]
  },
  {
    id: "liu-yong",
    name: "柳永",
    courtesy: "原名三变 · 字耆卿 · 柳七",
    dynasty: "宋",
    dynastyDetail: "北宋",
    chronologyYear: 984,
    yearsText: "约 984 – 约 1053 年",
    age: 69,
    traditionalAgeText: "虚岁约七十",
    portrait: "assets/portraits/liu-yong.jpg",
    bio: "奉旨填词的白衣卿相，“凡有井水处皆能歌柳词”，一生羁旅漂泊，年近古稀客死润州僧寺，由仰慕他的歌妓合资安葬。",
    resonanceQuote: {
      text: "多情自古伤离别，更那堪，冷落清秋节！",
      work: "《雨霖铃》"
    },
    quotes: [
      {
        text: "多情自古伤离别，更那堪，冷落清秋节！今宵酒醒何处？杨柳岸，晓风残月。",
        work: "《雨霖铃》"
      },
      {
        text: "对潇潇暮雨洒江天，一番洗清秋……想佳人，妆楼颙望，误几回、天际识归舟。",
        work: "《八声甘州》"
      },
      {
        text: "衣带渐宽终不悔，为伊消得人憔悴。",
        work: "《蝶恋花》"
      }
    ]
  },
  {
    id: "liu-yuxi",
    name: "刘禹锡",
    courtesy: "字梦得 · 诗豪",
    dynasty: "唐",
    dynastyDetail: "中晚唐",
    chronologyYear: 772,
    yearsText: "772 – 842 年",
    age: 70,
    traditionalAgeText: "虚岁七十一",
    portrait: "assets/portraits/liu-yuxi.jpg",
    bio: "贬谪巴山楚水二十三年归来已是白首，却毫无暮气，与挚友白居易唱和写下“莫道桑榆晚，为霞尚满天”，七十古稀豪迈谢幕。",
    resonanceQuote: {
      text: "莫道桑榆晚，为霞尚满天。",
      work: "《酬乐天咏老见示》"
    },
    quotes: [
      {
        text: "莫道桑榆晚，为霞尚满天。",
        work: "《酬乐天咏老见示》"
      },
      {
        text: "巴山楚水凄凉地，二十三年弃置身。怀旧空吟闻笛赋，到乡翻似烂柯人。沉舟侧畔千帆过，病树前头万木春。",
        work: "《酬乐天扬州初逢席上见赠》"
      }
    ]
  },
  {
    id: "li-qingzhao",
    name: "李清照",
    courtesy: "号易安居士 · 千古第一才女",
    dynasty: "宋",
    dynastyDetail: "两宋之交",
    chronologyYear: 1084,
    yearsText: "1084 – 约 1155 年",
    age: 71,
    traditionalAgeText: "虚岁约七十二",
    portrait: "assets/portraits/li-qingzhao.jpg",
    bio: "前半生在汴京赌书泼茶尽享风雅，靖康后国破家亡、金石散尽，孤身流寓江南，越过古稀之年在秋声中走完传奇一生。",
    resonanceQuote: {
      text: "物是人非事事休，欲语泪先流。",
      work: "《武陵春·春晚》"
    },
    quotes: [
      {
        text: "物是人非事事休，欲语泪先流。",
        work: "《武陵春·春晚》"
      },
      {
        text: "试问卷帘人，却道海棠依旧。知否，知否？应是绿肥红瘦。",
        work: "《如梦令》"
      },
      {
        text: "寻寻觅觅，冷冷清清，凄凄惨惨戚戚。乍暖还寒时候，最难将息。",
        work: "《声声慢》"
      }
    ]
  },
  {
    id: "yan-jidao",
    name: "晏几道",
    courtesy: "字叔原 · 号小山",
    dynasty: "宋",
    dynastyDetail: "北宋",
    chronologyYear: 1038,
    yearsText: "1038 – 1110 年",
    age: 72,
    traditionalAgeText: "虚岁七十三",
    portrait: "assets/portraits/yan-jidao.jpg",
    bio: "宰相晏殊幼子，家道中落后仍傲骨铮铮不肯依附权贵，以一生痴情追忆旧梦彩云，七十二岁在清贫孤高中谢幕。",
    resonanceQuote: {
      text: "去年春恨却来时。落花人独立，微雨燕双飞。",
      work: "《临江仙》"
    },
    quotes: [
      {
        text: "梦后楼台高锁，酒醒帘幕低垂。去年春恨却来时。落花人独立，微雨燕双飞。",
        work: "《临江仙》"
      },
      {
        text: "当时明月在，曾照彩云归。",
        work: "《临江仙》"
      }
    ]
  },
  {
    id: "he-zhu",
    name: "贺铸",
    courtesy: "字方回 · 贺梅子",
    dynasty: "宋",
    dynastyDetail: "北宋",
    chronologyYear: 1052,
    yearsText: "1052 – 1125 年",
    age: 73,
    traditionalAgeText: "虚岁七十四",
    portrait: "assets/portraits/he-zhu.jpg",
    bio: "面铁色如武夫却能织出“梅子黄时雨”千古柔肠的奇男子，晚岁退居苏州横塘校书藏卷，七十三岁卒于常州。",
    resonanceQuote: {
      text: "试问闲愁都几许？一川烟草，满城风絮，梅子黄时雨。",
      work: "《青玉案·凌波不过横塘路》"
    },
    quotes: [
      {
        text: "试问闲愁都几许？一川烟草，满城风絮，梅子黄时雨。",
        work: "《青玉案·凌波不过横塘路》"
      },
      {
        text: "少年侠气，交结五都雄。肝胆洞，毛发耸。立谈中，死生同。",
        work: "《六州歌头》"
      }
    ]
  },
  {
    id: "bai-juyi",
    name: "白居易",
    courtesy: "字乐天 · 号香山居士 · 诗魔",
    dynasty: "唐",
    dynastyDetail: "中晚唐",
    chronologyYear: 772,
    yearsText: "772 – 846 年",
    age: 74,
    traditionalAgeText: "虚岁七十五",
    portrait: "assets/portraits/bai-juyi.jpg",
    bio: "在唐代诗人中罕见高寿，送走元稹、刘禹锡等一众知交，感叹“我寄人间雪满头”，晚年隐居洛阳香山饮酒听琴，七十四岁豁达长逝。",
    resonanceQuote: {
      text: "蜗牛角上争何事，石火光中寄此身。随富随贫且欢乐，不开口笑是痴人。",
      work: "《对酒·其二》"
    },
    quotes: [
      {
        text: "君埋泉下泥销骨，我寄人间雪满头。",
        work: "《梦微之》"
      },
      {
        text: "今年欢笑复明年，秋月春风等闲度……夜深忽梦少年事，梦啼妆泪红阑干。",
        work: "《琵琶行》"
      },
      {
        text: "蜗牛角上争何事，石火光中寄此身。随富随贫且欢乐，不开口笑是痴人。",
        work: "《对酒·其二》"
      }
    ]
  },
  {
    id: "yan-zhenqing",
    name: "颜真卿",
    courtesy: "字清臣 · 颜鲁公",
    dynasty: "唐",
    dynastyDetail: "中唐",
    chronologyYear: 709,
    yearsText: "709 – 785 年",
    age: 76,
    traditionalAgeText: "虚岁七十七",
    portrait: "assets/portraits/yan-zhenqing.jpg",
    bio: "书品人品皆如泰山北斗的大唐忠臣，留下家喻户晓的惜时劝学诗，七十六岁高龄孤身奉诏劝降叛将，宁死不屈壮烈殉国。",
    resonanceQuote: {
      text: "黑发不知勤学早，白首方悔读书迟。",
      work: "《劝学》"
    },
    quotes: [
      {
        text: "三更灯火五更鸡，正是男儿读书时。黑发不知勤学早，白首方悔读书迟。",
        work: "《劝学》"
      }
    ]
  },
  {
    id: "yang-wanli",
    name: "杨万里",
    courtesy: "字廷秀 · 号诚斋",
    dynasty: "宋",
    dynastyDetail: "南宋",
    chronologyYear: 1127,
    yearsText: "1127 – 1206 年",
    age: 79,
    traditionalAgeText: "虚岁八十",
    portrait: "assets/portraits/yang-wanli.jpg",
    bio: "以活泼生动的“诚斋体”写尽自然童趣，晚年归隐吉水老家十五载不入朝，七十九岁闻韩侂胄轻率北伐，忧愤国事恸哭而逝。",
    resonanceQuote: {
      text: "日长睡起无情思，闲看儿童捉柳花。",
      work: "《闲居初夏午睡起·其一》"
    },
    quotes: [
      {
        text: "日长睡起无情思，闲看儿童捉柳花。",
        work: "《闲居初夏午睡起·其一》"
      },
      {
        text: "莫言下岭便无难，赚得行人错喜欢。政入万山圈子里，一山放出一山拦。",
        work: "《过松源晨炊漆公店》"
      }
    ]
  },
  {
    id: "yuan-mei",
    name: "袁枚",
    courtesy: "字子才 · 号随园老人",
    dynasty: "清",
    dynastyDetail: "清中期",
    chronologyYear: 1716,
    yearsText: "1716 – 1798 年",
    age: 82,
    traditionalAgeText: "虚岁八十三",
    portrait: "assets/portraits/yuan-mei.jpg",
    bio: "三十三岁便辞官在南京筑随园享清福近五十年，游山玩水、品鉴美食、广收女弟子，潇洒活到八十二岁高龄。",
    resonanceQuote: {
      text: "苔花如米小，也学牡丹开。",
      work: "《苔》"
    },
    quotes: [
      {
        text: "白日不到处，青春恰自来。苔花如米小，也学牡丹开。",
        work: "《苔》"
      },
      {
        text: "牧童骑黄牛，歌声振林樾。意欲捕鸣蝉，忽然闭口立。",
        work: "《所见》"
      }
    ]
  },
  {
    id: "he-zhizhang",
    name: "贺知章",
    courtesy: "字季真 · 号四明狂客",
    dynasty: "唐",
    dynastyDetail: "初盛唐",
    chronologyYear: 659,
    yearsText: "约 659 – 约 744 年",
    age: 85,
    traditionalAgeText: "虚岁约八十六",
    portrait: "assets/portraits/he-zhizhang.jpg",
    bio: "金龟换酒唤李白为“谪仙人”的盛唐老顽童，八十五岁高龄方乞身还乡，面对不识自己的孩童写下千古《回乡偶书》，同年卒于故里。",
    resonanceQuote: {
      text: "少小离家老大回，乡音无改鬓毛衰。",
      work: "《回乡偶书·其一》"
    },
    quotes: [
      {
        text: "少小离家老大回，乡音无改鬓毛衰。儿童相见不相识，笑问客从何处来。",
        work: "《回乡偶书·其一》"
      },
      {
        text: "离别家乡岁月多，近来人事半消磨。惟有门前镜湖水，春风不改旧时波。",
        work: "《回乡偶书·其二》"
      }
    ]
  },
  {
    id: "lu-you",
    name: "陆游",
    courtesy: "字务观 · 号放翁",
    dynasty: "宋",
    dynastyDetail: "南宋",
    chronologyYear: 1125,
    yearsText: "1125 – 1210 年",
    age: 85,
    traditionalAgeText: "实满八十四周岁 · 虚岁八十六",
    portrait: "assets/portraits/lu-you.jpg",
    bio: "一生留诗九千余首冠绝古今，从沈园惊鸿照影到铁马冰河入梦，活成南宋诗坛不倒松柏，八十五岁临终留《示儿》绝唱方才瞑目。",
    resonanceQuote: {
      text: "塞上长城空自许，镜中衰鬓已先斑。",
      work: "《书愤》"
    },
    quotes: [
      {
        text: "早岁那知世事艰，中原北望气如山……塞上长城空自许，镜中衰鬓已先斑。",
        work: "《书愤》"
      },
      {
        text: "伤心桥下春波绿，曾是惊鸿照影来。",
        work: "《沈园二首·其一》"
      },
      {
        text: "死去元知万事空，但悲不见九州同。王师北定中原日，家祭无忘告乃翁。",
        work: "《示儿》"
      }
    ]
  },
  {
    id: "zhang-xian",
    name: "张先",
    courtesy: "字子野 · 张三影",
    dynasty: "宋",
    dynastyDetail: "北宋",
    chronologyYear: 990,
    yearsText: "990 – 1078 年",
    age: 88,
    traditionalAgeText: "虚岁八十九",
    portrait: "assets/portraits/zhang-xian.jpg",
    bio: "古代一流词人中罕见的“终极寿星”，八十岁犹纳妾引苏轼打趣“一树梨花压海棠”，活到八十八岁高龄方才驾鹤西去。",
    resonanceQuote: {
      text: "天不老，情难绝。心似双丝网，中有千千结。",
      work: "《千秋岁》"
    },
    quotes: [
      {
        text: "沙上并禽池上暝，云破月来花弄影。重重帘幕密遮灯，风不定，人初静，明日落红应满径。",
        work: "《天仙子·水调数声持酒听》"
      },
      {
        text: "天不老，情难绝。心似双丝网，中有千千结。",
        work: "《千秋岁》"
      }
    ]
  }
];
