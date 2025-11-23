// interface ===== > زي عقد بيحدد شكل object ,class
// وبيحدد الخصائص المطلوبه والانواع

// ###########
// الفرق بين interface , type Alias ===>
// interface ممكن نفتحه ونضيف عليه propert جديده
interface Person {
  name: string;
}
interface Person {
  age: number;
}
// انما ال type Alias مينفعش فيه الخاصيه دي
// type Alias ==>ممكن استخدمه مع premitive values
// بينما ال interface ميتفعش
type User = "Admin" | "User";
let u1: User = "Admin";

// ##########################################
// ##########################################
// ##########################################

// optional= ===> هي اني اخلي ال property دي اكتبها او لا
// readonly ===> اني اخلي ال property مينفعش اعدل عليها

type User2 = {
  readonly name: string; // readonly
  age?: number; // optional property
};
let u2: User2 = { name: "Ossama" }; /// true => عادي مكتبش age

u2.name = "Ahmed"; /// false مينفعش اغير ال name

// ##########################################3
// ##########################################3
// ##########################################3
// generic ======> طريقه لجعل الانواع مرنه وقابله لاعاده الاستخدام (reusable)

function identity<T>(value: T): T {
  return value;
}

const num = identity<number>(42); // T = number
const str = identity<string>("Osama"); // T = string

console.log(num); // 42
console.log(str); // "Osama"

// ###################################33
// utility Types =====>
// 1====> partial===>طريقه بستخدمها عشان اخلي كل ال property
// الي موجوده تبقا optional
interface Product {
  name: string;
  price: number;
  inStock: boolean;
}

const update: Partial<Product> = {
  price: 500,
};

console.log(update);

// 2========> pick ====> طريقه بتخلينه اختار propertyمعينه من type
interface Product {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
}

// Pick بيختار خصائص معينة بس من الـ interface
type ProductPreview = Pick<Product, "id" | "name">;

const preview: ProductPreview = {
  id: 1,
  name: "Laptop",
  // price: 1500,    // مش مسموح لأنه مش جزء من ProductPreview
};

console.log(preview);
// { id: 1, name: "Laptop" }

// 3======> record===> طريقه بتخليني انشا اوبجكت ب keys معينه وليها نوع معين
type ProductName = "Laptop" | "Phone" | "Tablet";

// كل منتج ليه سعر
const productPrices: Record<ProductName, number> = {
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
function addToArray<T>(arr: T[], item: T): T[] {
  return [...arr, item];
}

addToArray<number>([1, 2], 3);
addToArray<string>(["a", "b"], "c");

// ==============================================================
function mergeObjects<T, U>(obj1: T, obj2: U): T & U {
  return { ...obj1, ...obj2 };
}

const objA = { id: 1 };
const objB = { name: "Osama" };
console.log(mergeObjects(objA, objB));
// { id: 1, name: "Osama" }
// ==========================================================
function createArray<T>(length: number, value: T): Array<T> {
  let result: T[] = [];
  result = Array(length).fill(value);
  return result;
}

let arrayStrings = createArray<string>(10, "hello");
let arrayNumbers = createArray<number>(15, 100);

console.log(arrayStrings);
console.log(arrayNumbers);

// ===================================================================
function reverseArray<T>(arr: T[]): T[] {
  return arr.slice().reverse();
}

let nums = reverseArray<number>([1, 2, 3, 4]);
let words = reverseArray<string>(["hello", "world"]);

console.log(nums); // [4, 3, 2, 1]
console.log(words); // ["world", "hello"]

// ==============================================================
function makePair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}

let pair1 = makePair<number, string>(1, "one");
let pair2 = makePair<boolean, string>(true, "yes");

console.log(pair1); // [1, "one"]
console.log(pair2); // [true, "yes"]

// ======================================
function safeMap<T, U>(arr: T[], fun: (item: T) => U): U[] {
  return arr.map(fun);
}

let arr1 = [1, 2, 3, 4, 5];
const strings = safeMap<number, string>(arr1, (n) => `the num is ${n}`);
console.log(strings);

function safeFilter<T>(arr1: T[], callback: (item: T) => boolean): T[] {
  return arr1.filter(callback);
}

const results = safeFilter<string>(["Ossama", "Ahmed", "Omar"], (ele) =>
  ele.startsWith("O")
);
console.log(results)