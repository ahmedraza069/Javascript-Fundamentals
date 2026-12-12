// console.log("Hello world");


// // variable declearation
// let age = 25;
// console.log("My age",age);


// // Declare different assign
// let score;
// score = 10;
// score = 20;

// console.log(score);

// const name = "Rakibul"


// let city = "Dhaka";
// city = "Shylet"

// console.log(city)


// Again start
// Define Variable
const firstName = "Rakibul";
const city = "Dhaka";
const job = 'Developer';
const age = 25;
let score = 0;
let level = 1;


console.log(firstName);
console.log(firstName, city)
console.log("Job :", job)
console.log("Age :", age)
console.log("Score", score)



// ---------- মান বদলানো (শুধু let-এ চলে) ----------

score = 10;
console.log("Score", score);
score = score + 5;
console.log("Score", score);
score += 5;
console.log("Score", score);
score -= 2;
console.log("Score :", score);
score *= 2;
console.log('Score :', score);

score /= 3;
console.log("Score :", score);

score++;
console.log("Score :", score);

score--;
console.log("Score :", score);


level = level + 1;
console.log("Level :", level);

level += 5;
console.log("Level : ", level);




// ---------- দুটো মান অদলবদল ----------

let a = 5;
let b = 10;

let temp = a;

console.log("Temp", a);

a = b;
b = temp;


console.log(a, b);



let c = "Raza";
let d = "Rakib"

let changeValueC = c;

c = d;
d = changeValueC;
console.log(c, d);


let f = "Islam"
let g = "Rezaul"

let storeName = f;

f = g;

g = storeName;

console.log(f, g);



let orderNumber = 11;
let anotherOrderNumber = 10;


let storeNumber = orderNumber;

orderNumber = anotherOrderNumber;

anotherOrderNumber = storeNumber;

console.log(orderNumber, anotherOrderNumber);



let userFirstName = "Hasan";
let userlastName = "Shimul";


let storeUserName = userFirstName;

userFirstName = userlastName;

userlastName = storeUserName;


console.log("Here is the full name :", userFirstName, userlastName);


// ---------- মান ছাড়া declare ----------

let x;
console.log(x);
x = 100;
console.log(x);


let findUser;
console.log(findUser);
findUser = "Md. Rakibul Hasan Raza"
console.log("Here is the user full name", findUser);


// ---------- একসাথে একাধিক ----------


let p = 1, q = 2, r = 3;

console.log(p, q, r);




// ---------- নামের নিয়ম: এগুলো ঠিক ----------


const _data = 1;
const $price = 10;
const userName = "A"
const user2 = "B";
console.log(_data, $price, userName, user2);


// ---------- error দেখার পরীক্ষা (একটা করে // তুলে চালাও, দেখে আবার // দাও) ----------
// const total = 50;
// total = 60;                 // TypeError: Assignment to constant variable.
// let level = 5;              // SyntaxError: Identifier 'level' has already been declared
// const 1abc = 1;             // SyntaxError: নাম সংখ্যা দিয়ে শুরু হতে পারে না
// const my name = 1;          // SyntaxError: নামে space চলে না
// const class = 1;            // SyntaxError: class একটা সংরক্ষিত শব্দ (keyword)




















