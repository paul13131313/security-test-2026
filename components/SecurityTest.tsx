"use client";

import { useState } from "react";

const Q = [
  {id:1,c:"p",q:"玄関ドアの施錠、どうしてる？",o:["必ずダブルロックを実施","必ずシングルロックをかける","たまにかけ忘れることがある","ほぼかけていない"]},
  {id:2,c:"p",q:"宅配が来たとき、ドアを開ける前にすることは？",o:["インターフォン確認＋配達会社へ確認","インターフォンで声だけ確認","少しドアを開けて確認","そのまま開けてしまう"]},
  {id:3,c:"p",q:"郵便受けの管理はどうしてる？",o:["毎日確認して不要なものはすぐ処分","数日おきに確認する","たまりすぎてから確認する","あまり気にしていない"]},
  {id:4,c:"p",q:"外を歩くとき、スマホはどう扱ってる？",o:["しまって周囲に注意しながら歩く","なるべく使わない","たまに使う","歩きながらいつも使っている"]},
  {id:5,c:"p",q:"夜、車に乗り込む前の行動は？",o:["周囲確認→即乗車→即ロック","周囲を確認する","特に確認しない","考えたことがない"]},
  {id:6,c:"p",q:"自宅の防犯対策は？",o:["補助鍵・防犯フィルム・センサーライト全部","補助錠を追加している","鍵1つのみ","特になし"]},
  {id:7,c:"p",q:"外出先で荷物をどう管理してる？",o:["常に体の前か手元に置く","目の届く範囲に置く","席を外す時も椅子に置く","荷物から目を離すことがある"]},
  {id:8,c:"p",q:"ATMを使う際の行動は？",o:["周囲確認＋画面を隠しながら操作","画面を隠す","素早く操作する","特に意識しない"]},
  {id:9,c:"p",q:"旅行中・外出中のSNS投稿は？",o:["旅行中は非公開・位置情報は削除","位置情報だけ削除する","投稿するが多少気をつけている","リアルタイムで何でも投稿する"]},
  {id:10,c:"p",q:"鍵のスペアをどう管理してる？",o:["信頼できる人に預けるのみ・隠し鍵はしない","自宅内の安全な場所に保管","玄関付近に隠している","よく鍵をなくす"]},
  {id:11,c:"d",q:"パスワードの管理は？",o:["パスワードマネージャー＋全サービス別パス","複雑なパスで使い回しなし","単純だが使い回しなし","同じパスワードを複数サービスで使用"]},
  {id:12,c:"d",q:"二段階認証（2FA）の使用状況は？",o:["全サービスで有効化","主要サービスだけ設定","1〜2個だけ設定","使っていない"]},
  {id:13,c:"d",q:"カフェや空港の公衆Wi-Fiの使い方は？",o:["VPN経由でのみ使用","閲覧のみ・ログインはしない","あまり気にせず使う","パスワードなしWi-Fiも普通に使う"]},
  {id:14,c:"d",q:"フィッシングメール・SMSを見分けられる？",o:["URLのドメインまで確認する","怪しいと感じたらリンクを踏まない","大手企業名があれば安心","よくわからない"]},
  {id:15,c:"d",q:"OS・ソフトウェアのアップデートは？",o:["自動更新＋通知が来たら即適用","気づいたらすぐ更新","数ヶ月に一回更新","あまり更新しない"]},
  {id:16,c:"d",q:"SNSのプライバシー設定は？",o:["定期的に見直し・公開範囲を最小化","知人のみ公開に設定","デフォルト設定のまま","公開設定の意味がわからない"]},
  {id:17,c:"d",q:"知らない送信者からのファイルが届いたら？",o:["開かずに送信者確認＋ウイルスチェック","ウイルスチェックしてから開く","怪しくなければ開く","普通に開く"]},
  {id:18,c:"d",q:"データのバックアップは？",o:["クラウド＋外付けHDDで定期自動バックアップ","クラウドに自動バックアップ","たまに手動でバックアップ","ほとんどしていない"]},
  {id:19,c:"d",q:"スマホ・PCの画面ロックは？",o:["6桁以上＋生体認証・短時間で自動ロック","4桁PIN＋生体認証","生体認証のみ","設定していないor長時間ロックなし"]},
  {id:20,c:"d",q:"個人情報を入力するサイトを開くとき？",o:["HTTPS確認＋証明書発行元まで確認","URLがhttpsか確認","大手サービスっぽければOK","特に確認しない"]},
  {id:21,c:"d",q:"AIやチャットサービスに仕事情報を入力するとき",o:["機密情報は絶対に入力しない","社名・個人名はぼかす","あまり考えていない","普通に入力する"]},
  {id:22,c:"d",q:"自分のアカウント情報流出を確認したことはある？",o:["定期的にHave I Been Pwnedなどで確認","流出ニュースを見たら確認する","聞いたことはある","知らなかった"]},
  {id:23,c:"d",q:"スマホアプリの権限設定は？",o:["不要権限を拒否＋定期的に見直す","インストール時に確認する","気になったものだけ確認","全て許可している"]},
  {id:24,c:"d",q:"ソーシャルエンジニアリング（人を騙す攻撃）への意識は？",o:["会社名を名乗られても独自に本人確認","怪しいと感じたら確認する","大企業からの連絡は信じてしまう","考えたことがない"]},
  {id:25,c:"d",q:"懸賞・ゲームサイトで個人情報を入力するとき",o:["プライバシーポリシー確認＋最小限の入力","有名なサービスなら入力する","なんとなく入力する","聞かれたら全部答えてしまう"]},
  {id:26,c:"t",q:"海外旅行中、パスポートはどう管理してる？",o:["セーフティボックス＋コピー持参","ホテルのセーフティボックスに保管","いつもバッグに入れて持ち歩く","あまり考えたことがない"]},
  {id:27,c:"t",q:"海外でタクシーを使うとき",o:["Uber等アプリ配車＋乗車前に行き先確認","ホテルや空港の正規タクシーを使う","流しのタクシーも使う","安ければOK"]},
  {id:28,c:"t",q:"海外のATMの使い方は？",o:["銀行ATMのみ使用＋スキミング確認","銀行ATMを使う","観光地のATMでも使う","どこでも使う"]},
  {id:29,c:"t",q:"海外旅行中のSNS投稿は？",o:["旅行後にまとめて投稿する","ホテル名や正確な位置は伏せる","リアルタイムで投稿する","ライブ配信することもある"]},
  {id:30,c:"t",q:"海外のカフェ・バーで席を立つとき飲み物はどうする？",o:["必ず持っていくかor飲み残さない","信頼できる店では置いていくこともある","目を離すことがある","全く気にしない"]},
  {id:31,c:"t",q:"海外旅行保険への加入は？",o:["毎回加入＋補償内容を確認","毎回加入している","たまに加入する","クレカ付帯でなんとかなると思っている"]},
  {id:32,c:"t",q:"海外でのスマホ紛失・盗難の対策は？",o:["リモートワイプ設定済み＋最小限の情報管理","パスワードをかけている","普段と変わらない","あまり考えたことがない"]},
  {id:33,c:"t",q:"海外で見知らぬ人に親切に話しかけられたとき",o:["距離を置き、誘導や移動には応じない","状況を見て慎重に判断する","親切にしてしまう","つい話し込んでしまう"]},
  {id:34,c:"s",q:"オレオレ詐欺（家族を騙る詐欺）への対策は？",o:["家族の合言葉設定済み＋番号登録外は出ない","番号登録外の電話には注意する","声でなんとなく判断する","対策していない"]},
  {id:35,c:"s",q:"「当選しました」系のメッセージが来たら？",o:["即削除・ブロック","一応確認してから削除","内容を読んでしまう","念のためリンクを踏む"]},
  {id:36,c:"s",q:"フィッシングサイトに気づくポイントをいくつ知ってる？",o:["5個以上知っている（ドメイン・証明書等）","2〜4個知っている","1個程度","特に知らない"]},
  {id:37,c:"s",q:"SNS型投資詐欺についての知識は？",o:["手口・見分け方を詳しく知っている","ある程度知っている","聞いたことがある程度","あまり知らない"]},
  {id:38,c:"s",q:"ロマンス詐欺について、自分は大丈夫？",o:["手口を知っていて警戒できる","知識があり警戒している","なんとなく知っている","自分は引っかからないと思っている"]},
  {id:39,c:"s",q:"フィッシングメール・SMSに引っかかりそうになったことは？",o:["ない（見破った経験あり）","ない","危なかったことがある","引っかかったことがある"]},
  {id:40,c:"s",q:"偽ショッピングサイト（コピーサイト）への対策は？",o:["会社情報・レビュー・決済方法を全て確認","レビューを確認する","大手に見えればOK","安ければ買ってしまう"]},
  {id:41,c:"s",q:"電話でのアンケート・個人情報収集への対応は？",o:["一切答えず即切る","最低限しか答えない","なんとなく答えてしまう","丁寧に答えてしまう"]},
  {id:42,c:"s",q:"QRコードを安全に使う方法を知ってる？",o:["読み取ったURL確認＋公式アプリ経由で開く","内容を確認してから開く","あまり考えずに読み取る","全部信用している"]},
  {id:43,c:"s",q:"不審な請求書・督促状が届いたとき",o:["公式窓口に直接確認する","調べてから冷静に対応する","焦って連絡してしまうかも","言われた通り払ってしまうかも"]},
  {id:44,c:"w",q:"会社のPCで不審なUSBメモリを見つけたら？",o:["絶対に挿入せずIT部門に報告","挿入せずに報告する","ウイルスチェックしてから使う","使ってしまうかも"]},
  {id:45,c:"w",q:"職場でのパスワードの扱いは？",o:["定期変更＋メモしない＋絶対に人に教えない","定期的に変更する","長く同じパスワードを使っている","付箋にメモしていることがある"]},
  {id:46,c:"w",q:"ランサムウェア（身代金型ウイルス）をどれだけ知ってる？",o:["感染経路・対処法を知っており備えがある","知っているが対策は不十分","名前は知っている","よく知らない"]},
  {id:47,c:"w",q:"テレワーク中のセキュリティ対策は？",o:["VPN＋セキュリティソフト＋画面覗き見対策","VPNを使っている","自宅Wi-Fiのみ","特に対策していない"]},
  {id:48,c:"w",q:"仕事のメールで重要書類を添付するとき",o:["パスワード＋暗号化＋宛先ダブルチェック","送付先を確認してから送る","宛先確認くらいはする","あまり確認しない"]},
  {id:49,c:"w",q:"情報漏えいを疑う事態が起きたとき対応できる？",o:["社内規程通りに即対応できる","上司に報告することはわかる","なんとなくわかる","よくわからない"]},
  {id:50,c:"w",q:"セキュリティ研修・訓練を受けていますか？",o:["定期的に受けており実践できている","受けたことがある","ほとんど受けていない","全く受けていない"]},
];

