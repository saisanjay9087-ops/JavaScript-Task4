//1
function name(){
    console.log("welcome")
}
name()
//2
function welcome(namee){
    console.log(` ${namee}`)
}
welcome("sai")
//3
function add(a,b){
    console.log(2+4)
}
add()
//4
function even(a){
    if(a%2==0){
        console.log("even")
    }else{
        console.log("odd")
    }
}
even()
//5
function square(a){
    console.log(a*a)
}
square(3)
//6
function largest(a,b,c){
    if(a>b &&  a>c){
        console.log("a is larges")
    }else if(b>a && b>c){
        console.log("b is larges")
    }else{
        console.log("c is larges")
    }
}
largest(21,3,4)
//7
function agee(age=18){
    console.log(age)
}
agee()
//8
function fullname(firstname,lastname){

    console.log(firstname+lastname)
}
fullname("sai","kumar")

//sectioon-2
//9
function multiply(a,b,c){
    let result=a*b*c
    console.log(result)
}
multiply(2,3,4)
//10
function dif(){
    let a=10
    var b=2
    const c=3
    console.log(a,b,c)
}
dif()
//11
function nest(){
    console.log("inner")

    function inner(){
        console.log("outer")
    }
    inner()
}
nest()
//12
let v="safe"
function varr(){
    console.log(v)

}
varr()
//13
// function block(){
//     var v1=10
// }
// console.log(v1)
//14

console.log(vv)
var vv=10


// console.log(l)
// let l=2

//section-3
//15
function grtt(){
    console.log("hu")
}
grtt()

let grt=function(){
    console.log("hello")
}
grt()
//16
function normal(){
    console.log("hii")
}
normal()

let arrow=()=>{
    console.log("heloo")
}
arrow()
//17
let arrow1=(a,b)=>{
    console.log(a+b)

}
arrow1(1+5)
//18
let hi=function(){
    console.log("hiii")
}
hi()
//19
let person = {
    name: "Sanjay",
    greet: function() {
        console.log(this.name);
    }
};

person.greet(); 

// let person1 = {
//     name: "Sanjay",
//     greett: () => {
//         console.log(this.name);
//     }
// };

// person1.greett(); 
//20
(function() {
    console.log("Hello");
})();
//21
function sayhi(){
    console.log("sanj")
}
function exec(callback){
    callback()
}
exec(sayhi)
//22
function add(a, b) {
    return a + b;
}

function sub(a, b) {
    return a - b;
}

function mul(a, b) {
    return a * b;
}

function calculator(a, b, operation) {
    return operation(a, b);
}

console.log(calculator(5, 3, add)); 
console.log(calculator(5, 3, sub)); 
console.log(calculator(5, 3, mul)); 
//23
function msg(name){
    console.log("ss")
}
function msg1(callback){
callback("sanj")
}
msg1(msg)
//24
function delay(callback, time) {
    setTimeout(callback, time);
}

delay(function() {
    console.log("Executed after delay");
}, 2000);
//25
function myMap(arr, callback) {
    let newArray = [];

    for (let i = 0; i < arr.length; i++) {
        newArray.push(callback(arr[i]));
    }

    return newArray;
}

let numbers = [1, 2, 3];

let result = myMap(numbers, function(num) {
    return num * 2;
});

console.log(result); 
//26
function add(a) {
    return function(b) {
        return function(c) {
            return a + b + c;
        }
    }
}

console.log(add(1)(2)(3)); 
//27
function multiply(a) {
    return function(b) {
        return function(c) {
            return a * b * c;
        }
    }
}

console.log(multiply(2)(3)(4));
//28
function greet(a) {
    return function(b) {
        return function(c) {
            console.log(a + " " + b + " " + c);
        }
    }
}

greet("Hello")("John")("Good Morning");
//29
function* messages() {
    yield "Hello";
    yield "Welcome";
    yield "Goodbye";
}

let gen = messages();

console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);
//30
function*number(){
    yield 2;
    yield 4;
    yield 6;
}
let n=number();
for(let a of n){
    console.log(a)
}
//31
function* infiniteNumbers() {
    let i = 1;
    while (true) {
        yield i;
        i++;
    }
}

let genn = infiniteNumbers();

console.log(genn.next().value); 
console.log(genn.next().value); 
console.log(genn.next().value); 
//32
let aa=[1,2,3,4]
let aaa=[1,2,3,4]
let a11=[...aa,...aaa]
console.log(a11)
//33
let person3 = {
    name: "Sanjay",
    age: 22
};

let newPerson = { ...person3, age: 25 };

console.log(newPerson);
//34
let bb=[1,2,3]
let bbb=[2,3,5]
let b3=[...bb,...bbb,7]
console.log(b3)
//35
function sum(...numbers) {
    let total = 0;

    for (let num of numbers) {
        total += num;
    }

    return total;
}

console.log(sum(1, 2, 3));       
console.log(sum(5, 10, 15, 20)); 
//36
function show(a, b, ...rest) {
    console.log("a:", a);
    console.log("b:", b);
    console.log("rest:", rest);
}

show(1, 2, 3, 4, 5);
//37
function findMax(...numbers) {
    let max = numbers[0];

    for (let num of numbers) {
        if (num > max) {
            max = num;
        }
    }

    return max;
}

console.log(findMax(10, 5, 20, 8)); 
//38
let day = 5;

switch(day) {
    case 1:
        console.log("Sunday");
        break;
    case 2:
        console.log("Monday");
        break;
    case 3:
        console.log("Tuesday");
        break;
    case 4:
        console.log("Wednesday");
        break;
    case 5:
        console.log("Thursday");
        break;
    case 6:
        console.log("Friday");
        break;
    case 7:
        console.log("Saturday");
        break;
    default:
        console.log("Invalid day");
}
//39
let a = 10;
let b = 5;
let ad = "+";

switch(ad) {
    case "+":
        console.log(a + b);
        break;
    case "-":
        console.log(a - b);
        break;
    case "*":
        console.log(a * b);
        break;
    case "/":
        console.log(a / b);
        break;
    default:
        console.log("Invalid operation");
}
//40
let mark = 85;

if (mark >= 90) {
    console.log("A+");
} 
else if (mark >= 75) {
    console.log("A");
} 
else if (mark >= 50) {
    console.log("B");
} 
else {
    console.log("Fail");
}