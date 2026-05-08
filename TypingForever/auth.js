// =====================
// BAD WORD FILTER
// =====================
const badWords = ["idiot", "stupid", "trash", "badword"];

// =====================
// STORAGE HELPERS
// =====================
function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || {};
}

function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

function setCurrentUser(user) {
    localStorage.setItem("currentUser", user);
}

function getCurrentUser() {
    return localStorage.getItem("currentUser");
}

// =====================
// FILTER
// =====================
function isBadName(name) {
    return badWords.some(w => name.toLowerCase().includes(w));
}

// =====================
// REGISTER
// =====================
function register() {
    let u = document.getElementById("user").value.trim();
    let p = document.getElementById("pass").value;

    if (!u || !p) return msg("Fill everything!");
    if (isBadName(u)) return msg("Bad username not allowed!");

    let users = getUsers();

    if (users[u]) return msg("User already exists!");

    users[u] = {
        password: p,
        score: 0
    };

    saveUsers(users);
    msg("Account created! Now login.");
}

// =====================
// LOGIN
// =====================
function login() {
    let u = document.getElementById("user").value.trim();
    let p = document.getElementById("pass").value;

    let users = getUsers();

    if (!users[u] || users[u].password !== p) {
        return msg("Invalid login!");
    }

    setCurrentUser(u);

    document.getElementById("auth").style.display = "none";
    document.getElementById("game").style.display = "block";

    startGame();
}

// =====================
// LOGOUT
// =====================
function logout() {
    localStorage.removeItem("currentUser");
    location.reload();
}

// =====================
function msg(t) {
    document.getElementById("msg").textContent = t;
}