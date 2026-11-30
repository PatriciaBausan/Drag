<!-- Página donde se va a mostrar si la respuesta es correcta o incorrecta -->

<script setup>
defineProps({
  mensaje: {
    type: String,
    default: ""
  },
  superada: {
    type: Boolean,
    default: false
  },
  mostrar: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(["continuar"]);
</script>

<template>
  <section
    v-if="mostrar && mensaje"
    class="feedback"
    :class="{ exito: superada, error: !superada }"
  >
    <template v-if="superada">
      <h2>¡Muy bien! ¡Actividad superada!</h2>
      <p>{{ mensaje }}</p>

      <button @click="emit('continuar')">
        Siguiente actividad →
      </button>
    </template>

    <template v-else>
      <h2>¡Tú puedes!</h2>
      <p>{{ mensaje }}</p>
    </template>
  </section>
</template>

<style scoped>
.feedback {
  max-width: 850px;
  margin: 25px auto;
  padding: 25px;
  border-radius: 20px;
  text-align: center;
  font-weight: bold;
  animation: aparecer 0.4s ease;
}

.feedback.exito {
  background: #dcfce7;
  border: 2px solid #22c55e;
  color: #166534;
}

.feedback.error {
  background: #fef3c7;
  border: 2px solid #f59e0b;
  color: #92400e;
}

.icono {
  font-size: 45px;
  margin-bottom: 10px;
}

.feedback h2 {
  margin-bottom: 12px;
}

.feedback p {
  line-height: 1.5;
}

.feedback button {
  margin-top: 15px;
  padding: 14px 25px;
  border: none;
  border-radius: 20px;
  background: #16a34a;
  color: white;
  font-size: 17px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

.feedback button:hover {
  background: #15803d;
  transform: scale(1.05);
}

@keyframes aparecer {
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
