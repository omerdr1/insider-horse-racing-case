<script setup>
import { useRaceStore } from '../stores/raceStore';
const store = useRaceStore();
</script>

<template>
    <div v-if="store.raceProgram.length === 0" class="placeholder">
        Click "Generate Program" to create a schedule.
    </div>
    <div v-else class="program-list">
        <div v-for="race in store.raceProgram" :key="race.lap" 
             class="race-card"
             :class="{ active: store.gameStatus === 'racing' && store.currentRaceIndex + 1 === race.lap,
                       past: store.currentRaceIndex + 1 > race.lap || store.gameStatus === 'finished' }">
            <h4>{{ race.lap }}. Lap - {{ race.distance }}m</h4>
            <ol>
                <li v-for="horseId in race.participants" :key="horseId">
                    {{ store.getHorseById(horseId).name }}
                </li>
            </ol>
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
.program-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 10px;
}
.race-card {
    border: 1px solid #ddd;
    border-radius: 5px;
    padding: 10px;
    background: #fff;
    transition: all 0.3s ease;
}
.race-card.active {
    border-color: #007bff;
    box-shadow: 0 0 10px rgba(0,123,255,0.2);
    transform: scale(1.02);
}
.race-card.past {
    opacity: 0.6;
    background-color: #f5f5f5;
}
.race-card h4 {
    margin: 0 0 10px 0;
    font-size: 0.9rem;
    color: #333;
}
.race-card ol {
    margin: 0;
    padding-left: 20px;
    font-size: 0.8rem;
}
</style>