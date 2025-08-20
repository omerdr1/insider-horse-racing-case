<script setup>
import { useRaceStore } from '../stores/raceStore';
const store = useRaceStore();
</script>

<template>
    <div v-if="store.raceResults.length === 0" class="placeholder">
        Race results will appear here.
    </div>
    <div v-else class="results-list">
        <div v-for="round in store.raceResults" :key="round.lap" class="race-card">
            <h4>{{ round.lap }}. Lap - {{ round.distance }}m</h4>
            <div class="table-container-small">
              <table>
                <thead>
                  <tr>
                    <th>Position</th>
                    <th>Name</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(horseId, index) in round.results" :key="horseId">
                    <td>{{ index + 1 }}</td>
                    <td>{{ store.getHorseById(horseId).name }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
        </div>
    </div>
</template>

<style scoped>
.placeholder {
  padding: 20px;
  text-align: center;
  color: #888;
  background-color: #f9f9f9;
  border-radius: 5px;
}
.results-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 10px;
}
.race-card {
  border: 1px solid #ddd;
  border-radius: 5px;
  padding: 10px;
  background: #fff;
}
.race-card h4 {
  margin: 0 0 10px 0;
  font-size: 0.9rem;
  color: #333;
}
.table-container-small table {
    width: 100%;
    font-size: 0.8rem;
}
.table-container-small th,
.table-container-small td {
    padding: 4px;
}
</style>