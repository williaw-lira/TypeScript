import sequelize from './database/sequelize.js';
import Fastify from 'fastify';
const app = Fastify({
    logger: true,
});
try {
    await sequelize.authenticate();
    console.log('Banco conectado');
    await sequelize.sync(); // cria tabelas se não existirem
    await app.listen({ port: 3000 });
}
catch (err) {
    console.error(err);
}
