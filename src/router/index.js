import { createRouter, createWebHistory } from "vue-router"
import ConfiguratorPage from "../views/ConfiguratorPage.vue"
import UrbanVariantsPage from "../views/UrbanVariantsPage.vue"
import TheDaltonsPage from "../views/TheDaltonsPage.vue"
import AboutWkPage from "../views/AboutWkPage.vue"

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      redirect: { name: "configurator" }
    },
    {
      path: "/configurator",
      name: "configurator",
      component: ConfiguratorPage
    },
    {
      path: "/urban-variants",
      name: "urban-variants",
      component: UrbanVariantsPage
    },
    {
      path: "/the-daltons",
      name: "the-daltons",
      component: TheDaltonsPage
    },
    {
      path: "/about-wk",
      name: "about-wk",
      component: AboutWkPage
    }
  ]
})

export default router
