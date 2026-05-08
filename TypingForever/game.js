const words = [
"planet","rocket","silver","hunter","dragon","shadow","throne","guitar","butter","candle",
"forest","stream","pillow","bottle","window","castle","desert","island","anchor","magnet",
"bridge","circle","travel","button","screen","charge","flight","animal","golden","rocket",
"target","random","sudden","puzzle","bright","simple","danger","artist","wonder","future",
"object","charge","secret","battle","motion","branch","system","fabric","wallet","finger",
"camera","pocket","jungle","pirate","tunnel","vacuum","gather","rocket","silver","mirror",
"temple","circle","vision","signal","search","rescue","damage","thrive","create","design",
"launch","bounce","charge","rocket","breeze","glider","resist","impact","fusion","stream",
"carbon","oxygen","neural","binary","matrix","vector","pixel","render","shader","engine",
"module","server","client","update","deploy","script","debug","commit","branch","merge",
"Chargoggagoggmanchauggagoggchaubunagungamaugg", "hippopotomonstrosesquipedaliophobia"
];

let word = "";
let startTime = null;
let score = 0;

// =====================
// INIT GAME
// =====================
function startGame() {
    let users = getUsers();
    let user = getCurrentUser();

    // 🆕 ensure shop data exists
    if (!users[user].backgroundOwned) {
        users[user].backgroundOwned = false;
        saveUsers(users);
    }

    score = users[user].score || 0;
    document.getElementById("score").textContent = score;

    applyBackground(); // 🆕 apply if owned

    pickWord();
}

// =====================
// BACKGROUND SYSTEM
// =====================
function applyBackground() {
    let users = getUsers();
    let user = getCurrentUser();

    if (users[user].backgroundOwned) {
        document.body.style.backgroundImage = "url('beach.png')";
        document.body.style.backgroundSize = "cover";
        document.body.style.backgroundPosition = "center";
    } else {
        document.body.style.backgroundImage = "none";
        document.body.style.backgroundColor = "#111";
    }
}

// =====================
// SHOP SYSTEM
// =====================
function buyBackground() {
    let users = getUsers();
    let user = getCurrentUser();

    if (users[user].backgroundOwned) {
        alert("You already own this!");
        return;
    }

    if (score < 500) {
        alert("Not enough points!");
        return;
    }

    // subtract + unlock
    score -= 500;
    users[user].score = score;
    users[user].backgroundOwned = true;

    saveUsers(users);

    document.getElementById("score").textContent = score;

    applyBackground();

    alert("🎉 Background unlocked!");
}

// =====================
function pickWord() {
    word = words[Math.floor(Math.random() * words.length)];
    document.getElementById("word").textContent = word;
    document.getElementById("input").value = "";
    document.getElementById("result").textContent = "";
    startTime = null;
}

// =====================
function calcWPM(ms, len) {
    return Math.max(1, Math.round((len / 5) / (ms / 60000)));
}

// =====================
function bonus(wpm) {
    if (wpm >= 150) return 6;
    if (wpm >= 100) return 2;
    return 0;
}

// =====================
document.getElementById("input").addEventListener("input", function() {
    if (!startTime && this.value.length > 0) {
        startTime = Date.now();
    }
});

// =====================
document.getElementById("input").addEventListener("keydown", function(e) {
    if (e.key !== "Enter") return;
    if (!startTime) return;

    let typed = this.value.trim();
    let time = Date.now() - startTime;

    let wpm = calcWPM(time, word.length);
    let b = bonus(wpm);

    let users = getUsers();
    let user = getCurrentUser();

    if (typed === word) {
        let points = word.length + b;
        score += points;

        users[user].score = score;
        saveUsers(users);

        document.getElementById("score").textContent = score;

        document.getElementById("result").textContent =
            `✅ +${points} (WPM ${wpm})`;
    } else {
        document.getElementById("result").textContent =
            `❌ WPM ${wpm}`;
    }

    setTimeout(pickWord, 1200);
});