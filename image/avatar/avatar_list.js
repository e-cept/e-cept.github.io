// アバターの画像の一覧(M321)。書き方は README の「## M321 の変更」とイラスト作成ガイドの「アバター」の章を見てください。
// 種類の ID ごとに、向きの画像のファイル名を書きます(このファイルと同じフォルダに画像を置く)。書かなかった種類は今の絵のままです。
//   SE: 右下(手前)へ歩く・必須 / SW: 左下(手前)。省けば SE を左右反転 / NE: 右上(奥・後ろ姿)。省けば SE
//   NW: 左上(奥)。省けば NE を左右反転 / stand: 止まっているとき。省けば SE
//   h: 高さ(%)。今のアバターの高さが 100。10〜300 / left・bottom: 足もとの位置(-100〜100。書かなければ 50・0 = 画像の下の端の中央が足もと)
// 今のアバターの ID: A 旅人・B 騎士・C 魔法使い・D 猫の冒険者・E うさぎの吟遊詩人・F 海賊
// 新しい種類は A〜F 以外の英数字の ID と "name"(名前)を書くと、開始画面の選択肢に足されます。
// 画像は背景を透過した png・webp・gif など(gif のアニメーションも動く)。足もとを画像の下の端の中央にそろえます。持ち主の色は塗らなくてよい(足もとの矢印と数字の札で示します)。
// 例:
//   KARUDO_AVATARS({
//     "B": { "SE": "knight_black_se.png", "NE": "knight_black_ne.png", "stand": "knight_black_stand.gif", "h": 110 },
//     "G": { "name": "竜騎士", "SE": "knight_black_se.png", "NE": "knight_black_ne.png" }
//   });
// ファイル名は大文字と小文字を区別します(GitHub Pages など)。
KARUDO_AVATARS({
    "G": { "name": "旅人",
            "stand": "traveler_stand.gif",
            "SE": "traveler_se.gif",
            "SW": "traveler_sw.gif",
        
            "NE": "traveler_ne.gif",
            "NW": "traveler_nw.gif",        
        },
    "H": { "name": "騎士",
            "stand": "knight_black_stand.gif",
            "SE": "knight_black_se.gif",
            "SW": "knight_black_sw.gif",
        
            "NE": "knight_black_ne.gif",
            "NW": "knight_black_nw.gif",        
        },
    "I": { "name": "魔法使い",
            "stand": "mage_stand.gif",
            "SE": "mage_se.gif",
            "SW": "mage_sw.gif",
        
            "NE": "mage_ne.gif",
            "NW": "mage_nw.gif",        
        },
    "J": { "name": "ねこの冒険者",
            "stand": "cat_stand.gif",
            "SE": "cat_se.gif",
            "SW": "cat_sw.gif",
        
            "NE": "cat_ne.gif",
            "NW": "cat_nw.gif",        
        },
    "K": { "name": "うさぎの吟遊詩人",
            "stand": "rabbit_stand.gif",
            "SE": "rabbit_se.gif",
            "SW": "rabbit_sw.gif",
        
            "NE": "rabbit_ne.gif",
            "NW": "rabbit_nw.gif",        
        },
    "L": { "name": "ペンギンの船長",
            "stand": "penguin_stand.gif",
            "SE": "penguin_se.gif",
            "SW": "penguin_sw.gif",
        
            "NE": "penguin_ne.gif",
            "NW": "penguin_nw.gif",        
        },
});
