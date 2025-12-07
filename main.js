//Assignment 2:

const { log, error } = require("node:console");

//question 1

// function getDir(){

//     const path = require("node:path");
//     console.log({__dirname} ,{ __filename});

// }
//====================================================================

//question 2
// const path = require("node:path");
// function getFileName(p){
//     console.log({ dir : path.basename(p)} );
// }
//====================================================================

//question 3
// const path = require("node:path");
// function ctreateDir(obj){
//     formate(obj);
// }
//====================================================================

//question 4

// const path = require("node:path");
// function getFileExt(p){
//     console.log({ ext : path.extname(p)} );
// }
//====================================================================

//question 5
// const path = require("node:path");
// function parses(string){
//    const obj =  path.parse(string);
//     console.log( {name : obj.name , ext : obj.ext})
// }
//====================================================================

//question 6
//  const path = require("node:path");
// function cheeck (p){
//     return path.isAbsolute(p);
// }
//====================================================================

//question 7
// const path = require("path");
// function join2(...segments) {
//   return path.join(...segments);
// }
//====================================================================

//question 8
// const path = require("path");
// function resolvePath(p) {
//   return path.resolve(p);
// }
//====================================================================

//question 9

// const path = require("path");
// function join2(p1,p2) {
//   return path.join(p1,p2);
// }
//====================================================================

//question 10
// const path = require("path");
// const fs = require("fs")

// const p = path.join(__dirname, "/file.txt");
// function deleteAsync (p){

//  if(fs.existsSync(p)){

//    fs.unlink(p , (err) =>{
//         if (err){
//             console.log(err);
//         }
//         console.log(`${path.basename(p)} is deleted.`);
//     }

// )
//  }
//  else{
//     console.log("The File is already deleted");
//  }
// }
//====================================================================

//question 11

// const fs = require("fs");
// function createFolderSync(folder) {
//   fs.mkdirSync(folder, { recursive: true });
//   console.log("DOne");
// }

//====================================================================

//question 12
// const { EventEmitter } = require("node:events");
// const event = new EventEmitter();
// event.on("start" , () => {
//   console.log("Welcome event triggered!") ;
// })
// event.emit("start");
//====================================================================



//question 13
// const { EventEmitter } = require("node:events");
// const event = new EventEmitter();
// event.on("start" , (para) => {
//   console.log("“User logged in: ", para) ;
// })
// event.emit("start" , "moaz");
//====================================================================



//question 14

// const fs = require("fs");

// function readSync(p) {
//   const data = fs.readFileSync(p, {encoding : "utf-8"} );
//   console.log(`the file content => "${data}"`);
// }

// readSync("file directory")
//====================================================================





//question 15

// const fs = require("node:fs");

// function writeAsync(p, content) {

//   fs.writeFile(p, content, (err) => {

//     if (err) {
// return console.log(err)
// };

//     console.log("Async Saved");
//   });
// }
//====================================================================



//question 16

// const fs = require("node:fs");

// function dirExists(p) {
//   return fs.existsSync(p);
// }
//====================================================================


//question 17

// const os = require("node:os");

// function getOS() {
//   return {
//     Platform: os.platform(),
//     Arch: os.arch()
//   };
// }

//note that the last question is from chat jpt.
