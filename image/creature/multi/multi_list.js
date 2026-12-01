// 属性が2つ以上のクリーチャーの画像の一覧(M268)。書き方は README の「## M268 の変更」を見てください。
// 1枚ごとに「"カードID" : { "main" : "等身大の絵のファイル名", "brd" : "figure/ミニチュアのファイル名" }」と書きます(片方だけでもよい)。
// 例:
//   KARUDO_IMAGES("multi", {
//     "m_example" : { "main" : "m_example_main.jpg", "brd" : "figure/m_example_brd.png" },
//     "m_example2" : { "brd" : "figure/m_example2_brd.gif" }
//   });
// ファイル名は大文字と小文字を区別します(GitHub Pages など)。このファイルと同じフォルダに画像を置きます。
KARUDO_IMAGES("multi", {
    "x_esceptia": { "main": "x_esceptia_main.webp", "brd": "figure/x_esceptia_256x256.gif" },//エセプティア
    "d_chimera" : { "main" : "d_chimera_main.webp", "brd" : "figure/d_chimera_256x256.gif" },//双星のキメラ
    "d_wings" : { "main" : "d_wings_main.webp", "brd" : "figure/d_wings_256x256.gif" },//焔風の双翼
    "d_mudsnake" : { "main" : "d_mudsnake_main.webp", "brd" : "figure/d_mudsnake_256x256.gif" },//滝壺の岩鬼
    "d_sphinx" : { "main" : "d_sphinx_main.webp", "brd" : "figure/d_sphinx_256x256.gif" },//岩嶺の嵐獣
});
