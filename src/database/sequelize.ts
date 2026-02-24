import { Sequelize } from "sequelize"
import dotenv from "dotenv"
import path from "node:path"
import { fileURLToPath } from "node:url"

dotenv.config()

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(__dirname, '../../database.sqlite'),
    logging: false
})

export default sequelize
