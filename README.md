# FSC NodeJS

## What is the objective of this project?

The objective of this project is build a simple API Restful to manage users, using Node.js, Express and MongoDB.

## Versions

- Node.js: 22.x

## How to run the project?

1. Clone the repository:

```bash
git clone
```

2. Navigate to the project directory:

```bash
cd fsc-nodejs
```

3. Install the dependencies:

```bash
npm install
```

4. Create a `.env` file in the root directory and add your MongoDB connection string:

```env
MONGODB_URI=mongodb://localhost:27017/fsc-nodejs
```

5. Start the project in development mode:

```bash
npm run start:dev
```

## Copy the QUIZ.md text and paste it into the AI to review the consept of the project.

```md
# FSC NodeJS Quiz
## Quiz on FSC NodeJS Project
This quiz is designed to test your understanding of the FSC NodeJS project. Answer the following questions based on the project documentation and your knowledge of Node.js.

## Quiz Questions

📝 Perguntas de Revisão - FSC NodeJS

### **1. Conceitos Fundamentais**
Qual é o propósito principal do projeto FSC NodeJS e quais tecnologias principais ele utiliza?

### **2. Gerenciamento de Dependências**
Quais são as principais dependências do projeto listadas no `package.json` e qual a diferença entre `dependencies` e `devDependencies`?

### **3. Scripts NPM**
Qual comando deve ser executado para iniciar o projeto em modo de desenvolvimento e qual ferramenta é utilizada para auto-reload?

### **4. Conexão com Banco de Dados**
Como é configurada a conexão com o MongoDB no projeto? Explique o papel do arquivo `connect.js` e das variáveis de ambiente.

### **5. Modelo de Dados**
Descreva a estrutura do modelo `User` definido em `user.model.js`. Quais são os campos obrigatórios e suas validações?

### **6. Framework Web**
Qual framework web é utilizado no projeto e em qual porta o servidor é executado por padrão?

### **7. Template Engine**
Qual template engine é configurado no Express e onde estão localizados os arquivos de view?

### **8. Middleware**
Explique o funcionamento do middleware personalizado implementado no arquivo `express.js`. Que informações ele registra no console?

### **9. Rotas GET**
Quais são as duas rotas GET implementadas para usuários e qual a diferença entre elas em termos de resposta?

### **10. CRUD Operations**
Liste todos os métodos HTTP implementados para o recurso "users" e explique brevemente o que cada um faz.

### **11. Manipulação de Parâmetros**
Como são capturados e utilizados os parâmetros de rota (como `:id`) nas operações de busca, atualização e exclusão de usuários?

### **12. Tratamento de Erros**
Como está implementado o tratamento de erros nas rotas da API? Qual status code é retornado em caso de erro?

### **13. Classes em JavaScript**
Analisando o arquivo `person.js`, como é implementada uma classe em JavaScript e como funciona o sistema de módulos do Node.js?

### **14. Estrutura de Arquivos**
Descreva a organização das pastas do projeto. Onde estão localizados os modelos, views, módulos e configurações de banco de dados?

### **15. Configuração de Ambiente**
Por que é importante usar variáveis de ambiente para credenciais do banco de dados e qual biblioteca é utilizada para carregá-las no projeto?

```
⭐ Ps: Google Gemini was the AI how responded better to create the quiz questions.

## License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details
