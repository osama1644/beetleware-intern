// type interface ======> معناه ان تايب سكريت بتقدر تحدد نوع المتغير من غير ما نكتب النوع
let a = 15; // ====> كدا هي عرفت ان النوع دا number

// #################################################
// Union Types ===> عني المتغير ينفع ياخد أكتر من نوع
let value: string | number;

value = "Osama";
value = 100;
value = true; // غلط مينفعش

// #####################################################
// Intersection Types ====> معناه ان ان يكون عندي اكتر من type
// واعمل type جدبد يحتوي ع الاتنين
type Person = {
  name: string;
};

type Employee = {
  salary: number;
};

type FullInfo = Person & Employee;

let user: FullInfo = {
  name: "Osama",
  salary: 5000,
};

// #############################################
// Literal Types ====>Literal Types هو نوع في TypeScript بيسمح لك تحدد قيمة ثابتة ومحددة جدًا للمتغير

type Person1 = {
  name: "Ossama";
  age: 26;
};

let Role: "Admin" | "User";
Role = "Admin";

// #####################################3

// Narrowing ==>هو إن TypeScript يحدد النوع الفعلي للمتغير بعد شرط زي typeof أو in أو instanceof، بحيث أقدر أتعامل معاه بأمان

// type of ===>
function print(v: string | number) {
  if (typeof v === "string") {
    // هنا TypeScript فهم إنه string
    console.log(v.toUpperCase());
  } else {
    // وهنا فهم إنه number
    console.log(v.toFixed(2));
  }
}

// instance of => تستخدم مع classes
class User {}
class Admin {}

function checkRole(role: User | Admin) {
  if (role instanceof Admin) {
    console.log("Admin role");
  } else {
    console.log("User role");
  }
}

// in === > with objects
type Fish = { swim: () => string };
type Bird = { fly: () => string };

function move(animal: Fish | Bird) {
  if ("swim" in animal) {
    return animal.swim();
  } else {
    return animal.fly();
  }
}

const bird: Bird = {
  fly() {
    return `this bird can fly`;
  },
};

console.log(move(bird));

// #################################################
// enums ===> طريقه بنعرف بيها مجموعه من المتغيرات تحت اسم واحد

enum Levels {
  easy = 15,
  med = 10,
  hard = 5,
}
function getSeconds(lvl: Levels) {
  if (lvl === Levels.easy) {
    console.log(Levels.easy);
  } else {
    console.log("first");
  }
}
getSeconds(Levels.med);

// Examples =====>


function sum(a: number, b: number): number {
  return a + b;
}


function greet(name: string): string {
  return `Hello, ${name}!`;
}

function findMax(numbers: number[]): number | null {
  if (numbers.length === 0) return null;
  return Math.max(...numbers);
}

