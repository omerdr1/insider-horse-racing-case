import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { NAMES, COLORS } from '../utils/constants';

// array mix 
const shuffleArray = (array) => {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
};

export const useRaceStore = defineStore('race', () => {
    const horses = ref([]);
    const raceProgram = ref([]);
    const raceResults = ref([]);
    const gameStatus = ref('idle'); 
    const currentRaceIndex = ref(0);
    const horsePositions = ref({}); 
    
    let raceInterval = null;
    const raceDistances = [1200, 1400, 1600, 1800, 2000, 2200];

    const currentRace = computed(() => {
        if (raceProgram.value.length > 0 && currentRaceIndex.value < raceProgram.value.length) {
            return raceProgram.value[currentRaceIndex.value];
        }
        return null;
    });

    const getHorseById = (id) => horses.value.find(h => h.id === id);

    // actions
    function initialize() {
        if (horses.value.length === 0) { 
            const generatedHorses = [];
            for (let i = 0; i < 20; i++) {
                generatedHorses.push({
                    id: i + 1,
                    name: NAMES[i],
                    color: COLORS[i],
                    condition: Math.floor(Math.random() * 100) + 1,
                });
            }
            horses.value = generatedHorses;
        }
    }

    function generateProgram() {
        raceResults.value = [];
        currentRaceIndex.value = 0;
        horsePositions.value = {};
        
        const program = [];
        const horseIds = horses.value.map(h => h.id);

        for (let i = 0; i < 6; i++) {
            const shuffledIds = shuffleArray([...horseIds]);
            const participants = shuffledIds.slice(0, 10);
            program.push({
                lap: i + 1,
                distance: raceDistances[i],
                participants: participants,
            });
        }
        raceProgram.value = program;
        gameStatus.value = 'ready';
    }

    function startRace() {
        if (gameStatus.value !== 'ready' && gameStatus.value !== 'finished') return;
        if(raceProgram.value.length === 0) return;

        if (gameStatus.value === 'finished') {
            raceResults.value = [];
            currentRaceIndex.value = 0;
        }

        gameStatus.value = 'racing';
        runRace(currentRaceIndex.value);
    }
    
    function runRace(raceIndex) {
        const race = raceProgram.value[raceIndex];
        if (!race) {
            gameStatus.value = 'finished';
            return;
        }

        const initialPositions = {};
        race.participants.forEach(id => {
            initialPositions[id] = 0;
        });
        horsePositions.value = initialPositions;
        
        const finishedOrder = [];

        raceInterval = setInterval(() => {
            if (gameStatus.value !== 'racing') return;

            race.participants.forEach(horseId => {
                if (horsePositions.value[horseId] >= 100) return; 

                const horse = getHorseById(horseId);
                const speedFactor = 0.5 + (horse.condition / 100) * 1.5; 
                const step = (Math.random() * speedFactor);
                
                horsePositions.value[horseId] = Math.min(100, horsePositions.value[horseId] + step);

                if (horsePositions.value[horseId] >= 100 && !finishedOrder.includes(horseId)) {
                    finishedOrder.push(horseId);
                }
            });

            if (finishedOrder.length === race.participants.length) {
                clearInterval(raceInterval);
                recordResultsAndProceed(race.lap, finishedOrder);
            }
        }, 50);
    }

    function recordResultsAndProceed(lap, finishedOrder) {
        raceResults.value.push({
            lap,
            distance: raceDistances[lap - 1],
            results: finishedOrder
        });

        const nextRaceIndex = currentRaceIndex.value + 1;
        if (nextRaceIndex < raceProgram.value.length) {
            currentRaceIndex.value = nextRaceIndex;
            setTimeout(() => runRace(currentRaceIndex.value), 1000); 
        } else {
            gameStatus.value = 'finished';
        }
    }


    return {
        horses,
        raceProgram,
        raceResults,
        gameStatus,
        currentRaceIndex,
        horsePositions,
        currentRace,
        getHorseById,
        initialize,
        generateProgram,
        startRace,
    };
});