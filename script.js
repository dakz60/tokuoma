
"use strict";

const fighterNames = [
    "マリオ",
    "ドンキーコング",
    "リンク",
    "サムス",
    "ダークサムス",
    "ヨッシー",
    "カービィ",
    "フォックス",
    "ピカチュウ",
    "ルイージ",
    "ネス",
    "キャプテン・ファルコン",
    "プリン",
    "ピーチ",
    "デイジー",
    "クッパ",
    "アイスクライマー",
    "シーク",
    "ゼルダ",
    "ドクターマリオ",
    "ピチュー",
    "ファルコ",
    "マルス",
    "ルキナ",
    "こどもリンク",
    "ガノンドロフ",
    "ミュウツー",
    "ロイ",
    "クロム",
    "Mr.ゲーム＆ウォッチ",
    "メタナイト",
    "ピット",
    "ブラックピット",
    "ゼロスーツサムス",
    "ワリオ",
    "スネーク",
    "アイク",
    "ポケモントレーナー",
    "ディディーコング",
    "リュカ",
    "ソニック",
    "デデデ",
    "ピクミン＆オリマー",
    "ルカリオ",
    "ロボット",
    "トゥーンリンク",
    "ウルフ",
    "むらびと",
    "ロックマン",
    "Wii Fit トレーナー",
    "ロゼッタ＆チコ",
    "リトル・マック",
    "ゲッコウガ",
    "格闘Mii",
    "剣術Mii",
    "射撃Mii",
    "パルテナ",
    "パックマン",
    "ルフレ",
    "シュルク",
    "クッパJr.",
    "ダックハント",
    "リュウ",
    "ケン",
    "クラウド",
    "カムイ",
    "ベヨネッタ",
    "インクリング",
    "リドリー",
    "シモン",
    "リヒター",
    "キングクルール",
    "しずえ",
    "ガオガエン",
    "パックンフラワー",
    "ジョーカー",
    "勇者",
    "バンジョー＆カズーイ",
    "テリー",
    "ベレト／ベレス",
    "ミェンミェン",
    "スティーブ",
    "セフィロス",
    "ホムラ／ヒカリ",
    "カズヤ",
    "ソラ"
];

const fighters = fighterNames.map((name, index) => ({
    id: index + 1,
    name: name
}));

const IMAGE_FOLDER = "icons/";
const IMAGE_EXTENSION = ".png";

const DRAW_COUNT = 5;
const SELECT_COUNT = 3;
const MAX_STOCK = 3;

const $ = id => document.getElementById(id);

let gameMode = null;
let players = [];
let battleHistory = [];
let undoHistory = [];

let battleNumber = 1;
let winnerIndex = null;
let singleResult = null;

let singleWins = 0;
let singleLosses = 0;

let currentScreen = "mode-screen";
let confirmAction = null;

function createPlayer(name) {
    return {
        name: name,
        drawn: [],
        selected: [],
        current: null,
        reserve: [],
        defeated: [],
        stock: 0
    };
}

function getFighter(id) {
    return fighters.find(fighter => fighter.id === id);
}

function getFighterName(id) {
    const fighter = getFighter(id);
    return fighter ? fighter.name : "未選択";
}

function getImagePath(id) {
    return IMAGE_FOLDER + id + IMAGE_EXTENSION;
}

function createText(text, className = "") {
    const element = document.createElement("span");

    element.textContent = text;

    if (className) {
        element.className = className;
    }

    return element;
}

function createImage(id, className = "") {
    const image = document.createElement("img");

    image.src = getImagePath(id);
    image.alt = getFighterName(id);
    image.draggable = false;

    if (className) {
        image.className = className;
    }

    image.addEventListener("error", () => {
        const placeholder = document.createElement("span");

        placeholder.className = "image-placeholder";

        if (image.className) {
            placeholder.className += " " + image.className;
        }

        placeholder.textContent = "?";
        placeholder.title = getFighterName(id);

        image.replaceWith(placeholder);
    }, { once: true });

    return image;
}

function createEmptyMessage(text) {
    const element = document.createElement("p");

    element.className = "empty-message";
    element.textContent = text;

    return element;
}

