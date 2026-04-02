// ****1*****

// let name = "Іван";
// let city = "kyiv";
// city = name;
// console.log(city);


// ******2********

// let name = "Olga";
// console.log(`привіт ${1}`);
// console.log(`привіт ${"name"}`);
// console.log(`привіт ${name}`);


// ******3********

// let a = "5";
// let b = "13vcg";
// let c = "12.vdsv";
// console.log(typeof Number(a));
// console.log(typeof parseInt(b));
// console.log(typeof parseFloat(c));


// ******4********

// console.log((0.1 * 10 + 0.2 * 10) / 10);


// ****** 5 ********

// console.log(Math.max(20, 10, 50, 40));


//  ****** 6 ********

// console.log(Math.random() * (max - min) + min);
// console.log(Math.random() * (5 - 2) + 2);


// ******7********

// const message = "Welcome to Bahamas!";
// console.log(message.length);


// ******8********

// const message = "Welcome to Bahamas!";
// console.log(message.toUpperCase())



// ******9********

// let user = {};
// user.name = "Olga"
// user.age = 23;
// user.sity = "Kyiv";
// console.log(user);
// delete user.sity;
// user['Like flowers'] = true
// console.log(user);


// ******10*******
// let user = {};
// user.name = "Olga"
// user.age = 23;
// user.sity = "Kyiv";
// console.log(user);
// delete user.sity;
// user['Like flowers'] = true
// console.log(user);
// for (key in user) {
// console.log(key);
// console.log(user[key]);
// }

// <<<<<<<<<<<<<<<<<<<<<<<******Урок2*******>>>>>>>>>>>>>>>>>>>>>>>>>>>


// ******1*******

// let num = 0;
// if (num > 0) {
//   console.log(true);
// } else {
//   console.log(false);
// }


// let num = 1;
// if (num > 0) {
//   console.log(true);
// } else {
//   console.log(false);
// }


// let num = -3;
// if (num > 0) {
//   console.log(true);
// } else {
//   console.log(false);
// }



// ******2*******

// let leng = "test";
// if (leng === "test") {
//     console.log(true);
// } else {
//     console.log(false);
// }


// let leng = "test";
// if (leng === "qwerty") {
//     console.log(true);
// } else {
//     console.log(false);
// }

// let leng = "test";
// if (leng === "true") {
//     console.log(true);
// } else {
//     console.log(false);
// }


// ******3*******

// let num = 1;
// if (num > 10) {
//   num -= 5;
// } else {
//   num += 5;
// }
// console.log(num);


// let num = 10;
// if (num > 10) {
//   num -= 5;
// } else {
//   num += 5;
// }
// console.log(num);


// let num = 13;
// if (num > 10) {
//   num -= 5;
// } else {
//   num += 5;
// }
// console.log(num);



// ******4*******

// const monthNumber = Number(prompt("Введіть число від 1 до 12:"));
// let monthName;

// switch (monthNumber) {
//     case 1:
//         monthName = "Січень";
//      break;
//     case 2
//         : monthName = "Лютий";
//     break;
//     case 3:
//         monthName = "Березень";
//     break;
//     case 4:
//         monthName = "Квітень";
//     break;
//     case 5:
//         monthName = "Травень";
//     break;
//     case 6:
//         monthName = "Червень";
//     break;
//     case 7:
//         monthName = "Липень";
//     break;
//   case 8:
//      monthName = "Серпень";
//    break;
//   case 9:
//      monthName = "Вересень";
//    break;
//   case 10:
//      monthName = "Жовтень";
//    break;
//   case 11:
//      monthName = "Листопад";
//    break;
//   case 12:
//      monthName = "Грудень";
//    break;
//   default: monthName = "За таким числом місяця немає!";
// }

// console.log(monthName);
// alert(monthName);



// ******5*******

// const input = prompt("Ведіть будь-ласко тризначне число");
// const number = Number(input);
// if (number >= 100 &&  number<= 999) {
//     const digits = input.split('').map(Number);
//     const sum = digits.reduce((acc, digit) => acc + digit, 0);
//     alert("Сума цифр: " + sum);
//     console.log(sum);
// } else {
//     alert("Будь-ласка,введітьсаме тризначне число.");
// }