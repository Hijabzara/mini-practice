                                    //Strict mode Assignment


//Q.01: What is strict mode and its writting style?

//Strict mode usuelly identify in Es5.it  does`t allow js engine to ignore mini errors or mistakes in program. when any type of mini error .When any type of mini error occurs in code it`llgive eror in console.
//Without using strict mode:
 x = 10;
 console.log("x is :", x); //ignore error .we cn`t declare x before initilization.

 //By using Strict mode:
 "use strict";
 x = 10;
 console.log("x is :", x);//it will display error  if we use same code in  js  it`ll ignore error and print out put,due to js engine 

 //Q.02:Where we write strict mode?
//  o=>we use strict mode in js code .at the WebTransportError,before writing 
//  o=>use outside a function body .
//  o=>use at top of code .
//  o=>if u want use strict mode in whole file must write at tope of file.
//  o=>don't use any commentries lins or any coding lines before using strict mode.


//Q.03:What are its uses and benefits?
// o=> we can find our mini errors in code easily. 
// o=> time saving . 
// o=>Debugging easily. 
// o=>remove silent errors. 


//Q.04: Give 3 examples that how strict mode is necessary for better codebase?

//1.prevent using undeclare verables.
 "use strict";
 x = 10;
 console.log("x is :", x);
 //2.prevent using  same parameters in function code:
"use strict";
 function(a,a){

    return a  + a;
 }
 //stope from becoming global in code:
 //in browser html:
// <script>
"use strict";  //This applies to this script block only
x = 10; // ❌ Error
//</script>

