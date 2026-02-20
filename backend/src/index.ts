import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express5';
import cors from 'cors';
import express from 'express';
import 'reflect-metadata';
import { buildSchema } from 'type-graphql';
import { buildContext } from './graphql/context';
import { AuthResolver } from './resolvers/auth.resolver';
import { CategoryResolver } from './resolvers/category.resolver';
import { TransactionResolver } from './resolvers/transaction.resolver';
import { UserResolver } from './resolvers/user.resolver';

const PORT = 4000;
const CLIENT_ORIGIN = 'http://localhost:5173';

const resolvers = [
  AuthResolver,
  UserResolver,
  CategoryResolver,
  TransactionResolver,
] as const;

async function bootstrap() {
  const app = express();

  app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));

  const schema = await buildSchema({
    resolvers: [...resolvers],
    validate: false,
    emitSchemaFile: './schema.graphql',
  });

  const server = new ApolloServer({ schema });
  await server.start();

  app.use(
    '/graphql',
    express.json(),
    expressMiddleware(server, { context: buildContext })
  );

  app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}/graphql`);
  });
}

bootstrap().catch((err) => {
  console.error('Falha ao iniciar o servidor:', err);
  process.exit(1);
});
