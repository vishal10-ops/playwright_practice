
//with let and const, variables are block-scoped, meaning they are only accessible within the block they are defined in.

if (true) {
  let blockScopedVariable = "I am block scoped!";
  console.log(blockScopedVariable); 
}        

if (true) {
  const blockScopedVariable = "I am block scoped!";
  console.log(blockScopedVariable); 
}    


// var is function scope d, meaning 
// it is accessible within the entire function it is defined in. var is not block-scoped.

if (true) {
  var func_scope = "I am functio";
  console.log(func_scope);
}   // This will log "I am function scoped!" to the console.