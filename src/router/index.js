import { createRouter, createWebHistory } from "vue-router";

import HomeView from "../views/HomeView.vue";
import GameView from "../views/GameView.vue";
import ResultView from "../views/ResultView.vue";

const routes = [
  {
    path: "/",
    component: HomeView
  },
  {
    path: "/juego",
    component: GameView
  },
  {
    path: "/resultado",
    component: ResultView
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
