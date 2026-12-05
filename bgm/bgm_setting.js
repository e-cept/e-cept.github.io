// BGM の登録(カルドエセプト M318〜)
// このファイルを、ゲームの html と同じ場所の bgm フォルダに置きます(bgm/bgm_setting.js)。
// 曲ごとに "title"(画面に出る曲名)と "file"(bgm フォルダからの相対パス)を書きます。
// このファイルがあれば、ここに書いた曲だけを使います(なければ決まった名前の曲を探します)。
// 書き間違いや読めない音源は、開始画面の「デバッグ」のタブに出ます。
//
//   opening … オープニング      title … 開始画面        goal … ゲーム終了
//   deck    … デッキエディタ・マップエディタ(書かなければ開始画面の曲)
//   lobby   … オンライン対戦の部屋(書かなければ開始画面の曲)
//   main    … 対戦中の曲の一覧。1曲ごとに "climax"(クライマックスの曲)をセットにできます。
//             クライマックス = 終了ラウンドまで残り5ラウンド、または目標総魔力に届いた人が出たとき
//   battle  … 戦闘の曲の一覧
//   main・battle は開始画面の「対戦中の BGM」「戦闘中の BGM」で選べます(おまかせは対戦ごとにくじ)。
KARUDO_BGM({
  "opening": { "title": "無尽の回帰", "file": "opening.mp3" },
  "title":   { "title": "Untitled",     "file": "title.mp3" },
  "goal":    { "title": "Triumph of the Hero",   "file": "goal.mp3" },
  // "deck":  { "title": "デッキエディタ", "file": "deck.mp3" },
  // "lobby": { "title": "対戦の部屋",     "file": "lobby.mp3" },
  "main": [
    { "title": "Ancient Stillness", "file": "main/main01.mp3",
      "climax": { "title": "昇る弦の合図", "file": "main/climax01.mp3" }
    }
    // , { "title": "対戦中の曲2", "file": "main/main02.mp3",
    //     "climax": { "title": "クライマックス2", "file": "main/climax02.mp3" } }
  ],
  "battle": [
    { "title": "昇龍の鼓動", "file": "battle/battle1.mp3" },
  ]
});
