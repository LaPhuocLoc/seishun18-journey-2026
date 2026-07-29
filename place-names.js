(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.SeishunPlaceNames = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const PLACE_NAMES = [
    { japanese: 'アプレシオ 甲斐竜王店', romaji: 'Aprecio Kai Ryuo', aliases: ['Aprecio Kai Ryuo'] },
    { japanese: '昇仙峡入口・天神森', romaji: 'Shosenkyo Iriguchi / Tenjinmori', aliases: ['Shosenkyo Entrance'] },
    { japanese: 'グリーンライン昇仙峡', romaji: 'Green Line Shosenkyo', aliases: ['Green Line Shosenkyo'] },
    { japanese: '野辺山宇宙電波観測所', romaji: 'Nobeyama Uchu Denpa Kansokusho', aliases: ['Nobeyama Radio Observatory'] },
    { japanese: '昇仙峡ロープウェイ', romaji: 'Shosenkyo Ropeway', aliases: ['Shosenkyo Ropeway'] },
    { japanese: 'JR鉄道最高地点', romaji: 'JR Tetsudo Saiko Chiten', aliases: ['JR最高地点'] },
    { japanese: '昇仙峡滝上', romaji: 'Shosenkyo Takiue', aliases: ['Shosenkyo Takiue'] },
    { japanese: '一之江駅', romaji: 'Ichinoe-eki', aliases: ['Ichinoe Station'] },
    { japanese: '新宿駅', romaji: 'Shinjuku-eki', aliases: ['Shinjuku Station'] },
    { japanese: '高尾駅', romaji: 'Takao-eki', aliases: ['Takao Station'] },
    { japanese: '甲府駅', romaji: 'Kofu-eki', aliases: ['Kofu Station'] },
    { japanese: '竜王駅', romaji: 'Ryuo-eki', aliases: ['Ryuo Station'] },
    { japanese: '松本駅', romaji: 'Matsumoto-eki', aliases: ['Matsumoto Station'] },
    { japanese: '新島々駅', romaji: 'Shin-shimashima-eki', aliases: ['Shin-Shimashima Station'] },
    { japanese: '金櫻神社', romaji: 'Kanazakura-jinja', aliases: ['Kanazakura Shrine'] },
    { japanese: '荒川ダム', romaji: 'Arakawa Dam', aliases: ['Arakawa Dam'] },
    { japanese: '弥三郎岳', romaji: 'Yasaburo-dake', aliases: ['Yasaburo-dake'] },
    { japanese: '仙娥滝', romaji: 'Senga-taki', aliases: ['Senga Waterfall'] },
    { japanese: '覚円峰', romaji: 'Kakuenbo', aliases: ['Kakuenbo'] },
    { japanese: '石門', romaji: 'Ishimon', aliases: ['Stone Gate'] },
    { japanese: '甲府城跡（舞鶴城公園）', romaji: 'Kofu-jo Ato (Maizuru-jo Koen)', aliases: ['Kofu Castle Park'] },
    { japanese: '大日影トンネル遊歩道', romaji: 'O-hikage Tonneru Yuhodo', aliases: ['O-Hikage Tunnel walkway'] },
    { japanese: 'アルピコ交通上高地線', romaji: 'Arupiko Kotsu Kamikochi-sen', aliases: ['Alpico Railway'] },
    { japanese: '勝沼ぶどう郷駅', romaji: 'Katsunuma-budokyo-eki', aliases: ['Katsunuma-Budokyo Station', 'Katsunuma-Budokyo'] },
    { japanese: '上高地バスターミナル', romaji: 'Kamikochi Bus Terminal', aliases: ['Kamikochi Bus Terminal'] },
    { japanese: '松本バスターミナル', romaji: 'Matsumoto Bus Terminal', aliases: ['Matsumoto Bus Terminal'] },
    { japanese: '穗髙神社奥宮', romaji: 'Hotaka Jinja Okumiya', aliases: ['Hotaka Shrine Okumiya'] },
    { japanese: '穂高神社奥宮', romaji: 'Hotaka Jinja Okumiya', aliases: [] },
    { japanese: '田代橋・穂高橋', romaji: 'Tashiro-bashi / Hotaka-bashi', aliases: ['Tashiro/Hotaka Bridge', 'Tashiro/Hotaka'] },
    { japanese: 'サンメドウズ清里', romaji: 'San Medozu Kiyosato', aliases: ['Sun Meadows'] },
    { japanese: '清里ピクニックバス', romaji: 'Kiyosato Pikunikku Basu', aliases: ['Kiyosato Picnic Bus'] },
    { japanese: '勝沼ぶどうの丘', romaji: 'Katsunuma Budo-no-Oka', aliases: ['Budo no Oka'] },
    { japanese: '日本アルプス', romaji: 'Nihon Arupusu', aliases: ['Japan Alps'] },
    { japanese: '梓川', romaji: 'Azusa-gawa', aliases: ['Azusa River'] },
    { japanese: '野辺山高原', romaji: 'Nobeyama Kogen', aliases: ['Nobeyama highland'] },
    { japanese: '清里高原', romaji: 'Kiyosato Kogen', aliases: ['Kiyosato highland'] },
    { japanese: '甲府盆地', romaji: 'Kofu Bonchi', aliases: ['Kofu Basin'] },
    { japanese: '大日影トンネル', romaji: 'O-hikage Tonneru', aliases: ['O-Hikage Tunnel'] },
    { japanese: '野辺山駅', romaji: 'Nobeyama-eki', aliases: ['Nobeyama Station'] },
    { japanese: '清里駅', romaji: 'Kiyosato-eki', aliases: ['Kiyosato Station'] },
    { japanese: '奈良井駅', romaji: 'Narai-eki', aliases: ['Narai Station'] },
    { japanese: '東京駅', romaji: 'Tokyo-eki', aliases: ['Tokyo Station'] },
    { japanese: '野辺山宇宙', romaji: 'Nobeyama Uchu', aliases: [] },
    { japanese: '甚六桜公園', romaji: 'Jinroku-zakura Koen', aliases: ['Jinroku Sakura Park'] },
    { japanese: '木曽の大橋', romaji: 'Kiso-no-Ohashi', aliases: ['Kiso Bridge'] },
    { japanese: '岳沢湿原', romaji: 'Dakesawa Shitsugen', aliases: ['Dakesawa Marsh', 'Dakesawa'] },
    { japanese: '穂高連峰', romaji: 'Hotaka Renpo', aliases: ['Hotaka'] },
    { japanese: '横尾山荘', romaji: 'Yokoo Sanso', aliases: ['Yokoo Sanso'] },
    { japanese: '横尾大橋', romaji: 'Yokoo Ohashi', aliases: ['Yokoo Bridge'] },
    { japanese: '穗髙神社', romaji: 'Hotaka Jinja', aliases: ['Hotaka Shrine'] },
    { japanese: '穂高神社', romaji: 'Hotaka Jinja', aliases: [] },
    { japanese: '田代湿原', romaji: 'Tashiro Shitsugen', aliases: [] },
    { japanese: 'ウェストン碑', romaji: 'Wesuton-hi', aliases: ['Weston Monument', 'Weston'] },
    { japanese: '清里テラス', romaji: 'Kiyosato Terasu', aliases: ['Kiyosato Terrace'] },
    { japanese: '萌木の村', romaji: 'Moegi-no-Mura', aliases: ['Moegi no Mura', 'Moegi'] },
    { japanese: '奈良井宿', romaji: 'Narai-juku', aliases: ['Narai-juku'] },
    { japanese: '松本城', romaji: 'Matsumoto-jo', aliases: ['Matsumoto Castle'] },
    { japanese: '明神池', romaji: 'Myojin-ike', aliases: ['Myojin Pond'] },
    { japanese: '明神橋', romaji: 'Myojin-bashi', aliases: ['Myojin Bridge'] },
    { japanese: '田代池', romaji: 'Tashiro-ike', aliases: ['Tashiro Pond', 'Tashiro'] },
    { japanese: '大正池', romaji: 'Taisho-ike', aliases: ['Taisho Pond', 'Taisho'] },
    { japanese: '田代橋', romaji: 'Tashiro-bashi', aliases: ['Tashiro Bridge'] },
    { japanese: '穂高橋', romaji: 'Hotaka-bashi', aliases: ['Hotaka Bridge'] },
    { japanese: '河童橋', romaji: 'Kappa-bashi', aliases: ['Kappa Bridge', 'Kappa'] },
    { japanese: '新村橋', romaji: 'Shinmura-bashi', aliases: ['Shinmura Bridge'] },
    { japanese: '清泉寮', romaji: 'Seisenryo', aliases: ['Seisenryo'] },
    { japanese: '徳本峠', romaji: 'Tokugo-toge', aliases: ['Tokugo Pass'] },
    { japanese: '鎮神社', romaji: 'Shizume-jinja', aliases: ['Shizume Shrine'] },
    { japanese: '穂高岳', romaji: 'Hotaka-dake', aliases: ['Mt. Hotaka'] },
    { japanese: '槍ヶ岳', romaji: 'Yari-ga-take', aliases: ['Mt. Yari', 'Yari'] },
    { japanese: '焼岳', romaji: 'Yake-dake', aliases: ['Mt. Yake', 'Yake'] },
    { japanese: '八ヶ岳', romaji: 'Yatsugatake', aliases: ['Yatsugatake'] },
    { japanese: 'しし岩', romaji: 'Shishi-iwa', aliases: ['Shishi-iwa'] },
    { japanese: '埋橋', romaji: 'Uzumibashi', aliases: ['Uzumibashi'] },
    { japanese: '涸沢', romaji: 'Karasawa', aliases: ['Karasawa'] },
    { japanese: '昇仙峡', romaji: 'Shosenkyo', aliases: ['Shosenkyo'] },
    { japanese: '小淵沢', romaji: 'Kobuchizawa', aliases: ['Kobuchizawa'] },
    { japanese: '新島々', romaji: 'Shin-shimashima', aliases: ['Shin-Shimashima'] },
    { japanese: '勝沼', romaji: 'Katsunuma', aliases: ['Katsunuma'] },
    { japanese: '奈良井', romaji: 'Narai', aliases: ['Narai'] },
    { japanese: '野辺山', romaji: 'Nobeyama', aliases: ['Nobeyama'] },
    { japanese: '上高地', romaji: 'Kamikochi', aliases: ['Kamikochi'] },
    { japanese: '清里', romaji: 'Kiyosato', aliases: ['Kiyosato'] },
    { japanese: '松本', romaji: 'Matsumoto', aliases: ['Matsumoto'] },
    { japanese: '東京', romaji: 'Tokyo', aliases: ['Tokyo'] },
    { japanese: '徳沢', romaji: 'Tokusawa', aliases: ['Tokusawa'] },
    { japanese: '横尾', romaji: 'Yokoo', aliases: ['Yokoo'] },
    { japanese: '明神', romaji: 'Myojin', aliases: ['Myojin'] },
    { japanese: '甲府', romaji: 'Kofu', aliases: ['Kofu'] },
    { japanese: '塩尻', romaji: 'Shiojiri', aliases: ['Shiojiri'] },
    { japanese: '高尾', romaji: 'Takao', aliases: ['Takao'] },
    { japanese: '小海線', romaji: 'Koumi-sen', aliases: ['Koumi Line'] },
    { japanese: '中山道', romaji: 'Nakasendo', aliases: ['Nakasendo'] },
    { japanese: '南牧村', romaji: 'Minamimaki-mura', aliases: ['Minamimaki'] },
    { japanese: '長野', romaji: 'Nagano', aliases: ['Nagano'] },
  ];

  const sortedPlaces = [...PLACE_NAMES].sort((a, b) => b.japanese.length - a.japanese.length);
  const aliases = PLACE_NAMES.flatMap(place =>
    place.aliases.map(alias => ({ alias, japanese: place.japanese }))
  ).sort((a, b) => b.alias.length - a.alias.length);

  function localizePlaceText(text) {
    let localized = String(text);
    for (const { alias, japanese } of aliases) localized = localized.split(alias).join(japanese);
    return localized;
  }

  function tokenizePlaceNames(text) {
    const source = String(text);
    const tokens = [];
    let cursor = 0;
    while (cursor < source.length) {
      const place = sortedPlaces.find(item => source.startsWith(item.japanese, cursor));
      if (place) {
        tokens.push({ text: place.japanese, romaji: place.romaji });
        cursor += place.japanese.length;
        continue;
      }
      const start = cursor++;
      while (cursor < source.length && !sortedPlaces.some(item => source.startsWith(item.japanese, cursor))) cursor++;
      tokens.push({ text: source.slice(start, cursor) });
    }
    return tokens;
  }

  return { PLACE_NAMES, localizePlaceText, tokenizePlaceNames };
});