function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.hidden = true;
    });

    $(screenId).hidden = false;

    currentScreen = screenId;

    window.scrollTo({
        top: 0,
        behavior: "auto"
    });
}

function isSingleMode() {
    return gameMode === "single";
}

function applyMode() {
    const single = isSingleMode();

    document.body.classList.toggle("single-mode", single);

    const secondPlayerElements = [
        "setup-player2",
        "setup-vs",
        "selection-player2",
        "selection-vs",
        "score-player2",
        "score-separator",
        "battle-player2"
    ];

    secondPlayerElements.forEach(id => {
        $(id).hidden = single;
    });

    $("single-record").hidden = !single;
    $("single-match-controls").hidden = !single;
    $("single-result-record").hidden = !single;

    $("current-mode-label").textContent = single
        ? "SINGLE PLAYER"
        : "TWO PLAYERS";

    $("player1-name").placeholder = single
        ? "プレイヤー名"
        : "プレイヤー1";
}

function chooseMode(mode) {
    gameMode = mode;

    clearBattleData();

    applyMode();

    showScreen("setup-screen");
}

function shuffle(array) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [result[i], result[j]] = [
            result[j],
            result[i]
        ];
    }

    return result;
}

function drawFighters() {
    return shuffle(fighters)
        .slice(0, DRAW_COUNT)
        .map(fighter => fighter.id);
}

function clearBattleData() {
    players = [];
    battleHistory = [];
    undoHistory = [];

    battleNumber = 1;
    winnerIndex = null;
    singleResult = null;

    singleWins = 0;
    singleLosses = 0;
}

function startDraw() {
    if (!gameMode) {
        return;
    }

    clearBattleData();

    const player1Name =
        $("player1-name").value.trim() ||
        (isSingleMode() ? "PLAYER" : "PLAYER 1");

    players.push(createPlayer(player1Name));

    if (!isSingleMode()) {
        const player2Name =
            $("player2-name").value.trim() ||
            "PLAYER 2";

        players.push(createPlayer(player2Name));
    }

    performDraw();
}

function performDraw() {
    players.forEach(player => {
        player.drawn = drawFighters();
        player.selected = [];
        player.current = null;
        player.reserve = [];
        player.defeated = [];
        player.stock = 0;
    });

    battleHistory = [];
    undoHistory = [];

    battleNumber = 1;
    winnerIndex = null;
    singleResult = null;

    singleWins = 0;
    singleLosses = 0;

    renderSelection();

    showScreen("selection-screen");
}

function toggleFighter(playerIndex, fighterId) {
    if (currentScreen !== "selection-screen") {
        return;
    }

    const player = players[playerIndex];

    if (!player || !player.drawn.includes(fighterId)) {
        return;
    }

    const selectedIndex =
        player.selected.indexOf(fighterId);

    if (selectedIndex !== -1) {
        player.selected.splice(selectedIndex, 1);
    } else {
        if (player.selected.length >= SELECT_COUNT) {
            return;
        }

        player.selected.push(fighterId);
    }

    renderSelection();
}

function createFighterCard(playerIndex, fighterId) {
    const player = players[playerIndex];

    const selectedIndex =
        player.selected.indexOf(fighterId);

    const selected = selectedIndex !== -1;

    const card = document.createElement("button");

    card.type = "button";
    card.className = "fighter-card";

    card.setAttribute(
        "aria-pressed",
        String(selected)
    );

    if (selected) {
        card.classList.add("selected");
    }

    if (selectedIndex === 0) {
        card.classList.add("leader");
    }

    if (!selected &&
        player.selected.length >= SELECT_COUNT) {
        card.classList.add("unavailable");
        card.disabled = true;
    }

    card.appendChild(
        createImage(fighterId, "fighter-icon")
    );

    card.appendChild(
        createText(
            getFighterName(fighterId),
            "fighter-name"
        )
    );

    if (selected) {
        card.appendChild(
            createText(
                selectedIndex === 0
                    ? "先鋒"
                    : "控え",
                "fighter-badge"
            )
        );
    }

    card.addEventListener("click", () => {
        toggleFighter(playerIndex, fighterId);
    });

    return card;
}

