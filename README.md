# GraphQL Users API

Este projeto é uma API de usuários utilizando **Node.js**, **Apollo Server**, **Prisma**, **JWT** para autenticação e **bcrypt** para hash de senhas, com banco de dados **PostgreSQL**. Ele permite criar, consultar, atualizar e deletar usuários via GraphQL, além de autenticar usuários de forma segura.

## Sumário

- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Configuração do Ambiente](#configuração-do-ambiente)
- [Modelagem do Banco de Dados](#modelagem-do-banco-de-dados)
- [Scripts Disponíveis](#scripts-disponíveis)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Como Rodar o Projeto](#como-rodar-o-projeto)
- [Autenticação JWT](#autenticação-jwt)
- [Exemplos de Queries e Mutations](#exemplos-de-queries-e-mutations)

---

## Tecnologias Utilizadas

- [Node.js](https://nodejs.org/)
- [Apollo Server](https://www.apollographql.com/docs/apollo-server/)
- [GraphQL](https://graphql.org/)
- [Prisma ORM](https://www.prisma.io/)
- [PostgreSQL](https://www.postgresql.org/)
- [jsonwebtoken (JWT)](https://github.com/auth0/node-jsonwebtoken)
- [bcrypt](https://github.com/kelektiv/node.bcrypt.js)

---

## Configuração do Ambiente

1. **Clone o repositório:**
   ```sh
   git clone <https://github.com/lazaaro01/GraphQL-users>
   cd graphql-users
   ```

2. **Instale as dependências:**
   ```sh
   npm install
   ```

3. **Configure o banco de dados:**
   - Crie um banco PostgreSQL chamado `graphql_users`.
   - Altere o arquivo [.env](.env) com sua string de conexão, por exemplo:
     ```
     DATABASE_URL="postgresql://usuario:senha@localhost:5432/graphql_users?schema=public"
     JWT_SECRET="sua_chave_secreta"
     ```

4. **Rode as migrações do Prisma:**
   ```sh
   npx prisma migrate deploy
   ```

---

## Modelagem do Banco de Dados

O modelo de usuário está definido em [prisma/schema.prisma](prisma/schema.prisma):

- **User**
  - `id` (Int, auto-incremento, chave primária)
  - `name` (String)
  - `email` (String, único)
  - `password` (String, hash da senha)

---

## Scripts Disponíveis

- `npm start` — Inicia o servidor Apollo.
- `npx prisma migrate deploy` — Aplica as migrações do banco.
- `npx prisma studio` — Interface visual para gerenciar dados.

---

## Estrutura do Projeto

```
.
├── .env
├── .gitignore
├── index.js
├── package.json
├── README.md
└── prisma/
    ├── schema.prisma
    └── migrations/
```

- **index.js**: Código principal do servidor Apollo, resolvers GraphQL, autenticação JWT e hash de senhas com bcrypt.
- **prisma/schema.prisma**: Definição do modelo de dados.
- **prisma/migrations/**: Migrações SQL geradas pelo Prisma.

---

## Como Rodar o Projeto

1. Certifique-se que o PostgreSQL está rodando.
2. Instale as dependências e rode as migrações.
3. Inicie o servidor:
   ```sh
   node index.js
   ```
4. Acesse o playground do Apollo Server em `http://localhost:4000/`.

---

## Autenticação JWT

- Ao criar ou autenticar um usuário, um token JWT é gerado.
- O campo `password` é armazenado como hash usando bcrypt.
- Para acessar rotas protegidas, envie o token JWT no header `Authorization`.

### Exemplo de Mutation de Login

```graphql
mutation {
  login(email: "maria@email.com", password: "senha123") {
    token
    user {
      id
      name
      email
    }
  }
}
```

### Exemplo de Mutation de Cadastro

```graphql
mutation {
  createUser(name: "Maria", email: "maria@email.com", password: "senha123") {
    id
    name
    email
  }
}
```

---

## Exemplos de Queries e Mutations

### Consultar todos os usuários (rota protegida)

```graphql
query {
  users {
    id
    name
    email
  }
}
```

### Consultar usuário por ID (rota protegida)

```graphql
query {
  user(id: 1) {
    id
    name
    email
  }
}
```

### Atualizar usuário (rota protegida)

```graphql
mutation {
  updateUser(id: 1, name: "Maria Silva", email: "maria.silva@email.com") {
    id
    name
    email
  }
}
```

### Deletar usuário (rota protegida)

```graphql
mutation {
  deleteUser(id: 1) {
    id
    name
    email
  }
}
```

---

## Observações

- O campo `email` é único, não é possível cadastrar dois usuários com o mesmo e-mail.
- O campo `password` é armazenado como hash usando bcrypt.
- O Prisma gerencia as conexões e operações com o banco de dados.
- JWT é utilizado para autenticação nas rotas protegidas.

---

## Licença

Feito por Lázaro Vasconcelos para praticar o uso de GraphQL, JWT e bcrypt.