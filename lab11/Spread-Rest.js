/*Spread*/
const fruits = ["apple", "banana"];
const moreFruits = ["mango", "orange"];

const all = [...fruits, ...moreFruits]; 

console.log(all);

/* Rest */
function sum(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(1, 2, 3, 4)); 

