let money = 100;
let production = 0;
let environment = 100;
let techLevel = 1;

const moneyEl = document.getElementById('money');
const prodEl = document.getElementById('production');
const envEl = document.getElementById('environment');
const msgEl = document.getElementById('message');

function updateUI() {
    moneyEl.innerText = Math.floor(money);
    prodEl.innerText = production;
    envEl.innerText = Math.floor(environment);

    if (environment <= 0) {
        endGame("Fim de jogo: O ecossistema colapsou!");
    } else if (production >= 100 && environment > 70) {
        endGame("Vitória! Você criou uma fazenda 100% sustentável!");
    }
}

function harvest() {
    if (environment > 0) {
        money += 10 * techLevel;
        production += 2;
        // Colher sem tecnologia degrada o ambiente mais rápido
        environment -= (5 / techLevel); 
        updateUI();
    }
}

function buyTech(type) {
    if (type === 'bio' && money >= 50) {
        money -= 50;
        techLevel += 0.5;
        environment += 10;
        showTempMsg("Biofertilizante aplicado! Solo recuperado.");
    } else if (type === 'solar' && money >= 150) {
        money -= 150;
        techLevel += 1;
        environment += 15;
        showTempMsg("Energia Limpa instalada!");
    } else if (type === 'drone' && money >= 300) {
        money -= 300;
        techLevel += 2;
        environment += 20;
        showTempMsg("Drones ativos: Desperdício zero!");
    } else {
        showTempMsg("Dinheiro insuficiente!");
    }
    updateUI();
}

function showTempMsg(text) {
    msgEl.innerText = text;
    setTimeout(() => msgEl.innerText = "", 2000);
}

function endGame(text) {
    alert(text);
    location.reload();
}

// Loop de regeneração natural (lento)
setInterval(() => {
    if (environment < 100) {
        environment += 0.1;
        updateUI();
    }
}, 1000);