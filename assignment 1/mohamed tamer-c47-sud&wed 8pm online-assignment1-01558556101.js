//coding 
 /*1*/    let x =Number("123")
console.log(x+7);


/*2*/

function value(x){
if(x){
  return "valid"  
}
else{return "invalid"}
}
console.log(value(null));




/*3*/

for(let z=0;z<10;z++){
if(z%2===0)
continue
console.log(z);

}



/*4*/

let f=[1,2,3,4,5,6,7,8,9,10]
let even=f.filter(num=>num%2==0)
console.log(even);



/*5*/
let arr1=[1,2,3]
let arr2=[4,5,6]
let spreadarr=[...arr1,...arr2]
console.log(spreadarr);


/*6*/

function dayname(num)
{
let day;
switch (num){
case 1:
day ="sunday"
break
case 2:
day="monday"  
break
default:
day="invaild"

}
return day 
}
console.log(dayname(1));



/*7*/
let w =["a","ab","abc"]
let g=w.map(w =>w.length)
console.log(g);


/*8*/
function divide(num){
if(num%3==0&&num%5==0){
    return "good"
}
else
    return "bad"
}

console.log(divide(15));

/*9*/
let k=(num)=>{
    return num *num

}
console.log(k(2));


/*10*/
function info({name,age}){
return `${name} is ${age} years old.`
}
let user ={
name:"john",
age:25,

}
console.log(info(user));



/*11*/

function sum(x,y,z){
    return x+y+z
}
console.log(sum(5,5,5));


/*12*/

/*13*/

/*14*/
function back(obj){

return Object.keys(obj)


}
let v ={
name:"mohamed",
age :20    
}
console.log(back(user));


/*15*/

function splite(obj){

return obj.split(" ")


}
let r="mohamed 20"
console.log(splite(r));
//essay
1 //for of 
     //             عادي    array &String    وبتقبل     break  تعمل  ممكن 

2
      //           var     الهوستنج ان المستخدم يعرف قيمه بعد ما طلبها ومش بتشتغل غير مع 
 //ex:                           
console.log(l);
var l =20

3
//بتقارن القيمه بس ==
//بتقارن القيمه والنوع === 
4
//                             error for user  بتستقبل كل الاخطاء ال فالكود وبطلع  try catch

5
var m=Number("123")
//     conversion         هنا المستخدم بيفير القيمه علي حسب هو عايز ايه 
var e = "hi"+5
console.log(e);
// هنا المفروض مينفعش نحسب بس النظام بيحاول تلقائيا يعدلها