<template>
  <main class="home">

    <div class="capa-fondo"></div>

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
      <span class="numero n13">-</span>
    </div>

    <section class="contenido">

      <div class="inicio">

        <span class="etiqueta">
          ¡Bienvenido a nuestro mundo mágico!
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
   FONDO PRINCIPAL
===================================== */

.home {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 55px 8%;
  box-sizing: border-box;
  background-image: url("/imagenes/fondo.png");
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  font-family: Arial, sans-serif;
  overflow: hidden;
}

/* CAPA DE FONDO */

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
  opacity: 1;
  user-select: none;
  animation: flotarNumero 5s ease-in-out infinite;
  -webkit-text-stroke: 4px #5a3e1ad0;
  paint-order: stroke fill;
}

/* PARTE SUPERIOR */

.n1 {
  top: 4%;
  left: 3%;
  font-size: 85px;
  color: #83e75b;
}

.n2 {
  top: 30%;
  left: 12%;
  font-size: 65px;
  color: #f57206;
  animation-delay: 1s;
}

.n4 {
  top: 58%;
  left: 10%; /* Antes 2% */
  font-size: 75px;
  color: #ff755d;
  animation-delay: 1.5s;
}

.n5 {
  bottom: 4%;
  left: 13%;
  font-size: 90px;
  color: #a54a4a;
  animation-delay: 2.5s;
}

.n6 {
  top: 70%;
  left:20%; /* Antes 2% */
  font-size: 65px;
  color: #a9eeb5;
  animation-delay: 1s;
}
/* LADO DERECHO */

.n3 {
  top: 5%;
  right: 3%;
  font-size: 95px;
  color: #f39658;
  animation-delay: 2s;
}

.n7 {
  top: 38%;
  right: 18%; /* Antes 2% */
  font-size: 85px;
  color: #cc6318;
  animation-delay: 2s;
}

.n8 {
  bottom: 5%;
  right: 8%;
  font-size: 95px;
  color: #d64e4e;
  animation-delay: 3s;
}

.n9 {
  top: 22%;
  right: 12%;
  font-size: 60px;
  color: #6ca1e6;
  animation-delay: 1.5s;
}

.n10 {
  top: 78%;
  right: 20%;
  font-size: 70px;
  color: #8edf43;
  animation-delay: 2.5s;
}

.n11 {
  top: 62%;
  right: 10%; /* Antes 2% */
  font-size: 75px;
  color: #ecf02e;
}

.n12 {
  top: 3%;
  left: 28%;
  font-size: 65px;
  color: #ecf02e;
  animation-delay: 1s;
}

.n13 {
  bottom: 3%;
  right: 28%;
  font-size: 60px;
  color: #ff755d;
  animation-delay: 2s;
}
/* =====================================
   CONTENIDO CENTRAL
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

/* TARJETA PRINCIPAL */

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
    min-height: 100vh;
    padding: 40px 5%;
  }

  .contenido {
    max-width: 700px;
  }

  .inicio {
    padding: 35px 30px;
  }

  .inicio h1 {
    font-size: clamp(42px, 7vw, 65px);
  }

  .inicio h2 {
    font-size: 27px;
  }

  .inicio p {
    font-size: 17px;
  }

  .n1, .n3, .n10, .n13 {
    font-size: 55px;
  }

  .n2, .n4, .n5, .n6, .n7, .n8, .n9, .n11, .n12 {
    font-size: 50px;
  }
}

/* =====================================
   MÓVIL
===================================== */

@media (max-width: 768px) {

  .home {
    min-height: 100svh;
    padding: 25px 15px;
    align-items: center;
    background-position: center;
  }

  .contenido {
    width: 100%;
    max-width: 480px;
    margin: auto;
  }

  /* TARJETA */

  .inicio {
    width: 100%;
    box-sizing: border-box;
    padding: 32px 20px;
    border-radius: 25px;
  }

  /* ETIQUETA */

  .etiqueta {
    max-width: 100%;
    box-sizing: border-box;
    padding: 9px 13px;
    margin-bottom: 18px;
    font-size: 12px;
    line-height: 1.4;
  }

  /* TÍTULO */

  .inicio h1 {
    margin-bottom: 15px;
    font-size: clamp(34px, 10vw, 45px);
    letter-spacing: 2px;
    line-height: 1.1;
  }

  /* SUBTÍTULO */

  .inicio h2 {
    margin-bottom: 15px;
    font-size: clamp(19px, 5.5vw, 24px);
    line-height: 1.3;
  }

  /* DESCRIPCIÓN */

  .inicio p {
    margin-bottom: 23px;
    font-size: 15px;
    line-height: 1.6;
  }

  /* BOTÓN */

  .boton-empezar {
    width: 100%;
    max-width: 280px;
    box-sizing: border-box;
    gap: 12px;
    padding: 15px 18px;
    font-size: 16px;
  }

  .flecha {
    font-size: 20px;
  }

  /* MENSAJE */

  .mensaje {
    margin-top: 23px;
    font-size: 12px;
    line-height: 1.5;
  }

  /* NÚMEROS DECORATIVOS */

  .numero {
    font-size: 34px !important;
    -webkit-text-stroke: 2px #593416;
  }

  /* PARTE SUPERIOR */

  .n1 {
    top: 2%;
    left: 5%;
  }

  .n2 {
    top: 10%;
    left: 42%;
  }

  .n3 {
    top: 2%;
    right: 5%;
  }

  /* LATERAL IZQUIERDO */

  .n4 {
    top: 35%;
    left: 2%;
  }

  .n5 {
    top: 72%;
    left: 5%;
  }

  .n6 {
    top: 55%;
    left: 3%;
  }

  /* LATERAL DERECHO */

  .n7 {
    top: 35%;
    right: 2%;
  }

  .n8 {
    top: 72%;
    right: 5%;
  }

  .n9 {
    top: 55%;
    right: 3%;
  }

  /* PARTE INFERIOR */

  .n10 {
    bottom: 3%;
    left: 15%;
  }

  .n11 {
    bottom: 3%;
    left: 38%;
  }

  .n12 {
    bottom: 3%;
    right: 38%;
  }

  .n13 {
    bottom: 3%;
    right: 15%;
  }
}

/* =====================================
   MÓVILES PEQUEÑOS
===================================== */

@media (max-width: 380px) {

  .home {
    padding: 18px 12px;
  }

  .inicio {
    padding: 27px 16px;
  }

  .inicio h1 {
    font-size: 34px;
  }

  .inicio h2 {
    font-size: 19px;
  }

  .inicio p {
    font-size: 14px;
  }

  .etiqueta {
    font-size: 11px;
  }

  .boton-empezar {
    font-size: 15px;
    padding: 14px 12px;
  }

  .numero {
    font-size: 27px !important;
    -webkit-text-stroke: 1.5px #593416;
  }
}

</style>
