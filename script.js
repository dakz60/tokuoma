
"use strict";

const fighters = [
    { id: "mario", name: "マリオ" },
    { id: "donkey", name: "ドンキーコング" },
    { id: "link", name: "リンク" },
    { id: "samus", name: "サムス" },
    { id: "dark_samus", name: "ダークサムス" },
    { id: "yoshi", name: "ヨッシー" },
    { id: "kirby", name: "カービィ" },
    { id: "fox", name: "フォックス" },
    { id: "pikachu", name: "ピカチュウ" },
    { id: "luigi", name: "ルイージ" },
    { id: "ness", name: "ネス" },
    { id: "captain_falcon", name: "キャプテン・ファルコン" },
    { id: "jigglypuff", name: "プリン" },
    { id: "peach", name: "ピーチ" },
    { id: "daisy", name: "デイジー" },
    { id: "bowser", name: "クッパ" },
    { id: "ice_climbers", name: "アイスクライマー" },
    { id: "sheik", name: "シーク" },
    { id: "zelda", name: "ゼルダ" },
    { id: "dr_mario", name: "ドクターマリオ" },
    { id: "pichu", name: "ピチュー" },
    { id: "falco", name: "ファルコ" },
    { id: "marth", name: "マルス" },
    { id: "lucina", name: "ルキナ" },
    { id: "young_link", name: "こどもリンク" },
    { id: "ganondorf", name: "ガノンドロフ" },
    { id: "mewtwo", name: "ミュウツー" },
    { id: "roy", name: "ロイ" },
    { id: "chrom", name: "クロム" },
    { id: "game_watch", name: "Mr.ゲーム＆ウォッチ" },
    { id: "meta_knight", name: "メタナイト" },
    { id: "pit", name: "ピット" },
    { id: "dark_pit", name: "ブラックピット" },
    { id: "zero_suit_samus", name: "ゼロスーツサムス" },
    { id: "wario", name: "ワリオ" },
    { id: "snake", name: "スネーク" },
    { id: "ike", name: "アイク" },
    { id: "pokemon_trainer", name: "ポケモントレーナー" },
    { id: "diddy_kong", name: "ディディーコング" },
    { id: "lucas", name: "リュカ" },
    { id: "sonic", name: "ソニック" },
    { id: "dedede", name: "デデデ" },
    { id: "olimar", name: "ピクミン＆オリマー" },
    { id: "lucario", name: "ルカリオ" },
    { id: "rob", name: "ロボット" },
    { id: "toon_link", name: "トゥーンリンク" },
    { id: "wolf", name: "ウルフ" },
    { id: "villager", name: "むらびと" },
    { id: "mega_man", name: "ロックマン" },
    { id: "wii_fit_trainer", name: "Wii Fit トレーナー" },
    { id: "rosalina", name: "ロゼッタ＆チコ" },
    { id: "little_mac", name: "リトル・マック" },
    { id: "greninja", name: "ゲッコウガ" },
    { id: "mii_brawler", name: "格闘Mii" },
    { id: "mii_swordfighter", name: "剣術Mii" },
    { id: "mii_gunner", name: "射撃Mii" },
    { id: "palutena", name: "パルテナ" },
    { id: "pac_man", name: "パックマン" },
    { id: "robin", name: "ルフレ" },
    { id: "shulk", name: "シュルク" },
    { id: "bowser_jr", name: "クッパJr." },
    { id: "duck_hunt", name: "ダックハント" },
    { id: "ryu", name: "リュウ" },
    { id: "ken", name: "ケン" },
    { id: "cloud", name: "クラウド" },
    { id: "corrin", name: "カムイ" },
    { id: "bayonetta", name: "ベヨネッタ" },
    { id: "inkling", name: "インクリング" },
    { id: "ridley", name: "リドリー" },
    { id: "simon", name: "シモン" },
    { id: "richter", name: "リヒター" },
    { id: "king_k_rool", name: "キングクルール" },
    { id: "isabelle", name: "しずえ" },
    { id: "incineroar", name: "ガオガエン" },
    { id: "piranha_plant", name: "パックンフラワー" },
    { id: "joker", name: "ジョーカー" },
    { id: "hero", name: "勇者" },
    { id: "banjo_kazooie", name: "バンジョー＆カズーイ" },
    { id: "terry", name: "テリー" },
    { id: "byleth", name: "ベレト／ベレス" },
    { id: "min_min", name: "ミェンミェン" },
    { id: "steve", name: "スティーブ" },
    { id: "sephiroth", name: "セフィロス" },
    { id: "pyra_mythra", name: "ホムラ／ヒカリ" },
    { id: "kazuya", name: "カズヤ" },
    { id: "sora", name: "ソラ" }
];

