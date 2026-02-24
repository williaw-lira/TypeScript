import sequelize from './database/sequelize.js'
import Fastify from 'fastify'
import fastifyStatic from '@fastify/static'
import dotenv from 'dotenv'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

dotenv.config()

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = Fastify({
    logger: true,
})

// Servir arquivos estáticos
await app.register(fastifyStatic, {
    root: path.join(__dirname, 'public'),
})

// Rota raiz
app.get('/', async (request, reply) => {
    return reply.sendFile('index.html')
})

// Rota de login
app.get('/login', async (request, reply) => {
    return reply.sendFile('login.html')
})

// Rota de cadastro
app.get('/cadastro', async (request, reply) => {
    return reply.sendFile('cadastro.html')
})

// Rota de pesquisa
app.get('/pesquisa', async (request, reply) => {
    return reply.sendFile('pesquisa.html')
})

// Rota de admin
app.get('/admin', async (request, reply) => {
    return reply.sendFile('admin.html')
})

try {
    await sequelize.authenticate()
    console.log('Banco conectado')

    await sequelize.sync() 

    await app.listen({ port: 3000 })
    console.log('Servidor rodando em http://localhost:3000')
} catch (err) {
    console.error(err)
}