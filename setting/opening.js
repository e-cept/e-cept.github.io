window.KARUDO_OPENING = {
  startSec: 17,      // オープニングの曲の始まりから、何秒後に出し始めるか
  endSec: 25,        // 曲の残りが何秒になった時点で、窓が消え終わっているか(曲が短く窓が入らないときは startSec だけ守る)
  lifeSec: 5,        // 窓1つの長さ(秒)。出てくる・消えるの時間はこの長さに比例(7秒のとき 1秒・1.5秒)
  fxSec: 4,        // 窓の中で演出を再生する長さ(秒)。lifeSec より長いと、窓が消えるところで切れる
  gapSec: 0,         //  窓が消え終わってから、次の窓が出るまでの秒数。マイナスにすると、前の窓が消える前に次の窓を出す(重ねる。-(lifeSec-0.5) まで。重ならない場所に出す)
  bigSec: 0.25,      // M181 能力の場面: 大きな文字(能力名)を止める時間(秒)。能力の場面だけ、窓の長さにこの分(と出てくる時間)を自動で足す
  noBgmStartSec: 20, // 曲がない・BGM オフ・自動再生が止められたときに、オープニングの開始から何秒後に出し始めるか(終わりの区切りなし)
  alternate: true,   // true: タイトルの中心から左右交互に出す / false: 左右を決めない
  caption: true,     // true: 窓の下に演出の名前を出す
  kinds: 'all',      // 出す演出: 'all'(すべて)か、['lap', 'evil'] のような ID の一覧(一覧は下)
  exclude: ['lap', 'battle', 'fort', 'summon', 'exchange',
     'down', 'shop', 'bridge', 'portal', 'mulligan',
    'breath', 'late', 'strike', 'sbreath', 'wstrike', 'swstrike', 'scancel'],       // 出さない演出の ID の一覧
  order: 'random',   // 'random': 全種類が一巡するまで同じものは出さず、毎回混ぜる / 'fixed': kinds(または下の一覧)の順
  scale: 1,          // 窓の大きさ(1 = 300×200px。0.3〜3)
  sepia: 0.8,        // セピアの強さ(0〜1)
  keyLock: true, 
};

//   breath       ブレス
//   bstrike      ブレスストライク(既定では流さない。kinds に書いたときだけ流す)
//   late         後手
//   strike       強撃(物理)
//   sbreath      強撃(ブレス)
//   sstrike      超強撃
//   wstrike      弱撃
//   swstrike     超弱撃
//   scancel      強撃・弱撃(相殺)