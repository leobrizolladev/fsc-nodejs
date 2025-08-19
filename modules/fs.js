const fs = require("fs");
const path = require("path");

const newDir = path.join(__dirname, "test");
// /Users/leonardo.brizolla/dev/fsc-nodejs/modules/teste
const newFile = path.join(__dirname, "/test", "test.txt");

// cria pasta
// NAO sobre-escreve a pasta ja criada
// fs.mkdir(newDir, (error) => {
//   if (error) return console.log("Dir created error:", error);
//   console.log("Dir created with success!");
// });

// cria arquivo
// SIM sobre-escreve o arquivo criado
// Eh async
fs.writeFile(newFile, "Hello Node.JS! ", (error) => {
  if (error) return console.log("Error to created the file:", error);

  console.log("File created with success!");

  // adiciona a um arquivo
  fs.appendFile(newFile, "Hello appendFile", (error) => {
    if (error) return console.log("Error to append file:", error);
    console.log("Success to append file!");
  });

  // ler arquivo
  fs.readFile(newFile, "utf8", (error, data) => {
    if (error) return console.log("Erro to read file:", error);
    console.log("Success to read file!", data);
  });
});
