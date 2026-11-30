
<script setup>
const props = defineProps({
  opcion: {
    type: [String, Number],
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

  event.dataTransfer.setData(
    "respuesta",
    String(props.opcion)
  );

  emit("arrastrar", props.opcion);
}
</script>

<template>
  <div
    class="opcion"
    :class="{ seleccionada: seleccionada }"
    :draggable="!deshabilitada"
    @dragstart="arrastrarOpcion"
  >
    {{ opcion }}
  </div>
</template>

<style scoped>
.opcion {
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 55px;
  min-height: 55px;
  padding: 10px 18px;
  border: 2px solid transparent;
  border-radius: 18px;
  background: #bfdbfe;
  color: #1e40af;
  font-size: 22px;
  font-weight: bold;
  cursor: grab;
  user-select: none;
  transition: 0.3s;
}

.opcion:hover {
  background: #93c5fd;
  transform: scale(1.1);
}

.opcion:active {
  cursor: grabbing;
}

.opcion.seleccionada {
  background: #86efac;
  color: #166534;
  border-color: #16a34a;
}

.opcion[draggable="false"] {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
