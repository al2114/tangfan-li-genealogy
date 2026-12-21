/*
  Tangfan Li family data · 汤畈李氏族人数据
  ------------------------------------------------------------------
  Transcribed from the 2025 charts by 李晓良 (assets/slide-02 … slide-10).
  Each line below is one row of a chart, read left to right.

  HOW TO EDIT
    @ 房名 page          start a room (page = chart image number)
    --                   section break inside a room (rows above no longer count as "above")
    #                    comment
    GEN name(alias)      one person; cells are separated by " | "
    a、b                 several children in one cell (all share the parent on their left)
    GEN ?                the chart prints "?" here: the father is unknown
    =name                re-use a person already entered (do not create a new one)
    ^name                parent override: this person's parent is <name>
    ^name:page           …and the link is inferred across a chart page break
    {note || 注释}       a note shown on the person's profile (English || 中文)
    *                    after a name: the reading of a character is uncertain
    !me                  marks the site owner's own entry
    % chart 16-25 -2     until the next --: people in generations 16–25 sit in chart column (gen − 2)

  HOW PARENTS ARE WORKED OUT (matches how the charts are laid out)
    line  · the parent sits directly to the left on the same chart row
    stack · the person starts a new row; the parent is the nearest name one
            generation earlier on a row above (layout inference, weaker)
    gap   · generations are missing between parent and child on the chart
    page  · the row continues from the previous chart page (weakest)
    note  · the link comes from a written note on the chart, not from its layout
    family · confirmed by the family (strongest after a chart row)
    history · documented in the Tang official histories
    clan  · from the Modaoli clan genealogy (not independently verified)
    join  · two records joined to fill a gap; neither states this link
    tentative · the family record names the father, but how he fits the clan record is unknown (drawn dotted with “?”)
    none  · the chart marks the father as unknown ("?"), or he is not shown
*/
window.FAMILY_SOURCE = `
@ 祖源 2
# Ancestral overview (slide 2). The family chart's own claimed chain; see the Lineage section for evidence grades.
1 李世民 | 2 李恪{Prince of Wu. || 吴王。}
# Generations 3–9: the chart omits them (******); filled from the Lineage section (Tang histories, then the Modaoli clan record).
3 李琨{Son of 李恪; died 702. Documented in the Tang histories (grade A). || 李恪之子，卒于702年。史籍可证（A级）。} ^李恪:history
4 李祎{664–743. A Tang prince and general, son of 李琨. Documented (grade A). || 664–743。唐代宗室与将领，李琨之子。史籍可证（A级）。} ^李琨:history
5 李峄{Active 759 as vice minister of revenue, later governor of Shu Prefecture. Documented (grade A). || 759年任户部侍郎，后任蜀州刺史。史籍可证（A级）。} ^李祎:history
6 李远{The Modaoli clan genealogy makes him 李峄’s son and a censor after 705. Not independently verified (grade C/D). || 磨刀李氏宗谱称其为李峄之子，705年后任御史。未经独立验证（C/D级）。} ^李峄:clan
7 李元{Clan record: son of 李远; a Left Reminder under Emperor Daizong (763–779). Grade C/D. || 宗谱：李远之子，唐代宗时任左拾遗。C/D级。} ^李远:clan
8 李涛{Clan record: son of 李元; claimed minister of revenue and Duke of Ju. Undated. Grade C/D. || 宗谱：李元之子，记户部尚书、莒国公。年代不详。C/D级。} ^李元:clan
9 李承休{Clan record: son of 李涛. Its claim that he was a Longtu Pavilion scholar is anachronistic, since that was a Song institution. Grade D. || 宗谱：李涛之子。所记“龙图阁学士”属宋代制度，年代不符。D级。} ^李涛:clan
10 李自崇{From Longxi (陇西人). The Tangfan chart jumps from 李恪 to him (******). The Modaoli record names no 李自崇: after 李承休 it lists 李仲宝 and 李景圭 before 李衜, one generation more than this chart. A Yueyang Li record also makes 道 (李衜) a grandson of 仲宝, agreeing with the Modaoli record. || 陇西人。汤畈谱图自李恪直接跳至此人（******）。磨刀李氏宗谱中无李自崇：李承休之后为李仲宝、李景圭，再至李衜，比本图多出一代。岳阳李氏一说亦以道（李衜）为仲宝之孙，与磨刀宗谱一致。} ^李承休:join
11 李衜{Left Chang’an in 904–908 to escape Zhu Wen’s disorder, passing through Hubei/Hunan (湖湘) to Jianchang county in Nankang (南康建邑), where he settled at Modao. The chart writes 南城 (Nancheng), probably a slip for 南康. Modaoli sources give 少贤 as his courtesy name; a Yueyang Li record writes 少贤 as his son instead. His sons were born about 925–945: the memorial to 李辕 gives his birth as 930 (后唐天成庚寅), and 李辂’s 辛丑 birth year is best read as 941. He is buried at 老鼠尾, south of Modao; since the 柘林 reservoir was built from the late 1960s the grave has lain under 4–5 m of water, its stone reading “大唐太子太傅李衜及裴夫人之墓”. Clansmen built a memorial tomb above the waterline in 1989, and the original grave came back into view when the lake fell in February 2007. His grave inscription (《衜公夫妇墓志》, as the clan copies it from the stone) names his wife 裴氏, buried with him, and says he left with his brothers 術 and 衍 for 湖湘 before settling in Jianchang. It calls the place 南康府, a prefecture not created until 982, so the text as it now stands is later than he is. The clan places him at Huazhou (华州) in 904, where Emperor Zhaozong, on the road to Luoyang, told his Li kinsmen to scatter and keep the line alive, quoting the proverb “纥干山头冻杀雀，何不飞去生处乐”. The proverb is in the 资治通鉴; that 李衜 heard it is clan tradition. At Modao he sheltered with a couple the clan calls 黄师祖 and 李师母, and went only by his birth-order name, 李三公, as 李公懋’s preface to the 《李氏蟠根旧谱》 records; his descendants still invite the couple to every sacrifice. The clan dates his birth to about 880 (the Yangxin chart says 885) and gathers at the grave every year on his birthday, the 23rd day of the 9th lunar month. The clan’s main hall, the 仙李蟠根祠, was founded at Modao in 1128 and destroyed by Japanese bombing; a rebuild was launched in 2015. The clan hands down his saying 磨刀励志，勿忘国殇 (“sharpen the blade to steel your will; never forget the fallen state”), their explanation of the name 磨刀; it is clan tradition, not a contemporary record. || 904—908年因避朱温之乱，自长安经湖湘，至南康建昌，定居磨刀。谱图作“南城”，当为“南康”之误。磨刀李氏材料以“少贤”为其字；岳阳李氏一说则把少贤记作其子。诸子约生于925—945年：李辕祭文记其生于930年（后唐天成庚寅），李辂“辛丑”生年宜作941年。葬磨刀之南“老鼠尾”；上世纪六十年代末起修柘林水库，其墓没于水下四五米，碑刻“大唐太子太傅李衜及裴夫人之墓”。1989年族人集资于水位以上另建衜公墓；2007年2月柘林湖水位大降，原墓重现。《衜公夫妇墓志》（族人照碑抄录）记夫人裴氏与公合墓，并称公偕弟術、衍避于湖湘，再徙南康府建昌。南康府迟至982年方置，可知今存志文晚于李衜本人。族中相传，904年昭宗东迁洛阳途中驻华州，屏退左右，嘱李氏宗亲各自逃生以存血脉，引鄙谚“纥干山头冻杀雀，何不飞去生处乐”；此谚见于《资治通鉴》，李衜在场则属族中传说。初抵磨刀，托庇于黄师祖、李师母之家，晦名不彰，但以第行称“李三公”（见李公懋《李氏蟠根旧谱序》）；至今子孙每值祀事必请黄师祖、李师母。族中推定其约生于880年（阳新谱作885年），每年农历九月二十三日诞辰，子孙赴墓祭奠。磨刀祖祠“仙李蟠根祠”始建于1128年，毁于日军轰炸，2015年启动重建。族中传其遗训“磨刀励志，勿忘国殇”，即“磨刀”得名之由；此属族中传说，非当时记载。}
12 李轩{The chart says he stayed in “南城” (probably 南康, Nankang). The clan biography of 李衜 gives his birth as 927 (后唐天成二年), the eldest of the four. The Modaoli branch-division record (分庄图引, 1879), as the clan biography quotes it, reads “长曰轩，徙瑞昌之清湓”: he moved to 清湓, Ruichang. His ancestral hall (祠堂) at 清湓 was rebuilt in 1736 and again in 1762. || 谱图称其留“南城”（当为南康）。磨刀《衜公传》记其生于927年（后唐天成二年），为长子。《衜公传》引《分庄图引》（1879）：“长曰轩，徙瑞昌之清湓。”其于清湓所建祠堂于1736年、1762年两度重修。}
13 德汉{Son of 李轩 in the Modaoli lineage outline (C6). || 磨刀李氏世系纲目所记李轩之子。} ^李轩:clan
13 德淮{Son of 李轩 in the Modaoli lineage outline (C6). || 磨刀李氏世系纲目所记李轩之子。} ^李轩:clan
12 李辂{Moved to Wuning, Jiangxi (chart note). The Modaoli branch-division record (1879), as the clan biography of 李衜 quotes it, agrees: “四曰辂，徙武宁樱田”. Their list of his sons includes 德陪, which may be the name that opens the Chibi generation sequence (德(陪)晖璠…); see Migration. His grave is at 大塘伏虎形 (风头尖), 樱田, west of Wuning; the inscription records his wife 周氏 and sons 权、陪、衡、正. Recommended by the Song minister 吕蒙正, he served as superintendent of the 永兴 copper works (today’s Daye) and settled at 樱田 in 981. The tomb was rebuilt about 1780–81 and its stone re-cut in 1813. Its birth year, “a 辛丑 year at the end of the Tang”, is best read as 941, since 881 cannot fit his Song service or his brother 李辕’s birth in 930. Hall names in his line include 世祀堂 (Jiayu) and 三入堂 (Hanyang). || 迁江西武宁。《衜公传》引《分庄图引》（1879）亦云：“四曰辂，徙武宁樱田。”其子中有德陪，赤壁谱字辈首字“德(陪)”或即此人，详见“迁徙”一节。墓在武宁县西樱田“大塘伏虎形”（风头尖），墓志记其娶周氏，生子权、陪、衡、正。经宋相吕蒙正举荐，任永兴（今大冶）铜场监，981年徙居樱田。约1780—81年重修其墓，1813年重刻墓石。墓志称生于“唐末辛丑”，宜作941年；若作881年，则与其仕宋及兄李辕930年生均不合。其一系堂号有世祀堂（嘉鱼）、三入堂（汉阳）。}
13 德陪{Son of 李辂, named in his grave inscription (陪) and in Modaoli lists of his sons. The Chibi generation sequence opens with 德(陪). || 李辂之子，见于李辂墓志（陪）及磨刀诸谱所列诸子。赤壁谱字辈以“德(陪)”开头。} ^李辂:clan
14 晖{Son of 德陪 in the Jiayu Lake-West Li chain (恪 … 衜 → 辂 → 德陪 → 晖 → 璠). || 嘉鱼湖西李氏世系中德陪之子（恪……衜→辂→德陪→晖→璠）。} ^德陪:clan
15 李璠{Founder of the Jiayu Lake-West Li (嘉鱼湖西), who moved from Wuning to Jiayu under the Southern Tang; his lineage counts him as generation 1. On that count its generation characters put 光 at 25, 明 at 26 and 之 at 27, exactly where the Tangfan charts number them, and from 之 onward the Tangfan poem shares 14 of its 20 characters. He is the likeliest documented common root of the Tangfan generation scheme. Chronology check: the Jiayu record places his move under Southern Tang (937–975), but if his great-grandfather 李辂 was born in 941, 李璠 more likely moved under the Song, about 1030–1070. His descendants’ hall name is 世祀堂. || 嘉鱼湖西李氏始迁祖，南唐时由武宁迁嘉鱼湖西，其族以之为第一世。按此计代，其字辈“光”为第25代、“明”为第26代、“之”为第27代，与汤畈谱图代数完全一致；自“之”起，汤畈字辈二十字中有十四字相同。他是汤畈字辈体系最可能的有文献共同根源。年代核对：嘉鱼谱记其迁居于南唐时（937—975），但若其曾祖李辂生于941年，则李璠迁居更可能在宋代，约1030—1070年。其后裔堂号为世祀堂。} ^晖:clan
13 德正{Son of 李辂 in Modaoli sources and his grave inscription (正); ancestor of 泰陵公 (李承永) of Pingjiang. || 磨刀材料及李辂墓志（正）所记李辂之子；平江泰陵公（李承永）之祖。} ^李辂:clan
14 神{Son of 德正 and father of 李承永, in one online family tree. || 据网络家谱，为德正之子、李承永之父。} ^德正:clan
15 李承永(泰陵){泰陵公: moved from Modao to Pingjiang around 936–937. The largest Modaoli line in the Pingjiang–Yueyang–Linxiang area, with over 140,000 descendants. Chronology check: the Pingjiang records date his move to 936–937, but if his great-grandfather 李辂 was born in 941, the move more likely came under the Song, about 1030–1070. || 泰陵公：约936—937年由磨刀迁平江。平江、岳阳、临湘一带人数最多的磨刀李支系，后裔逾十四万。年代核对：平江谱记其迁居于936—937年，但若其曾祖李辂生于941年，则迁居更可能在宋代，约1030—1070年。} ^神:clan
13 德权{Son of 李辂 in Modaoli sources and his grave inscription (权). || 磨刀材料及李辂墓志（权）所记李辂之子。} ^李辂:clan
13 德衡{Son of 李辂 in Modaoli sources and his grave inscription (衡). || 磨刀材料及李辂墓志（衡）所记李辂之子。} ^李辂:clan
13 德辉{Son of 李辂 in the Modaoli lineage outline (C6); not named in his grave inscription. || 磨刀李氏世系纲目所记李辂之子；李辂墓志未载。} ^李辂:clan
13 德新{Son of 李辂 in the Modaoli lineage outline (C6); not named in his grave inscription. || 磨刀李氏世系纲目所记李辂之子；李辂墓志未载。} ^李辂:clan
12 李辕{Malong, Linxiang, Hunan (chart note). The Modaoli branch-division record (1879), as the clan biography of 李衜 quotes it, reads “次曰辕，仍建昌之磨刀”: he stayed at Modao rather than moving to Linxiang. Malong and Tangfan were neighbouring villages of 乘风乡 until it merged into 聂市镇 in 2015. Courtesy name 天玑; born 930 (后唐天成庚寅, 12th month, 8th day), according to his memorial; married 元氏 of 水口. He and 李軿 stayed with their father 李衜. He is buried in a joint three-generation tomb with his son 德雄 and grandson 海 at 大山槽, 桂塘 (Guitang), Modao, at a spot called 金鹅抱蛋; the tomb was rebuilt by his descendants and the inscription recopied in 2009. || 湖南临湘马龙。《衜公传》引《分庄图引》（1879）：“次曰辕，仍建昌之磨刀”，即留居磨刀，而非迁临湘。马龙与汤畈原同属乘风乡，2015年并入聂市镇。字天玑；据祭文生于930年（后唐天成庚寅十二月初八）；娶水口元氏。与李軿同侍父李衜。与子德雄、孙海三世合葬于磨刀桂塘大山槽“金鹅抱蛋”；其墓经后裔重修，墓志于2009年重新抄录。} | 13 斯贤
13 斯聪
13 德雄{Son of 李辕 in the Modaoli lineage outline (C6); the Tangfan overview chart lists 斯贤 and 斯聪 instead. Buried with his father 李辕 and his son 海 in the three-generation tomb at 桂塘, Modao. || 磨刀李氏世系纲目所记李辕之子；汤畈祖源概览图则列斯贤、斯聪。与父李辕、子海三世合葬于磨刀桂塘。} ^李辕:clan
14 海{Son of 德雄; buried with his father and grandfather 李辕 in their three-generation tomb at 桂塘, Modao. || 德雄之子；与父德雄、祖李辕三世合葬于磨刀桂塘。} ^德雄:clan
12 李軿{The chart places him at Tangfan, Linxiang, Hunan. The Modaoli record instead places him at Guitang, Jianchang: the branch-division record (1879), as the clan biography of 李衜 quotes it, reads “三曰軿，仍建昌之桂堂”. See the Li Ping section. Modaoli sources list his sons as 德惟、德光、德雅, not 汝善 and 汝亮. His grave inscription confirms these sons. The Baling Li genealogy (Shanghai Library) says his descendants moved to Pingjiang (长庆乡), and that 李纲 (伯禄) settled at 月田, Baling, in the late Southern Song. The family records 汝善 and 汝亮, the founders of Tangfan, as his sons. He is buried behind the Modao ancestral village; his grave inscription was copied on site in 1989 and 2009. 李辕’s inscription says only 李軿 and 李辕 stayed home to care for their father, so 李軿 himself did not move away. His recorded descendants: the Guitang line produced several Song jinshi, among them 李公懋 (8th generation, jinshi 1128, later transport commissioner for Hunan); branches at 杨洲 and 洞坪 in Wuning; a branch at 长庆乡, Pingjiang, from which 李纲 (伯禄) moved to 月田, Baling, in the late Southern Song; and probably the 阳新 (兴国州) line of 李惟平, who left Guitang in 1067, whose 衟根堂 hall at 龙港 was first built in 1448. Halls in his line: the 三桂祠 at Guitang (Song) and the hall name 陇西堂, used by the Baling branch and by Tangfan itself; the 2015 plan to rebuild the Modao hall includes a 軿公院 courtyard named for him. || 谱图记其居湖南临湘汤畈；磨刀李氏材料则记其居建昌桂堂：《衜公传》引《分庄图引》（1879）云“三曰軿，仍建昌之桂堂”。详见“李軿”一节。磨刀材料记其子为德惟、德光、德雅，而非汝善、汝亮。其墓志所记诸子与此相同。上海图书馆藏巴陵李氏族谱称其后裔迁平江长庆乡，南宋末李纲（伯禄）迁巴陵月田。本族谱记汤畈始迁祖汝善、汝亮为其子。葬于磨刀祖庄背后，墓志于1989年、2009年两度实地抄录。李辕墓志称惟軿与辕伴侍其父，故李軿本人未曾外迁。其后裔见于记载者：桂堂一支宋代多出进士，如八世孙李公懋（建炎二年进士，后任湖南漕运）；武宁杨洲、洞坪二庄；平江长庆乡一支，南宋末李纲（伯禄）由此迁巴陵月田；或亦有阳新（兴国州）李惟平一支，治平四年（1067）自桂塘迁出，其龙港衟根堂始建于1448年。其一系祠堂：桂堂三桂祠（宋）；巴陵一支及汤畈本族堂号均为陇西堂；2015年磨刀祖祠重建规划设有以其命名的軿公院。}

# 李汝善 and 李汝亮: sons of 李軿 and founders of Tangfan (family record).
13 汝善{Son of 李軿 and, with his brother 李汝亮, founder of Tangfan (family record). His line is the East Room (东房). The generations between him and 朋安, the first East Room ancestor on the chart, are not known. Modaoli sources name 李軿’s sons as 德惟、德光、德雅, and the family record names 汝善 and 汝亮: 汝善 may be another name (for example a courtesy name) for one of the recorded grandsons of 李衜, most likely one of 李軿’s sons 德惟, 德光 or 德雅; which one is not known. If 李軿 was born about 925–945, his sons were born about 950–980, so the move to Tangfan most likely came about 980–1000, after the Song reunification. || 李軿之子，与弟李汝亮同为汤畈始迁祖（本族所记）。其一支即东房。其与东房谱图首位先祖朋安之间诸代不详。磨刀材料记李軿之子为德惟、德光、德雅，本族谱则记汝善、汝亮：汝善或为李衜某一孙（最可能为李軿之子德惟、德光、德雅之一）的别名（如字）；究为何人不详。若李軿约生于925—945年，则其子约生于950—980年，迁居汤畈当在宋朝统一之后，约980—1000年。} ^李軿:tentative
13 汝亮{Son of 李軿 and, with his brother 李汝善, founder of Tangfan (family record); founder of the West Room (西房). The generations between him and the earliest West Room names on the chart (青山, and the 廷 brothers) are not known. 汝亮 may be another name (for example a courtesy name) for one of the recorded grandsons of 李衜, most likely one of 李軿’s sons 德惟, 德光 or 德雅; which one is not known. || 李軿之子，与兄李汝善同为汤畈始迁祖（本族所记），并为西房之祖。其与西房谱图最早诸人（青山及廷字辈兄弟）之间诸代不详。汝亮或为李衜某一孙（最可能为李軿之子德惟、德光、德雅之一）的别名（如字）；究为何人不详。} ^李軿:tentative
13 德惟{Son of 李軿 in Modaoli sources and his grave inscription. He may be the same man as Tangfan’s founder 汝善 or 汝亮, recorded under another name; this is not established. || 磨刀材料及李軿墓志所记李軿之子。或即汤畈始迁祖汝善或汝亮，以别名见载；尚未确证。} ^李軿:clan
13 德光{Son of 李軿 in Modaoli sources and his grave inscription. He may be the same man as Tangfan’s founder 汝善 or 汝亮, recorded under another name; this is not established. || 磨刀材料及李軿墓志所记李軿之子。或即汤畈始迁祖汝善或汝亮，以别名见载；尚未确证。} ^李軿:clan
13 德雅{Son of 李軿 in Modaoli sources and his grave inscription. He may be the same man as Tangfan’s founder 汝善 or 汝亮, recorded under another name; this is not established. || 磨刀材料及李軿墓志所记李軿之子。或即汤畈始迁祖汝善或汝亮，以别名见载；尚未确证。} ^李軿:clan
18 士实{Guitang branch of 李軿’s line; the clan site calls him an eighth-generation descendant of 李衜 and the grandfather of 李公懋. The generations between 李軿 and him are not recorded, and the generation number here is approximate. || 李軿一系桂堂支；磨刀李宗亲网称其为衜公八世孙、李公懋之祖。李軿与士实之间诸代失载，此处代数为约数。} ^李軿:gap
19 师通{Eldest son of 士实 and father of 李公懋 (clan site). || 士实长子，李公懋之父（据磨刀李宗亲网）。} ^士实:clan
20 李公懋{Courtesy name 子勉, literary name 耘堂; of the Guitang branch, eighth-generation descendant of 李軿 (clan site). Jinshi of 1128 (建炎二年; the clan says third place); vice-director of the Treasury court (太府寺少卿) in 1140; judicial commissioner for Hubei (湖北提刑) 1143–45; director of the Treasury court (太府卿); last post transport commissioner for Hunan (湖南漕运), where the clan says he died in office. He compiled the 《蟠根祠族谱》 about 1128–30; the clan biography of 李衜 quotes his preface to the old 蟠根 genealogy (《李氏蟠根旧谱序》), the oldest family text it cites: “衜迁磨刀，晦名不彰，但许人以第行称之，曰李三公” (at Modao 李衜 hid his name and let people call him only by his birth order, 李三公). So the earliest surviving account of the founder comes from 李軿’s own line and is honoured with his cousins 楫 and 彬 at the 三桂祠 in Guitang. His home county, jinshi year, Treasury post and Hunan post are confirmed by the China Biographical Database (CBDB 1055). His generation number counts descent from 李衜 (= 11); it is not on the same scale as the room charts, which follow the Jiayu count (李璠 = 1). By date he lived about 350 years before 朋安 (16), and in the Jiayu count he would be about generation 6. The clan’s “eighth-generation descendant” may count 李軿 as the first, which would make him 19 here. The clan’s main hall at Modao, the 仙李蟠根祠, was founded in 1128, the year he passed the jinshi; his 《蟠根祠族谱》 is named for it, so he was probably among its founders. || 字子勉，号耘堂；桂堂支，李軿八世孙（据宗亲网）。建炎二年（1128）进士（族称探花）；1140年任太府寺少卿；1143—45年任湖北提刑；历太府卿；终湖南漕运，族称卒于任。约1128—30年修《蟠根祠族谱》；《衜公传》所引最早的族中文字即其《李氏蟠根旧谱序》：“衜迁磨刀，晦名不彰，但许人以第行称之，曰李三公。”可见始祖最早的记述出自李軿本支；与同族楫、彬并祀桂堂三桂祠。其籍贯、登第年、太府及湖南任职见中国历代人物传记资料库（CBDB 1055）。其代数按出自李衜（第11代）的世数计，与依嘉鱼计法（李璠为第1代）的各房谱图并非同一标尺：按年代，他早于朋安（第16代）约350年，若按嘉鱼计法约为第6代。宗谱所称“八世孙”或以李軿为第一世，则此处应为第19代。磨刀祖祠“仙李蟠根祠”始建于1128年，正是其登第之年；其所修《蟠根祠族谱》即以此祠命名，故他很可能是创祠者之一。} ^师通:clan

@ 东房 4
% chart 16-25 -2
16 朋安(纯仁){The chart writes 汝善五子 beside him. The generations between 汝善 and 朋安 are not known (family record). This line is numbered two generations later than the chart’s columns (14–23 → 16–25) so that 光 falls at 25, matching the Chibi and Jiayu count. || 谱图于其旁注“汝善五子”。汝善与朋安之间诸代不详（本族所记）。此支代数较谱图栏目顺延两代（14–23 → 16–25），使“光”字辈落在第25代，与赤壁、嘉鱼计代相合。} ^汝善:gap | 17 伯武(佑文) | 18 廷绣(白文) | 19 正时(景塘) | 20 宗永(荆川) | 21 元桢(维周) | 22 讳邮(命柏) | 23 若典(秀石) | 24 偏(郁占) | 25 光孝(蜀峰) | 26 明春(孟阳){The chart places 光孝 in column 23 with no columns for 24–25; this tree renumbers 光孝 to 25, so 明春 follows him directly, as the two sit side by side on one chart row. || 谱图将光孝列于第23栏，缺第24–25栏；本树将光孝改列第25代，故明春直接承其后，二人在谱图上本即同行相连。}
18 廷经 ^伯武
18 廷缙 ^伯武
18 廷纲 ^伯武
18 廷纪 ^伯武
19 正容 ^廷绣
21 元樟 ^宗永
22 讳郢 ^元桢
22 讳邻 ^元桢
22 讳邵 ^元桢
23 若旺 ^讳邮 | 24 仲
24 伊 ^若旺
24 储 ^若旺
25 光岳 ^偏
25 光岚 ^偏
26 明孝{Father of 建国, founder of the Nanzhu (南竹) room line; confirmed by the family. || 建国之父，南竹房一支由此而出；经家人确认。} ^光孝
26 明友 ^光孝
26 明郭 ^光孝
26 明 ^光孝
26 明照 ^光孝
--
26 =明春 | 27 之树(重华) | 28 士邦(其政) | 29 弼明(东高) | 30 鸿成(庚成) | 31 廷青(英江) | 32 维懋炎(丙南) | 33 斌生(德忠42) | 34 冲云、炜云(1972)
33 火秋(德孝48) | 34 永坤(1975)
33 三狗(德洪50) | 34 永华(1980)
33 金狗(德全54) | 34 永星(1987)
33 中秋(德满58) | 34 永林(1982)
28 士章
28 士佳(其如) | 29 弼学(东时) | 30 鸿蠡*(有典) | 31 廷喜(详臣) | 32 懋付(运伯47) | 33 德星(海南1977)
31 廷福 | 32 懋贵(秋伯50)
28 士作(其友) | 29 弼春(东亮) | 30 鸿善 | 31 廷德 | 32 懋腾* | 33 关星(德贤1979)
32 懋前(丙生56) | 33 征兵(德才)
32 懋付(1958){The chart writes (廷绪) beside this row, naming his father. || 谱图于此行旁注（廷绪），指明其父。} ^维廷绪 | 33 梦齐(德文)
27 之桉 | 28 士望(其泰) | 29 弼廉(浴港) | 30 鸿富(文轩) | 31 维廷绪(训楷) | 32 解放(懋远51) | 33 维明(德勋1978)
32 小方(懋芳63) | 33 德铁(1986)
32 新文(懋庆67) | 33 德武(耀生)
31 维廷纲(训楷) | 32 维关驴(懋永46) | 33 德福(健明1973)
33 德芳(海波1977)
# Top of chart page 4 (slide 5) continues this page without a heading.
30 鸿贵(和维) ^弼廉:page | 31 廷波 | 32 明辉 | 33 德星(1986)
32 晓朋 | 33 德伟(1992)
32 朝辉 | 33 德俊(1991)
32 晓晴* | 33 德浩
31 廷炎 | 32 勇军
32 学军

@ 儒溪 3
27 ? | 28 士仲 | 29 弼良 | 30 鸿勋 | 31 金飞、么仔
27 ? | 28 士玉 | 29 弼文 | 30 鸿喜(康成) | 31 廷波
31 廷元
30 鸿春 | 31 廷明
29 弼武(瑞青) | 30 鸿志(亚夫) | 31 廷光(潜生)
30 鸿柱(亚柱)
30 鸿辉(亚军)
29 弼武{A second 弼武 on the same chart page. || 同页另有一位弼武。} | 30 鸿云 | 31 廷保
31 廷伯
31 廷望
29 弼忠 | 30 鸿?{The second character is not recorded. || 第二字未载。} | 31 维廷柏
28 ? | 29 弼昌(瑞瑜) | 30 鸿金(金洪) | 31 廷伟(志伟)
30 鸿明(小明) | 31 廷勇
30 鸿贵(海波)
28 ? | 29 弼佐(瑞林) | 30 鸿华(胜保) | 31 廷凡(若凡)
30 鸿南(春松) | 31 廷海
--
# Chart page 4 (slide 5) places 士政 under 之楫; page 2 gives 士政 no father.
27 之楫{Listed among the generation-27 之 names on the overview chart. || 祖源概览图第27代“之”字辈中列有此名。} | 28 士政{Chart page 2 lists 士政 → 弼佑 → 鸿荣, 鸿华; page 4 adds 之楫 above him and 鸿华’s descendants. || 谱图第2页记士政→弼佑→鸿荣、鸿华；第4页于其上增列之楫，并续记鸿华后人。} | 29 弼佑 | 30 鸿华(树华) | 31 廷文(海保) | 32 晓明(懋春1967)
31 廷武 | 32 小平(1967) | 33 署生(德仁1990)
30 鸿荣

@ 西房 5
31 廷富(荣卿){Family tradition: the West Room descends from its founder 李汝亮; the generations between are not recorded on the chart. || 据家族所传，西房出自其始祖李汝亮；其间诸代谱图未载。} ^汝亮:gap | 32 懋林(青山) | 33 德法 | 34 永康(早亡){Died young (早亡); the chart adds 外继嗣初, an heir from outside the line. || 早亡；谱图注“外继嗣初”。}
32 懋玉(蓝田) | 33 维德法
31 廷凡(界仁){Family tradition: the West Room descends from its founder 李汝亮; the generations between are not recorded on the chart. || 据家族所传，西房出自其始祖李汝亮；其间诸代谱图未载。} ^汝亮:gap | 32 懋全(名大) | 33 翠阳(德君63) | 34 永星(1985)
31 廷屏{Family tradition: the West Room descends from its founder 李汝亮; the generations between are not recorded on the chart. || 据家族所传，西房出自其始祖李汝亮；其间诸代谱图未载。} ^汝亮:gap | 32 懋照(松柏) | 33 维德飞(春晖69) | 34 永忠(1992)
29 青山{Family tradition: the West Room descends from its founder 李汝亮; the generations between are not recorded on the chart. || 据家族所传，西房出自其始祖李汝亮；其间诸代谱图未载。} ^汝亮:gap | 30 鸿周(国臣) | 31 廷保(方生) | 32 明善(懋斌1965) | 33 景刚(德永1987)
32 立新(懋新1967) | 33 良波(德海1989)

@ 万塘 5
29 弼武{The same 弼武 → 鸿云 → 廷保, 廷伯 line also appears on the 儒溪 page. || 儒溪房页亦载有同一弼武→鸿云→廷保、廷伯一支。} | 30 鸿云 | 31 廷旺(森林) | 32 懋全(朴*1958) | 33 容东(1982)、英曼(1989)
32 懋生(关世1962) | 33 容西(1988)
32 懋画*(关五1966)
32 懋水(祖元1970) | 33 容柏(1990)
31 廷保
31 廷伯{继出: adopted out to another line. || 继出。}

@ 南竹 6
27 建国{His father is 明孝 (generation 26), confirmed by the family. The overview chart lists 明孝 first among generation 26 and 建国 first among generation 27. || 其父为第26代明孝，经家人确认。祖源概览图中，明孝列第26代之首，建国列第27代之首。} ^明孝:family | 28 士训(胜途*) | 29 弼明(文思) | 30 鸿元(进卿) | 31 廷楹{The chart image is too blurred to read this name; 廷楹 is confirmed by the family. Family memory: he was the village scholar and taught beside the ancestral hall. He inherited a collection of books, including the classics and works of traditional Chinese medicine. The pairing is typical of the rural scholar-physician (儒医): a man trained in the classics who did not hold office often practised medicine, as the saying 不为良相，便为良医 (“if not a good minister, then a good physician”) puts it. The village later pooled its resources to educate his son 新民. || 谱图此处字迹模糊；“廷楹”系家人确认。家族口传：他是村中的读书人，在祠堂旁设馆授徒；家传藏书，有经书及中医典籍。经书与医书并藏，正是乡间儒医之风：读书人不仕，多以行医济世，所谓“不为良相，便为良医”。其子新民后由村中集资供读。} | 32 松柏(懋才1906) | 33 维德贤*(东生48) | 34 爱良(1970)
32 新民(懋奎1936){Birth name 李奎生; formal register name 李懋奎. Family memory: the village pooled its resources so that he could be educated instead of working the fields, and his education took him into government work. || 原名李奎生；正式谱名李懋奎。家族口传：村中集资供其读书，使他得以求学而免于务农，后因学业进入政府工作。} ^廷楹:family | 33 晓波(1962){Family memory: he began school in the Tangfan ancestral hall, which had been turned into the village school, and later moved to a regular state school when education was standardised. The hall was torn down during the Cultural Revolution. His grandfather 廷楹 had taught next to it. || 家族口传：他最初在汤畈祠堂上学，其时祠堂已改作村校；后因教育统一规范，转入正规公办学校。祠堂于文化大革命期间被拆毁。其祖父廷楹曾在祠堂旁设馆授徒。} | 34 一轩(1993){The chart writes 查理、安蒂 1996. || 谱图写作“查理、安蒂 1996”。}、一文(1996){The chart writes 查理、安蒂 1996. || 谱图写作“查理、安蒂 1996”。}!me
33 晓良(1963){Compiler of the 2025 Tangfan charts (李晓良 2025年制). || 2025年汤畈谱图编制者（李晓良 2025年制）。} | 34 威章(1992){The chart reads 成章. || 谱图写作成章。}
33 维小勇
31 廷桂
30 鸿望
30 鸿恺*
30 ? | 31 廷宣(治国) | 32 懋邦(协和) | 33 德正(天保) | 34 柏群(1966)
30 ? | 31 廷松(信安) | 32 懋义(国用) | 33 德富(尧阶) | 34 维永成(奎意1947)
30 ? | 31 廷书(春藩) | 32 懋盛(少堂) | 33 德清(水清) | 34 维晓春(1969)
30 ? | 31 廷雨(学朝) | 32 懋亨(泰巨) | 33 德明(雪阶) | 34 永良(傍海*1963)
30 ? | 31 廷秀(兰亭) | 32 维懋秋 | 33 德贵(诸成*) | 34 永生、永胜、晓楠(1958)
33 维德辉
30 ? | 31 廷玉(柏桥) | 32 懋华(孔阳) | 33 德发(会保) | 34 梓良、次良(1968)
32 懋汉(孔昭) | 33 维德发
32 懋海(孔清)
30 ? | 31 廷兴(有仁) | 32 懋桂(雪仔) | 33 德太 | 34 永军(1983)
33 先忠
33 德湘
33 再生 | 34 立波(1991)
33 伍子
32 懋祥(幼清) | 33 维德湘 | 34 永明(1985)

@ 张家塘 7
28 河山 | 29 弼元(首魁) | 30 鸿湖
30 鸿淮(耀海*) | 31 廷质(文卿) | 32 懋全(最善) | 33 德良(少康) | 34 维永平
30 鸿汉
--
29 ? | 30 鸿梁 | 31 廷才(燕祥) | 32 懋初 | 33 德敏
32 懋清(水清) | 33 德兴
32 懋柏(柏清) | 33 德辉
31 廷有(燕南) | 32 懋学(容芳) | 33 德顺*
32 懋江(洪江)
32 懋全(水明)
30 ? | 31 廷道(俊臣) | 32 懋智(柏海) | 33 德洪(相保) | 34 维永波(1969)
31 廷贤(?臣) | 32 懋清(维白) | 33 德雄(发智) | 34 永波、向荣(1975)
31 廷榜(辅臣) | 32 懋仁
32 懋义 | 33 维德纯 | 34 永辉(1973)
32 懋礼 | 33 德勋 | 34 永详(1969)
33 德胜 | 34 永红(1971){The years 1971、1973 are written on the next line of the chart. || 1971、1973两个年份写在谱图下一行。}、永新(1973)
33 德纯
30 ? | 31 敬卿* | 32 懋进(日进) | 33 德荣 | 34 永义{入继: adopted into this line. || 入继。}
33 德华(兰桂) | 34 永创(关林1942)
30 ? | 31 廷榜 | 32 懋河(清杨) | 33 德付 | 34 永法、永祥
33 德贵 | 34 永泉、永生、永康
33 德荣 | 34 永祥{入继: adopted into this line. || 入继。}
33 德华 | 34 永兴(润生1957)
32 懋芳 | 33 维德政 | 34 维永重(黑皮)
--
# Top of chart page 7 (slide 8) continues the 张家塘 page.
30 ? | 31 兰铁 | 32 懋云(金海) | 33 德军(炎军) | 34 永祥
31 ? | 32 懋合 | 33 德运(1930) | 34 永康、永月
31 ? | 32 懋荣 | 33 德贵(木生) | 34 永波、永安
31 ? | 32 懋柏(纯安) | 33 德胜(玉舜*) | 34 维永安(1987)

@ 谢家塘 8
29 ? | 30 鸿谟(孝谟) | 31 维廷正 | 32 懋才(有才) | 33 跃星
30 ? | 31 廷贵 | 32 懋全 | 33 德华 | 34 永光、永阴
33 德富
33 德贵
30 ? | 31 少白 | 32 懋勋(星生) | 33 德荣 | 34 永金(金城)
33 德华{出继: adopted out to another line. || 出继。}
30 ? | 31 廷魁(福生) | 32 懋树(谙生*) | 33 德忠(汉雄) | 34 永国、长林
30 ? | 31 廷春 | 32 懋兴 | 33 德友(雁鸣34) | 34 维永锡(祖次1958)
33 德明(燕鸣52) | 34 海虹(1974)
33 凤鸣 | 34 永锡
30 ? | 31 廷盛(道年) | 32 懋福(范寿) | 33 德祖(生达) | 34 永祥(长生)
33 德喜
30 ? | 31 廷华 | 32 懋善(功臣) | 33 德富(金柱62) | 34 永刚(1984)
33 德禄(伟军)
31 ? | 32 懋云 | 33 德法 | 34 永富
31 ? | 32 懋汉 | 33 德富
33 德贵 | 34 永雄
32 ? | 33 德云{至聂市: moved to Nieshi. || 至聂市。} | 34 永和、永泉

@ 周坡 9
30 ? | 31 廷良*(维贤) | 32 懋坤(坤生) | 33 德仁(利生) | 34 思平、亚平
33 德义(洋波) | 34 齐鸣
33 德礼(先辉) | 34 李兵、李勇
33 德志(小波) | 34 李浪
30 ? | 31 廷刚 | 32 懋菊(菊生) | 33 德华
30 ? | 31 廷榜 | 32 懋风(树生) | 33 先文 | 34 良初、李兴
33 先武
32 懋日(旦平) | 33 李尖 | 34 龙襄*
32 懋刚(方国)
29 ? | 30 和青 | 31 廷海 | 32 懋昂 | 33 丙生 | 34 良军、李敏
30 ? | 31 廷胜 | 32 懋桂(木生) | 33 康银 | 34 李庆
31 ? | 32 懋明(海伢) | 33 德生(冬生) | 34 永成、永畅、春明、永正
31 ? | 32 懋松(神保) | 33 德荣(祖法) | 34 永中(炎生)、永义(次生)
33 德华(先华){The chart records five daughters (5女). || 谱图记有五女。}
33 德富 | 34 永良(李敏)
33 德贵(云阶) | 34 永维、永芳
33 德平(先平)

@ 白螺 10
29 ? | 31 廷京{The chart leaves generation 30 empty. || 谱图第30代一栏空缺。} | 32 懋荣(华卿) | 33 德富(二宝) | 34 永太(祖生)
34 永阳
33 德贵(顺伢) | 34 永发(健健)
34 永新(永生)
34 永立
33 德双(元宝) | 34 永清(长清)
34 永红(红清)
33 德全(满清) | 34 永超(国华)
34 永辉(清华)
34 永煌(少华)
`;

