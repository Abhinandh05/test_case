import { Sequelize } from 'sequelize';
import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

export const sequelize = new Sequelize(
    process.env.DB_NAME || 'postgres',
    process.env.DB_USER || 'postgres',
    process.env.DB_PASSWORD || 'abhi',
    {
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT) || 5432,
        dialect: process.env.DB_DIALECT || 'postgres',
        dialectModule: pg,
        logging: false,

        // ⚡ High concurrency pooling
        pool: {
            max: 30,
            min: 5,
            acquire: 60000,
            idle: 20000
        },

        dialectOptions: {
            useUTC: false,
            prependSearchPath: true,
            statement_timeout: 5000,
            idle_in_transaction_session_timeout: 10000,

            // Very important for high load apps
            keepAlive: true
        }

    }
);   5

// Test connection
export const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log(' PostgreSQL Connected Successfully');
        return true;
    } catch (error) {
        console.error('Database Connection Error:', error);
        return false;
    }
};
