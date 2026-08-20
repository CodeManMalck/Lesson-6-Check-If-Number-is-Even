// What does % do??

/* % is the operator called 'modulo', it does division but will return whatever is the remainder. for example if 
we do 2%2 the result will be 0 but if we do 3%2 it will result in 1 because 3 divided by 2 is 1 with a leftover amount of 1 */

// Write a function called `isEven` that returns true if a number is even,
// false otherwise

export function isEven(n) {
  
  if (n % 2 === 0) {

    return true;
  
  } else {

    return false;

  }

}

// Call the isEven function and log the result to the console (try doing this 
// yourself!)

const evenFunct = isEven(3);

console.log(evenFunct);

// After you've tried your function with different inputs, comment out any
// lines that print to the console in this file and run the tests!