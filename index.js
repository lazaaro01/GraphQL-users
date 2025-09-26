const { ApolloServer, gql } = require('apollo-server');

const typeDefs = gql `
   type User {
   id: ID!
   name: String!
   email: String!
   age: Int
   }
   
   type Query {
   users: [User!]!
   user(id: ID!): User
   age: Int
   }
   
   type Mutation {
   createUser(name: String!, email: String! age: Int!): User!
   updateUser(id: ID!, name: String, email: String age: Int!): User!
   deleteUser(id: ID!): Boolean!
   }
`;

let users = [
    { id: '1', name: "Lázaro", email: "lazaro14.vascon@gmail.com", age: 19 },
    { id: '2', name: "Pedro", email: "pedro14.vascon@gmail.com", age: 22 },
];

const resolvers = {
    Query: {
        users: () => users,
        user: (_, { id }) => users.find(user => user.id === id),
    },
    Mutation: {
        createUser: (_, { name, email, age }) => {
            const newUser = { id: String(users.length + 1), name, email, age };
            users.push(newUser);
            return newUser;
        },
    },
};

const server = new ApolloServer({ typeDefs, resolvers });

server.listen().then(({ url }) => {
    console.log(`🚀  Servidor rodando em ${url}`);
});