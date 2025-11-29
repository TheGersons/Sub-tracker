import { SubscriptionRepository } from '../repositories/subscription.repository.ts';
import type { Subscription, CreateSubscriptionDTO, UpdateSubscriptionDTO } from '../types/subscription.types.ts';

export class SubscriptionService {
  private subscriptionRepository: SubscriptionRepository;

  constructor() {
    this.subscriptionRepository = new SubscriptionRepository();
  }

  getAllSubscriptions(): Subscription[] {
    return this.subscriptionRepository.findAll();
  }

  getSubscriptionById(subscriptionId: string): Subscription | null {
    const subscription = this.subscriptionRepository.findById(subscriptionId);
    return subscription || null;
  }

  createSubscription(subscriptionData: CreateSubscriptionDTO): Subscription {
    this.validateSubscriptionData(subscriptionData);
    return this.subscriptionRepository.create(subscriptionData);
  }

  updateSubscription(subscriptionId: string, updateData: UpdateSubscriptionDTO): Subscription | null {
    if (Object.keys(updateData).length > 0) {
      this.validatePartialSubscriptionData(updateData);
    }
    return this.subscriptionRepository.update(subscriptionId, updateData);
  }

  deleteSubscription(subscriptionId: string): boolean {
    return this.subscriptionRepository.delete(subscriptionId);
  }

  private validateSubscriptionData(data: CreateSubscriptionDTO): void {
    if (!data.name || data.name.trim().length === 0) {
      throw new Error('El nombre de la suscripción es requerido');
    }

    if (data.price <= 0) {
      throw new Error('El precio debe ser mayor a 0');
    }

    if (data.paymentDate < 1 || data.paymentDate > 31) {
      throw new Error('El día de pago debe estar entre 1 y 31');
    }
  }

  private validatePartialSubscriptionData(data: UpdateSubscriptionDTO): void {
    if (data.name !== undefined && data.name.trim().length === 0) {
      throw new Error('El nombre de la suscripción no puede estar vacío');
    }

    if (data.price !== undefined && data.price <= 0) {
      throw new Error('El precio debe ser mayor a 0');
    }

    if (data.paymentDate !== undefined && (data.paymentDate < 1 || data.paymentDate > 31)) {
      throw new Error('El día de pago debe estar entre 1 y 31');
    }
  }
}
