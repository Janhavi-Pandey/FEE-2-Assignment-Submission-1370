// console.log("hello");
// var a=1;//function scope
// var a="ehy";//reassign ,redeclare,global scope,
// console.log(a);
// function s(){
//     var b=10;
//     console.log(b);
// }
// if(true){
//     var c=5;
// }
// console.log(c);
// let a1=10; 
// // let a1=10;
// console.log(a1);
// const p=2.4;
// // p=7.8; error
// console.log(d)
// // console.log(t);

// var d=8;
// let t=9;

// console.log(sum(7,8));reference errro
// const sum=function(a,b){
//     return a+b;
// }
// function minus(){
//     console.log(arguments);
    
//     return arguments[0]-arguments[1];
    
// }
// console.log(minus(1,2));

// console.log(sum(3,4));

// const multiply=(a,b)=>a*b;
// console.log(multiply(3,5));

// let arr=[1,2,3,"hello",'w'];
// console.log(arr[4]);
// console.log(arr.at(-1));
// console.log(arr.sort((a,b)=>b-a));//descending
// console.log(arr.sort((a,b)=>b-a));//ascending


// 15-7-26
// console.log(a(2,3));//cannot access before declaration
// const a=function(a,b){
//     return a+b;
// }
const a=(a,b)=>{return a+b+1};//undefined if return not written
const b=(a,b)=>a+b+1;
console.log(a(2,3));
console.log(b(2,3));
console.log(b);//function defination

const c=()=>({a:1,b:4});
console.log(c());//will return object

function sum(){
    console.log(arguments);
}
sum(2,3,4,2)//will return object of those arguments
// function greet(){
//     console.log("ki");
    
// }
const greet=()=>"hi";
console.log(greet());//isme argument pass kre bhi to bhi "hi" hi print hoga
let d=0;
const display=(...number)=>{
      console.log(number);   
    
}
display(1,2,3,4);

let arr=[9,7,6,5];
console.log(...arr);//removes braket---spread operator
console.log(Math.max(50,...arr));//50
console.log(Math.max(...arr));//9
const arr1=[...arr,4,3,2,1]//combines arrays
console.log(arr1);
// const sum=(...number,a,b)=>{} wrong because rest paarmeter must be last  


function a1(b){
    return b1;
}
function b1(){
    console.log("hi");    
}
const c1=a1(b1);
console.log(c1);


// lexical scope inner func can access outer function

// function outer(){
//     const a=3;
//     function inner(){
//         console.log(a);
        
//     }
//     inner();
// }

// outer();

function outer(){
    var a3=3;
    return function inner(){
        a3++;
        console.log(a3);        
    }
     
}

const f=outer();
f();
// WHAT IS CLOSURE -VERY IMPORTANT

// declaring array
// a=[9,8,0];
// const b=new Array(9,8,0);
for(item in arr){
    console.log(item);//index
    
}
const b4=arr.map((item)=>item*item);
console.log(b4);

const b5=arr.filter(item=>item%2==0);
console.log(b5);

let obj={a:1,b:2,c:3};
console.log(obj);

let student={
    name:"janhavi",
    age:18,
    add:"zirakpur",
    greet:function(){
        console.log("hello");
        
    }
}
console.log(student.name);
const person=new Object();
person.age=20;

console.log(Object.entries(student));
Object.keys(student).forEach((item)=>console.log(student[item]));
const{n,c2}=student;//destructing array
console.log(n);



const p=document.getElementById("text");
console.log(p);


    





