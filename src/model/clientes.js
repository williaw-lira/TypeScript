import dotenv from 'dotenv';
import { DataTypes } from 'sequelize';
import sequelize from '../database/sequelize.js';
dotenv.config();
const Cliente = sequelize.define('clientes', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    contato: {
        type: DataTypes.STRING,
        allowNull: false,
    },
});
// Filtro de clientes
const cliente = (nome, email, contato) => {
    const whereClause = {};
    if (nome) {
        whereClause.nome = nome;
    }
    if (email) {
        whereClause.email = email;
    }
    if (contato) {
        whereClause.contato = contato;
    }
    return Cliente.findAll({ where: whereClause });
};
const listaClientes = async () => {
    const user = process.env.ADMIN_USER;
    const password = process.env.ADMIN_PASSWORD;
    if (!user || !password) {
        console.error('Erro: Credenciais de administrador não configuradas.');
        return;
    }
    if (user === process.env.ADMIN_USER && password === process.env.ADMIN_PASSWORD) {
        try {
            const clientes = await Cliente.findAll();
            console.log('Clientes encontrados:', clientes);
            return clientes;
        }
        catch (err) {
            console.error('Erro ao buscar clientes:', err);
        }
    }
    else {
        console.error('Acesso negado: Credenciais inválidas.');
    }
};
const listaNomesClientes = async (nome) => {
    try {
        const clientes = await Cliente.findAll({
            where: { nome },
            attributes: ['nome'],
        });
        console.log('Nomes dos clientes encontrados:', clientes);
        return clientes;
    }
    catch (err) {
        console.error('Erro ao buscar nomes:', err);
    }
};
const listaEmailsClientes = async (email) => {
    try {
        const clientes = await Cliente.findAll({
            where: { email },
            attributes: ['email'],
        });
        console.log('Emails dos clientes encontrados:', clientes);
        return clientes;
    }
    catch (err) {
        console.error('Erro ao buscar emails:', err);
    }
};
const listaContatosClientes = async (contato) => {
    try {
        const clientes = await Cliente.findAll({
            where: { contato },
            attributes: ['contato'],
        });
        console.log('Contatos dos clientes encontrados:', clientes);
        return clientes;
    }
    catch (err) {
        console.error('Erro ao buscar contatos:', err);
    }
};
// CRUD de clientes
// CREATE
const createCliente = async (nome, email, contato) => {
    try {
        const novoCliente = await Cliente.create({
            nome,
            email,
            contato,
        });
        console.log('Cliente criado com sucesso!');
        return novoCliente;
    }
    catch (err) {
        console.error('Erro ao criar cliente:', err);
    }
};
// READ
const getClientes = async () => {
    try {
        const clientes = await Cliente.findAll();
        console.log('Clientes encontrados:', clientes);
        return clientes;
    }
    catch (err) {
        console.error('Erro ao buscar clientes:', err);
    }
};
// UPDATE
const updateCliente = async (id, nome, email, contato) => {
    try {
        await Cliente.update({
            nome,
            email,
            contato,
        }, {
            where: { id },
        });
        console.log('Cliente atualizado com sucesso!');
    }
    catch (err) {
        console.error('Erro ao atualizar cliente:', err);
    }
};
// DELETE
const deleteCliente = async (id) => {
    try {
        await Cliente.destroy({
            where: { id },
        });
        console.log('Cliente deletado com sucesso!');
    }
    catch (err) {
        console.error('Erro ao deletar cliente:', err);
    }
};
export default {
    cliente,
    createCliente,
    getClientes,
    updateCliente,
    deleteCliente,
    listaClientes,
    listaNomesClientes,
    listaEmailsClientes,
    listaContatosClientes,
};
