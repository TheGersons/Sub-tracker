import database from '../config/database.ts';
import type { Subscription, CreateSubscriptionDTO, UpdateSubscriptionDTO } from '../types/subscription.types.ts';
import { randomUUID } from 'crypto';

export class SubscriptionRepository {
  findAll(): Subscription[] {
    const selectAllStatement = database.prepare('SELECT * FROM subscriptions ORDER BY createdAt DESC');
    return selectAllStatement.all() as Subscription[];
  }

  findById(subscriptionId: string): Subscription | undefined {
    const selectByIdStatement = database.prepare('SELECT * FROM subscriptions WHERE id = ?');
    return selectByIdStatement.get(subscriptionId) as Subscription | undefined;
  }

  create(subscriptionData: CreateSubscriptionDTO): Subscription {
    const subscriptionId = randomUUID();
    const currentTimestamp = new Date().toISOString();

    const insertStatement = database.prepare(`
      INSERT INTO subscriptions (id, name, price, currency, frequency, paymentDate, createdAt, updatedAt)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    insertStatement.run(
      subscriptionId,
      subscriptionData.name,
      subscriptionData.price,
      subscriptionData.currency,
      subscriptionData.frequency,
      subscriptionData.paymentDate,
      currentTimestamp,
      currentTimestamp
    );

    return this.findById(subscriptionId)!;
  }

  update(subscriptionId: string, updateData: UpdateSubscriptionDTO): Subscription | null {
    const existingSubscription = this.findById(subscriptionId);
    
    if (!existingSubscription) {
      return null;
    }

    const updatedTimestamp = new Date().toISOString();
    
    const updateStatement = database.prepare(`
      UPDATE subscriptions
      SET name = ?,
          price = ?,
          currency = ?,
          frequency = ?,
          paymentDate = ?,
          updatedAt = ?
      WHERE id = ?
    `);

    updateStatement.run(
      updateData.name ?? existingSubscription.name,
      updateData.price ?? existingSubscription.price,
      updateData.currency ?? existingSubscription.currency,
      updateData.frequency ?? existingSubscription.frequency,
      updateData.paymentDate ?? existingSubscription.paymentDate,
      updatedTimestamp,
      subscriptionId
    );

    return this.findById(subscriptionId)!;
  }

  delete(subscriptionId: string): boolean {
    const deleteStatement = database.prepare('DELETE FROM subscriptions WHERE id = ?');
    const deletionResult = deleteStatement.run(subscriptionId);
    return deletionResult.changes > 0;
  }
}
