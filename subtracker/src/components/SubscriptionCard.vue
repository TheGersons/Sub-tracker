<script setup lang="ts">
import type { Subscription } from '../types/Subscription';
import { Frequency } from '../types/Subscription';

interface SubscriptionCardProps {
  subscription: Subscription;
}

interface SubscriptionCardEmits {
  (event: 'edit', subscription: Subscription): void;
  (event: 'delete', id: string): void;
}

const props = defineProps<SubscriptionCardProps>();
const emit = defineEmits<SubscriptionCardEmits>();

const frequencyLabel = props.subscription.frequency === Frequency.MONTHLY ? 'Mensual' : 'Anual';

const handleEdit = () => {
  emit('edit', props.subscription);
};

const handleDelete = () => {
  emit('delete', props.subscription.id);
};
</script>

<template>
  <div class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
    <div class="flex justify-between items-start mb-4">
      <h3 class="text-xl font-bold text-gray-800">{{ subscription.name }}</h3>
      <span class="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">{{ frequencyLabel }}</span>
    </div>
    
    <div class="mb-4">
      <p class="text-3xl font-bold text-gray-900">
        {{ subscription.price.toFixed(2) }} {{ subscription.currency }}
      </p>
      <p class="text-sm text-gray-600 mt-1">
        Día de pago: {{ subscription.paymentDate }}
      </p>
    </div>

    <div class="flex gap-2">
      <button
        @click="handleEdit"
        class="flex-1 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
      >
        Editar
      </button>
      <button
        @click="handleDelete"
        class="flex-1 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
      >
        Eliminar
      </button>
    </div>
  </div>
</template>
