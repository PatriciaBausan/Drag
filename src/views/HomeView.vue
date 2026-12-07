<template>
  <main class="home">

    <!-- CAPA SUAVE PARA MEJORAR LA LECTURA -->
    <div class="capa-fondo"></div>

    <!-- DECORACIONES DE NÚMEROS -->
    <div class="numeros-fondo">
      <span class="numero n1">1</span>
      <span class="numero n2">2</span>
      <span class="numero n3">3</span>
      <span class="numero n4">4</span>
      <span class="numero n5">5</span>
      <span class="numero n6">6</span>
      <span class="numero n7">7</span>
      <span class="numero n8">8</span>
      <span class="numero n9">9</span>
      <span class="numero n10">0</span>
      <span class="numero n11">+</span>
      <span class="numero n12">×</span>
    </div>

    <!-- CONTENIDO PRINCIPAL -->
    <section class="contenido">

      <div class="inicio">

        <span class="etiqueta">
          🦊 ¡Bienvenido a nuestro mundo mágico!
        </span>

        <h1>NUMILANDIA</h1>

        <h2>Aprender es una aventura para el aprendizaje de cada uno</h2>

        <p>
          Prepárate para descubrir un mundo lleno de números, diversión y juegos.
          ¡Jugando, todo es + fácil!
        </p>

        <button class="boton-empezar" @click="comenzarJuego">
          ¡Comenzar aventura!
          <span class="flecha">➜</span>
        </button>

        <div class="mensaje">
          ¡Ven a jugar y aprender con nosotros!
        </div>

      </div>

    </section>
  </main>
</template>

<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

function comenzarJuego() {
  router.push("/juego");
}
</script>

<style scoped>

/* =====================================
   PANTALLA PRINCIPAL Y FONDO
===================================== */

.home {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 55px 8%;
  box-sizing: border-box;

  /* IMAGEN DE FONDO */
  background-image: url("/imagenes/fondo.png");
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;

  font-family: Arial, sans-serif;
  overflow: hidden;
}

/* CAPA BEIGE TRANSPARENTE */

.capa-fondo {
  position: absolute;
  inset: 0;
  z-index: 0;
}

/* =====================================
   NÚMEROS DECORATIVOS
===================================== */

.numeros-fondo {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 1;
}

.numero {
  position: absolute;
  font-weight: 900;
  opacity: 0.18;
  user-select: none;
  animation: flotarNumero 5s ease-in-out infinite;
}

.n1 {
  top: 7%;
  left: 8%;
  font-size: 85px;
  color: #8b5e3c;
}

.n2 {
  top: 20%;
  left: 32%;
  font-size: 65px;
  color: #a47148;
  animation-delay: 1s;
}

.n3 {
  top: 8%;
  right: 12%;
  font-size: 95px;
  color: #6f4e37;
  animation-delay: 2s;
}

.n4 {
  top: 45%;
  left: 4%;
  font-size: 75px;
  color: #b08968;
  animation-delay: 1.5s;
}

.n5 {
  bottom: 8%;
  left: 13%;
  font-size: 90px;
  color: #8b5e3c;
  animation-delay: 2.5s;
}

.n6 {
  bottom: 22%;
  left: 42%;
  font-size: 65px;
  color: #a47148;
  animation-delay: 1s;
}

.n7 {
  top: 38%;
  right: 5%;
  font-size: 85px;
  color: #6f4e37;
  animation-delay: 2s;
}

.n8 {
  bottom: 7%;
  right: 13%;
  font-size: 95px;
  color: #b08968;
  animation-delay: 3s;
}

.n9 {
  top: 62%;
  right: 30%;
  font-size: 60px;
  color: #8b5e3c;
  animation-delay: 1.5s;
}

.n10 {
  top: 70%;
  left: 25%;
  font-size: 70px;
  color: #a47148;
  animation-delay: 2.5s;
}

.n11 {
  top: 28%;
  left: 17%;
  font-size: 60px;
  color: #b08968;
}

.n12 {
  bottom: 20%;
  right: 7%;
  font-size: 75px;
  color: #6f4e37;
  animation-delay: 1s;
}

/* =====================================
   CONTENIDO
===================================== */

.contenido {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 1250px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* =====================================
   TEXTO PRINCIPAL
===================================== */

.inicio {
  width: 100%;
  max-width: 750px;
  padding: 45px;
  text-align: center;
  background: rgba(255, 250, 240, 0.78);
  border: 2px solid rgba(139, 94, 60, 0.2);
  border-radius: 30px;
  box-shadow: 0 12px 35px rgba(89, 65, 46, 0.15);
  backdrop-filter: blur(5px);
}

/* ETIQUETA */

.etiqueta {
  display: inline-block;
  padding: 11px 18px;
  margin-bottom: 22px;
  border-radius: 25px;
  background: #fffaf0;
  color: #795333;
  font-size: 14px;
  font-weight: bold;
  box-shadow: 0 4px 12px #79533320;
}

/* TÍTULO */

.inicio h1 {
  margin: 0 0 20px;
  color: #795333;
  font-size: clamp(45px, 6vw, 75px);
  font-weight: 900;
  letter-spacing: 3px;
  text-shadow: 4px 4px 0 #e4c9a8;
}

/* SUBTÍTULO */

.inicio h2 {
  margin: 0 0 20px;
  color: #59412e;
  font-size: 32px;
  line-height: 1.3;
}

/* DESCRIPCIÓN */

.inicio p {
  margin: 0 0 30px;
  color: #80674f;
  font-size: 19px;
  line-height: 1.7;
}

/* =====================================
   BOTÓN
===================================== */

.boton-empezar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  padding: 17px 30px;
  border: none;
  border-radius: 30px;
  background: #936b45;
  color: #fffaf0;
  font-size: 19px;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 6px 0 #68482f, 0 10px 20px #79533330;
  transition: all 0.3s ease;
}

.boton-empezar:hover {
  background: #795333;
  transform: translateY(-5px);
  box-shadow: 0 10px 0 #68482f, 0 15px 25px #79533330;
}

.boton-empezar:active {
  transform: translateY(3px);
  box-shadow: 0 3px 0 #68482f;
}

.flecha {
  font-size: 23px;
  transition: transform 0.3s ease;
}

.boton-empezar:hover .flecha {
  transform: translateX(5px);
}

/* =====================================
   MENSAJE INFERIOR
===================================== */

.mensaje {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 30px;
  color: #795b3f;
  font-size: 15px;
  font-weight: bold;
}

.mensaje span {
  font-size: 22px;
}

/* =====================================
   ANIMACIONES
===================================== */

@keyframes flotarNumero {
  0%, 100% {
    translate: 0 0;
  }

  50% {
    translate: 0 -12px;
  }
}

/* =====================================
   TABLET
===================================== */

@media (max-width: 900px) {
  .home {
    padding: 45px 5%;
  }

  .inicio {
    padding: 35px;
  }

  .inicio h2 {
    font-size: 27px;
  }

  .inicio p {
    font-size: 17px;
  }
}

/* =====================================
   MÓVIL
===================================== */

@media (max-width: 768px) {
  .home {
    padding: 30px 18px;
  }

  .inicio {
    padding: 30px 20px;
  }

  .etiqueta {
    font-size: 12px;
  }

  .inicio h1 {
    font-size: 42px;
  }

  .inicio h2 {
    font-size: 24px;
  }

  .inicio p {
    font-size: 16px;
  }

  .boton-empezar {
    font-size: 17px;
    padding: 15px 25px;
  }

  .mensaje {
    font-size: 13px;
  }

  .numero {
    font-size: 45px;
    opacity: 0.12;
  }
}

</style>
