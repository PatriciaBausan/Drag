<!-- Componente para las opciones que se pueden arrastrar -->

<template>
  <div
    class="opcion"
    :class="{
      seleccionada: seleccionada,
      deshabilitada: deshabilitada
    }"
    :draggable="!deshabilitada"
    @dragstart="arrastrarOpcion"
  >
    {{ opcion }}
  </div>
</template>

<script setup>
const props = defineProps({
  opcion: {
    type: [String, Number],
    required: true
  },
  posicion: {
    type: Number,
    required: true
  },
  seleccionada: {
    type: Boolean,
    default: false
  },
  deshabilitada: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(["arrastrar"]);

function arrastrarOpcion(event) {
  if (props.deshabilitada) {
    event.preventDefault();
    return;
  }

  event.dataTransfer.setData("respuesta", String(props.opcion));
  event.dataTransfer.setData("posicion", String(props.posicion));

  emit("arrastrar", props.opcion);
}
</script>

<style scoped>
.opcion {
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 75px;
  min-height: 65px;
  padding: 12px;
  background-image: url("/imagenes/nivel1/cuadrado-numero.png");
  background-size: 100% 100%;
  background-position: center;
  background-repeat: no-repeat;
  color: #75421f;
  font-size: 23px;
  font-weight: bold;
  cursor: grab;
  user-select: none;
  transition: transform 0.2s;
}

.opcion:hover {
  transform: scale(1.06);
}

.opcion:active {
  cursor: grabbing;
}

.opcion.seleccionada {
  opacity: 0.7;
}

.opcion.deshabilitada {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