const IMAGE_FOLDER = "icons/";
const IMAGE_EXTENSION = ".png";
const DRAW_COUNT = 5;
const SELECT_COUNT = 3;
const MAX_STOCK = 3;

const $ = id => document.getElementById(id);

const fighterMap = new Map(
    fighters.map(fighter => [fighter.id, fighter])
);

let players = [];
let battleHistory = [];
let undoHistory = [];
let battleNumber = 1;
let winnerIndex = null;
let currentScreen = "setup";
let confirmAction = null;

function createPlayer(name) {
    return {
        name: name,
        drawn: [],
        selected: [],
        current: null,
        reserve: [],
        defeated: [],
        stock: MAX_STOCK
    };
}

function getFighter(id) {
    return fighterMap.get(id);
}

function getFighterName(id) {
    return getFighter(id)?.name || "";
}

function getImagePath(id) {
    const number = fighters.findIndex(
        fighter => fighter.id === id
    ) + 1;

    return IMAGE_FOLDER + number + IMAGE_EXTENSION;
}

function createImage(id, className = "") {
    const img = document.createElement("img");

    img.src = getImagePath(id);
    img.alt = getFighterName(id);
    img.className = className;
    img.draggable = false;

    img.addEventListener("error", () => {
        const placeholder = document.createElement("div");

        placeholder.className = "image-placeholder";
        placeholder.textContent = "?";
        placeholder.title = getImagePath(id);

        img.replaceWith(placeholder);
    }, { once: true });

    return img;
}

function createText(text, className = "") {
    const element = document.createElement("span");

    element.textContent = text;
    element.className = className;

    return element;
}

function createEmptyMessage(text) {
    const element = document.createElement("div");

    element.className = "empty-message";
    element.textContent = text;

    return element;
}

function showScreen(screen) {
    const screens = [
        "setup",
        "selection",
        "battle",
        "result"
    ];

    screens.forEach(name => {
        $(name + "-screen").hidden = name !== screen;
    });

    currentScreen = screen;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function shuffle(array) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [result[i], result[j]] =
            [result[j], result[i]];
    }

    return result;
}

function drawFighters() {
    return shuffle(fighters)
        .slice(0, DRAW_COUNT)
        .map(fighter => fighter.id);
}

function startDraw() {
    const name1 =
        $("player1-name").value.trim() || "PLAYER 1";

    const name2 =
        $("player2-name").value.trim() || "PLAYER 2";

    players = [
        createPlayer(name1),
        createPlayer(name2)
    ];

    performDraw();
}

function performDraw() {
    players.forEach(player => {
        player.drawn = drawFighters();
        player.selected = [];
        player.current = null;
        player.reserve = [];
        player.defeated = [];
        player.stock = MAX_STOCK;
    });

    battleHistory = [];
    undoHistory = [];
    battleNumber = 1;
    winnerIndex = null;

    renderSelection();
    showScreen("selection");
}

