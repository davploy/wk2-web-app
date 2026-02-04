<script setup>
import vakLogo from "../assets/logos/VAK-logo.png"
import flandersLogo from "../assets/logos/flanders-logo.png"

// Define props
defineProps({
  title: {
    type: String,
    default: ""
  }
})

const menuItems = [
  { id: "urban-variants", label: "Urban Variants", to: "/urban-variants" },
  { id: "the-daltons", label: "The Daltons", to: "/the-daltons" },
  { id: "about-wk", label: "About WK 2.0", to: "/about-wk" },
  { id: "configurator", label: "Configurator", to: "/configurator" }
]
</script>

<template>
  <div id="top-bar">
    <div class="header-section logo-section">
      <img class="header-logo vak-logo" :src="vakLogo" alt="VAK" />
    </div>
    <div class="header-section header-menu">
      <RouterLink
        v-for="item in menuItems"
        :key="item.id"
        class="menu-button"
        active-class="is-active"
        :to="item.to"
      >
        {{ item.label }}
      </RouterLink>
    </div>
    <div class="header-section logo-section">
      <img class="header-logo" :src="flandersLogo" alt="Flanders" />
    </div>
  </div>
</template>

<style scoped>
#top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #a3e0ff;
  gap: 12px;
  padding: 8px 12px;
}

.header-menu {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  gap: 10px;
  margin: 0 12px;
  padding-left: 12px;
  overflow: visible;
}

.header-section {
  display: flex;
  align-items: center;
}

.logo-section {
  flex: 0 0 auto;
}

.menu-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  padding: 12px 22px;
  min-width: 160px;
  margin: 0;
  background-color: var(--blue);
  border: var(--blue);
  color: white;
  border-radius: 6px;
  text-align: center;
  cursor: pointer;
  white-space: nowrap;
  font-weight: bold;
  text-decoration: none;
  transition: all 0.1s ease-in-out;
}

.menu-button:hover {
  background-color: var(--darkblue);
}

.menu-button.is-active {
  background-color: var(--darkblue);
  box-shadow: 0 0 0 2px rgba(12, 98, 140, 0.4);
}

#title-container {
  display: flex;
  align-items: center;
  color: rgb(0, 0, 0);
  margin-right: 1.5rem;
}

.header-logo {
  height: 36px;
  width: auto;
  object-fit: contain;
}

.vak-logo {
  transform: scale(1.5);
  transform-origin: left center;
  margin-right: 8px;
}
</style>