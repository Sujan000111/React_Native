//primitives are immutable
//objects are mutable and stored by references
//passing by refernce vs passing by value
// three ways to create objects
//1
const o= new Object();
o.firstname="sujan";
o.secondname='j';
console.log(o.firstname)
o.greet= function()
{
  console.log("Hi")
};

//2
const o2={}
o2.firstname="Sujan"

//3
const o3={
  firstname:"Sujan",
  lasname:"J",
  age:"22"
}
console.log(o3)