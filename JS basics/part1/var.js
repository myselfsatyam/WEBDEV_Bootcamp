//Js follows hoisting{declarations are processed before the code in their scope executes}
//let const stay in tdz, but var make code run with giving undefined as o/p.

/** SHORT NOTES
 * var:- multiple declaration & assignment possible.
 * let:- doesn't redeclare again,with same name.
 * const:- used for making const values
 */

  var a=12; // can be redeclared and re assigned
  var a=13;  // var add variable to window object, is function scoped


  //const a; const can be declared only , we have to intialse together
  const a=13;

  let b=12; //let doesn't allow redeclaration , but allows re assigning
  b=13;

  /**
   * console.log(a);   //give undefined as output
   * var a=10;
   * but if we use let and const it gives refrence error
   */


