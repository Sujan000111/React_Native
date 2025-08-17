//functions are treated the same way as any other value
//can be assigned to variables,array values,object values
//can be returned from functions
//Allows for the creation of higher-order functions
//either takes one or more functions as a agruments or returns the function
//map(),filter(),reduce()
// map
function map(arr,fn){
  const arr1=[]
  for(let i=0;i<arr.length;i++)
  {
    let val=arr[i]
    newArr.push(fn(val))

  }

  return arr1
}