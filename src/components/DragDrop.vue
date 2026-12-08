<!-- Componente para crear los espacios donde arrastrar opciones -->

<template>
  <div
    class="zona-respuesta"
    :class="{
      correcto: correcto,
      incorrecto: incorrecto,
      deshabilitado: deshabilitado
    }"
    @dragover="permitirSoltar"
    @drop="soltarRespuesta"
  >
    <span v-if="respuesta === null">
      Arrastra aquí tu respuesta
    </span>

    <span v-else>
      {{ respuesta }}
    </span>
  </div>
</template>

<script setup>
const props = defineProps({
  respuesta: {
    type: [String, Number],
    default: null
  },
  posicion: {
    type: Number,
    required: true
  },
  deshabilitado: {
    type: Boolean,
    default: false
  },
  correcto: {
    type: Boolean,
    default: false
  },
  incorrecto: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(["soltar"]);

function permitirSoltar(event) {
  if (props.deshabilitado) return;

  event.preventDefault();
}

function soltarRespuesta(event) {
  if (props.deshabilitado) return;

  event.preventDefault();

  const respuesta = event.dataTransfer.getData("respuesta");
  const posicionOrigen = Number(
    event.dataTransfer.getData("posicion")
  );

  if (respuesta === "") return;

  if (posicionOrigen !== props.posicion) return;

  emit("soltar", {
    respuesta,
    posicion: props.posicion
  });
}
</script>

<style scoped>
.zona-respuesta {
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 180px;
  min-height: 65px;
  margin: 15px auto;
  padding: 10px 20px;
  background: #fef3c7;
  border: 2px dashed #eab308;
  border-radius: 15px;
  color: #92400e;
  font-size: 18px;
  font-weight: bold;
  transition: 0.3s;
}

.zona-respuesta.correcto {
  background: #bbf7d0;
  border: 2px solid #16a34a;
  color: #166534;
}

.zona-respuesta.incorrecto {
  background: #fecaca;
  border: 2px solid #dc2626;
  color: #991b1b;
}

.zona-respuesta:not(.deshabilitado):hover {
  background: #fde68a;
}

.zona-respuesta.deshabilitado {
  opacity: 0.7;
  cursor: not-allowed;
}
</style>
