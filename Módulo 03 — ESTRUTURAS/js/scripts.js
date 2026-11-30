// 1 - Variáveis

let nome = "Guilherme";
console.log(nome);

nome = "Guilherme Leal";
console.log(nome);

const idade = 23;
console.log(idade);

console.log(typeof nome);
console.log(typeof idade);


// 2 - Mais sobre variáveis

// Exemplos de identificadores inválidos:
// let 2 teste = "inválido";
// let @teste = "inválido";

let a = 10,
    b = 20,
    c = 30;

console.log(a, b, c);

const nomecompleto = "Guilherme Leal";
const nomeCompleto = "João Pedro Putz";

console.log(nomecompleto);
console.log(nomeCompleto);

let _teste = "ok";
let $teste = "ok";

console.log(_teste, $teste);


// 3 - Prompt

const age = prompt("Digite sua idade: ");

console.log(`Você tem ${age} anos.`);


// 4 - Alert

alert("Testando");

const numero = 7;

alert(`O número é ${numero}`);


// 5 - Math

console.log(Math.max(5, 2, 1, 10));

console.log(Math.floor(5.14)); // Arredondamento para BAIXO

console.log(Math.ceil(5.14)); // Arredondamento para CIMA


// 6 - Console

console.log("Teste!"); // Usado para mostrar algum conteúdo

console.error("ERRO!"); // Usado para mostrar um erro

console.warn("AVISO!"); // Usado para mostrar um aviso


// 7 - if

const m = 10;

if (m > 5) {
    console.log("M maior que 5");
}

const user = "Guilherme";

if (user === "Guilherme") {
    console.log("Olá Guilherme!!");
}


// 8 - else

const loggedIn = false;

// Também é possível verificar diretamente o valor booleano:
// if (loggedIn === true) {}

if (loggedIn) {
    console.log("Está autenticado!");
} else {
    console.log("Não está autenticado!");
}

const q = 10;
const w = 15;

if (q > 5 && w > 20) {
    console.log("Números mais altos");
} else {
    console.log("Os números não são mais altos");
}


// 9 - else if

if (1 > 2) {
    console.log("Teste");
} else if (2 > 3) {
    console.log("Teste 2");
} else if (5 > 1) {
    console.log("Agora sim!");
}

const userName = "Gui";
const userAge = 23;

if (userName === "José") {
    console.log("Bem-vindo José!");
} else if (userName === "Gui" && userAge === 23) {
    console.log("Olá Gui, você tem 23 anos!");
} else {
    console.log("Nenhuma condição aceita!");
}


// 10 - While

let p = 0;

while (p < 5) {
    console.log(`Repetindo ${p}`);
    p = p + 1;
}

// LOOP INFINITO - CUIDADO!
// Não execute este exemplo sem alterar a condição ou atualizar o contador.

// let contadorInfinito = 10;

// while (contadorInfinito > 5) {
//     console.log(`Imprimindo ${contadorInfinito}`);
// }


// 11 - Do while

let o = 10;

do {
    console.log(`Valor de o: ${o}`);
    o--;
} while (o > 1);


// 12 - For

for (let t = 0; t < 10; t++) {
    console.log("Repetindo algo...");
}


// 13 - Identação

for (let u = 0; u < 10; u++) {
    if (u * 2 > 10) {
        console.log(`Maior que 10! ${u}`);
    } else {
        if (u / 2 === 0) {
            console.log("Deu 0");
        }
    }
}


// 14 - Break

for (let g = 20; g > 10; g--) {
    console.log(`O valor de g é: ${g}`);

    if (g === 12) {
        console.log("O g é 12!");
        break;
    }
}


// 15 - Continue

for (let s = 0; s < 10; s++) {
    // Operador resto = %

    if (s % 2 === 0) {
        console.log("Número par!");
        continue;
    }

    console.log(s);
}

// 16 - Switch

const job = "Dev";

switch (job) {
    case "Advogado":
        console.log("Você é um Advogado");
        break;

    case "Dev":
        console.log("Você é um Dev");
        break;

    case "Engenheiro":
        console.log("Você é um Engenheiro");
        break;

    default:
        console.log("Profissão não encontrada");
}


// Switch sem break (exemplo didático)

const l = 100;

switch (l) {
    case 200:
        console.log("L é 200!");

    case 100:
        console.log("L é 100!");

    case 10:
        console.log("L é 10!");

    default:
        console.log("L não foi encontrado!");
}