interface CatMeta {
  label: string;
  color: string;
  max: number;
}

const CAT_META: Record<string, CatMeta> = {
  p:{label:"🏠 フィジカル防犯",color:"#ff4444",max:40},
  d:{label:"💻 デジタル・ネット",color:"#00ccff",max:60},
  t:{label:"✈️ 海外旅行",color:"#ffcc00",max:32},
  s:{label:"🎭 詐欺・スパム",color:"#ff9900",max:40},
  w:{label:"🏢 職場セキュリティ",color:"#00ff88",max:28},
};

function calcResults(answers: Record<number, number>) {
  const total = Object.values(answers).reduce((s,p)=>s+p,0);
  const dev = Math.min(80, Math.max(20, Math.round(50 + (total - 110) / 25 * 10)));
  const ranks = [
    {min:70,r:"S",t:"セキュリティの鬼",col:"#ffd700"},
    {min:62,r:"A",t:"意識高い守護者",col:"#ff6666"},
    {min:52,r:"B",t:"普通以上の自衛者",col:"#66ff44"},
    {min:42,r:"C",t:"ちょっと油断野郎",col:"#44ccff"},
    {min:32,r:"D",t:"隙だらけマン",col:"#ff88cc"},
    {min:0, r:"F",t:"詐欺師の夢のターゲット",col:"#ff3333"},
  ];
  const {r:rank,t:rankTitle,col:rankColor} = ranks.find(x=>dev>=x.min)!;
  const catPts: Record<string, number> = {p:0,d:0,t:0,s:0,w:0};
  Q.forEach(q=>{ catPts[q.c] += (answers[q.id]||1); });
  const catPct: Record<string, number> = {};
  Object.keys(CAT_META).forEach(k=>{ catPct[k]=Math.round(catPts[k]/CAT_META[k].max*100); });
  const weakest = Object.entries(catPct).sort((a,b)=>a[1]-b[1])[0][0];
  const TEND: Record<string, string> = {
    p:"現実空間の危機感が薄い「外出先で隙だらけ」タイプ。物理的な警戒心を鍛えよう。",
    d:"デジタルリテラシーが課題の「ネット無防備」タイプ。パスワード管理から即改善を。",
    t:"旅先で気が緩む「海外だけ別人格」タイプ。旅行こそ危険が集中している。",
    s:"人を信じすぎる「詐欺師の大好物」タイプ。「うまい話」には必ず罠がある。",
    w:"職場のセキュリティが穴だらけな「内部リスク」タイプ。情報管理ルールを今すぐ見直して。",
  };
  const WARN: Record<string, string[]> = {
    p:["空き巣・侵入窃盗","置き引き・スリ","なりすまし訪問詐欺"],
    d:["フィッシング詐欺","不正アクセス","ランサムウェア","QRコード詐欺"],
    t:["海外スリ・強盗","偽タクシー詐欺","ATMスキミング","薬物混入犯罪"],
    s:["オレオレ詐欺","SNS型投資詐欺","ロマンス詐欺","架空請求詐欺"],
    w:["標的型メール（BEC詐欺）","ランサムウェア攻撃","社員なりすましフィッシング"],
  };
  const ADVICE: Record<string, string> = {
    p:"玄関のダブルロック徹底と、旅行・外出中のSNS投稿を控える習慣から始めよう。",
    d:"今すぐ1PasswordなどのパスワードマネージャーとGoogle Authenticatorを導入しよう。",
    t:"次の海外旅行前に「スキミング対策」「パスポート管理」「旅行保険」の3点を必ず確認。",
    s:"家族・友人と確認用の「合言葉」を決めよう。「急いで」「秘密に」は100%詐欺のサイン。",
    w:"会社のセキュリティポリシーを再確認し、ランサムウェア感染時の初動対応を上司と話し合おう。",
  };
  const extra = total < 100 ? ["偽ショッピングサイト詐欺","当選詐欺SMS"] : [];
  const warnings = [...WARN[weakest], ...extra].slice(0,5);
  const scoreLabel = total>=170?"◎ 優秀":total>=140?"○ 良好":total>=110?"△ 普通":total>=80?"▲ 要注意":"× 危険";
  return {total,dev,rank,rankTitle,rankColor,catPts,catPct,weakest,tendency:TEND[weakest],warnings,advice:ADVICE[weakest],scoreLabel};
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
body{background:#008080;font-family:'MS Gothic','ＭＳ ゴシック','Courier New',monospace;}
.desktop{
  min-height:100vh;
  background:#008080;
  display:flex;align-items:flex-start;justify-content:center;padding:20px 12px;
}
.scanlines{
  position:fixed;top:0;left:0;right:0;bottom:0;pointer-events:none;z-index:9999;
  background:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.035) 2px,rgba(0,0,0,0.035) 4px);
}
.win{
  background:#c0c0c0;
  border:2px solid;border-color:#fff #808080 #808080 #fff;
  box-shadow:2px 2px 0 #000;
  width:100%;max-width:620px;
}
.titlebar{
  background:linear-gradient(90deg,#000080,#1084d0);color:#fff;
  padding:4px 8px;display:flex;justify-content:space-between;align-items:center;
  font-size:12px;font-weight:bold;user-select:none;
}
.wbtn{
  background:#c0c0c0;border:2px solid;border-color:#fff #808080 #808080 #fff;
  width:16px;height:14px;display:inline-flex;align-items:center;justify-content:center;
  font-size:10px;cursor:pointer;margin-left:2px;line-height:1;
}
.content{padding:12px;}
.terminal{
  background:#000;color:#00ff00;padding:14px;
  border:2px solid;border-color:#808080 #fff #fff #808080;
  font-size:13px;line-height:1.9;position:relative;overflow:hidden;
}
.btn95{
  background:#c0c0c0;border:2px solid;border-color:#fff #808080 #808080 #fff;
  padding:5px 18px;cursor:pointer;font-size:12px;min-width:80px;text-align:center;
  font-family:'MS Gothic','ＭＳ ゴシック','Courier New',monospace;
  display:inline-block;
}
.btn95:active{border-color:#808080 #fff #fff #808080;}
.btn95.primary{background:#000080;color:#fff;font-weight:bold;border-color:#1060c0 #000040 #000040 #1060c0;}
.choice{
  display:block;width:100%;text-align:left;padding:9px 12px;margin-bottom:5px;
  background:#000;color:#00ff00;border:1px solid #004400;cursor:pointer;font-size:12px;
  font-family:'MS Gothic','ＭＳ ゴシック','Courier New',monospace;transition:background 0.08s;
}
.choice:hover{background:#002200;border-color:#00aa00;}
.choice.sel{background:#003300;border-color:#00ff00;color:#ffff00;}
.pbar{border:2px solid;border-color:#808080 #fff #fff #808080;height:18px;background:#fff;overflow:hidden;margin-bottom:8px;}
.pfill{height:100%;background:#000080;transition:width 0.35s;}
.sunken{border:2px solid;border-color:#808080 #fff #fff #808080;background:#e8e8e8;padding:10px;}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
.blink{animation:blink 1s step-end infinite;}
@keyframes scandown{from{top:-4%}to{top:104%}}
.crt{position:absolute;left:0;right:0;height:3px;background:rgba(255,255,255,0.07);pointer-events:none;animation:scandown 3.5s linear infinite;}
.shareurl{
  background:#000;color:#ffaa00;padding:8px 10px;font-size:10px;
  word-break:break-all;border:1px solid #ffaa00;margin:8px 0;
  font-family:'Courier New',monospace;line-height:1.5;
}
.catrow{display:flex;align-items:center;gap:8px;margin-bottom:5px;}
.catlabel{width:136px;font-size:10px;text-align:right;flex-shrink:0;}
.catbg{flex:1;height:16px;background:#1a1a1a;border:1px solid #333;overflow:hidden;}
.catfill{height:100%;transition:width 0.9s ease;}
.catpct{width:34px;text-align:right;font-size:11px;font-weight:bold;flex-shrink:0;}
.px{font-family:'Press Start 2P',monospace;}
`;

function TitleScreen({onStart}: {onStart: () => void}) {
  return (
    <div className="desktop">
      <style dangerouslySetInnerHTML={{__html:CSS}}/>
      <div className="scanlines"/>
      <div className="win">
        <div className="titlebar">
          <span>📁 security_check_2026.exe</span>
          <div><span className="wbtn">_</span><span className="wbtn">□</span><span className="wbtn" style={{fontWeight:"bold"}}>✕</span></div>
        </div>
        <div className="content">
          <div className="terminal">
            <div className="crt"/>
            <div className="px" style={{fontSize:8,color:"#ffff00",lineHeight:2.4,marginBottom:10}}>
              ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓<br/>
              ▓&nbsp;SECURITY CONSCIOUSNESS TEST&nbsp;▓<br/>
              ▓&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;2026&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;▓<br/>
              ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
            </div>
            <div className="px" style={{fontSize:9,color:"#00ccff",marginBottom:14,lineHeight:2.2}}>
              あんたの意識、どんなもん？
            </div>
            <div style={{fontSize:12,lineHeight:2.1,color:"#aaffaa"}}>
              ▶ 全50問・選択式テスト<br/>
              ▶ 総合スコア / 偏差値 / ランク判定<br/>
              ▶ 意識の癖・要注意詐欺を分析<br/>
              ▶ フィジカル防犯 / デジタル / 海外旅行<br/>
              ▶ 詐欺・スパム / 職場セキュリティ
            </div>
            <div style={{marginTop:12,color:"#ffff00",fontSize:11}}>所要時間：約5〜8分</div>
            <div style={{marginTop:6,color:"#555",fontSize:10}}>(c) 2026 BitValley Systems v2.0.26</div>
            <div className="blink" style={{marginTop:8,fontSize:14}}>█</div>
          </div>
          <div style={{marginTop:12,display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}>
            <button className="btn95 primary px" style={{fontSize:9,padding:"10px 24px",letterSpacing:1}} onClick={onStart}>
              ▶ START
            </button>
            <span style={{fontSize:11,color:"#555"}}>※ 診断結果はURLでシェア可能</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const CAT_LABELS: Record<string, string> = {p:"🏠 フィジカル防犯",d:"💻 デジタル・ネット",t:"✈️ 海外旅行",s:"🎭 詐欺・スパム",w:"🏢 職場セキュリティ"};

interface QuizScreenProps {
  q: typeof Q[0];
  idx: number;
  total: number;
  selected: number | undefined;
  onAnswer: (pts: number) => void;
  onNext: () => void;
  onBack: () => void;
}

function QuizScreen({q, idx, total, selected, onAnswer, onNext, onBack}: QuizScreenProps) {
  const pct = Math.round((idx+1)/total*100);
  return (
    <div className="desktop">
      <style dangerouslySetInnerHTML={{__html:CSS}}/>
      <div className="scanlines"/>
      <div className="win">
        <div className="titlebar">
          <span>■ {CAT_LABELS[q.c]}</span>
          <span style={{fontSize:11}}>Q{q.id} / 50</span>
        </div>
        <div className="content">
          <div className="pbar"><div className="pfill" style={{width:`${pct}%`}}/></div>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:"#555",marginBottom:10}}>
            <span>{CAT_LABELS[q.c]}</span><span>{pct}%</span>
          </div>
          <div className="terminal" style={{marginBottom:10}}>
            <div className="crt"/>
            <span style={{color:"#ffff00",fontSize:11}}>Q{q.id}. </span>
            <span style={{fontSize:13}}>{q.q}</span>
          </div>
          {q.o.map((opt,i)=>(
            <button key={i} className={`choice${selected===(4-i)?" sel":""}`} onClick={()=>onAnswer(4-i)}>
              <span style={{color:"#ffcc00",marginRight:8}}>{String.fromCharCode(65+i)}.</span>{opt}
            </button>
          ))}
          <div style={{marginTop:12,display:"flex",gap:8,justifyContent:"space-between"}}>
            <button className="btn95" onClick={onBack} style={{opacity:idx===0?0.4:1,cursor:idx===0?"default":"pointer"}} disabled={idx===0}>◀ 戻る</button>
            <button className="btn95 primary" onClick={onNext} style={{opacity:selected==null?0.4:1,cursor:selected==null?"default":"pointer"}} disabled={selected==null}>
              {idx===total-1?"★ 結果を見る":"▶ 次へ"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface Results {
  total: number;
  dev: number;
  rank: string;
  rankTitle: string;
  rankColor: string;
  catPts: Record<string, number>;
  catPct: Record<string, number>;
  weakest: string;
  tendency: string;
  warnings: string[];
  advice: string;
  scoreLabel: string;
}

function ResultScreen({results, onRetry, shareURL}: {results: Results; onRetry: () => void; shareURL: string}) {
  const [copied, setCopied] = useState(false);
  const {total,dev,rank,rankTitle,rankColor,catPct,weakest,tendency,warnings,advice,scoreLabel} = results;
  function handleCopy() {
    try { navigator.clipboard.writeText(shareURL).then(()=>{setCopied(true);setTimeout(()=>setCopied(false),2000);}); }
    catch{setCopied(true);setTimeout(()=>setCopied(false),2000);}
  }
  return (
    <div className="desktop">
      <style dangerouslySetInnerHTML={{__html:CSS}}/>
      <div className="scanlines"/>
      <div className="win" style={{maxWidth:640}}>
        <div className="titlebar">
          <span>📊 SECURITY REPORT 2026 — 診断結果</span>
          <div><span className="wbtn">_</span><span className="wbtn">□</span><span className="wbtn">✕</span></div>
        </div>
        <div className="content">
          <div style={{display:"flex",gap:10,marginBottom:10}}>
            <div className="terminal" style={{padding:14,textAlign:"center",minWidth:116,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
              <div className="px" style={{fontSize:52,color:rankColor,textShadow:`0 0 18px ${rankColor}`,lineHeight:1,marginBottom:8}}>{rank}</div>
              <div className="px" style={{fontSize:7,color:rankColor,lineHeight:1.8}}>{rankTitle}</div>
            </div>
            <div className="terminal" style={{flex:1,padding:14}}>
              <div style={{marginBottom:8}}>
                <span style={{color:"#888",fontSize:11}}>SCORE </span>
                <span className="px" style={{color:"#ffff00",fontSize:20}}>{total}</span>
                <span style={{color:"#555",fontSize:11}}> / 200</span>
                <span style={{color:rankColor,fontSize:12,marginLeft:8,fontWeight:"bold"}}>{scoreLabel}</span>
              </div>
              <div style={{marginBottom:10}}>
                <span style={{color:"#888",fontSize:11}}>偏差値 </span>
                <span className="px" style={{color:"#00ccff",fontSize:24}}>{dev}</span>
                <span style={{color:"#555",fontSize:10,marginLeft:6}}>（想定平均:50）</span>
              </div>
              <div style={{position:"relative",height:12,background:"#111",border:"1px solid #333",marginBottom:4}}>
                {[20,30,40,50,60,70,80].map(v=>(
                  <div key={v} style={{position:"absolute",left:`${(v-20)/60*100}%`,top:0,bottom:0,width:1,background:"#333"}}/>
                ))}
                <div style={{position:"absolute",left:"50%",top:0,bottom:0,width:1,background:"#555"}}/>
                <div style={{
                  position:"absolute",
                  left:`calc(${Math.max(1,Math.min(97,(dev-20)/60*100))}% - 3px)`,
                  top:-1,bottom:-1,width:6,background:rankColor,boxShadow:`0 0 6px ${rankColor}`,
                }}/>
              </div>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:9,color:"#444"}}>
                <span>20</span><span>35</span><span>50(平均)</span><span>65</span><span>80</span>
              </div>
            </div>
          </div>
          <div className="sunken" style={{marginBottom:10}}>
            <div style={{fontSize:11,fontWeight:"bold",marginBottom:8,color:"#333"}}>── カテゴリ別スコア</div>
            {Object.entries(CAT_META).map(([k,meta])=>(
              <div key={k} className="catrow">
                <div className="catlabel" style={{color:k===weakest?"#cc0000":"#444",fontWeight:k===weakest?"bold":"normal"}}>
                  {meta.label}{k===weakest?" ⚠":""}
                </div>
                <div className="catbg"><div className="catfill" style={{width:`${catPct[k]}%`,background:meta.color}}/></div>
                <div className="catpct" style={{color:meta.color}}>{catPct[k]}%</div>
              </div>
            ))}
          </div>
          <div className="terminal" style={{marginBottom:10,padding:12}}>
            <div className="crt"/>
            <div className="px" style={{fontSize:7,color:"#ffcc00",marginBottom:8}}>■ あなたの意識の癖</div>
            <div style={{fontSize:12,lineHeight:1.9}}>{tendency}</div>
          </div>
          <div className="terminal" style={{marginBottom:10,padding:12}}>
            <div className="crt"/>
            <div className="px" style={{fontSize:7,color:"#ff4444",marginBottom:8}}>⚠ 気をつけたほうがいい詐欺 TOP5</div>
            {warnings.map((w,i)=>(
              <div key={i} style={{fontSize:12,lineHeight:1.9}}><span style={{color:"#ff4444"}}>▶ </span>{w}</div>
            ))}
          </div>
          <div className="terminal" style={{marginBottom:10,padding:12}}>
            <div className="crt"/>
            <div className="px" style={{fontSize:7,color:"#00ff88",marginBottom:8}}>★ 今すぐできる対策</div>
            <div style={{fontSize:12,lineHeight:1.9,color:"#00ff88"}}>{advice}</div>
          </div>
          <div className="sunken" style={{marginBottom:10}}>
            <div style={{fontSize:11,fontWeight:"bold",marginBottom:6}}>── 結果をシェアする</div>
            <div className="shareurl">{shareURL}</div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
              <button className="btn95" style={{fontSize:11}} onClick={handleCopy}>
                {copied?"✓ コピーしました！":"📋 URLをコピー"}
              </button>
              <button className="btn95" style={{fontSize:11}} onClick={()=>{
                const text=`【セキュリティ意識テスト2026】\nスコア: ${total}/200 (${scoreLabel})\n偏差値: ${dev} / ランク: ${rank}「${rankTitle}」\n${shareURL}`;
                if(navigator.share){navigator.share({title:"セキュリティ意識テスト2026",text}).catch(()=>{});}else handleCopy();
              }}>📤 シェア</button>
            </div>
          </div>
          <div style={{textAlign:"center"}}>
            <button className="btn95" style={{fontSize:11}} onClick={onRetry}>↩ もう一度テストする</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SecurityTest() {
  const [screen, setScreen] = useState("title");
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [results, setResults] = useState<Results | null>(null);

  function handleAnswer(pts: number) { setAnswers(prev=>({...prev,[Q[idx].id]:pts})); }
  function handleNext() {
    if(idx<Q.length-1){setIdx(i=>i+1);}
    else{setResults(calcResults(answers));setScreen("result");}
  }
  function handleBack(){if(idx>0)setIdx(i=>i-1);}
  function handleRetry(){setAnswers({});setIdx(0);setResults(null);setScreen("title");}
  function getShareURL(){
    if(!results)return"";
    const d=btoa(JSON.stringify({s:results.total,r:results.rank,v:results.dev,t:Date.now()}));
    return`https://security-test-2026.vercel.app/#r=${d}`;
  }
  if(screen==="title") return <TitleScreen onStart={()=>setScreen("quiz")}/>;
  if(screen==="quiz") return <QuizScreen q={Q[idx]} idx={idx} total={Q.length} selected={answers[Q[idx].id]} onAnswer={handleAnswer} onNext={handleNext} onBack={handleBack}/>;
  if(screen==="result"&&results) return <ResultScreen results={results} onRetry={handleRetry} shareURL={getShareURL()}/>;
  return null;
}
