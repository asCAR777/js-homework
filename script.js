
let nameVar = "გიორგი";
const ageConst = 20;
var isStudentVar = true;

console.log("let nameVar =", nameVar);
console.log("const ageConst =", ageConst);
console.log("var isStudentVar =", isStudentVar);


let strType = "Hello";
console.log("strType =", strType, "| typeof:", typeof strType);

let numType = 123;
console.log("numType =", numType, "| typeof:", typeof numType);

let boolType = false;
console.log("boolType =", boolType, "| typeof:", typeof boolType);

let undefType;
console.log("undefType =", undefType, "| typeof:", typeof undefType);

let nullType = null;
console.log("nullType =", nullType, "| typeof:", typeof nullType);

let arrayType = [1, 2, 3];
console.log("arrayType =", arrayType, "| typeof:", typeof arrayType);

let objectType = { a: 10, b: "text" };
console.log("objectType =", objectType, "| typeof:", typeof objectType);

let funcType = function () {
  return "I am function";
};
console.log("funcType =", funcType, "| typeof:", typeof funcType);




let a = 10;
let b = 3;

console.log("a =", a, "b =", b);
console.log("a + b =", a + b);
console.log("a - b =", a - b);
console.log("a * b =", a * b);
console.log("a / b =", a / b);
console.log("a % b (ნაშთი) =", a % b);


let x = 5;
console.log("x საწყისი =", x);

x++;
console.log("x++ შემდეგ =", x);

x--;
console.log("x-- შემდეგ =", x);



let first = 10;
let second = 20;

console.log("first =", first, "second =", second);

console.log("first == second:", first == second);
console.log("first === second:", first === second);

console.log("first > second:", first > second);
console.log("first < second:", first < second);

console.log("first >= second:", first >= second);
console.log("first <= second:", first <= second);


let numExample = 10;
let strExample = "10";

console.log("numExample =", numExample, "| strExample =", strExample);
console.log("numExample == strExample:", numExample == strExample);
console.log("numExample === strExample:", numExample === strExample);




let userName = prompt("შეიყვანეთ თქვენი სახელი:");
alert("გამარჯობა, " + userName + "!");


let userAge = prompt("შეიყვანეთ თქვენი ასაკი:");
console.log("შეყვანილი ასაკი =", userAge);
console.log("typeof ასაკის =", typeof userAge);


let wantsToContinue = confirm("გსურთ დავალების გაგრძელება?");
console.log("confirm პასუხი wantsToContinue =", wantsToContinue);



let firstName = "ნინო";
let lastName = "კაპანაძე";
let userAge2 = 18;


document.write(
  "მოგესალმებით! მე ვარ " +
  firstName +
  " " +
  lastName +
  ", ასაკი " +
  userAge2 +
  " წელი."
);




const productName = "ყავა";
let productPrice = 7.5;
let productQty = 3;


let totalCost = productPrice * productQty;
console.log("პროდუქტი:", productName);
console.log("ფასი:", productPrice);
console.log("რაოდენობა:", productQty);
console.log("სრული ღირებულება:", totalCost);


let money = prompt("შეიყვანეთ რამდენი თანხა გაქვთ:");
money = Number(money);

if (money >= totalCost) {
  alert("გექნებათ საკმარისი თანხა შესაძენად! ✅");
} else {
  alert("არ გაქვთ საკმარისი თანხა შესაძენად. ❌");
}
