<script setup>
import { onMounted } from 'vue';
import { useRaceStore } from '../stores/raceStore';

const store = useRaceStore();

onMounted(() => {
    store.initialize();
});
</script>

<template>
  <div class="table-container">
    <table>
      <thead>
        <tr>
          <th>Color</th>
          <th>Name</th>
          <th>Condition</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="horse in store.horses" :key="horse.id">
          <td>
            <span class="horse-color" :style="{ backgroundColor: horse.color }"></span>
          </td>
          <td>{{ horse.name }}</td>
          <td>{{ horse.condition }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.horse-color {
  display: inline-block;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  vertical-align: middle;
  border: 1px solid #ccc;
}
</style>