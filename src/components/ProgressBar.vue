<!-- Página para indicar el progreso de la aventura -->

<script setup>
defineProps({
  actual: {
    type: Number,
    required: true
  },
  total: {
    type: Number,
    required: true
  }
});

</script>

<template>
  <div class="progreso">
    <div class="progreso-texto">
      <span>¡Sigue así! 🌟</span>
      <span>{{ actual }} de {{ total }}</span>
    </div>

    <div class="barra">
      <div
        class="barra-relleno"
        :style="{ width: `${(actual / total) * 100}%` }"
      ></div>
    </div>
  </div>
</template>

<style scoped>
.progreso {
  width: 100%;
  margin: 20px 0;
}

.progreso-texto {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-weight: bold;
  color: #444;
}

.barra {
  width: 70%;
  height: 16px;
  background: #e5e5e5;
  border-radius: 20px;
  overflow: hidden;
}

.barra-relleno {
  height: 100%;
  background: #75c96b;
  border-radius: 20px;
  transition: width 0.4s ease;
}
</style>
