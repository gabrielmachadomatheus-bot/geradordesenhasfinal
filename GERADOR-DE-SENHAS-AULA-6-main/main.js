const numeroSenha = document.querySelector('.parametro-senha__texto');
const campoSenha = document.querySelector('#campo-senha');
const botoes = document.querySelectorAll('.parametro-senha__botao');
const checkboxes = document.querySelectorAll('.checkbox');
const forcaBarra = document.querySelector('.forca');

let tamanhoSenha = 12;
numeroSenha.textContent = tamanhoSenha;

// ----------------------------
// Conjuntos de caracteres
// ----------------------------
const minusculas = "abcdefghijklmnopqrstuvwxyz";
const maiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numeros = "0123456789";
const simbolos = "!@#$%&*()_+=-[]{}<>?/";

// ----------------------------
// Eventos botões tamanho
// ----------------------------
botoes[0].onclick = diminuiTamanho;
botoes[1].onclick = aumentaTamanho;

function diminuiTamanho() {
if (tamanhoSenha > 4) {
tamanhoSenha--;
atualizarSenha();
}
}

function aumentaTamanho() {
if (tamanhoSenha < 30) {
tamanhoSenha++;
atualizarSenha();
}
}

// ----------------------------
// Gera senha
// ----------------------------
function gerarSenha() {
let pool = "";

if (checkboxes[0].checked) pool += maiusculas;
if (checkboxes[1].checked) pool += minusculas;
if (checkboxes[2].checked) pool += numeros;
if (checkboxes[3].checked) pool += simbolos;

if (pool === "") {
return "Selecione opções";
}

let senha = "";

for (let i = 0; i < tamanhoSenha; i++) {
const randomIndex = Math.floor(Math.random() * pool.length);
senha += pool[randomIndex];
}

return senha;
}

// ----------------------------
// Atualiza senha na tela
// ----------------------------
function atualizarSenha() {
numeroSenha.textContent = tamanhoSenha;
const senha = gerarSenha();
campoSenha.value = senha;
calcularForca();
}

// ----------------------------
// Força da senha
// ----------------------------
function calcularForca() {
let tipos = 0;

checkboxes.forEach(cb => {
if (cb.checked) tipos++;
});

// lógica simples de força
if (tamanhoSenha < 8 || tipos <= 1) {
forcaBarra.className = "forca fraca";
}
else if (tamanhoSenha < 16 || tipos === 2) {
forcaBarra.className = "forca media";
}
else {
forcaBarra.className = "forca forte";
}
}

// ----------------------------
// Atualiza quando marca checkbox
// ----------------------------
checkboxes.forEach(cb => {
cb.addEventListener('change', atualizarSenha);
});

// ----------------------------
// Primeira execução
// ----------------------------
atualizarSenha();