function renderSelected(playerIndex) {
    const player = players[playerIndex];

    const container = $(
        `player${playerIndex + 1}-selected`
    );

    container.replaceChildren();

    for (let i = 0; i < SELECT_COUNT; i++) {
        const fighterId = player.selected[i];

        if (fighterId === undefined) {
            const empty = document.createElement("div");

            empty.className = "selected-slot empty";

            empty.appendChild(
                createText(
                    i === 0 ? "先鋒" : "控え"
                )
            );

            empty.appendChild(
                createText("未選択")
            );

            container.appendChild(empty);

            continue;
        }

        const card = document.createElement("button");

        card.type = "button";
        card.className = "selected-card";

        card.appendChild(
            createText(
                i === 0 ? "先鋒" : "控え",
                "order-label"
            )
        );

        card.appendChild(
            createImage(fighterId)
        );

        card.appendChild(
            createText(
                getFighterName(fighterId),
                "fighter-name"
            )
        );

        card.addEventListener("click", () => {
            toggleFighter(playerIndex, fighterId);
        });

        container.appendChild(card);
    }
}

function renderSelection() {
    players.forEach((player, index) => {
        const number = index + 1;

        $(`selection-player${number}-name`)
            .textContent = player.name;

        $(`player${number}-selection-count`)
            .textContent =
                `${player.selected.length} / ${SELECT_COUNT}`;

        const container = $(
            `player${number}-fighters`
        );

        container.replaceChildren();

        player.drawn.forEach(fighterId => {
            container.appendChild(
                createFighterCard(index, fighterId)
            );
        });

        renderSelected(index);
    });

    $("battle-start-button").disabled =
        players.length === 0 ||
        !players.every(player =>
            player.selected.length === SELECT_COUNT
        );
}

function startBattle() {
    if (!players.length ||
        !players.every(player =>
            player.selected.length === SELECT_COUNT
        )) {
        return;
    }

    players.forEach(player => {
        player.current = player.selected[0];
        player.reserve = player.selected.slice(1);
        player.defeated = [];
        player.stock = MAX_STOCK;
    });

    battleHistory = [];
    undoHistory = [];

    battleNumber = 1;
    winnerIndex = null;
    singleResult = null;

    singleWins = 0;
    singleLosses = 0;

    showScreen("battle-screen");

    renderBattle();
}

function getTotalStock(player) {
    if (!player) {
        return 0;
    }

    const currentStock =
        player.current !== null
            ? player.stock
            : 0;

    return currentStock +
        player.reserve.length * MAX_STOCK;
}

function saveUndo() {
    const snapshot = {
        gameMode: gameMode,
        players: players,
        battleHistory: battleHistory,
        battleNumber: battleNumber,
        winnerIndex: winnerIndex,
        singleResult: singleResult,
        singleWins: singleWins,
        singleLosses: singleLosses,
        currentScreen: currentScreen
    };

    undoHistory.push(
        JSON.stringify(snapshot)
    );

    if (undoHistory.length > 200) {
        undoHistory.shift();
    }
}

function undoAction() {
    if (undoHistory.length === 0) {
        return;
    }

    const snapshot = JSON.parse(
        undoHistory.pop()
    );

    gameMode = snapshot.gameMode;
    players = snapshot.players;
    battleHistory = snapshot.battleHistory;
    battleNumber = snapshot.battleNumber;
    winnerIndex = snapshot.winnerIndex;
    singleResult = snapshot.singleResult;
    singleWins = snapshot.singleWins;
    singleLosses = snapshot.singleLosses;

    applyMode();

    showScreen(snapshot.currentScreen);

    if (currentScreen === "result-screen") {
        renderResult();
    } else {
        renderBattle();
    }
}

function isBattleActive() {
    if (currentScreen !== "battle-screen") {
        return false;
    }

    if (winnerIndex !== null ||
        singleResult !== null) {
        return false;
    }

    return players.every(player =>
        player.current !== null &&
        player.stock > 0
    );
}

