// this keyword ========> kewword in js
// بترجع الcontext اللي الكود شغال فيه وبتتحدد قيمتها ع حسب طريقه الاستدعاء
// -- in object => قيمتها هتساوي ال object
// -- in regular fun in strict mode => = undefined
// -- in regular fun (not strict) => = window
// وليها اكتر من طريقه استدعاء

// 1)=> Implicit Binding => this = الكائن اللي قبل النقطه علي اليسار
let person1 = {
  name: "Ossama",
  age: 15,
  getFullData: function () {
    return `my name is ${this.name} and my age is ${this.age}`;
  },
};
console.log(person1.getFullData()); // this =  => person1
// ##################################
// ##################################
// ##################################

// 2) =>  Implicit Binding => انا اللي بحدد قيمه ال this
// عن طريق ثلاث طرق
// 1====> call method ===> بتسمح انك تستدعي فانكشن مع تحديد قيمه ال this
// وممكن تبعت البارامتر ك argument

let person2 = {
  name: "Ossama Latif",
  age: 26,
  getData: function () {
    return `my name is ${this.name} and age is ${this.age}`;
  },
};
let person3 = {
  name: "Gamal ELsayed",
  age: 47,
  calcYearOfBirth: function (currYear) {
    return `${this.name} was born in ${currYear - this.age}`;
  },
};
let getAllData = person2.getData;
console.log(getAllData.call(person3)); //my name is Gamal ELsayed and age is 47
// يبقا كدا انا بستخدم call عشان اقول للفانكشن دي انا عاوز قيمه this = اي
// وهنا بقوله خلي this = person3

console.log(person3.calcYearOfBirth(2025)); // Gamal ELsayed was born in 1978
console.log(person3.calcYearOfBirth.call(person2, 2025)); //Ossama Latif was born in 1999
// call => اول بارامتر = this value
// تاني بارامتر => المعاملات اللي انا هبعتها
// ################
// ################
// ################
// 2)=> apply method ===> زيها زي ال call
// ولكن بتفرق اني ببعت المعاملات علي شكل مصفوفه
console.log(person3.calcYearOfBirth(2025)); //Gamal ELsayed was born in 1978
console.log(person3.calcYearOfBirth.apply(person2, [2025])); // Ossama Latif was born in 1999
// ############################################
// ############################################
// ############################################
// ############################################
// 3)=> bind method => هي طريقه بتخزن فيها فانكشن بقيمه this محدده
// ولمن الفانكشن ما بتتنفذش ع طول لازم تستدعيها بنفسك
let person4 = {
  name: "Salah",
  age: 50,
};

let getData = person2.getData.bind(person4); //كدا لسا متنفذتش لازم استدعيها
console.log(getData()); // my name is Salah and age is 50
// وممكن احدد فيها قيمه لل بارامتر اللي عندي ثابته

let calcYearOfBirth = person3.calcYearOfBirth.bind(person4, 2025);
console.log(calcYearOfBirth()); ///Salah was born in 1975

// وممكن استخدمها ف فانكشن عاديه عشان اثبت قيمه محدده للبارامتر ويكون عندي سهوله ف استنساخ فانكشن
function getPriceWithTax(tax, price) {
  return `this product costs ${tax * price + price} pound`;
}
console.log(getPriceWithTax(0.1, 100)); //this product costs 110 pound

let calcTax1 = getPriceWithTax.bind(null, 0.2); // كدا انا عملت نسخه جديده ب ضريبه مختلفه
console.log(calcTax1(100)); //this product costs 120 pound

// ###########################################################################################3
// ###########################################################################################3
// ###########################################################################################3

//3) =======> new binding of this =>طريقه بتشتغل لما استدعي فاتكشن باستخدام كلمه new
// جافا سكريبت بتنشا كائن جديد قيمه this = this => بتاعه الكائن الجديد

function User(name, age, job) {
  this.name = name;
  this.age = age;
  this.job = job;

  this.greeting = function () {
    return `hello ${this.name} your age is ${this.age} years old`;
  };

  this.changeJob = function (newJob) {
    this.job = newJob;
    return `hello ${this.name} your new job is ${this.job}`;
  };
} // دا كدا عباره عن construtor function
console.log(User.prototype);
// ولو عاوزين ننشا كائن جديد

let user1 = new User("Ossama", 26, "Programmer"); // كدا انا انشات كائن جديد this = this بتاعه user1
console.log(user1.age); //26
console.log(user1.name); //ossama
console.log(user1.job); //Programmer
console.log(user1.changeJob("doctor")); //hello Ossama your new job is doctor
console.log(user1.job); //doctor

let user2 = new User("Ahmed", 40, "Teacher"); // كدا انا انشات كائن جديد this = this بتاعه user2
console.log(user2.name); // Ahmed
console.log(user2.greeting()); //hello Ahmed your age is 40 years old
console.log(user2.job); // Teacher;
console.log(user2.changeJob("Driver")); //hello Ahmed your new job is Driver

// ####################################################################################################
// ####################################################################################################
// ####################################################################################################

// prototype=========> هو كائن مرتبط بكل funnction in JS
// every function has its own prototype
// من خلاله بنطبق مبدا التوريث
// كل كائن تم انشاءه من كلاس بيستخدم prototype عشان يوصل للميثود والخصائص المشتركه

// examples=========>
function Person(name, age) {
  (this.name = name), (this.age = age);
}

Person.prototype.greet = function () {
  return `hello ${this.name} your age is ${this.age}`;
};

// كدا انا انشائ ميثود جديده وحطيتها ف البروتوتايب الخاص ب person
// person جديد هيتم انشاءه من objectاي
// هيكون بداخله الميثود دي

let per1 = new Person("Ossama", 26);
let per2 = new Person("Ahmed", 30);
console.log(per1);

console.log(per1.greet()); //hello Ossama your age is 26
console.log(per2.greet()); //hello Ahmed your age is 30
// objects تشارك نفس النسخة من greet → memory efficient

console.log(per1.greet === per2.greet); // true

function Person2(name, age) {
  (this.name = name), (this.age = age);
  this.greet = function () {
    return `hello ${this.name} your age is ${this.age}`;
  };
}
let p1 = new Person2("Ossama", 27);
let p2 = new Person2("Ahmed", 27);
console.log(p1.greet === p2.greet); //false
// كل كائن انشا نسخه خاصه من الميثود بتاخد مكان اكبر ف الذاكره
console.log(p1);

// ############################3
// ############################3
// ############################3
// ############################3
// prototype chain =======>الميكانيزم اللي بيسخدمه الجافا سكريبت عشان تدور ع الخصائصوالميثود لما تنادي عليهم ع اي اوبجيكت

// يمكن التعديل ف prototrpe الخاص 
String.prototype.ossama = function () {
  return "Hello " + this;
};
console.log("Osama".ossama());
// Hello Osama
Array.prototype.ossama = function () {
  return this.slice(-2);
};
let arr = [10, 20, 30, 40, 50];

console.log(arr.ossama());
// [40, 50]
