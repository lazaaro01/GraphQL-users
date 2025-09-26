const { ApolloServer, gql } = require('apollo-server');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const typeDefs = gql`
  type User {
    id: ID!
    name: String!
    email: String!
  }

  type Query {
    users: [User!]!
    user(id: ID!): User
  }

  type Mutation {
    createUser(name: String!, email: String!): User!
    updateUser(id: ID!, name: String, email: String): User!
    deleteUser(id: ID!): User!
  }
`;

const resolvers = {
  Query: {
    users: async () => await prisma.user.findMany(),
    user: async (_, { id }) =>
      await prisma.user.findUnique({ where: { id: Number(id) } }),
  },
  Mutation: {
    createUser: async (_, { name, email }) => {
      try {
        return await prisma.user.create({
          data: { name, email },
        });
      } catch (error) {
        throw new Error("Erro ao criar usuário. Verifique se o email já existe.");
      }
    },

    updateUser: async (_, { id, name, email }) => {
      try {
        return await prisma.user.update({
          where: { id: Number(id) },
          data: { name, email },
        });
      } catch (error) {
        throw new Error("Erro ao atualizar usuário. Verifique se o ID existe.");
      }
    },

    deleteUser: async (_, { id }) => {
      try {
        return await prisma.user.delete({
          where: { id: Number(id) },
        });
      } catch (error) {
        throw new Error("Erro ao deletar usuário. Verifique se o ID existe.");
      }
    },
  },
};

const server = new ApolloServer({ typeDefs, resolvers });

server.listen().then(({ url }) => {
  console.log(`🚀 Servidor rodando em ${url}`);
});