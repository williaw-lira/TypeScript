import dotenv from 'dotenv';
import { DataTypes } from 'sequelize';
import sequelize from '../database/sequelize.js';
dotenv.config();
const Login = sequelize.define('login', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    username: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
});
export default Login;
