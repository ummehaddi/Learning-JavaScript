// async function getData() {
//     const data=await fetch("https://jsonplaceholder.typicode.com/todos/1",{
//         method:"get"
//     })
//     console.log(data)
    
    
// }
console.log(getData())
// Made FUNCTION
async function getData() {
// SEND REQUEST THROUGH API
    const response =await fetch("https://jsonplaceholder.typicode.com/todos/1");
// convert response in to jason(object )
    const data =await response.json();
// then consolelog print
    console.log(data);
    
}
// then call the function
getData()

  function sayhello(name){
    // if name is missing
try{
if(!name){
throw new Error("IMPORTANT NAME MENTIONED")
// create an error
}

console.log("Assalam o Alikhum",name)
// if everything is fine
}
catch (error){
    console.log("error is present",error.message);
    // handle the error
}
}
sayhello("Noor ul AIN");
// work fine
sayhello();
// will go to catch  **In short try-catch is used to prevent your program from crashing when errors happen,and instead hanndle them gracefully**

// function saybye(name) {
//     try{
//         if(!name){
//             throw new Error("IMP NAME MENTIONED")
//     }
//     console.log("AOA",name);
// }
// catch(error){
//     console.log("error is present",error.message);
    
// }

// }
// saybye("noor-ul-ain");
    // class student {
    //     constructor(name,age) {
    //         this.name=name;
    //         this.age=age;
    //     }
    
    // intro(){
    //     console.log(`my name is ${this.name} and i am ${this.age}year old`);
        
    //     }
    // }
    // // object 
    // let s1=new student("Ali,20");
    // let s2=new student("Sara,30");
    // s1.intro();
    // s2.intro();
// CONSTRUCTOR FUNCTION
    function Student(name,age) {
        this.name=name;
        this.age=age;
    }
    // ONLY ONE METHOD ADD IN  PROTOTYPE 
Student.prototype.intro=function(){
    console.log(`my name is ${this.name} and i am ${this.age}year old`);
    
}
// OBJECT
let s1=new Student("ALI",20);
let S2=new Student("SARA",30);
// CALL THE METHOD
s1.intro();
S2.intro();