// DATA TYPES
// عندنا نوعين رئيسيين من البيانات:
//  Primitive Data Types:
//   string, number, boolean, undefined, null
//    القيم البدائية بتتخزن مباشرة داخل المتغيرر، وكل متغير بيكون مستقل تماماً عن التاني.
// مثال:
let name1 = "ossama";
let name2 = name1;
name1 = "Ahmed";
console.log(name1); // Ahmed
console.log(name2); // ossama
// name2 لا يتأثر بتغيير name1
// وبالتالي كل متغير مستقل بنفسة.

// 2) Reference Data Types
// المتغير هنا لا يخزن القيمة نفسها، لكنه يخزن "مرجع
// يشير إلى المكان في الذاكرة اللي خزنا القيمة فيه.
// بالتالي أي تعديل على أحد المتغيرين يظهر على الآخر
// لأن كلاهما يشيران لنفس العنوان في الذاكرة.

// مثال:
const obj1 = {
  name: "Ossama",
  age: 26,
};

const obj2 = obj1; // obj2 بيحصل على نفس المرجع، مش نسخة مستقلة

console.log(obj2); // { name: "Ossama", age: 26 }

obj1.name = "Sayed"; // تعديل في نفس المكان في الذاكرة

console.log(obj2); // { name: "Sayed", age: 26 }
//##################################################3
//##################################################3
//##################################################3

// Type Coercion =>
// Implect , Explect هي عملية تحويل نوع البيانات تلقائيًا من نوع إلى آخر أثناء تنفيذ الكود. هذا التحويل يوجد منه نوعين
// Implect => بيحصل تلقائي بواسطة جافاسكريبت بدون ما نطلبه صراحة
// مثال =>
let a = "50";
let b = 40;
console.log(a + b); // 5040
// لما تعمل عمليه جمع  بين string ,number  بيحصل concatinate بينهم وبيتحول ل string
console.log(a - b); // 10
//  string to number   من aاو لو عملنا عمليه طرح بينهم هيحصل تحويل ع طول للمتغير

console.log(a + true); // 50true
//Explict
// ودي عمليه تحويل صريح للبيانات انا اللي بحوله بنفسي وفيه منها كذا طريقه
console.log(Number(a)); // 50 => تحويل من string to number
console.log(String(b)); // "40" تحويل من nuber to string
console.log(+a); // 50 => تحويل من string to number
console.log(a + +true); // 501
console.log(Boolean(0));
console.log(b.toString()); // "40" تحويل من number to string

// امثله علي النوعين
console.log("Ossama" + 50); // ossama50
console.log("Ossama" - 50); // NAN
console.log(50 + undefined); //NAN
console.log(50 + "50" - 50); // ("5050" - 50) => 5000
console.log(50 - "50" + 50); // (0 + 50) => 50
// ############################################3
// ############################################3
// ############################################3

// Var , Let , Const , Hoisting
console.log(myname1); //undefined
var myname1 = "Ossama";
console.log("first"); //first
// النتيجه هنا قيمه myname1 = undefind
// لان var هتاخد decleration statement اللي هيا var myname وهتطلعها فوق لاعلي سكوب ف myname بقت متعرفه ولكن الصفحه متعرفش قيمتها بكام
// هيتم تكمله باقي الكود وطباعه first
// #######################
//LET #######################
//
// console.log(myname2); //error
// let myname2 = "Ossama";
// console.log(first);
// النتيجه هنا قيمه myname2 = error
// لان انا استخدمت let ومبيحصلش hoisting للمتغير ف بالنسبه لل صفحه انا استخدمت حاجه مش موجوده وبالتالي الكود كله هيقف والصفحه مش هتكمل
// ###################################
// ###################################
// ###################################

//FUNCTIONS
// بالنسبه لل functions بيتعمل hoisting للداله كلها فينفع استخدم الداله قبل معرفها عادي
console.log(getName("ossama")); // my name is ossama

function getName(name) {
  return `my name is ${name}`;
}
console.log(getName("ossama")); // my name is ossama