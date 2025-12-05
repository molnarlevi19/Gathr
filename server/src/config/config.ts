import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), "..", ".env") });

interface Config {
    serverPort: number;
    nodeEnv: string | undefined;
}

const config: Config = {
    serverPort: Number(process.env.SERVER_PORT),
    nodeEnv: process.env.NODE_ENV,
};

export default config;
