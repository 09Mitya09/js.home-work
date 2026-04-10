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

// <<<<<<<<Урок 3>>>>>>>>>>

// <<<<<<< 1 >>>>>>>>
// const fruts = [
//   { id: 0, name: "Apple" },
//   { id: 1, name: "Tomat" },
//   { id: 2, name: "Cherry" },
//   { id: 3, name: "Orange" },
// ];
// const names = fruts.map(fruit => fruit.name);
// console.log(names);

// <<<<<<< 2 >>>>>>>
// for (let i = 2; i <= 10; i += 2) {
//   console.log(i);
// }

// <<<<<< 3 >>>>>>
// let i = 0;
// while (i < 5) {
//   console.log(`цифра ${i}!`);
//   i++;
// }

// <<<<<<< 4 >>>>>>>>

// let num;

// do {
//   num = prompt("Введіть число більше за 100", 0);
// } while (num !== null && num !== "" && num <= 100);

// console.log("Ваше число:", num);

// <<<<<<< 5 >>>>>>>>

// const girls = [
//   { name: "Оля", age: 23 },
//   { name: "Аня", age: 29 },
//   { name: "Юля", age: 10 },
//   { name: "Катя", age: 20 },
// ];
// const averageAge =
//   girls.reduce((sum, girl) => sum + girl.age, 0) / girls.length;
// console.log(averageAge); // 20.5

// <<<<<<<< Урок 4 >>>>>>>>>>
// <<<<<<< 1 >>>>>>>>

// const studentInfoPrinter = {
//   showStats: function(university = "Університет") {
//     console.log(`Студент: ${this.name},
//        Спеціальність: ${this.major},
//        Сер. бал: ${this.avgGrade},
//         Пропуски: ${this.missedClasses}.
//          Навчається в: ${university}`);
//   }
// };
// const student1 = { name: "Олексій",
//    major: "Лікарь великої рогатої худоби", avgGrade: 77,
//   missedClasses: 2
// };
// const student2 = { name: "Марія",
//    major: "Дизайн",
//     avgGrade: 35,
//     missedClasses: 0
//   };
// const student3 = { name: "Іван",
//    major: "Іженер",
//     avgGrade: 98,
//      missedClasses: 10
//     };
// console.log("--- Call ---");
// studentInfoPrinter.showStats.call(student1, "ХДЗВА");
// console.log("--- Apply ---");
// studentInfoPrinter.showStats.apply(student2, ["ХНАУ"]);
// console.log("--- Bind ---");
// const printStudent3 = studentInfoPrinter.showStats.bind(student3, "ХАИ");
// printStudent3();

// <<<<<<< 2 >>>>>>>>

// const info = {
//   showDescription: function () {
//     alert(this.desc);
//   },
// };
// const htmlData = {
//   desc: "HTML — це мова розмітки для створення структури вебсторінок.",
// };
// const cssData = {
//   desc: "CSS — це мова стилів, яка відповідає за зовнішній вигляд сторінки.",
// };
// document.getElementById("htmlBtn").onclick =
//   info.showDescription.bind(htmlData);
// document.getElementById("cssBtn").onclick = info.showDescription.bind(cssData);

// <<<<<<< 3 >>>>>>>>

// function shop(name, pricePerKg, count) {
//   const total = pricePerKg * count;
//   return `Товар: ${name}, 
//   Вартість: ${total.toFixed(2)} грн`; - 2 це перетворює на не просту цифру а й добовляє копійки після гривні
// }
// console.log(shop("Йогурт", 9, 11.5)); -Рзписав кол.шт , ціна за одиницю.
// console.log(shop("Лимонад", 5, 18.3)); -Рзписав кол.шт , ціна за одиницю.
// console.log(shop("Шоколадка", 15, 21.4)); -Рзписав кол.шт , ціна за одиницю.


// <<<<<<<< Урок 5 >>>>>>>>>>

// class Abonent {
//   constructor(name, phone) {
//     this.name = name;
//     this.phone = phone;
//   }
//   set updateInfo(newData) {
//     this.name = newData.newName;
//     this.phone = newData.newPhone;
//   }
//   get info() {
//     return `Абонент: ${this.name}, Номер: ${this.phone}`;
//   }
// }
// const user1 = new Abonent("Динис", "+380676759234");
// const user2 = new Abonent("Міра", "+380507778901");
// const user3 = new Abonent("Дмитро", "+380939855730");

// console.log(user1.info);
// console.log(user2.info);
// console.log(user3.info);

// const phoneBook = [user1, user2, user3];

// console.log("--- Телефонна книга ---");
// phoneBook.forEach(user => console.log(user.info));

// user1.updateInfo = { newName: "Олексій", newPhone: "+380673279023" };
// console.log("Оновлений клієнт 1:", user1.info);
