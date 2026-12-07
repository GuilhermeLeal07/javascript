// 1 - Arrays

const lista = [1, 2, 3, 4, 5];

console.log(lista);
console.log(typeof lista);

const itens = ["Guilherme", true, 7, 3.14, []];

console.log(itens);


// 2 - Mais sobre arrays

const arr = ["a", "b", "c", "d", "e"];

console.log(arr[0]);
console.log(arr[2]);
console.log(arr[10]);


// 3 - Propriedades

const numbers = [5, 3, 4];

console.log(numbers.length);
console.log(numbers["length"]);

const myName = "Guilherme";

console.log(myName.length);


// 4 - Métodos

const otherNumbers = [1, 2, 3];
const allNumbers = numbers.concat(otherNumbers);

console.log(allNumbers);

const text = "algum texto";

console.log(text.toUpperCase());

console.log(typeof text.toLocaleUpperCase);

console.log(text.indexOf("g"));


// 5 - Objetos

const person = {
    name: "Gui",
    age: 24,
    job: "Dev"
};

console.log(person);

console.log(person.name);

console.log(person.name.length);

console.log(typeof person);


// 6 - Criando e deletando propriedades

const car = {
    engine: 2.0,
    brand: "VW",
    model: "Tiguan",
    km: 20000
};

console.log(car);

car.doors = 4;

console.log(car);

delete car.km;

console.log(car);


// 7 - Mais sobre objetos

const obj = {
    a: "teste",
    b: true
};

console.log(obj instanceof Object);

const obj2 = {
    c: []
};

Object.assign(obj2, obj);

console.log(obj2);


// 8 - Conhecendo melhor os objetos

console.log(Object.keys(obj));
console.log(Object.keys(obj2));
console.log(Object.keys(car));

console.log(Object.entries(car));


// 9 - Mutação

const a = {
    name: "Guilherme"
};

const b = a;

console.log(a);
console.log(b);

console.log(a === b);

a.age = 24;

console.log(a);
console.log(b);

delete b.age;

console.log(a);
console.log(b);


// 10 - Loop em array

const users = ["Guilherme", "Pedro", "Nathan", "Vicente"];

for (let i = 0; i < users.length; i++) {
    console.log(`Listando o usuário ${users[i]}`);
}


// 11 - Push e pop

// push = adiciona um item ao final do array
// pop = remove um elemento do final do array

const array = ["a", "b", "c"];

array.push("d");

console.log(array);
console.log(array.length);

array.pop();

console.log(array);

const itemRemovido = array.pop();

console.log(itemRemovido);

console.log(array);

array.push("z", "x", "y");

console.log(array);


// 12 - Shift e unshift

// shift = remove o primeiro elemento do array
// unshift = adiciona itens ao início do array

const letters = ["a", "b", "c"];
const letter = letters.shift();

console.log(letter);

console.log(letters);

letters.unshift("p", "q", "r");

letters.unshift("z");

console.log(letters);


// 13 - IndexOf e lastIndexOf

// indexOf = encontra o índice de um elemento
// lastIndexOf = encontra o índice da última ocorrência

const myElements = ["Morango", "Maçã", "Abacate", "Pêra", "Abacate"];

console.log(myElements.indexOf("Maçã"));
console.log(myElements.indexOf("Abacate"));

console.log(myElements[2]);
console.log(myElements[myElements.indexOf("Abacate")]);

console.log(myElements.lastIndexOf("Abacate"));

console.log(myElements.indexOf("Mamão"));

console.log(myElements.lastIndexOf("Mamão"));


// 14 - Slice

// slice = extrai uma parte de um array sem modificar o original

const testeSlice = ["a", "b", "c", "d", "e", "f"];

const subArray = testeSlice.slice(2, 4);

console.log(subArray);

console.log(testeSlice);

const subArray2 = testeSlice.slice(2, 4 + 1);

console.log(subArray2);

const subArray3 = testeSlice.slice(10, 20);

console.log(subArray3);

const subArray4 = testeSlice.slice(2);

console.log(subArray4);


// 15 - ForEach

// forEach = método utilizado para percorrer os elementos de um array

const nums = [1, 2, 3, 4, 5];

nums.forEach((numero) => {
    console.log(`O número é ${numero}`);
});

const posts = [
    { title: "Primeiro post", category: "PHP" },
    { title: "Segundo post", category: "JavaScript" },
    { title: "Terceiro post", category: "Python" }
];

