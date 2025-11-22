"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// type interface ======> معناه ان تايب سكريت بتقدر تحدد نوع المتغير من غير ما نكتب النوع
let a = 15; // ====> كدا هي عرفت ان النوع دا number
// #################################################
// Union Types ===> عني المتغير ينفع ياخد أكتر من نوع
let value;
value = "Osama";
value = 100;
value = true; // غلط مينفعش
let user = {
    name: "Osama",
    salary: 5000,
};
let Role;
Role = "Admin";
// #####################################3
// Narrowing ==>هو إن TypeScript يحدد النوع الفعلي للمتغير بعد شرط زي typeof أو in أو instanceof، بحيث أقدر أتعامل معاه بأمان
// type of ===>
function print(v) {
    if (typeof v === "string") {
        // هنا TypeScript فهم إنه string
        console.log(v.toUpperCase());
    }
    else {
        // وهنا فهم إنه number
        console.log(v.toFixed(2));
    }
}
// instance of => تستخدم مع classes
class User {
}
class Admin {
}
function checkRole(role) {
    if (role instanceof Admin) {
        console.log("Admin role");
    }
    else {
        console.log("User role");
    }
}
function move(animal) {
    if ("swim" in animal) {
        return animal.swim();
    }
    else {
        return animal.fly();
    }
}
const bird = {
    fly() {
        return `this bird can fly`;
    },
};
console.log(move(bird));
// #################################################
// enums ===> طريقه بنعرف بيها مجموعه من المتغيرات تحت اسم واحد
var Levels;
(function (Levels) {
    Levels[Levels["easy"] = 15] = "easy";
    Levels[Levels["med"] = 10] = "med";
    Levels[Levels["hard"] = 5] = "hard";
})(Levels || (Levels = {}));
function getSeconds(lvl) {
    if (lvl === Levels.easy) {
        console.log(Levels.easy);
    }
    else {
        console.log("first");
    }
}
getSeconds(Levels.med);
// Examples =====>
function sum(a, b) {
    return a + b;
}
function greet(name) {
    return `Hello, ${name}!`;
}
function findMax(numbers) {
    if (numbers.length === 0)
        return null;
    return Math.max(...numbers);
}
//# sourceMappingURL=index.js.map