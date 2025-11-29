<script setup lang="ts">
import { ref } from 'vue';
import type { Subscription } from '../types/Subscription';
import SubscriptionCard from './SubscriptionCard.vue';
import SubscriptionForm from './SubscriptionForm.vue';
import { useSubscriptions } from '../composables/useSubscriptions';

const { subscriptions, isLoading, errorMessage, addSubscription, updateSubscription, deleteSubscription, totalMonthlyExpense } = useSubscriptions();

const currentEditingSubscription = ref<Subscription | null>(null);

const handleSubmitSubscription = async (subscription: Omit<Subscription, 'id' | 'createdAt' | 'updatedAt'>) => {
  try {
    if (currentEditingSubscription.value) {
      await updateSubscription(currentEditingSubscription.value.id, subscription);
      currentEditingSubscription.value = null;
    } else {
      await addSubscription(subscription);
    }
  } catch (error) {
    console.error('Error al guardar la suscripción:', error);
  }
};

const handleEditSubscription = (subscription: Subscription) => {
  currentEditingSubscription.value = subscription;
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const handleCancelEdit = () => {
  currentEditingSubscription.value = null;
};

const handleDeleteSubscription = async (id: string) => {
  if (confirm('¿Estás seguro de que deseas eliminar esta suscripción?')) {
    try {
      await deleteSubscription(id);
      if (currentEditingSubscription.value?.id === id) {
        currentEditingSubscription.value = null;
      }
    } catch (error) {
      console.error('Error al eliminar la suscripción:', error);
    }
  }
};
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 py-8">
    <div class="mb-8">
      <h1 class="text-4xl font-bold text-gray-900 mb-2">SubTracker</h1>
      <p class="text-gray-600">Gestiona tus suscripciones y controla tus gastos mensuales</p>
    </div>

    <div v-if="errorMessage" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
      {{ errorMessage }}
    </div>

    <div class="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-lg p-6 mb-8 text-white">
      <h2 class="text-lg font-medium mb-2">Gasto Total Mensual Estimado</h2>
      <p class="text-5xl font-bold">{{ totalMonthlyExpense.toFixed(2) }} HNL</p>
      <p class="text-sm mt-2 opacity-90">
        Basado en {{ subscriptions.length }} {{ subscriptions.length === 1 ? 'suscripción' : 'suscripciones' }}
      </p>
    </div>

    <SubscriptionForm
      :editing-subscription="currentEditingSubscription"
      @submit="handleSubmitSubscription"
      @cancel="handleCancelEdit"
    />

    <div v-if="isLoading" class="text-center py-12">
      <p class="text-gray-500 text-lg">Cargando suscripciones...</p>
    </div>

    <div v-else-if="subscriptions.length === 0" class="text-center py-12">
      <p class="text-gray-500 text-lg">No tienes suscripciones registradas</p>
      <p class="text-gray-400 mt-2">Agrega tu primera suscripción usando el formulario de arriba</p>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <SubscriptionCard
        v-for="subscription in subscriptions"
        :key="subscription.id"
        :subscription="subscription"
        @edit="handleEditSubscription"
        @delete="handleDeleteSubscription"
      />
    </div>
  </div>
</template>
