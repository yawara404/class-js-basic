// practice02
console.log('practice02 ready!');

let count = 0;

// count が 3 未満である間は繰り返す
while (count < 3) {
    console.log(`現在のカウント: ${count}`);
    count++; // 値を増やさないと無限ループになる
}

console.log('ループ終了');

// 出目を保存する変数（最初は6以外の適当な数字にしておく）
let dice = 0;

// 出目が6ではない間、ずっと繰り返す
while (dice !== 6) {
    // 1〜6のランダムな目を生成
    dice = Math.floor(Math.random() * 6) + 1;
    console.log(`出た目: ${dice}`);
}

console.log('6が出たので終了しました');

const drawUntilBtn = document.getElementById('draw-until-btn');
const drawLog = document.getElementById('draw-log');

const omikujiItems = ['大吉', '中吉', '小吉', '吉', '凶'];

drawUntilBtn.addEventListener('click', () => {
    let count = 0;
    let resultIndex = -1; // 最初はどの運勢でもない状態にしておく
    let logHtml = '';

    // 出た運勢が 0（大吉）ではない間、ずっと繰り返す
    while (resultIndex !== 0) {
        count++;
        // 0〜4 のランダムな番号を引く
        resultIndex = Math.floor(Math.random() * omikujiItems.length);

        logHtml += `${count}回目：${omikujiItems[resultIndex]}<br>`;
    }

    logHtml += `<strong>見事、${count}回目で大吉が出ました。</strong>`;
    drawLog.innerHTML = logHtml;

    console.log(`最終結果：${omikujiItems[resultIndex]}`);
    console.log(`${count}回目で大吉が出ました`);

});

// 名言リスト
const quotes = [
    'シンプルであることは、複雑であることよりもむずかしい。',
    '失敗したことがない人間というのは、新しいことに挑戦したことがない人間だ。',
    '今日できることを明日に延ばすな。',
    '情熱を持て。さもなければ、どんな簡単な仕事もやり遂げられない。'
];

// 発言者リスト
const authors = [
    'スティーブ・ジョブズ',
    'アルベルト・アインシュタイン',
    'ベンジャミン・フランクリン',
    'ラルフ・ウォルド・エマーソン'
];

const quoteBtn = document.getElementById('quote-btn');
const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');

// 直前に表示した名言の番号
let lastIndex = -1;

quoteBtn.addEventListener('click', () => {
    let newIndex = Math.floor(Math.random() * quotes.length);

    // 前回と同じ名言なら引き直す
    while (newIndex === lastIndex) {
        newIndex = Math.floor(Math.random() * quotes.length);
    }

    // 名言と発言者を表示
    quoteText.textContent = quotes[newIndex];
    quoteAuthor.textContent = `― ${authors[newIndex]}`;

    // 今回の番号を保存
    lastIndex = newIndex;
});

const fruits = ['りんご', 'ばなな', 'みかん'];

// インデックス 1 から 1 個だけ削除する
const removed = fruits.splice(1, 1);

console.log(fruits);  // => ['りんご', 'みかん']（配列が2個に縮む）
console.log(removed); // => ['ばなな']（取り除かれた要素が配列で返される）

const presenterResult = document.getElementById('presenter-result');
const remainingCount = document.getElementById('remaining-count');
const presenterBtn = document.getElementById('presenter-btn');

// 発表候補者の配列
const members = ['佐藤さん', '鈴木さん', '高橋さん', '田中さん'];

// 初期状態の表示
remainingCount.textContent = `残りの候補：${members.length}人`;

presenterBtn.addEventListener('click', () => {
    // 候補者が残っている場合のみ抽選を実行
    if (members.length > 0) {
        // 1. 現在残っている人数の中からランダムなインデックスを生成
        const randomIndex = Math.floor(Math.random() * members.length);

        // 2. 配列から選ばれた人を削除して取り出す
        const selected = members.splice(randomIndex, 1)[0];

        // 3. 画面の表示を更新
        presenterResult.textContent = selected;

        // 4. 残り人数の判定とメッセージの更新
        if (members.length > 0) {
            remainingCount.textContent = `残りの候補：${members.length}人`;
        } else {
            remainingCount.textContent = '全員の発表順が決まりました。お疲れ様でした。';
            presenterBtn.setAttribute('disabled', 'true');
        }
    }
});
