<!-- Página para mostrar cada nivel y su personaje correspondiente al nivel -->

<script setup>
defineProps({
  nivel: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(["seleccionar"]);

function seleccionarNivel() {
  emit("seleccionar", nivel.id);
}
</script>

<template>
  <article class="tarjeta-nivel">

    <!-- PERSONAJE -->
    <div class="personaje">
      {{ nivel.characterEmoji }}
    </div>

    <!-- INFORMACIÓN DEL NIVEL -->
    <div class="contenido">
      <h2>{{ nivel.name }}</h2>

      <p class="edad">
        🎂 {{ nivel.ageRange }}
      </p>

      <p class="descripcion">
        {{ nivel.description }}
      </p>

      <!-- BOTÓN -->
      <button @click="seleccionarNivel">
        ¡Elegir aventura!
        <span>→</span>
      </button>
    </div>

  </article>
</template>

<style scoped>
.tarjeta-nivel {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 320px;
  padding: 25px;
  background: white;
  border-radius: 25px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.tarjeta-nivel:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 25px rgba(0, 0, 0, 0.15);
}

/* PERSONAJE */
.personaje {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 130px;
  height: 130px;
  margin-bottom: 15px;
  border-radius: 50%;
  background: #f0fdf4;
  font-size: 75px;
}

/* CONTENIDO */
.contenido {
  width: 100%;
}

.contenido h2 {
  margin-bottom: 10px;
  color: #166534;
  font-size: 22px;
}

/* EDAD */
.edad {
  display: inline-block;
  margin: 5px 0 15px;
  padding: 7px 14px;
  border-radius: 20px;
  background: #fef3c7;
  color: #92400e;
  font-weight: bold;
}

/* DESCRIPCIÓN */
.descripcion {
  min-height: 65px;
  margin-bottom: 20px;
  color: #64748b;
  line-height: 1.5;
}

/* BOTÓN */
button {
  width: 100%;
  padding: 13px 18px;
  border: none;
  border-radius: 18px;
  background: #22c55e;
  color: white;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.3s ease, transform 0.3s ease;
}

button:hover {
  background: #15803d;
  transform: scale(1.04);
}

button span {
  margin-left: 8px;
}

/* RESPONSIVE */
@media (max-width: 600px) {
  .tarjeta-nivel {
    max-width: 100%;
  }
}
</style>
