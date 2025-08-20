<script setup>
import { computed } from 'vue';
import { useRaceStore } from '../stores/raceStore';

const store = useRaceStore();

const canGenerate = computed(() => store.gameStatus !== 'racing');
const canStart = computed(() => store.gameStatus === 'ready' || store.gameStatus === 'finished');

const startButtonText = computed(() => {
    return store.gameStatus === 'finished' ? 'Start Again' : 'Start Race';
});
</script>

<template>
  <div class="controls">
    <button @click="store.generateProgram" :disabled="!canGenerate">
      Generate Program
    </button>
    <button @click="store.startRace" :disabled="!canStart">
      {{ startButtonText }}
    </button>
  </div>
</template>

<style scoped>
.controls {
  display: flex;
  gap: 10px;
}
button {
  padding: 10px 20px;
  font-size: 1rem;
  cursor: pointer;
  border: 1px solid #ccc;
  border-radius: 5px;
  background-color: #f0f0f0;
}
button:disabled {
  background-color: #e9e9e9;
  cursor: not-allowed;
  color: #999;
}
button:not(:disabled):hover {
  background-color: #e0e0e0;
}
</style>