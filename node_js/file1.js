// function sqaure(n){
//     return n*n;
// }
// console.log(sqaure(4));
// console.log(__dirname);
// console.log(__filename);

const prompt=require(`prompt-sync`)();

// const name=prompt('What is your name?');
// console.log(`Welcome ${name} !`);


// function table(){
//     const name=prompt('enter any number');
// for(let i=0;i<=10;i++){
//     console.log(`${name} X ${i}=${name*i}`);
//     console.log();
// }
// }
// table();

// var fs=require("fs");

// function readData(err,data){
//     console.log(data);
// }
// fs.readFile('data.json','utf8',readData);

//var fs=require("fs");

 //var writeStream=fs.createWriteStream("sample.txt");
// writeStream.write("Hii,this is simple text file.\n");
// writeStream.write("Thank you");
// writeStream.end();

// function table(){
//     const name=prompt('enter any number');
//     let output="";
// for(let i=0;i<=10;i++){
//     output+=`${name} X ${i}=${name*i}\n`;
// }
// return output;
// }

// var writeStream=fs.createWriteStream("table.txt");
// writeStream.write(table());
// writeStream.end();

// const fs = require("fs");
// const data = "\nAdd this line to the file";

// fs.appendFile("sample.txt", data, "utf8", function (err) {
//   if (err) {
//     throw err;
//   } else {
//     console.log("Data is appended to file successfully!");
//   }
// });

// const fs=require("fs");
// function table() {
//   const num = Number(prompt("enter any number: "));
//   let output = "\n";

//   for (let i = 0; i <= 10; i++) {
//     output += `${num} X ${i} = ${num * i}\n`;
//   }

//   fs.appendFile("sample.txt", output, "utf8", function (err) {
//     if (err) {
//       throw err;
//     }
//     console.log("data has been appended!");
//   });

//   return output;
// }
// table();

// var i=0;
// console.log(i);
// const timer=setInterval(function(){
//     i++;
//     console.log(i);
//     if(i==5){
//     clearInterval(timer);}
// },1000);

// setTimeout(function(){
//     console.log("hey ! appears aftr 3 secs..");
// },3000);

// var rec=function(){
//     console.log("hey! rec printing ...");
//     setTimeout(rec,1000);
// }
// rec();

// setInterval(() => {
//   console.clear();
//   const now = new Date();
//   console.log(now.toLocaleTimeString());
// }, 1000);

// setInterval(() => {
//   const time = new Date().toLocaleTimeString();
//   process.stdout.write(`\r${time}`);
// }, 1000);

// var time=setInterval(TimeRanges,1000);
// function timer(){
//     var d=new Date();
//     hh=d.getHours();
//     mm=d.getMinutes();
//     ss=d.getSeconds();
//     console.log(`${hh}`)
// }

// function mul(){
//     const num=prompt("enter no: ");
//     let pro="";
//     for(let i=0;i<=10;i++){
//         pro+=`${num} X ${i}=${num*i}\n`;
//     }
//     console.log(pro);
// }
// mul();


//console.log(Math.floor(Math.random()*11));

// let arr=['1','2','3','4','5'];
// let random=Math.floor(Math.random()*arr.length);
// console.log(arr[random]);

// const names=['Ram','krish','Alok','Geeta','devi'];

// setInterval(function(){
//     var rand=Math.floor(Math.random()*names.length)
//     process.stdout.write(`${names[rand]}\r`);
// },1000);

// const names = ['Ram', 'krish', 'Alok', 'Geeta', 'devi'];
// let count = 0;

// const timer = setInterval(function () {
//   const rand = Math.floor(Math.random() * names.length);
//   process.stdout.write(`${name}    \r`);
//   if (names[rand]=== 'Ram') {
//     count++;
//     if (count === 2) {
//       clearInterval(timer);
//       process.stdout.write('\n');
//     }
//   }
// }, 1000);

// const fs=require("fs");
// function table() {
//   const num = Number(prompt("enter any number: "));
//   let i = 0;

//   const timer = setInterval(() => {
//     if (i > 10) {
//       clearInterval(timer);
//       return;
//     }
//     console.log(`${num} X ${i} = ${num * i}`);
//     i++;
//   }, 1000);
// }
// table();

// const fs=require('fs');
// var filename='sample.txt';

// // const data=fs.readFileSync(filename,{encoding:'utf8'});
//  const data=fs.readFileSync(filename);
// console.log(data.toString());
// //console.log(data);

// const fs=require('fs');
// var filename='sample.txt';
// let data="This is inserted via node js!";

// fs.writeFileSync(filename,data);
// console.log(`Data written successfully in ${filename}\n`)

// const fs = require("fs");
// const filename = "sample.txt";
// const count = Number(prompt("users:"));

// let data = "";
// for (let i = 1; i <= count; i++) {
//   data += `user ${i}\n`;
// }
// fs.writeFileSync(filename, data, "utf8",{flag:"a"});
// // fs.writeFileSync(filename, data, "utf8",{flag:"w"});
// console.log(`Data written successfully in ${filename}\n`);

const fs = require("fs");
const filename = prompt("Enter file name: ").trim();
const data = prompt("Enter data to append: ");

fs.appendFile(filename, `${data}\n`, "utf8", function (err) {
  if (err) {
    throw err;
  }
  console.log(`${filename} created successfully!`);
});