function toggleFighter(playerIndex, fighterId) {
    if (currentScreen !== "selection") {
        return;
    }

    const player = players[playerIndex];

    if (!player.drawn.includes(fighterId)) {
        return;
    }

    const index = player.selected.indexOf(fighterId);

    if (index !== -1) {
        player.selected.splice(index, 1);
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

    const button = document.createElement("button");

    button.type = "button";
    button.className = "fighter-card";

    button.setAttribute(
        "aria-pressed",
        String(selectedIndex !== -1)
    );

    if (selectedIndex !== -1) {
        button.classList.add("selected");
    }

    if (selectedIndex === 0) {
        button.classList.add("leader");
    }

    if (
        player.selected.length === SELECT_COUNT &&
        selectedIndex === -1
    ) {
        button.classList.add("unavailable");
        button.disabled = true;
    }

    if (selectedIndex === 0) {
        button.appendChild(
            createText("先鋒", "fighter-badge")
        );
    }

    button.appendChild(createImage(fighterId));

    button.appendChild(
        createText(
            getFighterName(fighterId),
            "fighter-name"
        )
    );

    button.addEventListener("click", () => {
        toggleFighter(playerIndex, fighterId);
    });

    return button;
}

function renderSelected(playerIndex) {
    const player = players[playerIndex];
    const number = playerIndex + 1;

    const container = $(`player${number}-selected`);

    container.replaceChildren();

    for (let i = 0; i < SELECT_COUNT; i++) {
        const fighterId = player.selected[i];

        if (!fighterId) {
            const empty = document.createElement("div");

            empty.className = "selected-slot empty";
            empty.textContent = "未選択";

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

        card.appendChild(createImage(fighterId));

        card.appendChild(
            createText(
                getFighterName(fighterId),
                "fighter-name"
            )
        );

        card.title = "タップして選択解除";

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

        const container = $(`player${number}-fighters`);

        container.replaceChildren();

        player.drawn.forEach(fighterId => {
            container.appendChild(
                createFighterCard(index, fighterId)
            );
        });

        renderSelected(index);
    });

    $("battle-start-button").disabled =
        !players.every(
            player =>
                player.selected.length === SELECT_COUNT
        );
}

function startBattle() {
    if (
        !players.every(
            player =>
                player.selected.length === SELECT_COUNT
        )
    ) {
        return;
    }

    players.forEach(player => {
        player.current = player.selected[0];
        player.reserve = player.selected.slice(1);
        player.defeated = [];
        player.stock = MAX_STOCK;
    });

    battleNumber = 1;
    battleHistory = [];
    undoHistory = [];
    winnerIndex = null;

    showScreen("battle");
    renderBattle();
}

function getTotalStock(player) {
    return (
        player.stock +
        player.reserve.length * MAX_STOCK
    );
}

function saveUndo() {
    undoHistory.push(
        JSON.stringify({
            players,
            battleHistory,
            battleNumber,
            winnerIndex,
            currentScreen
        })
    );
}

function undoAction() {
    if (undoHistory.length === 0) {
        return;
    }

    const previous = JSON.parse(undoHistory.pop());

    players = previous.players;
    battleHistory = previous.battleHistory;
    battleNumber = previous.battleNumber;
    winnerIndex = previous.winnerIndex;

    showScreen(previous.currentScreen);
    renderBattle();
}

function changeStock(playerIndex, amount) {
    if (
        currentScreen !== "battle" ||
        winnerIndex !== null
    ) {
        return;
    }

    const player = players[playerIndex];
    const opponent = players[1 - playerIndex];

    if (!player.current || !opponent.current) {
        return;
    }

    const nextStock = player.stock + amount;

    if (
        nextStock < 0 ||
        nextStock > MAX_STOCK
    ) {
        return;
    }

    saveUndo();

    player.stock = nextStock;

    if (player.stock === 0) {
        defeatFighter(playerIndex);
    }

    if (winnerIndex !== null) {
        renderResult();
    } else {
        renderBattle();
    }
}

function defeatFighter(playerIndex) {
    const player = players[playerIndex];
    const opponent = players[1 - playerIndex];

    battleHistory.push({
        number: battleNumber,
        winnerName: opponent.name,
        winnerFighter: opponent.current,
        loserName: player.name,
        loserFighter: player.current,
        remainingStock: opponent.stock
    });

    player.defeated.push(player.current);
    player.current = null;
    player.stock = 0;

    if (player.reserve.length === 0) {
        winnerIndex = 1 - playerIndex;
    }
}

function selectNextFighter(playerIndex, fighterId) {
    if (
        currentScreen !== "battle" ||
        winnerIndex !== null
    ) {
        return;
    }

    const player = players[playerIndex];

    if (player.current !== null) {
        return;
    }

    const index = player.reserve.indexOf(fighterId);

    if (index === -1) {
        return;
    }

    saveUndo();

    player.current = fighterId;
    player.reserve.splice(index, 1);
    player.stock = MAX_STOCK;

    battleNumber++;

    renderBattle();
}

function renderCurrentFighter(playerIndex) {
    const player = players[playerIndex];
    const number = playerIndex + 1;

    const container =
        $(`player${number}-current-fighter`);

    container.replaceChildren();

    container.classList.toggle(
        "waiting",
        player.current === null
    );

    if (player.current === null) {
        container.appendChild(
            createEmptyMessage(
                "次のファイターを選択してください"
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
    const number = playerIndex + 1;

    const container = $(`player${number}-stock-icons`);

    container.replaceChildren();

    if (!player.current) {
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
    const number = playerIndex + 1;

    const container = $(`player${number}-reserve`);

    container.replaceChildren();

    if (player.reserve.length === 0) {
        container.appendChild(
            createEmptyMessage("控えなし")
        );

        return;
    }

    player.reserve.forEach(fighterId => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "reserve-card";

        button.disabled =
            player.current !== null ||
            winnerIndex !== null;

        if (!button.disabled) {
            button.classList.add("available");
        }

        button.appendChild(createImage(fighterId));

        button.appendChild(
            createText(
                getFighterName(fighterId),
                "fighter-name"
            )
        );

        button.addEventListener("click", () => {
            selectNextFighter(playerIndex, fighterId);
        });

        container.appendChild(button);
    });
}

function renderDefeated(playerIndex) {
    const player = players[playerIndex];
    const number = playerIndex + 1;

    const container = $(`player${number}-defeated`);

    container.replaceChildren();

    if (player.defeated.length === 0) {
        container.appendChild(
            createEmptyMessage("撃破済みなし")
        );

        return;
    }

    player.defeated.forEach(fighterId => {
        const card = document.createElement("div");

        card.className = "defeated-card";

        card.appendChild(createImage(fighterId));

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
    const waitingPlayer = players.find(
        player =>
            player.current === null &&
            player.reserve.length > 0
    );

    if (waitingPlayer) {
        $("battle-message").textContent =
            `${waitingPlayer.name}は次のファイターを選択してください。`;

        return;
    }

    if (battleNumber === 1) {
        $("battle-message").textContent =
            "対戦開始！ 撃墜された側のストックを減らしてください。";
    } else {
        $("battle-message").textContent =
            "勝者は残りストックを引き継いで対戦してください。";
    }
}

function renderHistory(containerId) {
    const container = $(containerId);

    container.replaceChildren();

    if (battleHistory.length === 0) {
        container.appendChild(
            createEmptyMessage("まだ対戦履歴はありません")
        );

        return;
    }

    battleHistory.forEach(record => {
        const item = document.createElement("div");

        item.className = "history-item";

        const winner = document.createElement("div");

        winner.appendChild(
            createText(
                `第${record.number}試合`,
                "order-label"
            )
        );

        winner.appendChild(
            createImage(record.winnerFighter)
        );

        winner.appendChild(
            createText(
                `${record.winnerName}：${getFighterName(record.winnerFighter)}`,
                "winner"
            )
        );

        const loser = document.createElement("div");

        loser.appendChild(
            createImage(record.loserFighter)
        );

        loser.appendChild(
            createText(
                `${record.loserName}：${getFighterName(record.loserFighter)}`
            )
        );

        item.appendChild(winner);

        item.appendChild(
            createText(
                `残り${record.remainingStock}ストック`
            )
        );

        item.appendChild(loser);

        container.appendChild(item);
    });
}

function renderBattle() {
    $("battle-number").textContent =
        `第${battleNumber}試合`;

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

        const canChange =
            player.current !== null &&
            players[1 - index].current !== null &&
            winnerIndex === null;

        $(`player${number}-minus`).disabled =
            !canChange || player.stock === 0;

        $(`player${number}-plus`).disabled =
            !canChange || player.stock === MAX_STOCK;

        renderCurrentFighter(index);
        renderStockIcons(index);
        renderReserve(index);
        renderDefeated(index);
    });

    $("undo-button").disabled =
        undoHistory.length === 0;

    renderBattleMessage();
    renderHistory("history-list");
}

function renderResult() {
    const winner = players[winnerIndex];

    $("winner-name").textContent = winner.name;

    $("final-score").textContent =
        `${getTotalStock(players[0])} : ${getTotalStock(players[1])}`;

    const container = $("winner-fighters");

    container.replaceChildren();

    winner.selected.forEach(fighterId => {
        const card = document.createElement("div");

        card.className = "fighter-card";

        if (winner.defeated.includes(fighterId)) {
            card.classList.add("defeated");
        }

        card.appendChild(createImage(fighterId));

        card.appendChild(
            createText(
                getFighterName(fighterId),
                "fighter-name"
            )
        );

        container.appendChild(card);
    });

    renderHistory("result-history-list");

    let resultUndo = $("result-undo-button");

    if (!resultUndo) {
        resultUndo = document.createElement("button");

        resultUndo.id = "result-undo-button";
        resultUndo.className = "button secondary";
        resultUndo.textContent = "対戦結果を取り消す";
        resultUndo.style.marginTop = "12px";

        $("home-button").before(resultUndo);

        resultUndo.addEventListener(
            "click",
            undoAction
        );
    }

    resultUndo.disabled = undoHistory.length === 0;

    showScreen("result");
}

function resetGame() {
    if (players.length === 2) {
        $("player1-name").value = players[0].name;
        $("player2-name").value = players[1].name;
    }

    players = [];
    battleHistory = [];
    undoHistory = [];
    battleNumber = 1;
    winnerIndex = null;

    showScreen("setup");
}

function openConfirm(title, message, action) {
    $("confirm-title").textContent = title;
    $("confirm-message").textContent = message;

    confirmAction = action;

    $("confirm-dialog").showModal();
}

function closeConfirm() {
    confirmAction = null;

    $("confirm-dialog").close();
}

function renderCatalog() {
    const container = $("catalog-grid");

    container.replaceChildren();

    let loaded = 0;
    let failed = 0;
    let completed = 0;

    function updateStatus() {
        $("image-status").textContent =
            `画像確認：${completed} / ${fighters.length}　` +
            `成功：${loaded}　失敗：${failed}`;
    }

    updateStatus();

    fighters.forEach(fighter => {
        const card = document.createElement("div");

        card.className = "catalog-card";

        const img = document.createElement("img");

        img.alt = fighter.name;
        img.draggable = false;

        img.addEventListener("load", () => {
            loaded++;
            completed++;

            updateStatus();
        }, { once: true });

        img.addEventListener("error", () => {
            failed++;
            completed++;

            const placeholder =
                document.createElement("div");

            placeholder.className = "image-placeholder";
            placeholder.textContent = "?";

            img.replaceWith(placeholder);

            card.title =
                `画像なし：${getImagePath(fighter.id)}`;

            updateStatus();
        }, { once: true });

        img.src = getImagePath(fighter.id);

        card.appendChild(img);

        card.appendChild(
            createText(fighter.name, "fighter-name")
        );

        const fileName = createText(
            fighter.id + IMAGE_EXTENSION
        );

        fileName.style.fontSize = "9px";
        fileName.style.color = "#999eac";

        card.appendChild(fileName);

        container.appendChild(card);
    });
}

$("draw-button").addEventListener(
    "click",
    startDraw
);

$("battle-start-button").addEventListener(
    "click",
    startBattle
);

$("redraw-button").addEventListener("click", () => {
    openConfirm(
        "再抽選",
        "両プレイヤーのファイターを再抽選しますか？",
        performDraw
    );
});

$("selection-reset-button").addEventListener(
    "click",
    () => {
        openConfirm(
            "リセット",
            "現在の抽選結果を破棄しますか？",
            resetGame
        );
    }
);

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

$("undo-button").addEventListener(
    "click",
    undoAction
);

$("battle-reset-button").addEventListener(
    "click",
    () => {
        openConfirm(
            "対戦終了",
            "現在の対戦を終了しますか？",
            resetGame
        );
    }
);

$("rematch-button").addEventListener(
    "click",
    performDraw
);

$("home-button").addEventListener(
    "click",
    resetGame
);

$("confirm-cancel").addEventListener(
    "click",
    closeConfirm
);

$("confirm-ok").addEventListener("click", () => {
    const action = confirmAction;

    closeConfirm();

    if (typeof action === "function") {
        action();
    }
});

$("confirm-dialog").addEventListener("close", () => {
    confirmAction = null;
});

$("fighter-catalog").addEventListener("toggle", () => {
    if ($("fighter-catalog").open) {
        renderCatalog();
    }
});

showScreen("setup");
