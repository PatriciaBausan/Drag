<!-- Página para poder introducir el nombre del niño. -->
 <template>
  <div class="formulario">
    <label for="nombre">¿Cómo te llamas?</label>

    <input
      id="nombre"
      v-model="nombre"
      type="text"
      placeholder="Escribe aquí tu nombre"
      maxlength="20"
    />

    <button @click="continuar">
      A JUGAR
    </button>
  </div>
</template>

<script setup>
import { ref } from "vue";

const nombre = ref("");

const emit = defineEmits(["continuar"]);

function continuar() {
  if (nombre.value.trim() === "") {
    alert("Tienes que escribir tu nombre para poder comenzar a jugar");
    return;
  }

  emit("continuar", nombre.value.trim());
}
</script>

<style scoped>
.formulario {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 15px;
}

.formulario label {
  font-size: 20px;
  font-weight: bold;
  color: #4b5563;
}

.formulario input {
  width: 100%;
  max-width: 350px;
  padding: 16px 20px;
  border: 3px solid #d8b4fe;
  border-radius: 18px;
  background-color: white;
  color: #374151;
  font-size: 17px;
  outline: none;
  transition: all 0.3s ease;
}

.formulario input::placeholder {
  color: #aaa1b8;
}

.formulario input:focus {
  border-color: #8b5cf6;
  box-shadow: 0 0 12px #c4b5fd;
  transform: scale(1.02);
}

.formulario button {
  margin-top: 12px;
  padding: 17px 45px;
  border: none;
  border-radius: 20px;
  background: linear-gradient(135deg, #a78bfa, #ec4899);
  color: white;
  font-size: 21px;
  font-weight: bold;
  letter-spacing: 1px;
  cursor: pointer;
  box-shadow: 0 6px 0 #9d4edd;
  transition: all 0.3s ease;
}

.formulario button:hover {
  transform: translateY(-5px) scale(1.05);
  box-shadow: 0 10px 18px #c4b5fd;
}

.formulario button:active {
  transform: translateY(2px);
  box-shadow: 0 3px 0 #9d4edd;
}

@media (max-width: 768px) {
  .formulario {
    align-items: center;
    width: 100%;
  }
}
</style>