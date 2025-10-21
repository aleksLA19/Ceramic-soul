import "purecss/build/grids-min.css";
import "purecss/build/grids-responsive-min.css";

import "../sass/style.scss";

let text = "hello";
const pi = 3.14;
const isOpen = false; // false or true
let a;

text = "This is text";

console. log(text);
console. log(a);

const person = {
    name: "Alecksandr",
    age: 19,
};

console. log(person.name);

const titles = [];

console. log(titles[0]);

function calc(a, b) {
    console. log(a + b);
}

calc(5, 5);
calc(10, 12);

if (isOpen) {
    console.log("Shop is open");
} else {
    console.log("Shop is closed");
}

const vase = document.querySelector(".git__vase");

vase.addEventListener("click", () => {
    console.log(vase);
});