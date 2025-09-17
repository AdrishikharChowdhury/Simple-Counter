let number=document.querySelector("#number");
let increment=document.querySelector("#increase");
let reset=document.querySelector("#reset");
let decrement=document.querySelector("#decrease");

increment.addEventListener("click",()=>{
    let num=Number(number.innerText);
    num+=1;
    number.innerText=`${num}`;
})

decrement.addEventListener("click",()=>{
    let num=Number(number.innerText);
    num-=1;
    number.innerText=`${num}`;
})

reset.addEventListener("click",()=>{
    number.innerText=`${0}`;
})