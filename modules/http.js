const http = require("http");

const port = 8080;

const server = http.createServer((request, response) => {
  if (request.url === "/home") {
    response.writeHead(200, {
      "Content-Type": "text/html",
    });
    response.end("<h1>Home page</h1>");
  }

  if (request.url === "/users") {
    const users = [
      {
        name: "John Due",
        email: "johndue@proton.me",
      },
      {
        name: "Jane Doe",
        email: "janedoe@proton.me",
      },
    ];

    const usersFormatted = JSON.stringify(users);

    response.writeHead(200, { "Content-Type": "application/json" });
    response.end(usersFormatted);
  }
});

server.listen(port, () => console.log(`Rodando na porta ${port}!`));
