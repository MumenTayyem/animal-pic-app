import path from 'node:path';
import dotenv from 'dotenv';

const projectRoot = path.resolve(__dirname, '..');

dotenv.config({ path: path.join(projectRoot, '.env') });

const config = {
	port: Number(process.env.PORT) || 3000,
	uploadDir: path.resolve(projectRoot, process.env.UPLOAD_DIR || './uploads'),
	mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/camunda',
	corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:4200',
};

export default config;
