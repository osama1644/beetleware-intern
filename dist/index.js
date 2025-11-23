// interface ===== > زي عقد بيحدد شكل object ,class
// وبيحدد الخصائص المطلوبه والانواع
let u1 = "Admin";
let u2 = { name: "Ossama" }; /// true => عادي مكتبش age
u2.name = "Ahmed"; /// false مينفعش اغير ال name
// ##########################################3
// ##########################################3
// ##########################################3
// generic ======> طريقه لجعل الانواع مرنه وقابله لاعاده الاستخدام (reusable)
function identity(value) {
    return value;
}
const num = identity(42); // T = number
const str = identity("Osama"); // T = string
console.log(num); // 42
console.log(str); // "Osama"
const update = {
    price: 500,
};
console.log(update);
const preview = {
    id: 1,
    name: "Laptop",
    // price: 1500,    // مش مسموح لأنه مش جزء من ProductPreview
};
console.log(preview);
// كل منتج ليه سعر
const productPrices = {
    Laptop: 1500,
    Phone: 800,
    Tablet: 1200,
};
console.log(productPrices);
// { Laptop: 1500, Phone: 800, Tablet: 1200 }
// ################################################################################
// ################################################################################
// ################################################################################
// ################################################################################
// examples ==========>
function addToArray(arr, item) {
    return [...arr, item];
}
addToArray([1, 2], 3);
addToArray(["a", "b"], "c");
// ==============================================================
function mergeObjects(obj1, obj2) {
    return { ...obj1, ...obj2 };
}
const objA = { id: 1 };
const objB = { name: "Osama" };
console.log(mergeObjects(objA, objB));
// { id: 1, name: "Osama" }
// ==========================================================
function createArray(length, value) {
    let result = [];
    result = Array(length).fill(value);
    return result;
}
let arrayStrings = createArray(10, "hello");
let arrayNumbers = createArray(15, 100);
console.log(arrayStrings);
console.log(arrayNumbers);
// ===================================================================
function reverseArray(arr) {
    return arr.slice().reverse();
}
let nums = reverseArray([1, 2, 3, 4]);
let words = reverseArray(["hello", "world"]);
console.log(nums); // [4, 3, 2, 1]
console.log(words); // ["world", "hello"]
// ==============================================================
function makePair(first, second) {
    return [first, second];
}
let pair1 = makePair(1, "one");
let pair2 = makePair(true, "yes");
console.log(pair1); // [1, "one"]
console.log(pair2); // [true, "yes"]
// ======================================
function safeMap(arr, fun) {
    return arr.map(fun);
}
let arr1 = [1, 2, 3, 4, 5];
const strings = safeMap(arr1, (n) => `the num is ${n}`);
console.log(strings);
function safeFilter(arr1, callback) {
    return arr1.filter(callback);
}
const results = safeFilter(["Ossama", "Ahmed", "Omar"], (ele) => ele.startsWith("O"));
console.log(results);
export {};
//# sourceMappingURL=index.js.map