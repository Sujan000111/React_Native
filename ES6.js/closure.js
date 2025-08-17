function makefunctionArray(){
const arr=[]
for (var i=0;i<5;i++){
  arr.push(function (){console.log(i)})

}
  return arr
}
const functionarr=makefunctionArray()
functionarr[0]()

//2
function makehellofunction(){
  const message="hello"
  function myhello(){
    console.log(message);
  }
  return myhello
}
const myhello= makehellofunction()
myhello()
