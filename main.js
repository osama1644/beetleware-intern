// frames ====> عمليه رسم من المتصفح بتحصل كل 16 مللي ثانيه لو رسم الفريم خد اكتر من 16 مللي يحصل تهنيج(jank)

// الاسباب اللي ممكن تادي الي jank

// 1)=> long task ======> لما يكون عندي تاسك كبير او loop كبيره

// for(let i = 0 ; i< 1000000 ; i++){
//   console.log(i)
// }

// 2) ==== > micro tasks flood
// ودا بيحصل لما يكون عندي عدد كبير من microtasks ورا بعض

// function flood() {
//   Promise.resolve().then(() => {
//     console.log("microtask");
//     flood();
//   });
// }

// flood();

// console.log("end");

// هترجع عدد لا نهائي من microtasks

// ممكن نحلها باستخدام settimeout ====>
// function safeLoop() {
//   Promise.resolve().then(() => {
//     console.log("microtask");
//   });

//   setTimeout(safeLoop, 0);
// }

// safeLoop();

// 3)=> queue microtasks ===> بتسمحلي اني اضيف مايكروتاسك من غير اعمل promise

// function microtaskFlood() {
//   queueMicrotask(() => {
//     console.log("tick");
//     microtaskFlood();
//   });
// }

// microtaskFlood();
// console.log("end");

// حل باستخدام settimeout
// function safeFlood() {
//   queueMicrotask(() => {
//     console.log("tick");
//   });

//   setTimeout(safeFlood, 0); // بريك للمتصفح
// }

// safeFlood();

// ###################################################################
// ###################################################################
// ###################################################################
// يمكننا اكتشاف اذا كان long task ,flood => عن طريق استخدام
// api performance observer => لو الوقت اكتر من 50 يبقا فيه مشكله
// 1) إنشاء PerformanceObserver

const observer = new PerformanceObserver((list) => {
  list.getEntries().forEach((entry) => {
    console.log(`📏 ${entry.name}: ${entry.duration.toFixed(2)}ms`);
  });
});

observer.observe({ entryTypes: ["measure"] });

performance.mark("start-task");

function heavyWork() {
  let s = 0;
  for (let i = 0; i < 10000; i++) {
    s += i;
  }
  return s;
}

heavyWork();
performance.mark("end-task");
performance.measure("Execution Time", "start-task", "end-task");

let myInp = document.getElementById("inp");
let defSpan = document.querySelector(".def");
let debounceSpan = document.querySelector(".debounce");

// Debounce========>
// function debounce(fun, delay) {
//   let timer;
//   return function (...args) {
//     clearTimeout(timer);
//     timer = setTimeout(() => {
//       fun(...args);
//     }, delay);
//   };
// }
// function greet(val) {
//   debounceSpan.textContent = val;
// }

// let debounceed = debounce(greet, 1000);
// myInp.addEventListener("input", (e) => {
//   defSpan.textContent =e.target.value
//   debounceed(e.target.value);
// });
// #######################################33
// #######################################33
// #######################################33
// throttle======>
function throttle(func, delay) {
  let lastCall = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      func.apply(this, args);
    }
  };
}

function showValue(val) {
  debounceSpan.textContent = val;
}

let throttledInput = throttle(showValue, 2000);

myInp.addEventListener("input", (e) => {
  defSpan.textContent = e.target.value;
  throttledInput(e.target.value);
});
