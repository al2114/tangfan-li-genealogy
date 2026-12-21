/*
  Places in the Tangfan Li family history · 地名
  ------------------------------------------------------------------
  key: [longitude, latitude, category, approximate?, English, 中文, note (en || zh), names to link in text]
  Categories: home  = Tangfan and Linxiang (the family's own branch)
              root  = ancestral homeland and Modaoli places
              kin   = related Li lineages
              event = places in the historical timeline
  Village positions marked approximate (~) are placed within the right township, not surveyed.
*/
window.PLACES = {
  tangfan:   [113.62, 29.50, 'home', true,  'Tangfan', '汤畈', 'The family’s home village; formerly in 乘风乡, now part of 聂市镇. Hall name 陇西堂. || 本族所居之村；原属乘风乡，今属聂市镇。堂号陇西堂。', ['汤畈', 'Tangfan']],
  malong:    [113.58, 29.54, 'home', true,  'Malong', '马龙', 'Neighbouring village of Tangfan in former 乘风乡; the chart sends 李辕 here. || 汤畈邻村，原属乘风乡；谱图记李辕迁此。', ['马龙', 'Malong']],
  nieshi:    [113.69, 29.46, 'home', false, 'Nieshi', '聂市', 'Tea town; since 2015 the township that includes Tangfan and Malong. || 茶市古镇；2015年起汤畈、马龙所属之镇。', ['聂市', 'Nieshi']],
  linxiang:  [113.45, 29.48, 'home', false, 'Linxiang', '临湘', 'County (now city) that includes Tangfan. || 汤畈所属之县（今临湘市）。', ['临湘', 'Linxiang']],
  yuantan:   [113.74, 29.51, 'home', true,  'Yuantan', '源潭', 'Seat of the 源潭 General Bureau through which Tangfan donated grain in 1862. || 1862年汤畈经源潭总局捐谷。', ['源潭', '沅潭', 'Yuantan']],
  yanglousi: [113.80, 29.57, 'home', false, 'Yanglousi', '羊楼司', 'Tea-trade town north of Nieshi. || 聂市以北的茶贸重镇。', ['羊楼司', 'Yanglousi']],
  ruxi:      [113.48, 29.70, 'home', true,  'Ruxi', '儒溪', 'Former town (merged into 江南镇 in 2015) that names one of the nine rooms. || 原儒溪镇（2015年并入江南镇），九房之一以此为名。', ['儒溪', 'Ruxi']],
  xiangshan: [113.40, 29.33, 'kin',  true,  'Xiangshan & Tingfan', '响山 · 汀畈', 'Villages of the Fengcheng-origin 响山 Li in 忠防镇; a separate lineage. || 忠防镇响山、汀畈，丰城湖茫李氏所居，另为一族。', ['响山', '汀畈', 'Xiangshan', 'Tingfan']],
  mawangdong:[113.34, 29.42, 'kin',  true,  'Mawangdong', '马王洞', 'Settlement of 隆四, Fengcheng-origin Li, in today’s 詹桥镇. || 丰城湖茫李隆四定居处，今属詹桥镇。', ['马王洞', 'Mawangdong']],
  baling:    [113.13, 29.37, 'kin',  false, 'Baling (Yueyang)', '巴陵（岳阳）', 'Prefectural seat of Yuezhou; the Baling Li genealogy traces 李軿’s descendants here. || 岳州府治；巴陵李氏族谱记李軿后裔迁此。', ['巴陵', '岳阳', '岳州', 'Baling', 'Yueyang', 'Yuezhou']],
  yuetian:   [113.66, 29.12, 'kin',  true,  'Yuetian', '月田', '李纲 (伯禄) of the 李軿 line settled at 梧桐塝 here in the late Southern Song. The branch’s Li ancestral hall is at the 黄岸 market; it published a seventh genealogy revision in 2016. Hall name 陇西堂, as at Tangfan. || 南宋末李軿一支李纲（伯禄）迁居月田梧桐塝。其李氏宗祠在黄岸市，2016年修成七修族谱。堂号陇西堂，与汤畈同。', ['月田', 'Yuetian']],
  chenglingji:[113.15,29.48, 'event',false, 'Chenglingji', '城陵矶', 'Customs port of Yuezhou, opened in 1899. || 1899年岳州开埠设关于此。', ['城陵矶', 'Chenglingji']],
  xinqiang:  [113.33, 29.18, 'event',true,  'Xinqiang River', '新墙河', 'Front line of the Battles of Changsha, 1939–1942. || 1939—1942年长沙会战前线。', ['新墙河', 'Xinqiang']],
  pingjiang: [113.58, 28.70, 'kin',  false, 'Pingjiang', '平江', '泰陵公 brought the 李辂 line here c. 936–937; 李軿’s descendants also passed through (长庆乡). || 约936—937年泰陵公率李辂一支迁此；李軿后裔亦经此（长庆乡）。', ['平江', 'Pingjiang']],
  bailuo:    [113.10, 29.56, 'home', false, 'Bailuo', '白螺', 'Home of the Bailuo room, across the Yangtze in Jianli, Hubei. || 白螺房所居，在长江北岸湖北监利。', ['白螺', 'Bailuo']],
  luoshan:   [113.33, 29.67, 'home', true,  'Luoshan', '螺山', 'Family memory: the Tangfan Li have relatives here. A Yangtze town in Honghu, Hubei, just downstream of Bailuo and across the river from Linxiang. || 家族口传：汤畈李氏在此有亲属。湖北洪湖长江沿岸集镇，在白螺下游，与临湘隔江相望。', ['螺山', 'Luoshan']],
  jianli:    [112.90, 29.81, 'kin',  false, 'Jianli', '监利', 'Hubei county that includes Bailuo; several Li genealogies. || 白螺所属之县；有多部李氏族谱。', ['监利', 'Jianli']],
  chibi:     [113.90, 29.72, 'kin',  false, 'Chibi (Puqi)', '赤壁（蒲圻）', 'Home of the Chibi 敦本堂 Li, whose sequence is closest to the Tangfan poem. || 赤壁敦本堂李氏所居，其字辈与汤畈最近。', ['赤壁', '蒲圻', 'Chibi', 'Puqi']],
  jiayu:     [113.92, 29.97, 'kin',  false, 'Jiayu Lake-West', '嘉鱼湖西', '李璠 founded the Jiayu Lake-West Li here under the Southern Tang; their count from 李璠 matches Tangfan’s generation numbers. || 南唐时李璠开基于此；以李璠为第一世之计代与汤畈相合。', ['嘉鱼', '湖西', 'Jiayu']],
  daye:      [114.62, 30.02, 'kin',  true,  'Daye (Chalinfan)', '大冶（查林畈）', '李德中 settled at 查林畈李师嘴 (now 金牛镇, Daye); 李辂 served at the 永兴 copper works here. A partial Daye genealogy counts 李衟 as generation 1 at Modao; its generation-26 李如功 moved to 梅山堡 here from 朝阳 in 兴国州. || 李德中迁查林畈李师嘴（今大冶金牛镇）；李辂曾任永兴铜场监。大冶《李氏宗谱》残卷以李衟为磨刀一世；其二十六世李如功由兴国州朝阳迁大冶梅山堡。', ['大冶', '查林畈', 'Daye']],
  longgang:  [114.98, 29.58, 'kin',  true,  'Longgang (Yangxin)', '阳新龙港', 'Yangxin, the old 兴国州: the Modao line arrived in the Northern Song, probably 李惟平 of the Guitang (李軿) branch, who left Guitang in 1067. The 衟根堂 Li hall at 龙港 was first built in 1448 and rebuilt in 1796. Another branch, under 李汴, settled at 朝阳里, still called 磨刀坑. || 阳新即旧兴国州：磨刀李氏北宋时迁入，或为桂堂（李軿）一系李惟平，1067年自桂堂迁出。龙港李氏宗祠衟根堂始建于1448年，1796年重建。另一支李汴迁朝阳里，今称磨刀坑。', ['阳新', '龙港', '兴国州', 'Yangxin', 'Longgang']],
  tongcheng: [113.81, 29.25, 'kin',  false, 'Tongcheng', '通城', 'Hubei county with descendants of 泰陵公 (李辂 line). || 泰陵公（李辂一支）后裔所居。', ['通城', 'Tongcheng']],
  chongyang: [114.04, 29.55, 'kin',  false, 'Chongyang', '崇阳', 'Hubei county with descendants of 泰陵公 (李辂 line). || 泰陵公（李辂一支）后裔所居。', ['崇阳', 'Chongyang']],
  macheng:   [115.01, 31.17, 'kin',  false, 'Macheng', '麻城', 'Line of 李轩 (季八公). || 李轩一支（季八公）所居。', ['麻城', 'Macheng']],
  hongan:    [114.62, 31.29, 'kin',  false, 'Hong’an', '红安', 'Line of 李辕 (李宗一, 1369). || 李辕一支（李宗一，1369年）所居。', ['红安', 'Hong’an', 'Hongan']],
  wuchang:   [114.31, 30.55, 'event',false, 'Wuchang', '武昌', 'Taken by 张献忠 in 1643. || 1643年为张献忠所破。', ['武昌', 'Wuchang']],
  changsha:  [112.94, 28.23, 'event',false, 'Changsha', '长沙', 'Target of three Japanese offensives, 1939–1942. || 1939—1942年日军三攻长沙。', ['长沙', 'Changsha']],
  changde:   [111.70, 29.03, 'event',false, 'Changde (Dingzhou)', '常德（鼎州）', 'Where 钟相 rose in 1130. || 1130年钟相起事于此。', ['常德', '鼎州', 'Changde', 'Dingzhou']],
  dongting:  [112.85, 29.20, 'event',false, 'Dongting Lake', '洞庭湖', 'The great lake south of the Yangtze; base of the 1130–1135 uprising. || 长江以南大湖；1130—1135年起义据点。', ['洞庭湖', '洞庭', 'Dongting']],
  modao:     [115.72, 29.15, 'root', true,  'Modao', '磨刀', 'Ancestral village of the Modaoli Li (三溪桥镇横山村, Yongxiu); 李衜 settled here. Clan legend says the name comes from 李衜 sharpening blades on a great rock by his door, so his sons would not forget the fallen Tang; outsiders called them the 磨刀李. The clan’s main hall, the 仙李蟠根祠, stood here from 1128 until Japanese bombing; 李衜’s grave lies under the 柘林 reservoir nearby. || 磨刀李祖庄（永修三溪桥镇横山村）；李衜定居于此。族中相传李衜为不忘国破家恨，于门前大石上磨刀磨剑，外姓称之为“磨刀李”。祖祠“仙李蟠根祠”自1128年立于此，毁于日军轰炸；李衜墓没于附近柘林水库。', ['磨刀', 'Modao']],
  guitang:   [115.76, 29.11, 'root', true,  'Guitang', '桂堂', 'Where 李軿 remained, 4–5 km from Modao. || 李軿所居，距磨刀四五公里。', ['桂堂', '桂塘', 'Guitang']],
  jianchang: [115.81, 29.02, 'root', false, 'Jianchang (Yongxiu)', '建昌（永修）', 'Old county of the Modaoli homeland, now Yongxiu, Jiangxi. || 磨刀李故里所属之旧县，今江西永修。', ['建昌', '永修', 'Jianchang', 'Yongxiu']],
  wuning:    [115.10, 29.26, 'root', false, 'Wuning', '武宁', '李辂 moved here (樱田); 李璠 left from here for Jiayu. || 李辂迁武宁樱田；李璠由此迁嘉鱼。', ['武宁', '樱田', 'Wuning']],
  ruichang:  [115.68, 29.68, 'root', false, 'Ruichang', '瑞昌', 'Where 李轩 moved, at 清湓, per the 1879 branch-division record (“长曰轩，徙瑞昌之清湓”). || 据《分庄图引》（1879），李轩迁瑞昌清湓（“长曰轩，徙瑞昌之清湓”）。', ['瑞昌', 'Ruichang']],
  yining:    [114.55, 29.03, 'root', false, 'Yining (Xiushui)', '义宁（修水）', 'Old name of Xiushui; one of the branches in the 1904 Baling genealogy. || 修水旧称；巴陵族谱所列诸支之一。', ['义宁', '修水', 'Yining']],
  nancheng:  [116.04, 29.45, 'root', false, 'Nankang', '南康', 'Nankang (南康), the prefecture whose 建昌 county held Modao; its seat was at 星子 (today Lushan city). The 李辕 inscription says 李衜’s family came to “南康建邑之地”. The 2025 chart writes 南城 here, probably a slip for 南康: 南城 county lies about 200 km to the south. || 南康，辖建昌县（磨刀所在）；治星子（今庐山市）。李辕墓志称李衜一家“来南康建邑之地”。2025年谱图此处作“南城”，当为“南康”之误：南城县远在其南约二百公里。', ['南康', 'Nankang', '南城', 'Nancheng']],
  fengcheng: [115.77, 28.16, 'kin',  false, 'Fengcheng', '丰城', 'Origin (湖茫) of the separate 响山, 王禾里 and 马王洞 Li of Linxiang. || 临湘响山、王禾里、马王洞诸李氏之源（湖茫）。', ['丰城', '湖茫', 'Fengcheng']],
  jiujiang:  [115.99, 29.71, 'root', false, 'Jiujiang (Jiangzhou)', '九江（江州）', 'Home of the 江州义门陈 clan of 李軿’s wife. || 李軿夫人江州义门陈氏故里。', ['江州', '九江', 'Jiujiang', 'Jiangzhou']],
  changan:   [108.94, 34.26, 'root', false, 'Chang’an', '长安', 'Tang capital, which 李衜’s family left in 904–908. || 唐都；李衜一家于904—908年离开。', ['长安', 'Chang’an', 'Changan']]
};
