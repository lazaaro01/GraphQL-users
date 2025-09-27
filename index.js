const { ApolloServer, gql } = require('apollo-server');
const { PrismaClient } = require('@prisma/client');
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { generateToken, getUserId } = require("./auth");

const prisma = new PrismaClient();

const typeDefs = gql`
  type User {
    id: ID!
    name: String!
    email: String!
  }

  type AuthPayload {
    token: String!
    user: User!
    }

  type Query {
    users: [User!]!
    user(id: ID!): User
    me: User
  }

  type Mutation {
    createUser(name: String!, email: String!, password: String!): User!
    login(email: String!, password: String!): AuthPayload!
    updateUser(id: ID!, name: String, email: String): User!
    deleteUser(id: ID!): User!
  }
`;

const resolvers = {
  Query: {
    users: async (_, __, { userId }) => {
      if (!userId) throw new Error("Não autenticado");
      return prisma.user.findMany();
    },
    user: async (_, { id }, { userId }) => {
      if (!userId) throw new Error("Não autenticado");
      return prisma.user.findUnique({ where: { id: Number(id) } });
    },
    me: async (_, __, { userId }) => {
      if (!userId) throw new Error("Não autenticado");
      return prisma.user.findUnique({ where: { id: userId } });
    },
  },
  Mutation: {
    createUser: async (_, { name, email, password }) => {
      const hashedPassword = await bcrypt.hash(password, 10);
      return prisma.user.create({
        data: { name, email, password: hashedPassword },
      });
    },
    login: async (_, { email, password }) => {
      const user = await prisma.user.findUnique({ where: { email } });
      if (!user) throw new Error("Usuário não encontrado");

      const valid = await bcrypt.compare(password, user.password);
      if (!valid) throw new Error("Senha inválida");

      const token = generateToken(user.id);
      return { token, user };
    },
    updateUser: async (_, { id, name, email }, { userId }) => {
      if (!userId) throw new Error("Não autenticado");
      return prisma.user.update({
        where: { id: Number(id) },
        data: { name, email },
      });
    },
    deleteUser: async (_, { id }, { userId }) => {
      if (!userId) throw new Error("Não autenticado");
      return prisma.user.delete({ where: { id: Number(id) } });
    },
  },
};

const server = new ApolloServer({ 
  typeDefs, 
  resolvers,
  context: ({req}) => {
    const token = req.headers.authorization || "";
    const userId = token ? getUserId(token.replace("Bearer ", "")) : null;
    return { userId };
  } 
});

server.listen().then(({ url }) => {
  console.log(`🚀 Servidor rodando em ${url}`);
});