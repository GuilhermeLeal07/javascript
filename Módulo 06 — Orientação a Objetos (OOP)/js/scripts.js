// 1 - Métodos

const animal = {
    nome: "Bob",

    latir: function () {
        console.log("Au au");
    },
};

console.log(animal.nome);

animal.latir();


// 2 - Aprofundando em métodos

const pessoa = {
    nome: "Guilherme",

    getNome: function () {
        return this.nome;
    },

    setNome: function (novoNome) {
        this.nome = novoNome;
    },
};

console.log(pessoa.nome);

console.log(pessoa.getNome());

pessoa.setNome("Pedro");

console.log(pessoa.getNome());


// 3 - Prototype

// É uma estrutura pela qual objetos podem acessar
// propriedades e métodos de outros objetos.

const text = "asd";

console.log(Object.getPrototypeOf(text));

const bool = true;

console.log(Object.getPrototypeOf(bool));

const arr = [];

console.log(Object.getPrototypeOf(arr));


// 4 - Mais sobre Prototype

const myObject = {
    a: "b",
};

console.log(Object.getPrototypeOf(myObject));

console.log(Object.getPrototypeOf(myObject) === Object.prototype);

const mySecondObject = Object.create(myObject);

console.log(mySecondObject);

console.log(mySecondObject.a);

console.log(Object.getPrototypeOf(mySecondObject) === myObject);


// 5 - Objetos e herança com Object.create()

const cachorro = {
    raca: null,
    patas: 4,
};

const pastorAlemao = Object.create(cachorro);

pastorAlemao.raca = "Pastor Alemão";

console.log(pastorAlemao);

console.log(pastorAlemao.patas);

const bulldog = Object.create(cachorro);

bulldog.raca = "Bulldog";

console.log(bulldog);


// 6 - Função como classe: função construtora/fábrica

function criarCachorro(nome, raca) {
    const cachorro = Object.create({});

    cachorro.nome = nome;
    cachorro.raca = raca;

    return cachorro;
}

const bob = criarCachorro("Bob", "Vira-lata");

console.log(bob);

const mel = criarCachorro("Mel", "Cookie");

console.log(mel);


// 7 - Funções como classe

function Cachorro(nome, raca) {
    this.nome = nome;
    this.raca = raca;
}

const caramelo = new Cachorro("Ordep", "Caramelo");

console.log(caramelo);


// 8 - Métodos na função construtora

Cachorro.prototype.uivar = function () {
    console.log("Auuuuu!");
};

console.log(Cachorro.prototype);

caramelo.uivar();


// 9 - Classes ES6

class CachorroClasse {
    constructor(nome, raca) {
        this.nome = nome;
        this.raca = raca;
    }
}

const jeff = new CachorroClasse("Jeff", "Labrador");

console.log(jeff);

console.log(Object.getPrototypeOf(jeff));


// 10 - Mais sobre classes

class Caminhao {
    constructor(eixos, cor) {
        this.eixos = eixos;
        this.cor = cor;
    }

    descreverCaminhao() {
        console.log(`Este caminhão tem ${this.eixos} e é da cor ${this.cor}`);
    }
}

const scania = new Caminhao(6, "preto");

console.log(scania);

scania.descreverCaminhao();

// Propriedade adicionada diretamente à classe
Caminhao.motor = 4;

const c2 = new Caminhao(4, "Branca");

console.log(c2);

console.log(c2.motor);

// Propriedade adicionada ao prototype
Caminhao.prototype.motor = 4.0;

const c3 = new Caminhao(6, "Laranja");

console.log(c3.motor);


// 11 - Override

class Humano {
    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }
}

const matheus = new Humano("Matheus", 31);

console.log(matheus);

console.log(Humano.prototype.idade);

Humano.prototype.idade = "Não definida";

console.log(matheus.idade);

console.log(Humano.prototype.idade);


// 12 - Symbols em classes

// Symbol cria valores únicos que podem ser utilizados
// como chaves de propriedades.

class Aviao {
    constructor(marca, turbinas) {
        this.marca = marca;
        this.turbinas = turbinas;
    }
}

const asas = Symbol();

Aviao.prototype[asas] = 2;

const pilotos = Symbol();

Aviao.prototype[pilotos] = 3;

const boeing = new Aviao("Boeing", 10);

console.log(boeing);

console.log(boeing[asas]);

console.log(boeing[pilotos]);

console.log(`Todo avião tem ${boeing[asas]} asas e tem ${boeing[pilotos]} pilotos.`);


// 13 - Getters e Setters

// get é utilizado para acessar uma propriedade.
// set é utilizado para alterar uma propriedade.

class Post {
    constructor(titulo, descricao, tags) {
        this.titulo = titulo;
        this.descricao = descricao;
        this.tags = tags;
    }

    get exibirTitulo() {
        return `Você está lendo ${this.titulo}`;
    }

    set adicionarTags(tags) {
        const tagsArray = tags.split(", ");

        this.tags = tagsArray;
    }
}

const myPost = new Post(
    "Algum post",
    "É um post sobre programação",
    []
);

console.log(myPost);

console.log(myPost.exibirTitulo);

myPost.adicionarTags = "programação, javascript, js, git";

console.log(myPost);


// 14 - Herança

class Mamifero {
    constructor(patas) {
        this.patas = patas;
    }
}

class Lobo extends Mamifero {
    constructor(patas, nome) {
        super(patas);

        this.nome = nome;
    }
}

const mel = new Lobo(4, "Mel");

console.log(mel);


// 15 - instanceof

// Verifica se o prototype de uma classe ou função construtora
// está presente na cadeia de protótipos de um objeto.

console.log(mel instanceof Lobo);

console.log(mel instanceof Mamifero);

console.log(new Lobo(4, "Teste") instanceof Mamifero);

console.log(new Post("a", "b", []) instanceof Post);

console.log(new Post("a", "b", []) instanceof Lobo);
