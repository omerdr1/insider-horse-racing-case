<script setup>
import { computed } from 'vue';
import { useRaceStore } from '../stores/raceStore';

const store = useRaceStore();

const racingHorses = computed(() => {
    if (!store.currentRace) return [];
    return store.currentRace.participants.map(id => store.getHorseById(id));
});
</script>

<template>
    <div class="track-container">
        <h3>
            <span v-if="store.currentRace">
                Race {{ store.currentRace.lap }} - {{ store.currentRace.distance }}m
            </span>
            <span v-else-if="store.gameStatus === 'idle' || store.gameStatus === 'ready'">
                Waiting for race to start...
            </span>
            <span v-else-if="store.gameStatus === 'finished'">
                All races finished!
            </span>
        </h3>
        <div class="track">
            <div v-if="store.gameStatus === 'racing'" class="horse-lane" v-for="horse in racingHorses" :key="horse.id">
                <div class="horse" 
                     :style="{ 
                        backgroundColor: horse.color, 
                        left: `${store.horsePositions[horse.id] || 0}%`,
                        zIndex: Math.round(100 - (store.horsePositions[horse.id] || 0))
                     }">
                     {{ horse.id }}
                </div>
                <div class="horse-name">{{ horse.name }}</div>
            </div>
            <div class="finish-line"></div>
        </div>
    </div>
</template>

<style scoped>
.track-container {
    background: #fdfdfd;
    padding: 20px;
    border: 1px solid #eee;
    border-radius: 8px;
    min-height: 350px;
}
h3 {
  text-align: center;
  color: #555;
  font-weight: normal;
}
.track {
    position: relative;
    width: 100%;
    background: #e8f5e9; 
    padding: 10px 0;
    border-radius: 5px;
    overflow: hidden;
}

.horse-lane {
    position: relative;
    height: 30px;
    margin-bottom: 2px;
}

.horse {
    position: absolute;
    top: 0;
    width: 30px;
    height: 30px;
    background-color: red;
    border-radius: 50%;
    transition: left 0.05s linear;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-weight: bold;
    font-size: 0.8rem;
    border: 1px solid rgba(0,0,0,0.2);
    box-shadow: 0 2px 4px rgba(0,0,0,0.2);
    transform: translateX(-100%); 
}

.horse-name {
    position: absolute;
    left: 5px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 0.8rem;
    color: #666;
    white-space: nowrap;
}

.finish-line {
    position: absolute;
    right: 30px;
    top: 0;
    bottom: 0;
    width: 3px;
    background-image: repeating-linear-gradient(
        #fff 0, #fff 10px,
        #333 10px, #333 20px
    );
}

</style>