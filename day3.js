
let A="5"
console.log(typeof Number(A));

let B=5;
console.log((A+B))
//section 1
//question 2    
console.log("9">"100");
console.log(9>"100");
console.log("5" == 5 && "5" == 5);
console.log(null==0);
console.log(undefined==null);

//question 2
let a=5;
console.log(a=="5");


//section 2
//question 1
console.log(0 && "hello");
console.log("world" || 0);
console.log(null || undefined && "JS")
console.log("" && 55 && [] && "done")

//question 2
console.log(true && false);

//section3
//question 1
let x=10;
x=x+5;
x=x-3;
x=x*2;

//question2
let p=7;
let q=12;
let r=5;

p=p & r;
q=q | r;
r=r ^ p;

console.log(p,q,r)
// question 3
let a1=4,b="6", c=2;
console.log(a1+b*c);
//5
let e=4, f="6",g=2;
console.log((e+f)*g)
//question5
let  a2=4,b2="6",c2=2;
console.log(a2++ + --c2 + b2);
