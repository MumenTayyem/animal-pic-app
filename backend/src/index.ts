import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import config from './config';
import errorHandler from './api/middleware/errorHandler';
import imageRoutes from './api/routes/image';
import healthRoutes from './api/routes/health';
import filesRoutes from './api/routes/files';

const app = express();

app.use(cors({ origin: config.corsOrigin }));

app.use(express.json());

app.use('/', healthRoutes);

app.use('/files', filesRoutes);

app.use('/api', imageRoutes);

app.use(errorHandler);

mongoose
	.connect(config.mongoUri)
	.then(() => {
		console.log('Connected to MongoDB');

		app.listen(config.port, () => {
			console.log(`Animal Picture app running on port ${config.port}`);
		});
	})
	.catch((err) => {
		console.error('MongoDB connection error:', err);
		process.exit(1);
	});
