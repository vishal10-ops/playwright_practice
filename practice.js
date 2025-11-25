if(true) {
  let abc = "I am function scoped!";
  console.log(abc);
}       
console.log(abc); // This will throw an error because abc is not defined outside the block. 