function changeStock(playerIndex, amount) {
    if (!isBattleActive()) {
        return;
    }

    const player = players[playerIndex];

    if (!player || player.current === null) {
        return;
    }

    const nextStock = player.stock + amount;

    if (nextStock < 0 ||
        nextStock > MAX_STOCK) {
        return;
    }

    saveUndo();

    player.stock = nextStock;

    if (player.stock === 0) {
        defeatFighter(playerIndex);
    }

    if (currentScreen === "battle-screen") {
        renderBattle();
    }
}

function defeatFighter(playerIndex) {
    const player = players[playerIndex];

    if (!player || player.current === null) {
        return;
    }

    const defeatedId = player.current;

    player.defeated.push(defeatedId);

    player.current = null;
    player.stock = 0;

    if (isSingleMode()) {
        singleLosses++;

        battleHistory.push({
            mode: "single",
            number: battleNumber,
            result: "lose",
            fighter: defeatedId,
            remainingStock: 0
        });

        if (player.reserve.length === 0) {
            singleResult = "lose";

            finishBattle();

            return;
        }

        battleNumber++;

        return;
    }

    const opponentIndex = playerIndex === 0 ? 1 : 0;

    const opponent = players[opponentIndex];

    battleHistory.push({
        mode: "two",
        number: battleNumber,
        winnerName: opponent.name,
        loserName: player.name,
        winnerFighter: opponent.current,
        loserFighter: defeatedId,
        remainingStock: opponent.stock
    });

    if (player.reserve.length === 0) {
        winnerIndex = opponentIndex;

        finishBattle();

        return;
    }

    battleNumber++;
}

function selectNextFighter(playerIndex, fighterId) {
    if (currentScreen !== "battle-screen") {
        return;
    }

    if (winnerIndex !== null ||
        singleResult !== null) {
        return;
    }

    const player = players[playerIndex];

    if (!player || player.current !== null) {
        return;
    }

    const reserveIndex =
        player.reserve.indexOf(fighterId);

    if (reserveIndex === -1) {
        return;
    }

    saveUndo();

    player.reserve.splice(reserveIndex, 1);

    player.current = fighterId;
    player.stock = MAX_STOCK;

    renderBattle();
}

function recordSingleWin() {
    if (!isSingleMode() || !isBattleActive()) {
        return;
    }

    if (singleWins >= SELECT_COUNT) {
        return;
    }

    const player = players[0];

    saveUndo();

    singleWins++;

    battleHistory.push({
        mode: "single",
        number: battleNumber,
        result: "win",
        fighter: player.current,
        remainingStock: player.stock
    });

    if (singleWins >= SELECT_COUNT) {
        singleResult = "win";
        winnerIndex = 0;

        finishBattle();

        return;
    }

    battleNumber++;

    renderBattle();
}

function recordSingleLoss() {
    if (!isSingleMode() || !isBattleActive()) {
        return;
    }

    saveUndo();

    defeatFighter(0);

    if (currentScreen === "battle-screen") {
        renderBattle();
    }
}

function finishSingleWin() {
    if (!isSingleMode() || !isBattleActive()) {
        return;
    }

    openConfirm(
        "勝利確定",
        "相手の全ファイターを撃破しましたか？",
        () => {
            if (!isBattleActive()) {
                return;
            }

            saveUndo();

            const player = players[0];

            battleHistory.push({
                mode: "single",
                number: battleNumber,
                result: "finish",
                fighter: player.current,
                remainingStock: player.stock
            });

            singleWins = SELECT_COUNT;
            singleResult = "win";
            winnerIndex = 0;

            finishBattle();
        }
    );
}

function finishBattle() {
    showScreen("result-screen");

    renderResult();
}

function renderCurrentFighter(playerIndex) {
    const player = players[playerIndex];

    const container = $(
        `player${playerIndex + 1}-current-fighter`
    );

    container.replaceChildren();

    container.classList.toggle(
        "waiting",
        player.current === null
    );

    if (player.current === null) {
        container.appendChild(
            createText(
                player.reserve.length > 0
                    ? "次のファイターを選択"
                    : "全ファイター撃破"
            )
        );

        return;
    }

    container.appendChild(
        createImage(player.current)
    );

    container.appendChild(
        createText(
            getFighterName(player.current),
            "fighter-name"
        )
    );
}

