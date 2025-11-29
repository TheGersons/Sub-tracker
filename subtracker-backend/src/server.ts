import express from 'express';
import cors from 'cors';
import subscriptionRouter from './routes/subscription.routes.ts';

const application = express();
const serverPort = process.env.PORT || 3000;

application.use(cors());
application.use(express.json());

application.use('/api/subscriptions', subscriptionRouter);

application.get('/api/health', (request, response) => {
  response.json({ status: 'OK', message: 'SubTracker API funcionando correctamente' });
});

application.listen(serverPort, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${serverPort}`);
  console.log(`📊 API disponible en http://localhost:${serverPort}/api`);
});
