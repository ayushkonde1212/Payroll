let balance = localStorage.getItem("ayuBalance") || 1000
let loans = localStorage.getItem("ayuLoans") || 0
let transactions = JSON.parse(localStorage.getItem("ayuTx")) || []

update()

function update(){

document.getElementById("balance").innerText = balance
document.getElementById("walletBalance").innerText = balance
document.getElementById("statBalance").innerText = balance
document.getElementById("loanStat").innerText = loans

let list = document.getElementById("transactions")

list.innerHTML=""

transactions.forEach(t=>{
let li=document.createElement("li")
li.innerText=t
list.appendChild(li)
})

localStorage.setItem("ayuBalance",balance)
localStorage.setItem("ayuLoans",loans)
localStorage.setItem("ayuTx",JSON.stringify(transactions))

}

function toggleMenu(){

let menu=document.querySelector("nav")

if(menu.style.left=="0px"){
menu.style.left="-220px"
}
else{
menu.style.left="0px"
}

}

function openPage(page){

document.querySelectorAll(".page").forEach(p=>{
p.classList.remove("active")
})

document.getElementById(page).classList.add("active")

}

function loan(){

balance=parseInt(balance)+500
loans++

transactions.unshift("Loan received +500 AYU")

update()

alert("Loan Approved")

}

function sendCoins(){

let name=document.getElementById("receiver").value
let amt=parseInt(document.getElementById("amount").value)

if(amt>balance){

alert("Not enough balance")
return

}

balance-=amt

transactions.unshift("Sent "+amt+" AYU to "+name)

update()

alert("Transfer successful")

}

function buy(price,name){

if(balance<price){

alert("Not enough coins")
return

}

balance-=price

transactions.unshift("Purchased "+name+" for "+price+" AYU")

update()

alert("Purchase successful")

}