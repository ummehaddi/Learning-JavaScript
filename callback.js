// // callback
// function sayhello(name,callback){
//     console.log("hello"+name);
//     callback();
// }
// function saybye() {
//     console.log("welcome");
    
// }
// sayhello("aisha",saybye);
//  function b (noor,callback) {
//     console.log("hey"+noor);
//     callback()
//  }
//  function c() {
//     console.log("who are you");
    
//  }
//  b("hello",c)

// function v(name,callback) {
//     console.log("hello",name);
//    callback();
// }
// function hey() {
//     console.log("bye");
    
// }
// v("noor",hey)

             // // (Anonymous Function as Callback)

// // function greetuser(callback) {
// //     console.log("Welcome Aisha");
// //     callback();
// // }
// // greetuser(function(){
// //     console.log("Take care,bye");
    
// // })

// function greetuser(callback) {
//     console.log("hello noor");
//     callback();
// }
// greetuser(function(){
//     console.log("where are you");
    
// })
// // function greetuser(callback) {
// //     console.log("Welcome Aisha");
// //     callback();
// // }
// // greetuser(function () {
// //    console.log("Take care","bye");
    
// // })

// function greetuser(callback) {
//     console.log("Welcome Aisha");
//     callback()
// }
// greetuser(function() {
//     console.log("Take care","bye");
    
// })

// // Real-life Example (setTimeout ke sath)
// console.log("start");
// setTimeout(function(){
//     console.log("Hello AISHA ");
    
// },2000);
// console.log("End");


// function welcomehome(name,callback) {
//     console.log("mydear"+name);
//     callback();    
// }
// function mycutie () {
//     console.log("welcomehome");
    
//     }
// welcomehome("aisha",mycutie)


// function text(note,callback){
// console.log("show"+note);
// callback();
// }
// function write() {
//     console.log("doesnotshow");
    

// }
// text("diary",write)



// function greetuser(callback) {
//     console.log("this world is cruel");
//     callback();
// }
// greetuser(function () {
//     console.log("i wanna also be strong");
    
// });

// function greetuser(callback){
//     console.log("I want to peace");
//     callback();
// }
// greetuser(function () {
//     console.log("I want to live ");
    
// })

// promises
// let oldpromise=new Promise((resolve, reject) => {
//     let old=true;
//     if (old){
//         resolve("old promises break");
//     }else{
//         reject("new promises also break");
//     }
// })
// oldpromise
// .then(function(result){
// console.log(result);

// })
// .catch( function (error){
// console.log(error);

// })
// let breakpromise=new Promise((resolve, reject) => {
//     let breakpromise=true;
//     if (breakpromise) {
//         resolve("yes we break the promise");
//     }else{
//         reject("no breake the promise");
//     }
// })
// breakpromise
// .then( function (message){
// console.log(message);
// })
//  .catch(function(error) {
//    console.log(error);
    
//  })



// let mypromise=new Promise((resolve, reject) => {
//     let sucess=false;
//     if (sucess){
//         resolve("Taskcomplete");
//     }else{
//         reject("Task failed");
//     }
// });
// mypromise
// .then(function(result) {
//     console.log(result);
    
// })
// .catch(function(error) {
//     console.log(error);
    
// })

// let mypromise=new Promise((resolve, reject) => {
//     let sucess=true;
//     if (sucess) {
//         resolve("Task completed");
//     }else{
//         reject("Task failed");
//     }

// });
// mypromise
// .then(function(result) {
//     console.log(result);
    
// })
// .catch(function (error) {
//     console.log(error);
    
// })

// let promise=new Promise((resolve, reject) => {
//     let sucess=true;
//     if(sucess){
//     resolve("taskcomplete");
//     }else{
//         reject("task failed");

// }
// })
// promise
// .then( function (message){
// console.log(message);
// })
// .catch(function (error) {
//     console.log(error);
    
// })
             // Fecth api key
// const response = await fetch("https://example.org/post", {
//   method: "POST",
//   // …
// });
// fetch('https://jsonplaceholder.typicode.com/todos/1')
//       .then(response => response.json())
//       .then(json => console.log(json))
//       {}
// async function text () {
    
// }
//       const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
//   method: "POST",
//   headers: {
//     "Content-Type": "application/x-www-form-urlencoded",
//   },
//   // Automatically converted to "username=example&password=password"
//   body: new URLSearchParams({ username: "noor", password: "12345" }),
//   // …
// })
// const data=await response.json()
// console.log(data);

// const myHeaders = new Headers();
// myHeaders.append("Content-Type", "application/json");

// const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
//   method: "POST",
//   headers: myHeaders,
//   body: JSON.stringify({ username: "noor" }),
//   // …
// });
// const data=await response.json();
// console.log(data);


// console.log(1)
// console.log(2)


// async function getData() {
//     const data =  await fetch('https://jsonplaceholder.typicode.com/todos/1'), {
//         method:"put"
//     })

//     console.log(data)
// }
// console.log(getData())

// console.log(3)

// async function getData() {
//     const data=await fetch("https://jsonplaceholder.typicode.com/todos/1",{
//         method:"put"
//     })
//     console.log(data)
//     console.log(getData());
    

// }
/**
 * get : khali data leta ha 
 * 
 * post : wo data deta bhi ha or leta bhi 
 * 
 * patch : jo ha data update krta lakin entire record update nahi krta sirf thora part
 * 
 * put : jo ha entire record update kr da ga
 * 
 * delete : record ko delete kr da ga
 * 
 */


