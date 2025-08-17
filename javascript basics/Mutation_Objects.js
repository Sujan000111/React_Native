const o={
  a:"a",
  b:"b"
}
const o2=o
o.a="new";
console.log(o2.a)
// so it willl print "new"

//1
o1={
  a:"a",
  b:"b"
}
o2={
  a:"a",
  b:"b"
}
//2
const o3=Object.assign({}.o)