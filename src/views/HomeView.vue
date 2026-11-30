
<template>
  <main class="home">
    <section class="inicio">
      <h1>NUMILANDIA</h1>

      <h2>Aprender es una aventura para el aprendizaje de cada uno</h2>

      <p>
        Prepárate para descubrir un mundo lleno de números, diversión y juegos.
        ¡Jugando, todo es + fácil!
      </p>

      <PlayerForm @continuar="comenzarJuego" />
    </section>

    <section class="imagen">
      <img src="/imagenes/fondo.png" alt="El mundo mágico de Numilandia" />
    </section>
  </main>
</template>

<script setup>
import { useRouter } from "vue-router";
import PlayerForm from "@/components/PlayerForm.vue";

const router = useRouter();

function comenzarJuego(nombre) {
  sessionStorage.setItem("nombreJugador", nombre);
  router.push("/niveles");
}
</script>

<style scoped>
/* =====================================
   PANTALLA PRINCIPAL
===================================== */

.home {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 50px;
  padding: 60px 8%;
  background: linear-gradient(
    135deg,
    #fff1f8,
    #e8f5ff,
    #f2eaff
  );
  font-family: Arial, sans-serif;
  overflow: hidden;
}

/* =====================================
   PARTE IZQUIERDA
===================================== */

.inicio {
  flex: 1;
  max-width: 550px;
}

.inicio h1 {
  font-size: 65px;
  font-weight: 900;
  color: #8b5cf6;
  margin-bottom: 20px;
  letter-spacing: 3px;
  text-shadow: 3px 3px 0 #e9d5ff;
}

.inicio h2 {
  font-size: 32px;
  color: #374151;
  margin-bottom: 20px;
  line-height: 1.3;
}

.inicio p {
  font-size: 19px;
  color: #606779;
  line-height: 1.7;
  margin-bottom: 35px;
}

/* =====================================
   PARTE DERECHA - IMAGEN
===================================== */

.imagen {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.imagen img {
  width: 100%;
  max-width: 570px;
  height: auto;
  object-fit: contain;
  animation: flotar 3s ease-in-out infinite;
}

/* =====================================
   ANIMACIÓN DE LA IMAGEN
===================================== */

@keyframes flotar {
  0%, 100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-12px);
  }
}

/* =====================================
   DISEÑO RESPONSIVE
===================================== */

@media (max-width: 768px) {
  .home {
    flex-direction: column;
    justify-content: center;
    text-align: center;
    padding: 40px 20px;
    gap: 35px;
  }

  .inicio {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .inicio h1 {
    font-size: 45px;
  }

  .inicio h2 {
    font-size: 25px;
  }

  .inicio p {
    font-size: 17px;
  }

  .imagen img {
    max-width: 350px;
  }
}
</style>
