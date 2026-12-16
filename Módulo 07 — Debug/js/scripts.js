/*
O que é bug e debug

- BUG: um problema que ocorre no código, muitas vezes por erro do programador, e impede o funcionamento do software;
- DEBUG: método de encontrar e resolver o bug. Em JavaScript, temos diversas estratégias para isso;
- Validação: técnicas utilizadas para ter o mínimo possível de bugs no software.
*/

// 1 - strict
"use strict";

//opa = "teste";

const opa = "teste";

//const underfined = 10;

//delete [].length;


// 2 - console.log
let a = 1;
let b = 2;

if (a == 1) {
    a = b + 2;
}

console.log(a);

for (let i = 0; i < b; i++) {
    a = a + 2;
    console.log(a);
}

if (a > 5) {
    a = 25;
}

console.log(a);


// 3 - debugger
let c = 1;
let d = 2;

if (c == 1) {
    c = d + 2;
}

debugger;

for (let i = 0; i < d; i++) {
    c = c + 2;
}

console.log("Executou o loop");

debugger;

if (c > 5) {
    c = 25;
}


// 4 - tratamento de dados
function checkNumber(n) {
    const result = Number(n);

    if (Number.isNaN(result)) {
        console.log("Valor incorreto!");
        return;
    }

    console.log("Valor correto!");
    return result;
}

checkNumber(5);
checkNumber("10");
checkNumber({});
checkNumber("teste");


// 5 - Exceptions
// Este recurso faz o programa ser abortado, ou seja, ele não continua sua execução.
let x = 10;

if (x != 11) {
    //throw new Error("O valor x não pode ser diferente de 11!");
}


// 6 - try catch
// Onde tentamos executar algo em try e, se um erro ocorrer, ele cai no bloco do catch.
try {
    const soma = x + y;

} catch (error) {
    console.log(`Erro no programa: ${error}`);
}


// 7 - finally
// O finally é uma instrução que vem depois do bloco try...catch.
// Ela é executada independentemente de haver algum erro ou não em try.

try {
    const value = checkNumber("asd");

    if (!value) {
        throw new Error("Valores inválidos");
    }

} catch (error) {
    console.log(`Opa, aconteceu um problema: ${error}`);

} finally {
    console.log("O código foi executado!");
}


// 8 - assertions
// Assertions são quando os tratamentos de valores passados pelo usuário geram um erro.
function checkArray(arr) {
    if (arr.length === 0) {
        throw new Error("O array precisa ter elementos");

    } else {
        console.log("O array possui elementos.");
    }
}

//checkArray([]);

checkArray([1, 2, 3]);
