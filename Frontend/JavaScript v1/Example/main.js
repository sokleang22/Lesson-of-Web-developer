// let admin, name;
// name = "Jol moa ro mh séy ah jmr";

// admin = name;

// alert(admin);

// let ourPlanetName = "Earth";
// let currentVistorName = "John"

// ==========> String
// let userName = "Kode Monkey"
// let greeting = `Hi, ${userName} . How are you?`;

// console.log (greeting);

// ==========> Number
//  let num = 123;
//  let price = 2.5;














//  let num1 = 237864296342867563634589756349n;
//  console.log(num1);

// let isTeacher = true;
// let isStudent = false;

// console.log(isTeacher, isStudent);

// let Student001 = null ;
// console.log(Student001);

// let student = {
//     id : 44,
//     name : 'Dio Brando',
//     age : 100,
//     sex : 'M'
// }

// console.log(typeof(student));

// let age = 19;

// console.log(age);

// age = String(age);

// console.log(age);













// let a = "6" / 3;
// let b = "6" * 3;
// let c = "6" - 3;
// let d = "6" + 3;

// console.log(a,b,c,d);

// let six = "6";

// console.log(typeof(six));

// six = Number(six);

// console.log(typeof(six));













// let x = 12;
// let y = 44;
// let sum = x % y;

// console.log(sum);

// let counter = 2343;
// counter = counter + 2143590;

// console.log(counter)

// let x = '10';


// console.log(+x);











// let a = prompt("Enter value of a :");
// let b = prompt("Enter value of b :");

// console.log(typeof(a));
// console.log(typeof(b));

// let age = 25;
// ++age; // age = age + 1;

// console.log(age);

// let weight = 90;

// let newWeight = ++weight + 5;

// console.log(newWeight); //96
// console.log(weight); //91

// let isTeacher  = false;
// let isStudent = false;

// console.log( isTeacher || isStudent );














// let age  = 16;

// if(age >= 18){
//     console.log("You can to vote.");
// }else{
//     console.log("You can not to vote.");
// }













// let day = 3;
// if(day === 1){
//     console.log("Monday");
// }else if(day === 2){
//     console.log("Tuesday");
// }else if(day === 3){
//     console.log("Wednesday");
// }else{
//     console.log("Input number btween 0-7");
// }













// let age = 12;
// let result = (age >= 18) ? "You can vote." : "You can not vote.";

// console.log(result);

















// let num = 3;

// if(num % 2 === 0){
//     console.log("Even Number");
// }else{
//     console.log("Odd Number");
// }













// let i = 1;
// while(i <= 5){
//     console.log("i; =", + i);
//     i= i + 1;
// }














// let i=1;
// do{
//     console.log("i; =", + i);
//     i++;
// }while(i < 5);









// let i = 0;
// for(i; i < 5 ; i ++){
//     console.log(i);
// }
// i = 0 => 0 < 5 ==> 0 ==> i = 1
// i = 1 => 1 < 5 ==> 1 ==> i = 2
// i = 2 => 2 < 5 ==> 2 ==> i = 3
// i = 3 => 3 < 5 ==> 3 ==> i = 4
// i = 4 => 4 < 5 ==> 4 ==> i = 5
// i = 5 => 5 < 5 ==> exit loop
// function sayHello(){
//     for(let i = 0; i <= 10 ; i ++){
//         console.log (i);
//     }
// }
// sayHello();
// sayHello();
// sayHello();
// sayHello();
// sayHello();
// sayHello();
// sayHello();
// sayHello();
// sayHello();
// sayHello();
// sayHello();
// sayHello();
// sayHello();
// sayHello();
// sayHello();














// const greeting = "Hello, i'm sokleang ";
// function sayHello(){
    
//     console.log (greeting);
// }
// console.log (greeting);
// sayHello();














// function sayHello(num, num2){
//     console.log (num);
//     console.log (num2);
// }
// sayHello(1000000908403804,236856345785372);












// let a = +prompt("Enter lek mk ah jmr");
// let b = +prompt("Enter lek tt mk sh jmr");
// let c = +prompt("Enter muy tt ah jmr ah jmr");
// let d = +prompt("Enter tt mk anh kach ot man i'm sorry with that jmr jlom with that man");
// function sum(a, b, c, d){
//     let sum = a + b + c + d ;
//     console.log (sum);
// }
// sum (a,b,c,d);













