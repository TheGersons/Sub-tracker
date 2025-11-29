import { ref, computed, onMounted } from 'vue';
import type { Subscription } from '../types/Subscription';
import { Currency, Frequency } from '../types/Subscription';

const API_BASE_URL = 'http://localhost:3000/api';
const EXCHANGE_RATE_USD_TO_HNL = 26;

export function useSubscriptions() {
  const subscriptions = ref<Subscription[]>([]);
  const isLoading = ref(false);
  const errorMessage = ref<string | null>(null);

  const fetchSubscriptions = async () => {
    isLoading.value = true;
    errorMessage.value = null;
    
    try {
      const response = await fetch(`${API_BASE_URL}/subscriptions`);
      if (!response.ok) throw new Error('Error al cargar las suscripciones');
      
      const data = await response.json();
      subscriptions.value = data;
    } catch (error) {
      errorMessage.value = error instanceof Error ? error.message : 'Error desconocido';
      console.error('Error fetching subscriptions:', error);
    } finally {
      isLoading.value = false;
    }
  };

  const addSubscription = async (subscription: Omit<Subscription, 'id' | 'createdAt' | 'updatedAt'>) => {
    isLoading.value = true;
    errorMessage.value = null;

    try {
      const response = await fetch(`${API_BASE_URL}/subscriptions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(subscription)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Error al crear la suscripción');
      }

      const newSubscription = await response.json();
      subscriptions.value.push(newSubscription);
    } catch (error) {
      errorMessage.value = error instanceof Error ? error.message : 'Error desconocido';
      throw error;
    } finally {
      isLoading.value = false;
    }
  };

  const updateSubscription = async (id: string, updatedSubscription: Omit<Subscription, 'id' | 'createdAt' | 'updatedAt'>) => {
    isLoading.value = true;
    errorMessage.value = null;

    try {
      const response = await fetch(`${API_BASE_URL}/subscriptions/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedSubscription)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Error al actualizar la suscripción');
      }

      const updated = await response.json();
      const subscriptionIndex = subscriptions.value.findIndex(sub => sub.id === id);
      if (subscriptionIndex !== -1) {
        subscriptions.value[subscriptionIndex] = updated;
      }
    } catch (error) {
      errorMessage.value = error instanceof Error ? error.message : 'Error desconocido';
      throw error;
    } finally {
      isLoading.value = false;
    }
  };

  const deleteSubscription = async (id: string) => {
    isLoading.value = true;
    errorMessage.value = null;

    try {
      const response = await fetch(`${API_BASE_URL}/subscriptions/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Error al eliminar la suscripción');
      }

      subscriptions.value = subscriptions.value.filter(sub => sub.id !== id);
    } catch (error) {
      errorMessage.value = error instanceof Error ? error.message : 'Error desconocido';
      throw error;
    } finally {
      isLoading.value = false;
    }
  };

  const convertToHNL = (price: number, currency: Currency): number => {
    return currency === Currency.USD ? price * EXCHANGE_RATE_USD_TO_HNL : price;
  };

  const normalizeToMonthly = (price: number, frequency: Frequency): number => {
    return frequency === Frequency.ANNUAL ? price / 12 : price;
  };

  const totalMonthlyExpense = computed(() => {
    return subscriptions.value.reduce((total, subscription) => {
      const priceInHNL = convertToHNL(subscription.price, subscription.currency);
      const monthlyPrice = normalizeToMonthly(priceInHNL, subscription.frequency);
      return total + monthlyPrice;
    }, 0);
  });

  onMounted(() => {
    fetchSubscriptions();
  });

  return {
    subscriptions,
    isLoading,
    errorMessage,
    fetchSubscriptions,
    addSubscription,
    updateSubscription,
    deleteSubscription,
    totalMonthlyExpense
  };
}
