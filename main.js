// if statement => هي حاله شرطيه بستخدمها عشان انفذ كود معين لو شرط اتحقق وانفذ كود تاني في حاله عدم تنفيذ الشرط
// example
let a = 15;
let b = 20;
if (a > b) {
  console.log(
    `a which its value is ${a} is bigger than b which its value is ${b}`
  );
} else if (b > a) {
  console.log(
    `b which its value is ${b} is bigger than a which its value is ${a}`
  );
} else {
  console.log(`a and b are equal and have a value equal ${a}`);
}
// switch statement => هي حاله شرطيه بتقارن قيمه بمجموعه من الحالات وتنفذ الكود بناء علي اول تطابق
let theDay = 1;

switch (theDay) {
  case 1:
    theDay = "Saturday";
    break;
  case 2:
    theDay = "Sunday";
    break;
  case 3:
    theDay = "Monday";
    break;
  case 4:
    theDay = "Tuesday";
    break;
  case 5:
    theDay = "Wednesday";
    break;
  case 6:
    theDay = "Thursday";
    break;
  case 7:
    theDay = "Friday";
    break;
  default:
    theDay = " Friday";
    break;
}
console.log(theDay);
// ##############################################
// ##############################################
// ##############################################

// loops=> الحلقات هي اكواد بستخدمها عشان اكتب كود بيتكرر بشكل متكرر بدل ما اقعد اكتب الكود هو هو
// عندنا اكتر من نوع من الحلقات ..For loop ,, while ,, do while,,
// for loop => بستخدمها لما اكون عارف عدد التكرارات اللي هعملها زي مثلا طول مصفوفه ,وبتتكون من ثلاث اجزاء initialization,condition,update
const arr1 = ["Ossama", "Ahmed", "Sayed"];
for (let i = 0; i < arr1.length; i++) {
  console.log(arr1[i]);
}

// #########
// #########
// #########
// while => بستخدمها لما مكونش عارف عدد التكرارات
let mynum = 6;
while (mynum > 5) {
  console.log(`my num is bigger then 5 and the num is ${mynum}`);
  mynum = Math.ceil(Math.random() * 10);
}
// ###########################3
// ###########################3
// ###########################3
// do while => بتنفذ الكود بتاعي مره واحده ع الاقل حتي لو الشرط متحققش
let isMarried = false;
do {
  console.log("hello world");
} while (isMarried === true); // النتيجه هيطبع hello world مره واحده حتي والشرط مش متحقق

// #####################################################################
// #####################################################################
// #####################################################################
// #####################################################################

// arrays => عباره عن بيانات بستخدمها لتخزين مجموعه من البيانات تحت اسم متغير واحد حتي لو البيانات دي مش من نفس النوع
// ولكن بتكون مرتبه يعني كل عنصر ليه مكان محدد في المصفوفه
const Names = ["Ossama", "Ahmed", "Mohamed"];

// 1) => إضافة عنصر في آخر المصفوفة
// push
Names.push("Syed");
console.log(Names); // ["Ossama", "Ahmed", "Mohamed", "Syed"]

// 2) => إضافة عنصر في أول المصفوفة
// unshift
Names.unshift("Gamal");
console.log(Names); // ["Gamal", "Ossama", "Ahmed", "Mohamed", "Syed"]

// 3) => حذف عنصر من آخر المصفوفة
// pop
Names.pop();
console.log(Names); // ["Gamal", "Ossama", "Ahmed", "Mohamed"]

// 4) => حذف عنصر من أول المصفوفة
// shift
Names.shift();
console.log(Names); // ["Ossama", "Ahmed", "Mohamed"]

// 5) => التحقق إذا كان العنصر موجود في المصفوفة
// includes
console.log(Names.includes("Ahmed")); // true
console.log(Names.includes("Ali")); // false

// 6) => معرفة موقع (index) أول ظهور للعنصر
// indexOf
console.log(Names.indexOf("Ahmed")); // 1
console.log(Names.indexOf("Ali")); // -1 (مش موجود)

// 7) => معرفة موقع آخر ظهور للعنصر
// lastIndexOf
Names.push("Ahmed");
console.log(Names); // ["Ossama", "Ahmed", "Mohamed", "Ahmed"]
console.log(Names.lastIndexOf("Ahmed")); // 3
// في انواع اخري زي slice,splice,join,concat
// #################################################################################
// #################################################################################
// #################################################################################
// #################################################################################
// Objects=> نوع بيانات بستخدمه عشان اخزن البيانت في صوره ازواج key ,value
const person = {
  name: "Ossama",
  age: 25,
  job: "Developer",
  getFullData: function () {
    return `my name is ${this.name} and my age is ${this.age} and i work as a developer`;
  },
};