function renderStockIcons(playerIndex) {
    const player = players[playerIndex];

    const container = $(
        `player${playerIndex + 1}-stock-icons`
    );

    container.replaceChildren();

    if (player.current === null) {
        return;
    }

    for (let i = 0; i < MAX_STOCK; i++) {
        const icon = createImage(
            player.current,
            "stock-icon"
        );

        if (i >= player.stock) {
            icon.classList.add("lost");
        }

        container.appendChild(icon);
    }
}

function renderReserve(playerIndex) {
    const player = players[playerIndex];

    const container = $(
        `player${playerIndex + 1}-reserve`
    );

    container.replaceChildren();

    if (player.reserve.length === 0) {
        container.appendChild(
            createEmptyMessage("控えなし")
        );

        return;
    }

    const available =
        player.current === null &&
        winnerIndex === null &&
        singleResult === null;

    player.reserve.forEach(fighterId => {
        const card = document.createElement("button");

        card.type = "button";
        card.className = "reserve-card";
        card.disabled = !available;

        if (available) {
            card.classList.add("available");
        }

        card.appendChild(
            createImage(fighterId)
        );

        card.appendChild(
            createText(
                getFighterName(fighterId),
                "fighter-name"
            )
        );

        card.appendChild(
            createText("3 STOCK")
        );

        card.addEventListener("click", () => {
            selectNextFighter(
                playerIndex,
                fighterId
            );
        });

        container.appendChild(card);
    });
}

function renderDefeated(playerIndex) {
    const player = players[playerIndex];

    const container = $(
        `player${playerIndex + 1}-defeated`
    );

    container.replaceChildren();

    if (player.defeated.length === 0) {
        container.appendChild(
            createEmptyMessage("撃破なし")
        );

        return;
    }

    player.defeated.forEach(fighterId => {
        const card = document.createElement("div");

        card.className = "defeated-card";

        card.appendChild(
            createImage(fighterId)
        );

        card.appendChild(
            createText(
                getFighterName(fighterId),
                "fighter-name"
            )
        );

        container.appendChild(card);
    });
}

function renderBattleMessage() {
    const waitingPlayer = players.find(player =>
        player.current === null &&
        player.reserve.length > 0
    );

    if (waitingPlayer) {
        $("battle-message").textContent =
            `${waitingPlayer.name}：次のファイターを選択してください。`;

        return;
    }

    if (isSingleMode()) {
        $("battle-message").textContent =
            "残りストックを調整して、試合結果を入力してください。";

        return;
    }

    $("battle-message").textContent =
        "対戦中：撃破されたストックを減らしてください。";
}

function renderHistory(containerId) {
    const container = $(containerId);

    container.replaceChildren();

    if (battleHistory.length === 0) {
        container.appendChild(
            createEmptyMessage("まだ対戦履歴がありません")
        );

        return;
    }

    battleHistory.forEach(history => {
        const item = document.createElement("div");

        item.className = "history-item";

        item.appendChild(
            createText(`第${history.number}試合`)
        );

        if (history.mode === "single") {
            const won = history.result !== "lose";

            item.classList.add(
                won ? "win" : "lose"
            );

            const fighterArea =
                document.createElement("div");

            fighterArea.appendChild(
                createImage(history.fighter)
            );

            fighterArea.appendChild(
                createText(
                    getFighterName(history.fighter)
                )
            );

            item.appendChild(fighterArea);

            item.appendChild(
                createText(
                    history.result === "finish"
                        ? "最終勝利確定"
                        : won ? "WIN" : "LOSE",
                    `history-result ${won ? "win" : "lose"}`
                )
            );

            item.appendChild(
                createText(
                    `残り ${history.remainingStock} STOCK`
                )
            );
        } else {
            const winnerArea =
                document.createElement("div");

            winnerArea.className = "winner";

            winnerArea.appendChild(
                createImage(history.winnerFighter)
            );

            winnerArea.appendChild(
                createText(
                    `${history.winnerName} WIN`
                )
            );

            winnerArea.appendChild(
                createText(
                    getFighterName(history.winnerFighter)
                )
            );

            item.appendChild(winnerArea);

            const loserArea =
                document.createElement("div");

            loserArea.appendChild(
                createImage(history.loserFighter)
            );

            loserArea.appendChild(
                createText(
                    `${history.loserName} LOSE`
                )
            );

            loserArea.appendChild(
                createText(
                    getFighterName(history.loserFighter)
                )
            );

            item.appendChild(loserArea);

            item.appendChild(
                createText(
                    `勝者残り ${history.remainingStock} STOCK`
                )
            );
        }

        container.appendChild(item);
    });
}

