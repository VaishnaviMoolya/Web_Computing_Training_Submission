// let name = "Vaishnavi"
// function greet(){
//     console.log("Hello  " + name)
//  }
//  greet()


//  function greet() {
//        let name = "Vaishnavi"
//   }
//  greet()
//  console.log("Hello  " + name)
// function add(num1,num2){
//     let a=num1;
//     let b=num2;
//     let ans=a+b;
//     return ans;
// }
//  let result= add(5,8) 
// //  console.log(result)
// console.log(a);
// console.log(b);
// let name = "Vaishnavi";
// if (name == "Vaishnavi"){
//     let last_name = "Moolya"
//      console.log(last_name);
// }

// let age=20;
// if(age>18){
//     console.log("You are eligible to drive");
// }
// else{
//     console.log("You are not eligible to drive");
// }

//*Multiple Condition If Else
// let marks = 65;
// if(marks>90){
//     console.log("Grade:A+");
// }
// else if(marks>=80){
//     console.log("Grade:A");
// }
// else if(marks>=70){
//     console.log("Grade:B+");
// }
// else{
//     console.log("Fail");
// }

//*nested if else
// let username="Vaishu";
// let password= 12345;
// if(username === "Vaishu"){
//       if(password === 123456){
//         console.log("Login Successful");
//       }
//       else{
//         console.log("Login Failed")
//       }
// }
// 

//*Switch
// let day = 9;
// switch (day) {
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("Wednesday");
//         break;
//     case 4:
//         console.log("Thursday");
//         break;
//     case 5:
//         console.log("Friday");
//         break;
//     case 6:
//         console.log("Saturday");
//         break;
//     case 7:
//         console.log("Sunday");
//         break;
//         default:
//             console.log("Invalid Input");
// }

//*AND,OR,
// let user="xyz";
// let password=12345;
// if (user==="xyz" && password===12345){ //AND
//     console.log("Login Success.")
// }
//  let age=30;
//  let is_Student=true;
//  if(age>=60 || is_Student===true){
//     console.log("You are eligible for discount"); //OR
//  }
//  else{
//     console.log("You are not eligible")
//  }
// let is_available = true;
// if(!is_available){
//     console.log("product is not available") //NOT
// }
//  if(is_available != true){
//     console.log("Not Available");
//  }
//  else{
//     console.log("Available");
//  }
 
// for(i=0; i<=20; i+=2){
//     console.log(i)
// }
// for(let i=10; i>=1; i--){
//     console.log(i)
// }
  

// let sum=0;
// //for(let i=0;i<11;i++)
// for(let i=0;i<11;i+=2){
//     sum=sum+i;
//    console.log(sum);
// }

// let num=3;
// while(num<=10){
//     console.log(num);
//     num++;
//     break;
// }

// for(let i=1; i<=10; i++){
//     if(i===5 || i===8){
//         continue;
//     }
//     console.log(i)
// }
// let x=10;
// try{
//     console.log(y);
// }
// catch(error){
//   console.log("An Error has occured,below are the details");
//   console.log(error.name);

// }

//Exception Handling 
// let x=10;
// let y=0;
// try{
//     if(y==0){
//         // let result= x/y ;
//     console.log(x/y);
//     }
// }
// catch(error){
//   console.log("An Error has occured,below are the details");
//   console.log(error.name);

// }
 let filename="xyz.txt";
 try{
 if(filename.endsWith("txt")){
    throw new Error("file formate not supported")
 }
}
catch(error){
   console.log(error.name)
   console.log(error.message)
}