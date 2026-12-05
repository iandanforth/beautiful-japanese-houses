export const regions = [
  'Hokkaido', 'Tohoku', 'Kanto', 'Chubu', 'Kansai', 'Chugoku', 'Shikoku', 'Kyushu', 'Okinawa'
];

export const houses = [
  {
    id: 'aoyama-villa', name: 'Former Aoyama Villa', japanese: '旧青山家別邸',
    city: 'Otaru', prefecture: 'Hokkaido', region: 'Hokkaido', type: 'Merchant villa', date: '1918–1923',
    people: 'Aoyama Masakichi and his daughter Masae commissioned the villa.',
    intro: 'A timber villa above Otaru’s coast, built with the proceeds of the Hokkaido herring fishery.',
    history: 'The Aoyama family built up a large fishing operation along the Shukutsu coast. Work on their villa began in 1918 and finished in 1923. Masakichi and his daughter Masae commissioned the eighteen-room villa, whose woods and decorative finishes show what the family could afford at the height of the fishery.',
    architecture: 'The main house, document storehouse and board fence survive together. Look for carved details and reddish-brown wood in the columns, lintels and fittings. From above, the roof and enclosed grounds sit just inland from the fishing harbor that financed them.',
    use: 'Preserved as Otaru Kihinkan and open to visitors.',
    sources: [
      ['Otaru City architectural survey (Japanese)', 'https://www.city.otaru.lg.jp/docs/2021050700021/file_contents/3_Part6.pdf'],
      ['Otaru Tourism Association', 'https://otaru.gr.jp/shop/otaru_kihinkan']
    ]
  },
  {
    id: 'honma-residence', name: 'Former Honma Residence', japanese: '本間家旧本邸',
    city: 'Sakata', prefecture: 'Yamagata', region: 'Tohoku', type: 'Merchant residence', date: '1768',
    people: 'Honma Mitsuoka and later generations of the Honma family',
    intro: 'A shogunate guesthouse that became the home of one of Japan’s wealthiest landowning families.',
    history: 'Honma Mitsuoka built a samurai-style residence for the Sakai lord of Shonai in 1768. It housed inspectors sent by the Tokugawa shogunate. When the Sakai no longer needed it, the property returned to the Honma family, who added rooms in the merchant style.',
    architecture: 'The different wings preserve two ways of using a large house, formal accommodation for visiting officials and domestic space for a wealthy merchant family. A separate annex stands across the street from the main residence.',
    use: 'The historic main residence and annex are presented as a heritage attraction.',
    sources: [['Sakata City tourism', 'https://sakatacity.com/todo/historical-homma-residence/']]
  },
  {
    id: 'aoyagi-manor', name: 'Aoyagi Samurai Manor', japanese: '角館歴史村 青柳家',
    city: 'Semboku', prefecture: 'Akita', region: 'Tohoku', type: 'Samurai residence', date: 'Edo period · gate dated 1860',
    people: 'The Aoyagi family, retainers of the Ashina and North Satake clans',
    intro: 'A thatched samurai house behind a black board fence in Kakunodate.',
    history: 'The Aoyagi were hereditary retainers of the Ashina, who ruled Kakunodate in the early seventeenth century. When the Ashina line ended in 1653, the family entered the service of the North Satake clan. The household’s surviving collection is displayed on the grounds.',
    architecture: 'A hipped thatched roof covers the main house. The compound retains a rice storehouse, a black sasarakobei fence with a small observation opening, and a yakui-mon gate bearing an 1860 date. The gate, house and trees are all visible within the long plot.',
    use: 'Public house museum in Kakunodate’s historic samurai district.',
    sources: [
      ['Japan Tourism Agency account of the Aoyagi house', 'https://www.mlit.go.jp/tagengo-db/en/R1-02053.html'],
      ['Semboku City preservation district', 'https://www.city.semboku.akita.jp/en/sightseeing/spot/07_buke.html']
    ]
  },
  {
    id: 'iwasaki-residence', name: 'Former Iwasaki Residence', japanese: '旧岩崎邸庭園',
    city: 'Tokyo', prefecture: 'Tokyo', region: 'Kanto', type: 'Industrialist estate', date: '1896',
    people: 'Iwasaki Hisaya, third president of Mitsubishi, and the Iwasaki family',
    intro: 'A Meiji estate where a Japanese residential wing meets a Western reception mansion.',
    history: 'The site was once the Edo residence of the Echigo Takada domain. The Iwasaki family later made it their official home. Hisaya commissioned the 1896 mansion designed by Josiah Conder, and the larger compound eventually held more than twenty buildings. Tokyo began managing the site in 2001.',
    architecture: 'The surviving Japanese great hall, Western mansion and separate billiard house give a sense of the estate’s former scale. The Japanese wing and the tiled boundary walls are protected alongside the Western buildings.',
    use: 'Public garden and historic buildings managed by Tokyo.',
    sources: [
      ['Tokyo Metropolitan Park Association', 'https://www.tokyo-park.or.jp/teien/en/kyu-iwasaki/outline.html'],
      ['Agency for Cultural Affairs', 'https://www.bunka.go.jp/english/policy/cultural_properties/utilization/index.html'],
      ['GO TOKYO visitor guide', 'https://www.gotokyo.org/en/spot/420/index.html']
    ]
  },
  {
    id: 'yasuda-residence', name: 'Former Kusuo Yasuda House', japanese: '旧安田楠雄邸',
    city: 'Tokyo', prefecture: 'Tokyo', region: 'Kanto', type: 'Businessman’s residence', date: '1919',
    people: 'Fujita Yoshisaburo, then Yasuda Zenshiro and Yasuda Kusuo',
    intro: 'A two-story timber house with a sequence of small gardens on Tokyo’s Hongo plateau.',
    history: 'Businessman Fujita Yoshisaburo built the house in 1919. Yasuda Zenshiro bought it after his own home was devastated by the 1923 Great Kanto Earthquake. His son Kusuo inherited the property and lived there until his death in 1995. The house and most of the grounds then passed to the Japan National Trust.',
    architecture: 'The arrangement pairs particular rooms with garden views. A formal upstairs shoin reception room sits above the main floor, where the Zangetsu-no-ma guest room and the solarium look onto parts of the main garden from different angles.',
    use: 'Preserved by the Japan National Trust. Check its public opening schedule.',
    sources: [
      ['Tokyo Metropolitan cultural heritage map', 'https://www.syougai.metro.tokyo.lg.jp/bunkazai/heritagemap/sendagi/'],
      ['Japan National Tourism Organization', 'https://www.japan.travel/en/us/blog/kusuo-yasudas-former-home-a-rare-chance-to-see-a-traditional-japanese-home-in-tokyo/']
    ]
  },
  {
    id: 'tojo-tei', name: 'Tojo-tei', japanese: '戸定邸',
    city: 'Matsudo', prefecture: 'Chiba', region: 'Kanto', type: 'Former daimyo residence', date: '1884',
    people: 'Tokugawa Akitake, the last lord of the Mito domain',
    intro: 'The former Mito lord’s hilltop home, with long corridors and a lawn overlooking the Edo River plain.',
    history: 'Tokugawa Akitake had Tojo-tei built in 1884, after the end of the domain system. The adjoining historical museum preserves and interprets artifacts connected with Akitake and the Tokugawa family.',
    architecture: 'The residential wings open onto a garden laid out around a broad lawn. The house’s covered corridors connect family and reception spaces, and the garden takes advantage of the height of the plateau above the river plain.',
    use: 'Public house and garden with the neighboring Tojo Historical Museum.',
    sources: [
      ['Chiba Prefecture visitor guide', 'https://www.visitchiba.jp/spot/tojo-tei/'],
      ['Matsudo Tourism Association (Japanese)', 'https://www.matsudo-kankou.jp/sightseeing/tojo/']
    ]
  },
  {
    id: 'saito-villa', name: 'Saito Family Summer Villa', japanese: '旧齋藤家別邸',
    city: 'Niigata', prefecture: 'Niigata', region: 'Chubu', type: 'Merchant villa', date: '1917–1920',
    people: 'Saito Kijuro IV, a Niigata merchant',
    intro: 'A merchant’s summer residence facing a garden built into the slope of a coastal dune.',
    history: 'Saito Kijuro IV had the villa constructed from 1917 to 1920. A local preservation effort later brought the grounds into public ownership. The operator’s guide describes the house and garden as a single composition.',
    architecture: 'An entrance garden, courtyard and main garden occupy different levels of the property. From the principal rooms, broad openings frame a pond and the slope behind it. Stone paths lead through a different sequence of views outside.',
    use: 'Municipally preserved villa and garden open to the public.',
    sources: [
      ['Villa operator’s English guide', 'https://saitouke.jp/wp-content/uploads/2019/05/English.pdf'],
      ['Saito Villa official site (Japanese)', 'https://saitouke.jp/']
    ]
  },
  {
    id: 'ito-family-estate', name: 'Ito Family Estate', japanese: '北方文化博物館',
    city: 'Niigata', prefecture: 'Niigata', region: 'Chubu', type: 'Landowner’s estate', date: '1882–1889',
    people: 'The fifth through seventh Bunkichi Ito, and the Ito household',
    intro: 'The seat of a rice-land dynasty in the village of Somi, now the Northern Culture Museum.',
    history: 'The fifth Bunkichi Ito began construction in 1882. The family brought materials from places including Aizu, Yamagata and Akita, and completed the residence in 1889. Following postwar land reform, the seventh Bunkichi established a museum foundation in 1946 to preserve the property and collections.',
    architecture: 'A rambling complex of timber rooms, halls and service buildings occupies the old estate. Landscape designer Tanaka Taiami later created a garden to suit the residence, giving the great hall its present garden outlook.',
    use: 'Northern Culture Museum’s main site in Somi.',
    sources: [
      ['Northern Culture Museum family history', 'https://hoppou-bunka.com/english/history/'],
      ['Cultural heritage register entry for the main house', 'https://japanheritage.jp/niigata/heritage/northern-culture-museum/main-house']
    ]
  },
  {
    id: 'seisonkaku', name: 'Seisonkaku', japanese: '成巽閣',
    city: 'Kanazawa', prefecture: 'Ishikawa', region: 'Chubu', type: 'Daimyo family villa', date: '1863',
    people: 'Takako of the Maeda family, for whom her son Maeda Nariyasu built the villa',
    intro: 'A retirement villa commissioned for a lord’s mother at the edge of Kenrokuen.',
    history: 'Maeda Nariyasu, the thirteenth lord of the Kaga domain, had the villa built in 1863 for his mother Takako, wife of the preceding lord. It was originally called Tatsumi Goten. Takako could look into Kenrokuen, which Nariyasu was developing as a strolling garden.',
    architecture: 'The plan includes formal reception rooms, more intimate upstairs rooms and separate garden spaces. The villa’s painted screens, decorative glass and colored interiors preserve the work and tastes of late Edo-period Kaga.',
    use: 'Historic villa with exhibitions of Maeda family belongings. Some rooms open only on special occasions.',
    sources: [['Seisonkaku villa and collection', 'https://seisonkaku.com/en/index.html']]
  },
  {
    id: 'nomura-residence', name: 'Nomura Samurai Residence', japanese: '武家屋敷跡 野村家',
    city: 'Kanazawa', prefecture: 'Ishikawa', region: 'Chubu', type: 'Samurai estate site', date: 'Edo-period site · house relocated',
    people: 'Eleven generations of the Nomura family held the estate',
    intro: 'A small, densely planted garden on a former samurai estate in Kanazawa’s Nagamachi district.',
    history: 'The Nomura served the Maeda lords for generations. The timber house now on their estate was originally built for a Kitamaebune shipowner in the Hashitate district. A later owner moved it to the Nomura site, joining a merchant’s interiors to the site of a samurai household.',
    architecture: 'The reception room has a coffered cypress ceiling and painted sliding panels. A veranda looks into the intimate garden, where stones enclose a winding stream and a centuries-old Japanese bayberry shades the water.',
    use: 'Public heritage house and garden.',
    sources: [
      ['Ishikawa tourism history of the relocated house', 'https://dev.ishikawatravel.jp/en/spots/nomura-residence/'],
      ['Kanazawa official travel guide', 'https://visitkanazawa.jp/en/attractions/detail_50073.html']
    ]
  },
  {
    id: 'katsura-imperial-villa', name: 'Katsura Imperial Villa', japanese: '桂離宮',
    city: 'Kyoto', prefecture: 'Kyoto', region: 'Kansai', type: 'Imperial villa', date: 'c. 1615–1662',
    people: 'Prince Toshihito and Prince Toshitada. The estate also hosted Retired Emperor Go-Mizunoo.',
    intro: 'An imperial retreat on the Katsura River, with staggered timber halls and teahouses around a pond.',
    history: 'Prince Toshihito established Katsura as a detached palace for the Hachijo-no-miya imperial household. His son Toshitada expanded the residential halls and added facilities to receive Retired Emperor Go-Mizunoo. The Imperial Household Agency dates the villa’s principal development to roughly 1615–1662.',
    architecture: 'The shoin halls step along the western side of the pond. Four teahouses sit at different points on the garden circuit. From above, the water and islands explain why the estate could be experienced both on foot and by boat, for poetry, music and moon viewing.',
    use: 'Imperial Household Agency property with guided public tours.',
    sources: [
      ['Imperial Household Agency history and visitor information', 'https://kyoto-gosho.kunaicho.go.jp/en/katsura-rikyu/'],
      ['Imperial Household Agency account of the Chushoin wing', 'https://kyoto-gosho.kunaicho.go.jp/en/building/2A27']
    ]
  },
  {
    id: 'murin-an', name: 'Murin-an', japanese: '無鄰菴',
    city: 'Kyoto', prefecture: 'Kyoto', region: 'Kansai', type: 'Statesman’s villa', date: '1894–1896',
    people: 'Yamagata Aritomo, military leader and statesman',
    intro: 'A statesman’s Kyoto villa where a garden stream makes the grounds feel like the foothills beyond it.',
    history: 'Yamagata Aritomo commissioned Murin-an between 1894 and 1896. He instructed garden maker Ogawa Jihei VII in the design. In 1903, Yamagata and other senior statesmen met in the Western-style wing to discuss diplomacy ahead of the Russo-Japanese War.',
    architecture: 'The Japanese main house, tea room and Western wing occupy the western end. From the house, a stream fed by the Lake Biwa Canal runs through lawn and trees toward a view of the Higashiyama mountains. From the air, the narrow parcel reveals how much depth the design creates.',
    use: 'Public garden and historic villa.',
    sources: [
      ['Murin-an site history (Japanese)', 'https://murin-an.jp/about/'],
      ['Kyoto Museums Association', 'https://kyoto-museums.city.kyoto.lg.jp/en/museum/736/']
    ]
  },
  {
    id: 'hakusa-sonso', name: 'Hakusa Sonso', japanese: '白沙村荘',
    city: 'Kyoto', prefecture: 'Kyoto', region: 'Kansai', type: 'Artist’s residence', date: '1910s onward',
    people: 'Hashimoto Kansetsu, a painter of the Kyoto school',
    intro: 'A Kyoto painter’s house and studio set among the ponds, tea rooms and collected stonework he arranged.',
    history: 'Hashimoto Kansetsu designed this house and studio for himself in the 1910s. He developed the site in stages for about thirty years. The museum now displays his work and collection on the grounds where he lived and painted.',
    architecture: 'The studio faces the pond and the slopes of Mount Nyoigatake beyond it. Tea rooms and the Mongyotei pavilion give closer views of the water, while stone monuments that Kansetsu collected are distributed through the garden.',
    use: 'Museum and garden open to visitors. Interior access varies by building.',
    sources: [
      ['Kyoto Museums Association', 'https://kyoto-museums.city.kyoto.lg.jp/en/museum/708/'],
      ['Hashimoto Kansetsu Garden & Museum (Japanese)', 'https://www.hakusasonso.jp/']
    ]
  },
  {
    id: 'mori-estate', name: 'Mori Family Estate', japanese: '旧毛利家本邸',
    city: 'Hofu', prefecture: 'Yamaguchi', region: 'Chugoku', type: 'Former daimyo estate', date: 'Completed 1916',
    people: 'Commissioned by Mori Motonori. His son Mori Motoakira lived in the finished house.',
    intro: 'A vast former daimyo estate with a castle-like approach, courtyard gardens and a pond below the house.',
    history: 'Mori Motonori, a former lord of Choshu, commissioned a new family seat in the late nineteenth century. He died before it was completed in 1916. His son Motoakira occupied the house, which opened to the public in 1967.',
    architecture: 'The long pine approach and front gate recall the family’s standing under the domain system. Inside, rooms open onto three courtyard gardens. Across the large pond, a stone bridge offers a broad view back to the tiled roofs of the residence.',
    use: 'Mori Museum and public garden.',
    sources: [
      ['Setouchi Tourism Authority estate history', 'https://www.setouchi.travel/en/trip-ideas/2025tagengo014/'],
      ['Yamaguchi Prefecture tourism guide', 'https://yamaguchi-tourism.jp/spot/detail_14783.html']
    ]
  },
  {
    id: 'chofu-mori-residence', name: 'Chofu Mori Residence', japanese: '長府毛利邸',
    city: 'Shimonoseki', prefecture: 'Yamaguchi', region: 'Chugoku', type: 'Former daimyo residence', date: '1903',
    people: 'Mori Mototoshi, fourteenth head of the Chofu Mori family. Emperor Meiji stayed here.',
    intro: 'A samurai-style mansion set inside white walls in the old castle town of Chofu.',
    history: 'Mori Mototoshi commissioned the house in 1903, decades after the feudal domains had been dissolved. Emperor Meiji lodged here, and part of the room associated with his stay has been preserved.',
    architecture: 'Long tiled ridges mark the main house, while white boundary walls enclose the garden. The massing and proportion evoke a samurai residence even though the mansion was built in the Meiji period.',
    use: 'Public heritage house and garden.',
    sources: [['Kanmon tourism guide, Kitakyushu and Shimonoseki', 'https://kanmon.gr.jp/kanmon2020/en/detail/30.html']]
  },
  {
    id: 'ohashi-residence', name: 'Ohashi Family Residence', japanese: '大橋家住宅',
    city: 'Kurashiki', prefecture: 'Okayama', region: 'Chugoku', type: 'Merchant townhouse', date: '1796',
    people: 'The Ohashi family, merchants and landowners',
    intro: 'A merchant mansion behind a long gatehouse on a narrow street in Kurashiki.',
    history: 'The Ohashi family built its residence in 1796. Wealth from reclaiming land helped finance a large town property with a level of architectural formality unusual among ordinary merchant households.',
    architecture: 'A long gatehouse screens the main building from the street. Look for the characteristic Kurashiki windows and latticework, with inner courts providing light and space behind the street frontage.',
    use: 'National Important Cultural Property open as a historic house.',
    sources: [
      ['Okayama Prefecture official visitor guide', 'https://www.okayama-japan.jp/en/spot/10755'],
      ['Kurashiki tourism association (Japanese)', 'https://www.kurashiki-tabi.jp/see/see-188/']
    ]
  },
  {
    id: 'matsusaka-residence', name: 'Matsusaka Family Residence', japanese: '旧松阪家住宅',
    city: 'Takehara', prefecture: 'Hiroshima', region: 'Chugoku', type: 'Merchant townhouse', date: '1818–1830 · remodeled 1879',
    people: 'The Matsusaka family, salt producers and brewers',
    intro: 'A salt merchant’s townhouse with a curved gable in Takehara’s preserved trading district.',
    history: 'The Matsusaka family made its living in salt production and brewing. The house dates to the Bunsei era, near the end of the Edo period, and was renovated in 1879. Its imposing street front reflects the fortunes that the salt trade brought to Takehara.',
    architecture: 'A karahafu, or curved gable, sits above long runs of wooden lattice. The deep plot places the interior rooms and quieter spaces behind a formal public frontage.',
    use: 'Historic house in the Takehara townscape preservation district.',
    sources: [
      ['Takehara official residence guide', 'https://www.takeharakankou.jp/en/spot/7675/'],
      ['Takehara City architectural record (Japanese)', 'https://www.city.takehara.lg.jp/kanko_bunka_sports/rekishi_bunkazai/bunkazai/10/2944.html']
    ]
  },
  {
    id: 'garyu-sanso', name: 'Garyu Sanso', japanese: '臥龍山荘',
    city: 'Ozu', prefecture: 'Ehime', region: 'Shikoku', type: 'Merchant villa', date: 'Early 1900s',
    people: 'Kouchi Torajiro, a trader from Ozu',
    intro: 'A teahouse-inspired villa perched above a bend of the Hiji River.',
    history: 'Trader Kouchi Torajiro acquired land here in 1899 and worked with Kyoto tea-house architect Yagi Jinbei and specialist craftsmen. His estate includes a main villa, smaller pavilions and a garden whose edges follow the cliffs.',
    architecture: 'In the main villa, carved transoms depict the seasons in water. The Furo-an pavilion sits over the riverbank, where stonework fits into the cliff. The compact garden borrows views of the river and surrounding hills.',
    use: 'Public villa and garden with nationally protected buildings.',
    sources: [
      ['Ozu City garden survey', 'https://www.city.ozu.ehime.jp/bunkazaitanbou/garyusanso_en.html'],
      ['Garyu Sanso operator’s architectural guide', 'https://www.en.garyusanso.jp/guide/']
    ]
  },
  {
    id: 'kamihaga-residence', name: 'Kamihaga Residence', japanese: '上芳我家住宅',
    city: 'Uchiko', prefecture: 'Ehime', region: 'Shikoku', type: 'Merchant residence', date: 'Main house completed 1894',
    people: 'The Kamihaga branch of the Haga wax-making family',
    intro: 'A wood-wax merchant’s house and production compound in the hills of Ehime.',
    history: 'The Kamihaga were a branch of Uchiko’s Haga family, which prospered by producing and selling wood wax. The main house dates to 1894. The production buildings and household spaces survived together, allowing the property to tell both a family and an industrial history.',
    architecture: 'The street elevation’s pale plaster and tiled roof lead back to an ensemble of living quarters, work buildings and storehouses. The long plot makes the connection between home and trade clear from above.',
    use: 'Uchiko’s Japanese Wax Museum.',
    sources: [
      ['National cultural heritage entry', 'https://japanheritage.jp/ehime/heritage/kamiyaga-family-residence'],
      ['Japan National Tourism Organization', 'https://www.japan.travel/en/spot/240/']
    ]
  },
  {
    id: 'tachibana-ohana', name: 'Tachibana Residence at Ohana', japanese: '柳川藩主立花邸 御花',
    city: 'Yanagawa', prefecture: 'Fukuoka', region: 'Kyushu', type: 'Former daimyo estate', date: 'Current ensemble · 1910',
    people: 'The Tachibana family, former lords of Yanagawa',
    intro: 'A former daimyo estate amid Yanagawa’s canals, with a pine garden facing a grand tatami hall.',
    history: 'The Tachibana established a household on the site in the Edo period. The residence and Shoto-en garden visible today date to 1910, under the family’s fourteenth head. In 1950, the family turned its former count’s residence into a restaurant, laying the foundation for the present inn.',
    architecture: 'A Western-style reception building and the Japanese great hall sit within the same compound. The hall opens toward Shoto-en’s pond and carefully arranged pines, with the town’s waterways running around the estate.',
    use: 'Historic estate, museum, restaurant and inn. Check the operator for access.',
    sources: [
      ['Tachibana family history, Ryokan Ohana', 'https://ohana.co.jp/en/stories/tachibana-history/'],
      ['Yanagawa City tourism', 'https://www.yanagawa-net.com/en/spots/2187/']
    ]
  },
  {
    id: 'ito-denemon-residence', name: 'Former Ito Denemon Residence', japanese: '旧伊藤伝右衛門邸',
    city: 'Iizuka', prefecture: 'Fukuoka', region: 'Kyushu', type: 'Industrialist estate', date: 'Meiji through early Showa · remodeled from 1911',
    people: 'Coal magnate Ito Denemon and poet Yanagihara Byakuren',
    intro: 'A Chikuho coal fortune expressed in tiled wings, a large garden and an Art Nouveau reception room.',
    history: 'Ito Denemon made his fortune in coal. When he married the poet Yanagihara Byakuren in 1911, the house was adapted for their life there. Features added at her request included a Western reception room and modern facilities. She lived here during their marriage, which lasted about a decade.',
    architecture: 'The site juxtaposes traditional timber interiors with Western design. A garden of about 1,500 square meters lies alongside the residential wings, showing the scale of the compound in a district shaped by mining.',
    use: 'Historic house and garden open to visitors.',
    sources: [
      ['Iizuka residence history (Japanese)', 'https://www.kankou-iizuka.jp/denemon/info/'],
      ['Fukuoka Prefecture visitor guide', 'https://www.crossroadfukuoka.jp/en/spot/11181']
    ]
  },
  {
    id: 'hosokawa-gyobu-residence', name: 'Former Hosokawa Gyobu Residence', japanese: '旧細川刑部邸',
    city: 'Kumamoto', prefecture: 'Kumamoto', region: 'Kyushu', type: 'Samurai residence', date: 'Edo-period estate · relocation 1990–1993',
    people: 'The Hosokawa Gyobu branch, founded by Hosokawa Okitaka',
    intro: 'An upper-ranking samurai family’s secondary residence, reassembled beside Kumamoto Castle.',
    history: 'Hosokawa Okitaka, younger brother of domain lord Hosokawa Tadatoshi, founded the Gyobu branch in 1646. The house served as the branch family’s secondary estate in Kokai before being moved to the castle precinct in the early 1990s. The 2016 earthquakes damaged its walls and several buildings.',
    architecture: 'The connected rooms cover more than 900 square meters. The ornate curved entrance gable, formal reception wings, tea house and boundary walls give a sense of the spaces an upper-ranking samurai household maintained.',
    use: 'The castle authority lists the residence as undergoing earthquake restoration. The satellite view shows the relocated site.',
    sources: [
      ['Kumamoto City official house guide', 'https://kumamoto-guide.jp/en/spots/detail/81'],
      ['Kumamoto Castle restoration status (Japanese)', 'https://castle.kumamoto-guide.jp/map/?location=spot_c01']
    ]
  },
  {
    id: 'nakamura-house', name: 'Nakamura House', japanese: '中村家住宅',
    city: 'Kitanakagusuku', prefecture: 'Okinawa', region: 'Okinawa', type: 'Ryukyuan headman’s residence', date: 'Probably mid-18th century',
    people: 'The Nakamura family, who held a local headman’s post from around 1720',
    intro: 'A Ryukyuan estate with thick limestone walls, red roof tiles and fukugi windbreaks.',
    history: 'Family tradition traces the Nakamura to the time of castle lord Gosamaru. The present property dates from after the family’s recovery in the eighteenth century, when a member became a local headman. The house preserves a form of Okinawan domestic architecture that has few surviving intact examples.',
    architecture: 'Walls of Ryukyu limestone and fukugi trees shield the house from typhoon winds. Inside the compound, a formal guest room and family rooms occupy the main house, while the raised storehouse, barn and livestock structures show how the household worked.',
    use: 'Historic residence preserved as a National Important Cultural Property.',
    sources: [
      ['Nakamura House family and architectural history', 'https://www.nakamurahouse.jp/the-nakamura-house-english/'],
      ['Okinawa official guide to traditional houses', 'https://visitokinawajapan.com/discover/traditional-culture/traditional-okinawan-houses/']
    ]
  }
];