function renderBattle() {
    $("battle-number").textContent =
        `第${battleNumber}試合`;

    const active = isBattleActive();

    players.forEach((player, index) => {
        const number = index + 1;

        $(`score-player${number}-name`)
            .textContent = player.name;

        $(`battle-player${number}-name`)
            .textContent = player.name;

        $(`player${number}-total-stock`)
            .textContent = getTotalStock(player);

        $(`player${number}-stock-count`)
            .textContent = player.stock;

        $(`player${number}-minus`).disabled =
            !active ||
            player.current === null ||
            player.stock <= 0;

        $(`player${number}-plus`).disabled =
            !active ||
            player.current === null ||
            player.stock >= MAX_STOCK;

        renderCurrentFighter(index);

        renderStockIcons(index);

        renderReserve(index);

        renderDefeated(index);
    });

    if (isSingleMode()) {
        $("single-win-count").textContent =
            singleWins;

        $("single-lose-count").textContent =
            singleLosses;

        $("single-win-button").disabled =
            !active;

        $("single-lose-button").disabled =
            !active;

        $("single-finish-win-button").disabled =
            !active;
    }

    $("undo-button").disabled =
        undoHistory.length === 0;

    renderBattleMessage();

    renderHistory("history-list");
}

function renderResultFighters(player) {
    const container = $("winner-fighters");

    container.replaceChildren();

    player.selected.forEach(fighterId => {
        const card = document.createElement("div");

        card.className = "fighter-card";

        if (player.defeated.includes(fighterId)) {
            card.classList.add("defeated");
        }

        card.appendChild(
            createImage(fighterId)
        );

        card.appendChild(
            createText(
                getFighterName(fighterId),
                "fighter-name"
            )
        );

        let stock = 0;

        if (player.current === fighterId) {
            stock = player.stock;
        } else if (
            player.reserve.includes(fighterId)
        ) {
            stock = MAX_STOCK;
        }

        card.appendChild(
            createText(`${stock} STOCK`)
        );

        container.appendChild(card);
    });
}

function renderResult() {
    const resultArea = $("result-area");

    resultArea.classList.remove(
        "win",
        "lose",
        "victory",
        "defeat"
    );

    if (isSingleMode()) {
        const player = players[0];

        const won = singleResult === "win";

        resultArea.classList.add(
            won ? "win" : "lose"
        );

        $("result-label").textContent =
            won ? "VICTORY" : "DEFEAT";

        $("winner-name").textContent =
            player.name;

        $("final-score").textContent =
            `${singleWins} WIN / ${singleLosses} LOSE`;

        $("result-description").textContent =
            won
                ? `対戦勝利！ 残り ${getTotalStock(player)} ストック`
                : "全ファイターが撃破されました。";

        $("result-win-count").textContent =
            singleWins;

        $("result-lose-count").textContent =
            singleLosses;

        $("single-result-record").hidden = false;

        renderResultFighters(player);
    } else {
        const winner = players[winnerIndex];

        if (!winner) {
            return;
        }

        $("result-label").textContent =
            "WINNER";

        $("winner-name").textContent =
            winner.name;

        $("final-score").textContent =
            `${getTotalStock(players[0])} : ${getTotalStock(players[1])}`;

        $("result-description").textContent =
            `残り ${getTotalStock(winner)} ストックで勝利！`;

        $("single-result-record").hidden = true;

        renderResultFighters(winner);
    }

    $("result-undo-button").disabled =
        undoHistory.length === 0;

    renderHistory("result-history-list");
}

function resetGame() {
    clearBattleData();

    gameMode = null;

    document.body.classList.remove("single-mode");

    showScreen("mode-screen");
}

