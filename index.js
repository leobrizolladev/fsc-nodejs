// const { Person } = require("./person");
const connectToDatabase = require("./src/database/connect");

connectToDatabase()
  .then(() => console.log("✅ Conexão com o db realizada com sucesso!"))
  .catch((err) => console.log(`❌ ${err}`));

// require("./modules/path");
// require("./modules/fs");
// require("./modules/http");
require("./modules/express");

// const person = new Person("Leonardo Brizolla!");

// console.log(person.sayMyName());
