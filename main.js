// call stack =====> هو المكان اللي جافا سكريبت بتستخدمه عشان تخزن الدوال وتبدا تنفذها بالترتيب
// ولكن هو مسؤول عن العمليات المتزامنه فقط (sync)
// اما العمليات الغير متزامنه يتم نقلها الي ما يعرف باسم (web api)

// ####################################################################################
// ####################################################################################

// web api ======> هي واجهات جاهزه بيقدمها المتصف للجافا سكريبت عشان تقدر تتعمل مع (DOM), async function
// وبعد ما ينفذ العمليات بيقوم بنقلها الي micro stack queue or stack queue

// micro stack queue ====> بيخش فيه العمليات السريعه جدا اللي لازم تتنفذ قبل اي تاسك زي (promises,awai)
// task queue =====> بيخش فيه العمليات الكبيره اللي بتتنفذ بعد micro task queue زي (events,settimeout,setintervsl)

// ########################################################################################
// ########################################################################################

// Event loop =======> هو الميكانيزم اللي بيخلي الجافا سكريبت برغم انها thingle thread
// الا انها بتقدر تتعامل مع ال async methods
// مت غير ما الكود يقف
// الكود العادي بيتنفذ ف call stack
// العمليات الغير متزامنه بتروح ل web api (micro or task) queue
// event loop ===> بيفضر يراقب call stack ,web api
// اول ما call stack يكون فاضي
// بيبدا يروح (micro queue) ويطلع العمليات اللي فيه واحده واحده لل call stack
// بعد ما يخلص micro بيروح ل task queue
// ويبد ياخد العمليات الجاهزه اللي فيه يوديها لل call stack

//  ########################################################################################3
//  ########################################################################################3

// promises ========= > هو كائن بيمثل العمليات الغير متزامنه بستخدمه بدل ما استخدم call back واللي ممكن تخليمني اقع ف call back hell
// ف بستخدمه عشان اقدر اكتب الكود بتاعي ب شكل افضل
// وليه ثلاث حالات

// 1) => pending ===> العمليه لسا شغاله ومخلصتش
// 2) => fullfilled ===> العمليه نجحت والبرميس رجع قيمه
// 3) => rejected ===> العمليه فشلت والبرومس رجع error

let myPromise = new Promise((resolve, reject) => {
  let isDone = true;
  if (isDone) {
    resolve("العمليه تمت بنجااح");
  } else {
    reject("العمليه فشلت");
  }
});
myPromise
  .then((res) => console.log(res)) // العمليه تمت بنجاح
  .catch((err) => console.log(err))
  .finally(() => console.log("1العمليه انتهت"));
// هنا كدا البرميس حالته fullfilled
// ف هيطب العمليه تمت بنجاح
// وهينذ الكود بعد finally

let myPromise2 = new Promise((resolve, reject) => {
  let isDone = false;
  if (isDone) {
    resolve("العمليه تمت بنجااح");
  } else {
    reject("العمليه فشلت");
  }
});
myPromise2
  .then((res) => console.log(res))
  .catch((err) => console.log(err)) // العمليه فشلت
  .finally(() => console.log("العمليه انتهت"));

// then ===> بتتعامل مع النجاح
// catch ====> بتتعامل مع الخطا

// fetch ====> web api =>موجوده ف المتصفح بستخدمها عشان ابعت http requests
// بترجع promise اقدر اتعمل معاه ب then

fetch("https://fakestoreapi.com/products")
  .then((res) => res.json())
  .then((res) => console.log(res));

// #############################################################################################3
// #############################################################################################3
// #############################################################################################3

// setTimeout ===> web api ==> موجوده في المتصفح بستخدمها عشان انفذ كود معين بعد فتره زمنيه محدده

// Examples
setTimeout(() => {
  console.log("this is the first implentation"); // this is the first implentation بعد ثانيه
}, 1000);

// ##########################
// ##########################
// ##########################

console.log("Start");

setTimeout(() => {
  console.log("Hello after 2 seconds");
}, 2000);

console.log("End");

// result ====>

// Start
// End
// Hello after 2 seconds

// ###########################
// ###########################
// Example 3
console.log("A");

setTimeout(() => console.log("B"), 0);

Promise.resolve().then(() => console.log("C"));

Promise.resolve().then(() => console.log("D"));

console.log("E");

// A
// E
// C
// D
// B

// A Promise executes before setTimeout because the Promise goes into the Microtask queue
// while setTimeout goes into the Task (Macro-task) queue

console.log(1);

setTimeout(() => console.log(2), 0);

Promise.resolve().then(() => {
  console.log(3);
  Promise.resolve().then(() => console.log(4));
});

console.log(5);

// 1
// 5
// 3
// 4
// 2