function rematch() {
    if (players.length === 0) {
        resetGame();

        return;
    }

    performDraw();
}

function openConfirm(title, message, action) {
    $("confirm-title").textContent = title;

    $("confirm-message").textContent = message;

    confirmAction = action;

    $("confirm-dialog").showModal();
}

function closeConfirm() {
    confirmAction = null;

    if ($("confirm-dialog").open) {
        $("confirm-dialog").close();
    }
}

function renderCatalog() {
    const container = $("catalog-grid");

    container.replaceChildren();

    let loaded = 0;
    let failed = 0;

    function updateStatus() {
        const checked = loaded + failed;

        $("image-status").textContent =
            `画像読み込み：${loaded} / ${fighters.length}体` +
            `　未登録：${failed}体` +
            (checked < fighters.length
                ? "　確認中..."
                : "");
    }

    fighters.forEach(fighter => {
        const card = document.createElement("div");

        card.className = "catalog-card";

        const image = document.createElement("img");

        image.alt = fighter.name;
        image.draggable = false;

        image.addEventListener("load", () => {
            loaded++;

            updateStatus();
        }, { once: true });

        image.addEventListener("error", () => {
            failed++;

            const placeholder =
                document.createElement("span");

            placeholder.className =
                "image-placeholder";

            placeholder.textContent = "?";

            image.replaceWith(placeholder);

            updateStatus();
        }, { once: true });

        card.appendChild(image);

        card.appendChild(
            createText(
                `No.${fighter.id}`
            )
        );

        card.appendChild(
            createText(
                fighter.name,
                "fighter-name"
            )
        );

        card.appendChild(
            createText(
                `${fighter.id}${IMAGE_EXTENSION}`
            )
        );

        container.appendChild(card);

        image.src = getImagePath(fighter.id);
    });

    updateStatus();
}

$("two-player-mode").addEventListener("click", () => {
    chooseMode("two");
});

$("single-player-mode").addEventListener("click", () => {
    chooseMode("single");
});

$("setup-back-button").addEventListener("click", () => {
    resetGame();
});

$("draw-button").addEventListener("click", () => {
    startDraw();
});

$("battle-start-button").addEventListener("click", () => {
    startBattle();
});

$("redraw-button").addEventListener("click", () => {
    openConfirm(
        "再抽選",
        "現在の抽選結果を破棄して再抽選しますか？",
        performDraw
    );
});

$("selection-reset-button").addEventListener("click", () => {
    openConfirm(
        "リセット",
        "プレイヤー設定に戻りますか？",
        () => {
            clearBattleData();

            showScreen("setup-screen");
        }
    );
});

$("player1-minus").addEventListener("click", () => {
    changeStock(0, -1);
});

$("player1-plus").addEventListener("click", () => {
    changeStock(0, 1);
});

$("player2-minus").addEventListener("click", () => {
    changeStock(1, -1);
});

$("player2-plus").addEventListener("click", () => {
    changeStock(1, 1);
});

$("single-win-button").addEventListener("click", () => {
    recordSingleWin();
});

$("single-lose-button").addEventListener("click", () => {
    recordSingleLoss();
});

$("single-finish-win-button").addEventListener("click", () => {
    finishSingleWin();
});

$("undo-button").addEventListener("click", () => {
    undoAction();
});

$("result-undo-button").addEventListener("click", () => {
    undoAction();
});

$("battle-reset-button").addEventListener("click", () => {
    openConfirm(
        "対戦終了",
        "現在の対戦を終了してホームに戻りますか？",
        resetGame
    );
});

$("rematch-button").addEventListener("click", () => {
    rematch();
});

$("home-button").addEventListener("click", () => {
    resetGame();
});

$("confirm-cancel").addEventListener("click", () => {
    closeConfirm();
});

$("confirm-ok").addEventListener("click", () => {
    const action = confirmAction;

    closeConfirm();

    if (typeof action === "function") {
        action();
    }
});

$("confirm-dialog").addEventListener("cancel", () => {
    confirmAction = null;
});

$("confirm-dialog").addEventListener("close", () => {
    confirmAction = null;
});

renderCatalog();

showScreen("mode-screen");
