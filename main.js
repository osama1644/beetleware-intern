// closure=> هي قدره الداله انها تفتكر المتغيرات اللي حواليها هتي بعد م الداله دي تخلص
//example1 => counter function
function outer() {
  let count = 0;
  function inner() {
    count++;
    console.log(count);
  }
  return inner;
}
let fun1 = outer();
fun1(); //1
fun1(); //2
fun1(); //3

// ###############################################
// ###############################################
// ###############################################
// example2 once function

function once(fn1) {
  let isDone = false;
  return function () {
    if (!isDone) {
      isDone = true;
      return fn1();
    }
  };
}
let hi = once(function () {
  console.log("hello world");
  console.log("my name is Ossama");
});
hi(); // اول مره هينفذ الكود اللي موجود في ال callback لأن قيمه isDone =false
hi(); // مش هينفذ حاجه لان isDone = true

// ##########################################
// ##########################################
// ##########################################

// example3 => memorization function

function memorization() {
  let cached = {};
  return (value) => {
    if (value in cached) {
      console.log("hello from cashed");
      console.log(cached[value]);
    } else {
      console.log("calculating cached");
      cached[value] = value * 2;
      console.log(cached);
    }
  };
}
let f1 = memorization();
f1(40); // اول مره هيحسب القيمه لانها مش موجوده
f1(40); // تاني مره هيجيبها من ال كاش

// ############################################################################
// ############################################################################
// ############################################################################

// Function=>اكواد بستخدمه عشان انفذ مهمه معينه وفيه منها نوعين
// 1=> regular fun =>
// تنقسم الي نوعين
// named function => function decleration

function greet(name) {
  return "Hello " + name;
}

console.log(greet("Osama")); // Hello Osama

// annonmous function => function expression
// 2- Function Expression
const greet2 = function (name) {
  return "Hi " + name;
};

console.log(greet2("Ossama")); // Hi Ahmed

// 2=> arrow function => وهي طريقه جديده مختصره لتعريف الدوال جاءت في الاصدار الجديد من ecma script 6
const sumArrow = (a, b) => a + b;

console.log(sumArrow(2, 3)); // 5
