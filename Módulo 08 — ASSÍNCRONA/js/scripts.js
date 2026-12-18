/*
O que é programação assíncrona?
- A programação assíncrona precisa ser utilizada quando as respostas não são obtidas de forma imediata no programa;
- Chamadas a uma API são assíncronas, pois não sabemos quanto tempo a resposta pode demorar;
- Na programação assíncrona, operações podem aguardar uma resposta sem bloquear a execução do restante do programa.
*/

// 1 - setTimeout
// Estabelecemos uma ação para ser executada após um determinado tempo.
console.log("Ainda não executou");

setTimeout(function() {
    console.log("Requisição assíncrona");
}, 2000);

console.log("Ainda não executou 2");


// 2 - setInterval
// A função setInterval é semelhante a setTimeout: ela é executada após um determinado tempo.
// Porém, ela continua sendo executada repetidamente, de acordo com o intervalo definido.
console.log("Ainda não começou");

setInterval(function() {
    console.log("Intervalo assíncrono");
}, 3000);

console.log("Ainda não começou 2");


// 3 - Promises
// É literalmente uma promessa de um valor que pode chegar em um ponto futuro.
const promessa = Promise.resolve(5 + 5);

console.log("Algum código");

promessa
    .then((value) => {
        console.log(`A soma é ${value}`);
        return value;
    })
    .then((value) => value - 1)
    .then((value) => console.log(`Agora é ${value}`));

console.log("Outro código");


// 4 - Falha nas Promises
// Uma Promise pode conter um erro ou, dependendo de como o código é executado, podemos receber um erro.
Promise.resolve(4 * "asd")
    .then((n) => {
        if (Number.isNaN(n)) {
            throw new Error("Valores inválidos");
        }
    })
    .catch((err) => console.log(`Um erro ocorreu: ${err}`));


// 5 - Rejeitando Promises
// A rejeição ocorre quando uma Promise é rejeitada.
// Podemos utilizar o método reject para isso.
function checkNumber(n) {
    return new Promise((resolve, reject) => {
        if (n > 10) {
            resolve("O número é maior que 10");
        } else {
            reject(new Error("Número muito baixo"));
        }
    });
}

const a = checkNumber(20);
const b = checkNumber(10);

a.then((v) => console.log(`O resultado é ${v}`)).catch((err) =>
    console.log(`Um erro ocorreu: ${err}`)
);

b.then((v) => console.log(`O resultado é ${v}`)).catch((err) =>
    console.log(`Um erro ocorreu: ${err}`)
);


// 6 - Resolvendo várias Promises
// Usando o método all.
const p1 = new Promise((resolve, reject) => {
    setTimeout(function() {
        resolve(10);
    }, 1000);
});

const p2 = Promise.resolve(10 + 10);

const p3 = new Promise((resolve, reject) => {
    if (30 > 10) {
        resolve(30);
    } else {
        reject("Erro!");
    }
});

Promise.all([p1, p2, p3]).then((values) => console.log(values));


// 7 - Async Functions
// As Async Functions são funções que retornam Promises.
async function somarComDelay(a, b) {
    return a + b;
}

somarComDelay(2, 4).then((value) => {
    console.log(`O valor da soma é: ${value}`);
});

console.log("teste async");


// 8 - Async/Await
// A instrução await serve para aguardar o resultado de uma Promise.
function resolveComDelay() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("resolveu a Promise");
        }, 2000);
    });
}

async function chamadaAsync() {
    console.log("Chamando a Promise e esperando o resultado");
    const result = await resolveComDelay();
    console.log(`O resultado chegou: ${result}`);
}

chamadaAsync();


// 9 - Generators
// Generators permitem pausar e retomar a execução de uma função.
function* generator() {
    yield 1;
    yield 2;
    yield 3;
}

const gen = generator();

console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);
