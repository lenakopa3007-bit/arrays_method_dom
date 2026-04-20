'use strict';

// ------------------------- Arrays method ---------------

// -------------- Mутабельні ---------------------------------
// push()      // додати в кінець
// pop()       // видалити з кінця
// shift()     // видалити з початку
// unshift()   // додати на початок
// splice()    // видалити/додати
// sort()      // сортує (⚠️ мутує!)
// reverse()   // перевертає

let users = [ 'Iruna', 'Kateruna', 'Alex'];

function compareNumeric(a, b) {
  if (a > b) return 1;
  if (a == b) return 0;
  if (a < b) return -1;
}
const prices = [10, 15, 17, 8, 23];
users.push('Olena');
console.log(prices.sort(compareNumeric));
console.log(users.sort());
// console.log(users);

// -------------- Імутабельні ---------------------------------

// map()
// filter()
// reduce()
// find()
// some()
// every()
// slice()
// concat()



const pricesDiscount = prices.map(price => price * 0.9);

console.log(pricesDiscount);
console.log(prices);


// 10 = 100% = 1
// 9 = 90% = 0.9