posts.forEach((post) => {
    console.log(`Exibindo post: ${post.title}, da categoria: ${post.category}`);
});


// 16 - Includes

// Verifica se o array contém determinado elemento

const brands = ["BMW", "VW", "Fiat"];

console.log(brands.includes("Fiat"));

console.log(brands.includes("Kia"));

if (brands.includes("BMW")) {
    console.log("Há carros da marca BMW!");
}


// 17 - Reverse

// reverse = inverte os elementos de um array
// CUIDADO! Este método modifica o array original

const reverseTest = [1, 2, 3, 4, 5];

reverseTest.reverse();

console.log(reverseTest);


// MÉTODOS DE STRING


// 18 - Trim

// Remove os espaços em branco do início e do final da string

const trimTeste = " testando \n ";

console.log(trimTeste);
console.log(trimTeste.trim());

console.log(trimTeste.length);
console.log(trimTeste.trim().length);


// 19 - PadStart e padEnd

// padStart = adiciona texto no início da string
// padEnd = adiciona texto no final da string

const testePadStart = "1";

const newNumber = testePadStart.padStart(4, "0");

console.log(testePadStart);
console.log(newNumber);

const testePadEnd = newNumber.padEnd(10, "0");

console.log(testePadEnd);


// 20 - Split

// Divide uma string em um array

const frase = "O rato roeu a roupa do rei de Roma";

const arrayDaFrase = frase.split(" ");

console.log(arrayDaFrase);


// 21 - Join

// Une os elementos de um array em uma string

const fraseDenovo = arrayDaFrase.join(" ");

console.log(fraseDenovo);

const itensParaComprar = ["Mouse", "Teclado", "Monitor"];

const fraseDeCompra = `Precisamos comprar: ${itensParaComprar.join(", ")}.`;

console.log(fraseDeCompra);


// 22 - Repeat

// Repete uma string de acordo com a quantidade informada

const palavra = "|Testando|";

console.log(palavra.repeat(5));


// 23 - Rest operator

// É caracterizado pelo símbolo ...

const somaInfinita = (...args) => {
    let total = 0;

    for (let i = 0; i < args.length; i++) {
        total += args[i];
    }

    return total;
};

console.log(somaInfinita(1, 2, 3));

console.log(somaInfinita(1, 20, 34, 3424, 14325455, 12, 789, 7));


// 24 - For...of

// Estrutura de repetição utilizada para percorrer elementos iteráveis

const somaInfinita2 = (...args) => {
    let total = 0;

    for (const num of args) {
        total += num;
    }

    return total;
};

console.log(somaInfinita2(1, 3, 5, 7));

console.log(somaInfinita2(2, 345, 98, 76, 9236, 501));


// 25 - Destructuring em objetos

// Destructuring permite extrair propriedades de um objeto

const userDetails = {
    firstName: "Guilherme",
    lastName: "Silva",
    job: "Programador"
};

const { firstName, lastName, job } = userDetails;

console.log(firstName, lastName, job);


// Renomeando variáveis

const { firstName: primeiroNome } = userDetails;

console.log(primeiroNome);


// 26 - Destructuring em arrays

const myList = ["Avião", "Submarino", "Carro", "Trator"];

const [veiculoA, veiculoB, veiculoC] = myList;

console.log(veiculoA, veiculoB, veiculoC);

console.log(myList);


// 27 - JSON

// JSON: JavaScript Object Notation.
// É um formato de texto utilizado para representar dados.
// Também é utilizado na comunicação entre APIs e aplicações.

const myJSon = '{"name": "Ordep", "age": 24, "skills": ["Python", "JavaScript", "PHP"]}';

console.log(myJSon);

console.log(typeof myJSon);


// 28 - JSON para objeto e objeto para JSON

// JSON.parse() = converte JSON em objeto JavaScript
// JSON.stringify() = converte um objeto JavaScript em JSON

const myObject = JSON.parse(myJSon);

console.log(myObject);
console.log(myObject.name);
console.log(typeof myObject);


// JSON inválido

const badJson = '{"name": João, "age": 28}';

// Este JSON é inválido e não deve ser convertido.
// const myBadObject = JSON.parse(badJson);

myObject.isOpenToWork = true;

console.log(myObject);

const myNewJson = JSON.stringify(myObject);

console.log(myNewJson);

console.log(typeof myNewJson);