// يمكن عمل اختيار للبروبيرتي اللي جواه عن طريق طريقتين
// Dot , Bracket Notation
console.log(person.age); // 25
console.log(person["name"]); // Ossama
console.log(person.getFullData());
// #######################33
// اضافه property لل object
person.salary = 15000;
console.log(person.salary); // 15000
// اضافه property  بطريقة الـ bracket notation
person["hobby"] = "Coding";
console.log(person.hobby); // Coding
console.log(person);
// ################################################################################################
// ################################################################################################
// ################################################################################################
// بعض العمليات علي Arrays
// 1)=> map => طريقه بستخدمها عشان احول كل عنصر من عناصر المصفوفه لعناصر جديده وبترجع مصفوفه  جديد
const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map((num) => num * 2);

console.log(doubled); // [2, 4, 6, 8, 10]
console.log(numbers); // [1, 2, 3, 4, 5]
// 2(=>)filter =>  وبترجع مصفوه جديدهبستخدمه عشان ارجع العناصر داخل المصفوفه اللي يتحقق شرط معين
const bigNumbers = numbers.filter((num) => num > 3);

console.log(bigNumbers); // [4, 5]
console.log(numbers); // [1, 2, 3, 4, 5]

// 3) reduce => طريه بستخدمها عشان اختزل كل عناصر المصفوفه ل قيمه واحده
const sum = numbers.reduce((acc, current) => acc + current, 0);

console.log(sum); // 15

// مثال اخر
const fruits = ["apple", "banana", "cherry", "mango", "kiwi"];
// map
const upperFruits = fruits.map((fruit) => fruit.toUpperCase());
console.log(upperFruits);
// ["APPLE", "BANANA", "CHERRY", "MANGO", "KIWI"]

// =======================
// filter
const longFruits = fruits.filter((fruit) => fruit.length > 5);
console.log(longFruits);
// ["banana", "cherry"]

// =======================
//  reduce
const allFruits = fruits.reduce((acc, curr) => acc + ", " + curr);
console.log("reduce:", allFruits);
// "apple, banana, cherry, mango, kiwi"
// ###############################################################################
// ###############################################################################
// ###############################################################################
// ###############################################################################
// Destructuring Arrays => هي عمليه استخراج البيانت من المصفوفه ووضعها في متغيرات مباشره
const nums = [10, 20, 30];
const [x, y, z] = nums;
console.log(x); //10
console.log(y); //20
console.log(z); //30

// Destructuring Objects => هي عمليه بستخدمها عشان نستخرج قيم من ال object ونحطها ف متغيرات بنفس اسم ال key
const person2 = {
  name: "Ossama",
  age: 25,
  job: "Developer",
};
const { name, age, job } = person2;
console.log(name); // Ossama
console.log(age); // 25
console.log(job); // Developer
// ممكن تعطي اسم جديد للمتغير
const { name: fullName, age: years } = person;
console.log(fullName, years); // Ossama 25

// #################################3
// #################################3
// #################################3

// الفرق بين Array Destruction ,Object Destructing =>
// Array destructuring: بيعتمد على الترتيب.
// Object destructuring: بيعتمد على أسماء الخصائص.
// ############################################3
// ############################################3
// ############################################3
// ############################################3

// Spread Operator => يفك عناصر Array أو Object ويخليها تنتشر في مكان تاني
const arr = [1, 2, 3];
const arr2 = [4, 5, 6];
const merged = [...arr1, ...arr2];
console.log(merged); // [1, 2, 3, 4, 5, 6]
const copy = [...arr1];
console.log(copy); // [1, 2, 3] كدا لو غيرت ف واحده فيهم مش هتبقا ليها علاقه بالتانيه
const obj11 = {
  name: "Ossama",
  age: 26,
};
const obj22 = {
  salary: 15000,
  jop: "Developer",
};

const OssamObj = { ...obj11, ...obj22 };
console.log(OssamObj);

// ################################
// ################################
// ################################
// Rest Operator => الـ  بيجمع عدة قيم في متغير واحد.
// Rest مع Array Destructuring
const numbers1 = [1, 2, 3, 4, 5];
const [first, ...rest] = numbers1;

console.log(first); // 1
console.log(rest); // [2, 3, 4, 5]

// Function Parameters=> بستخدمه لما اكون مش عارف هستقبل كام بارامتر
function sums(...nums) {
  return nums.reduce((acc, curr) => acc + curr, 0);
}

console.log(sums(1, 2, 3)); // 6
console.log(sums(5, 10, 15, 20));