(function () {
  const people = [];
  const byId = {};
  const pending = [];
  let room = null, slide = null, rows = [], chartShift = null;

  function splitOutsideBraces(str, sep) {
    const out = []; let depth = 0, cur = '';
    for (const ch of str) {
      if (ch === '{') depth++;
      if (ch === '}') depth--;
      if (ch === sep && depth === 0) { out.push(cur); cur = ''; } else cur += ch;
    }
    out.push(cur);
    return out;
  }
  function findByName(name, r) {
    const pool = people.filter(p => p.name === name);
    return pool.filter(p => p.room === r).pop() || pool.pop() || null;
  }
  function stackParent(gen) {
    for (let r = rows.length - 1; r >= 0; r--) {
      const cell = rows[r].find(c => c.gen === gen - 1);
      if (cell) return cell.unknown ? 'unknown' : cell.nodes[cell.nodes.length - 1];
    }
    return null;
  }

  for (const raw of window.FAMILY_SOURCE.split('\n')) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    if (line.startsWith('@')) { const m = line.slice(1).trim().split(/\s+/); room = m[0]; slide = +m[1]; rows = []; chartShift = null; continue; }
    if (line === '--') { rows = []; chartShift = null; continue; }
    if (line.startsWith('%')) { const m = line.match(/^%\s*chart\s+(\d+)-(\d+)\s+(-?\d+)/); chartShift = m ? { lo: +m[1], hi: +m[2], by: +m[3] } : null; continue; }
    const cells = [];
    let prev = null;
    line.split(' | ').forEach((tok, ti) => {
      const m = tok.trim().match(/^(\d+)\s+(.*)$/);
      if (!m) throw new Error('Bad cell: ' + tok);
      const gen = +m[1];
      let body = m[2], override = null, overrideType = null;
      body = body.replace(/\s*\^([^\s:{]+)(?::(\w+))?/, (_, n, ty) => { override = n; overrideType = ty || null; return ''; }).trim();
      if (body === '?') { cells.push({ gen, unknown: true, nodes: [] }); prev = { unknown: true }; return; }
      const nodes = [];
      for (let part of splitOutsideBraces(body, '、')) {
        part = part.trim();
        if (part.startsWith('=')) { nodes.push(findByName(part.slice(1), room)); continue; }
        const me = /!me\b/.test(part); part = part.replace(/!me\b/, '').trim();
        let note = null; part = part.replace(/\{([^}]*)\}/, (_, x) => { const [en, zh] = x.split('||').map(v => v.trim()); note = { en, zh: zh || en }; return ''; }).trim();
        let alias = ''; part = part.replace(/[(（]([^)）]*)[)）]/, (_, x) => { alias = x; return ''; }).trim();
        const uncertain = part.includes('*') || alias.includes('*');
        const p = { id: 'p' + (people.length + 1), room, slide, gen, name: part.replace(/\*/g, ''), alias: alias.replace(/\*/g, ''), note, uncertain, me, parent: null, link: 'none', children: [] };
        if (chartShift && gen >= chartShift.lo && gen <= chartShift.hi) p.chartGen = gen + chartShift.by;
        let par = null, link = 'none';
        if (override) pending.push([p, override, overrideType]);
        else if (ti > 0 && prev) { if (prev.unknown) p.unknownParent = true; else { par = prev.node; link = gen - par.gen > 1 ? 'gap' : 'line'; } }
        else { const s = stackParent(gen); if (s === 'unknown') p.unknownParent = true; else if (s) { par = s; link = 'stack'; } }
        if (par) { p.parent = par.id; p.link = link; }
        people.push(p); byId[p.id] = p; nodes.push(p);
      }
      cells.push({ gen, nodes });
      prev = { node: nodes[nodes.length - 1] };
    });
    rows.push(cells);
  }
  for (const [p, name, type] of pending) {
    const par = findByName(name, p.room);
    if (!par) { console.warn('family.js: parent not found:', name); continue; }
    p.parent = par.id;
    p.link = type || (p.gen - par.gen > 1 ? 'gap' : 'stack');
  }
  people.forEach(p => { if (p.parent) byId[p.parent].children.push(p.id); });
  window.FAMILY = people;
  window.FAMILY_BY_ID = byId;
  // For the person index: [room, generation, name, alias, chart page, id]
  window.PEOPLE = people.filter(p => p.room !== '祖源').map(p => [p.room, p.gen, p.name, p.alias, p.slide, p.id]);
})();
