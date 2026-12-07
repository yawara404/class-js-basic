// 13_中間総合演習（前半）
console.log('practice01 ready');

// ==================================================
// 【課題1】いいねボタンとカウント表示（単元1・2・3）
// ==================================================
const likeStatus = document.querySelector('#like-status');
const likeBtn = document.querySelector('#like-btn');
let likeCount = 0;

likeBtn.addEventListener('click', () => {
    likeCount++;
    likeStatus.textContent = `現在のいいね数：${likeCount}件`;
    likeBtn.classList.add('is-liked');
    likeBtn.textContent = '♥ いいね済み';
});


// ==================================================
// 【課題2】ポイントに応じた会員ランク判定（単元4：if文）
// ==================================================
const pointDisplay = document.querySelector('#point-display');
const rankBadge = document.querySelector('#rank-badge');
const addPointBtn = document.querySelector('#add-point-btn');
const resetPointBtn = document.querySelector('#reset-point-btn');
let currentPoints = 0;

function updateRankDisplay() {
    pointDisplay.textContent = `現在のポイント：${currentPoints}pt`;

    // 一旦ランク用のクラスをすべて外して初期状態（ブロンズ）に戻す
    rankBadge.classList.remove('is-silver', 'is-gold');

    if (currentPoints >= 60) {
        rankBadge.textContent = 'ゴールド会員';
        rankBadge.classList.add('is-gold');
    } else if (currentPoints >= 30) {
        rankBadge.textContent = 'シルバー会員';
        rankBadge.classList.add('is-silver');
    } else {
        rankBadge.textContent = 'ブロンズ会員';
    }
}

addPointBtn.addEventListener('click', () => {
    currentPoints += 15;
    updateRankDisplay();
});

resetPointBtn.addEventListener('click', () => {
    currentPoints = 0;
    updateRankDisplay();
});


// ==================================================
// 【課題3】パスワードの表示・非表示切替（単元4：属性操作）
// ==================================================
const passwordInput = document.querySelector('#password-input');
const togglePwBtn = document.querySelector('#toggle-pw-btn');

togglePwBtn.addEventListener('click', () => {
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        togglePwBtn.textContent = '非表示にする';
    } else {
        passwordInput.type = 'password';
        togglePwBtn.textContent = '表示する';
    }
});


// ==================================================
// 【課題4】持ち物リストの追加・表示（単元5：配列とfor文）
// ==================================================
const itemInput = document.querySelector('#item-input');
const addItemBtn = document.querySelector('#add-item-btn');
const itemList = document.querySelector('#item-list');
const items = [];

addItemBtn.addEventListener('click', () => {
    const text = itemInput.value.trim();

    // 空欄のまま追加ボタンが押された場合は何もしない
    if (text === '') {
        return;
    }

    // 1. 配列に新しい持ち物を追加する
    items.push(text);

    // 2. 画面上のリストを一度空にする（重複表示を防ぐため）
    itemList.innerHTML = '';

    // 3. 配列の中身を最初から最後まで順番に <li> として生成する
    for (let i = 0; i < items.length; i++) {
        const li = document.createElement('li');
        li.textContent = items[i];
        itemList.appendChild(li);
    }

    // 4. 入力欄をクリアする
    itemInput.value = '';
});


// ==================================================
// 【課題5】サイズ選択の排他制御（単元5：querySelectorAll）
// ==================================================
const sizeBtns = document.querySelectorAll('.size-btn');
const sizeResult = document.querySelector('#size-result');

sizeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
        // 1. すべてのボタンから選択中クラス（is-active）を外す
        sizeBtns.forEach((targetBtn) => {
            targetBtn.classList.remove('is-active');
        });

        // 2. クリックされたボタンだけに is-active を付ける
        btn.classList.add('is-active');

        // 3. 選択結果のテキストを更新する
        sizeResult.textContent = `選択中のサイズ：${btn.textContent}`;
    });
});
