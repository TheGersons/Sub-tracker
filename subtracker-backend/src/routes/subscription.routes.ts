import { Router } from 'express';
import { SubscriptionController } from '../controllers/subscription.controller.ts';

const subscriptionRouter = Router();
const subscriptionController = new SubscriptionController();

subscriptionRouter.get('/', subscriptionController.getAllSubscriptions);
subscriptionRouter.get('/:id', subscriptionController.getSubscriptionById);
subscriptionRouter.post('/', subscriptionController.createSubscription);
subscriptionRouter.put('/:id', subscriptionController.updateSubscription);
subscriptionRouter.delete('/:id', subscriptionController.deleteSubscription);

export default subscriptionRouter;
