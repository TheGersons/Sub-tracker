<script setup lang="ts">
import { ref, watch } from 'vue';
import type { Subscription } from '../types/Subscription';
import { Currency, Frequency } from '../types/Subscription';

interface SubscriptionFormProps {
  editingSubscription?: Subscription | null;
}

interface SubscriptionFormEmits {
  (event: 'submit', subscription: Omit<Subscription, 'id' | 'createdAt' | 'updatedAt'>): void;
  (event: 'cancel'): void;
}

const props = defineProps<SubscriptionFormProps>();
const emit = defineEmits<SubscriptionFormEmits>();

const subscriptionName = ref('');
const subscriptionPrice = ref<number | null>(null);
const subscriptionCurrency = ref<Currency>(Currency.HNL);
const subscriptionFrequency = ref<Frequency>(Frequency.MONTHLY);
const subscriptionPaymentDate = ref<number>(1);

const isEditing = ref(false);

watch(() => props.editingSubscription, (newValue) => {
  if (newValue) {
    subscriptionName.value = newValue.name;
    subscriptionPrice.value = newValue.price;
    subscriptionCurrency.value = newValue.currency;
    subscriptionFrequency.value = newValue.frequency;
    subscriptionPaymentDate.value = newValue.paymentDate;
    isEditing.value = true;
  }
}, { immediate: true });

const resetForm = () => {
  subscriptionName.value = '';
  subscriptionPrice.value = null;
  subscriptionCurrency.value = Currency.HNL;
  subscriptionFrequency.value = Frequency.MONTHLY;
  subscriptionPaymentDate.value = 1;
  isEditing.value = false;
};

const handleSubmit = () => {
  if (!subscriptionName.value || subscriptionPrice.value === null || subscriptionPrice.value <= 0) {
    alert('Por favor completa todos los campos correctamente');
    return;
  }

  const subscription: Omit<Subscription, 'id' | 'createdAt' | 'updatedAt'> = {
    name: subscriptionName.value,
    price: subscriptionPrice.value,
    currency: subscriptionCurrency.value,
    frequency: subscriptionFrequency.value,
    paymentDate: subscriptionPaymentDate.value
  };

  emit('submit', subscription);
  resetForm();
};

const handleCancel = () => {
  resetForm();
  emit('cancel');
};
</script>

<template>
  <div class="bg-white rounded-lg shadow-md p-6 mb-6">
    <h2 class="text-2xl font-bold text-gray-800 mb-4">
      {{ isEditing ? 'Editar Suscripción' : 'Nueva Suscripción' }}
    </h2>
    
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          Nombre de la suscripción
        </label>
        <input
          v-model="subscriptionName"
          type="text"
          placeholder="Ej: Netflix, Spotify, Gym"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Precio
          </label>
          <input
            v-model.number="subscriptionPrice"
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Moneda
          </label>
          <select
            v-model="subscriptionCurrency"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option :value="Currency.HNL">HNL (Lempiras)</option>
            <option :value="Currency.USD">USD (Dólares)</option>
          </select>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Frecuencia
          </label>
          <select
            v-model="subscriptionFrequency"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option :value="Frequency.MONTHLY">Mensual</option>
            <option :value="Frequency.ANNUAL">Anual</option>
          </select>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Día de pago
          </label>
          <input
            v-model.number="subscriptionPaymentDate"
            type="number"
            min="1"
            max="31"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div class="flex gap-2 pt-2">
        <button
          type="submit"
          class="flex-1 bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors font-medium"
        >
          {{ isEditing ? 'Actualizar' : 'Agregar Suscripción' }}
        </button>
        <button
          v-if="isEditing"
          type="button"
          @click="handleCancel"
          class="flex-1 bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition-colors font-medium"
        >
          Cancelar
        </button>
      </div>
    </form>
  </div>
</template>
