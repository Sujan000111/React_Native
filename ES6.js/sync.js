//javascript is a single threaded synchronous 
// there are some async 
function printOne(){
  console.log("one")
}
function printtwo(){
  console.log("two")
}
function printthree(){
  console.log("three")
}
printOne()
printtwo()
printthree()
//settimeout
function printOne(){
  console.log("one")
}
function printtwo(){
  console.log("two")
}
function printthree(){
  console.log("three")
}
setTimeout(printOne,1000)
setTimeout(printtwo,2000)
setTimeout(printthree,3000)
//Asynchronous JavaScript
//Execution stack
//Browser ApI's
//Function queu
//Event loop