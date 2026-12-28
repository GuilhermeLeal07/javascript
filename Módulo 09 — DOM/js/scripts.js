// 1 - movendo-se pelo DOM
console.log(document.body);

console.log(document.body.childNodes[1]);

console.log(document.body.childNodes[1].childNodes);

console.log(document.body.childNodes[1].childNodes[1].textContent);


// 2 - getElementsByTagName
// Com o método getElementsByTagName selecionamos um conjunto de elementos por uma tag em comum.
const listItens = document.getElementsByTagName("li");

console.log(listItens);


// 3 - getElementById
// Com o método getElementById selecionamos um único elemento por meio de seu ID.
const title = document.getElementById("title");

console.log(title);


// 4 - getElementsByClassName
// Com o método getElementsByClassName selecionamos um conjunto de elementos por uma classe em comum.
const products = document.getElementsByClassName("product");

console.log(products);


// 5 - querySelectorAll e querySelector
// Com o método querySelectorAll selecionamos um conjunto de elementos por meio de seletores CSS.
const productsQuery = document.querySelectorAll(".product");

console.log(productsQuery);

const mainContainer = document.querySelector("#main-container");

console.log(mainContainer);


// 6 - insertBefore
// O método insertBefore insere um elemento antes de outro elemento.
const p = document.createElement("p");

const header = title.parentElement;

header.insertBefore(p, title);


// 7 - appendChild
// Com o método appendChild é possível adicionar um elemento dentro de outro.
const navLinks = document.querySelector("nav ul");

const li = document.createElement("li");

navLinks.appendChild(li);


// 8 - replaceChild
// O método replaceChild é utilizado para substituir um elemento por outro.
const h2 = document.createElement("h2");

h2.textContent = "Meu novo título!";

header.replaceChild(h2, title);


// 9 - createTextNode
// O método createTextNode cria um nó de texto.
const myText = document.createTextNode("Agora vamos colocar mais um título");

console.log(myText);

const h3 = document.createElement("h3");

h3.appendChild(myText);

console.log(h3);

mainContainer.appendChild(h3);


// 10 - Trabalhando com atributos
const firstLink = navLinks.querySelector("a");

console.log(firstLink);

firstLink.setAttribute("href", "https://www.google.com");

console.log(firstLink.getAttribute("href"));

firstLink.setAttribute("target", "_blank");
firstLink.setAttribute("rel", "noopener noreferrer");


// 11 - altura e largura
const footer = document.querySelector("footer");

console.log(footer.offsetWidth);
console.log(footer.offsetHeight);

console.log(footer.clientWidth);
console.log(footer.clientHeight);


// 12 - getBoundingClientRect
const product1 = products[0];

console.log(product1.getBoundingClientRect());


// 13 - CSS com JS
mainContainer.style.color = "red";
mainContainer.style.backgroundColor = "#333";
mainContainer.style.paddingBottom = "15px";


// 14 - alterando estilos de vários elementos
for (const li of listItens) {
    li.style.backgroundColor = "red";
}
