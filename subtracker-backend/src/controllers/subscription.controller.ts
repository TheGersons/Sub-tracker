import type { Request, Response } from 'express';
import { SubscriptionService } from '../services/subscription.service.ts';

export class SubscriptionController {
  private subscriptionService: SubscriptionService;

  constructor() {
    this.subscriptionService = new SubscriptionService();
  }

  getAllSubscriptions = async (request: Request, response: Response): Promise<void> => {
    try {
      const subscriptions = this.subscriptionService.getAllSubscriptions();
      response.json(subscriptions);
    } catch (error) {
      response.status(500).json({ error: 'Error al obtener las suscripciones' });
    }
  };

  getSubscriptionById = async (request: Request, response: Response): Promise<void> => {
    try {
      const { id } = request.params;
      const subscription = this.subscriptionService.getSubscriptionById(id);

      if (!subscription) {
        response.status(404).json({ error: 'Suscripción no encontrada' });
        return;
      }

      response.json(subscription);
    } catch (error) {
      response.status(500).json({ error: 'Error al obtener la suscripción' });
    }
  };

  createSubscription = async (request: Request, response: Response): Promise<void> => {
    try {
      const newSubscription = this.subscriptionService.createSubscription(request.body);
      response.status(201).json(newSubscription);
    } catch (error) {
      if (error instanceof Error) {
        response.status(400).json({ error: error.message });
      } else {
        response.status(500).json({ error: 'Error al crear la suscripción' });
      }
    }
  };

  updateSubscription = async (request: Request, response: Response): Promise<void> => {
    try {
      const { id } = request.params;
      const updatedSubscription = this.subscriptionService.updateSubscription(id, request.body);

      if (!updatedSubscription) {
        response.status(404).json({ error: 'Suscripción no encontrada' });
        return;
      }

      response.json(updatedSubscription);
    } catch (error) {
      if (error instanceof Error) {
        response.status(400).json({ error: error.message });
      } else {
        response.status(500).json({ error: 'Error al actualizar la suscripción' });
      }
    }
  };

  deleteSubscription = async (request: Request, response: Response): Promise<void> => {
    try {
      const { id } = request.params;
      const wasDeleted = this.subscriptionService.deleteSubscription(id);

      if (!wasDeleted) {
        response.status(404).json({ error: 'Suscripción no encontrada' });
        return;
      }

      response.status(204).send();
    } catch (error) {
      response.status(500).json({ error: 'Error al eliminar la suscripción' });
    }
  };
}