// function sayHi(name = "Leang"){
//     console.log('Hi sok' + name);
// }
// sayHi("leang");














// function sum (a, b){
//     return a + b;
// }

// console.log (sum(5,5));









// function getName(name){
//     return name;
// }

// console.log (getName("Sokleang"));






// function sayHello(){
//     console.log ("HI");
// }

// sayHello();




// let sayHello = function (){
//     console.log ("HEllo");
// }

// sayHello();



// let cabin = new Object();
//     cabin.book1 = 'book1';
//     cabin.book2 = 'book2';
// console.log(cabin);



// let cabin = {};
//     cabin.book1 = 'book1';
//     cabin.book2 = 'book2';
//     cabin.book3 = 'book3';
// console.log(cabin);




// let cabin = {
//     book1 : 'HTML CSS JAVASCRIPT',
//     book2 : 'Python',
//     book3 : 'JAVA',
//     year : 2026
// };

// cabin.date = "2026-03-14";
// // delete cabin.book2;
// console.log(cabin);



// let name = "Sokleang";
// let age = 19;
// let height = 1.70;

// let user = {
//     name,
//     age,
//     height
// }
// for (let key in user){
//    let userinfo = `${key} : ${user[key]}`;  
//     console.log(userinfo); 
// }




// let book = "History";
// let copyBook = book;

// conosle.log("book:", book);
// conosle.log("copyBook:", copyBook);

// book = "Khmer History";

// console.log("book:", book);
// console.log("copyBook:", copyBook);



// let book = {
//     title : "History",
// }

// let copyBook = book;

// console.log("book:", book);
// console.log("copyBook:", copyBook);

// bookyear = 2024;

// console.log("book:", book); 
// console.log("copyBook:", copyBook);




// let apple = {};
// let copyapple = apple;

// console.log(apple == copyapple);






// const cat = {
//     name : 'Leang',
//     color : 'yellow',
//     meow : function(){
//         console.log("Ah jmr kdm ah jmr tv nis");
//     }
// }

// cat.meow();



// let user = {
//     firstName : "Sok",
//     lastName : "Leang",
//     fullName(){
//        console.log(this);
//     }
// }

// console.log("firstName" in user);





// let user = {
//     firstName : "Kode",
//     lastName : "Monkey",
//     fullName(){
//         console.log (this)
//     }
// }

// user.fullName();

// function displayName(){
//     console.log(this);
// }

// displayName();






// let fruit = ["apple ","banana","orange"];

// console.log(fruit);

// // // arr.splice(start, delete_count, element....)

// // // fruit.splice(1, 3,);


// // fruit.splice(0,0,"grape");
// // console.log(fruit);


// let copyFruit = fruit.slice(0,2);

// console.log(copyFruit);



// let num1 = [10,20];
// let num2 = [30,40];

// let num3 = num1.concat(num2);

// console.log(num3);


// let num = [10,20,30,40,50];

// num.forEach(function(element, index, array){
//     // console.log(element);
//     // // console.log(index);
//     //  console.log(array);
//     console.log(`Element: ${element}, Index: ${index}, Array: ${array}`);
// });





// let num = [10, 20, 30, 40, 50];

// console.log(num.indexOf(10,1));

// let num = [10, 20, 30, 40, 50];

// console.log(num.indexOf(10,3));

// console.log(num.includes(50));





// let num = [10, 20, 30, 40, 50];
// num.find(function(ele, index, array){
//     console.log(index, ele, array);
// })



// let num = [10, 20, 30, 40, 50];

// let res = num.find(function(ele, index, arr){
//     return ele == 20;
// });

// console.log(res);

// let res1 = num.findIndex(function(ele, index, arr){
//     return ele == 20;
// });

// console.log(res1);



let user = [
    {
        id : 21,
        name : 'Sokleang',
    },
    {
        id : 23,
        name : 'Dio'
    },
    {
        id : 45,
        name : 'Brando'
    }
];

// console.log(user);

let result = user.find(user => console.log(user.name));