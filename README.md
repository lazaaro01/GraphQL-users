# GraphQL Users API

Este projeto é uma API de usuários utilizando **Node.js**, **Apollo Server** e **Prisma** com banco de dados **PostgreSQL**. Ele permite criar, consultar, atualizar e deletar usuários via GraphQL.

## Sumário

- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Configuração do Ambiente](#configuração-do-ambiente)
- [Modelagem do Banco de Dados](#modelagem-do-banco-de-dados)
- [Scripts Disponíveis](#scripts-disponíveis)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Como Rodar o Projeto](#como-rodar-o-projeto)
- [Exemplos de Queries e Mutations](#exemplos-de-queries-e-mutations)

---

## Tecnologias Utilizadas

- [Node.js](https://nodejs.org/)
- [Apollo Server](https://www.apollographql.com/docs/apollo-server/)
- [GraphQL](https://graphql.org/)
- [Prisma ORM](https://www.prisma.io/)
- [PostgreSQL](https://www.postgresql.org/)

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

---

## Scripts Disponíveis

- `npm start` — Inicia o servidor Apollo (adicione este script no `package.json` se desejar).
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

- **index.js**: Código principal do servidor Apollo e resolvers GraphQL.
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

## Exemplos de Queries e Mutations

### Consultar todos os usuários

```graphql
query {
  users {
    id
    name
    email
  }
}
```

### Consultar usuário por ID

```graphql
query {
  user(id: 1) {
    id
    name
    email
  }
}
```

### Criar usuário

```graphql
mutation {
  createUser(name: "Maria", email: "maria@email.com") {
    id
    name
    email
  }
}
```

### Atualizar usuário

```graphql
mutation {
  updateUser(id: 1, name: "Maria Silva", email: "maria.silva@email.com") {
    id
    name
    email
  }
}
```

### Deletar usuário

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
- O Prisma gerencia as conexões e operações com o banco de dados.

---

## Licença

Feito por Lázaro Vasconcelos para praticar o uso de GraphQL