<script setup>
import HorseList from './components/HorseList.vue';
import RaceProgram from './components/RaceProgram.vue';
import RaceResults from './components/RaceResults.vue';
import RaceTrack from './components/RaceTrack.vue';
import GameControls from './components/GameControls.vue';
</script>

<template>
  <header>
    <h1>Horse Racing</h1>
  </header>

  <main>
    <div class="controls-section">
      <GameControls />
    </div>
    <div class="game-board">
      <div class="column">
        <h2>Horse List</h2>
        <HorseList />
      </div>
      <div class="column main-col">
        <RaceTrack />
        <div class="tables-container">
          <div class="table-wrapper">
            <h2>Program</h2>
            <RaceProgram />
          </div>
          <div class="table-wrapper">
            <h2>Results</h2>
            <RaceResults />
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
/* Styles for the main layout */
header {
  display: flex;
  align-items: center;
  gap: 20px;
  border-bottom: 1px solid #ddd;
  padding-bottom: 20px;
  margin-bottom: 20px;
}

main {
  width: 100%;
}

.controls-section {
  margin-bottom: 20px;
}

.game-board {
  display: flex;
  gap: 20px;
}

.column {
  flex: 1;
  min-width: 250px;
}

.main-col {
  flex: 3;
}

.tables-container {
  display: flex;
  gap: 20px;
  margin-top: 20px;
}

.table-wrapper {
  flex: 1;
}

h1, h2 {
  margin-top: 0;
  color: #333;
  font-size: 1.2rem;
  border-bottom: 2px solid #eee;
  padding-bottom: 8px;
}
h1 {
  font-size: 1.8rem;
}
</style>