const fs =require("fs");
// synchronous call 
//its create file test.txt and wnter hey there in it
//fs.writeFileSync('./test.txt','hey there');
//async call

//fs.writeFile('./test.txt','hey there don',(err)=>{});

// i want to read file
// const result=fs.readFileSync('./contacts.txt','utf-8')
// console.log(result)

//async
// fs. readFile('./contacts.txt','utf-8',(err,result)=>{
//     if(err){
//         console.log("Error",err);
//     }
//     else{
//         console.log(result);
//     }
// 

// synchronous call
//its create file test.txt and wnter hey there in it
//fs.writeFileSync('./test.txt','hey there');
//async call

//fs.writeFile('./test.txt','hey there don',(err)=>{});

// i want to read file
// const result=fs.readFileSync('./contacts.txt','utf-8')
// console.log(result)

//async
// fs. readFile('./contacts.txt','utf-8',(err,result)=>{
//     if(err){
//         console.log("Error",err);
//     }
//     else{
//         console.log(result);
//     }
//
fs.appendFileSync("./test.txt", new Date().toLocaleString());
//copy file
fs.cpSync("./test.txt","./copy.txt")

//delete
fs.unlinkSync('./copy.txt');

//statistics
console.log(fs.statSync('./test.txt'))

