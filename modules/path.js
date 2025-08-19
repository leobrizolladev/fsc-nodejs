const path = require("path");

// nome do arquivo atual
console.log(path.basename(__filename));
// ex: path.js

// nome da pasta atual
console.log(path.basename(__dirname));
// ex: modules

// nome do caminho da pasta atual
console.log(path.dirname(__filename));
// ex: /Users/leonardo.brizolla/dev/fsc-nodejs/modules

// nome da extensão do arquivo atual
console.log(path.extname(__filename));
// ex: .js

// cria objeto path
console.log(path.parse(__filename));
// ex:
// {
//   root: '/',
//   dir: '/Users/leonardo.brizolla/dev/fsc-nodejs/modules',
//   base: 'path.js',
//   ext: '.js',
//   name: 'path'
// }

// junta caminhos de arquivos
console.log(path.join(__dirname, "test", "test.html"));
// ex: /Users/leonardo.brizolla/dev/fsc-nodejs/modules/test/test.html
