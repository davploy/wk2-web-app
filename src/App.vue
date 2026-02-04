<script setup>
import { RouterView } from "vue-router"
import Header from "./components/Header.vue"
import InfoPanel from "./components/InfoPanel.vue"
import {
  infoPanelTitle,
  infoPanelTopDescription,
  infoPanelEntries
} from "./stores/infoPanelStore"
</script>

<!-- Template is a HTML-based syntax that allows you to bind the rendered DOM elements
with data, objects, functions etc. -->
<template>
  <Header title=""></Header>

  <div id="content">
    <InfoPanel
      id="info-panel"
      class="container"
      :title="infoPanelTitle"
      :topDescription="infoPanelTopDescription"
      :entries="infoPanelEntries"
    />
    <RouterView />
  </div>

</template>


<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;


  background-color: #a3e0ff;
  color: rgb(0, 0, 0);
}


h2 {
  font-size: 1.125rem;
  font-weight: 600;
  letter-spacing: 0.01em;
}

#content {
  display: flex;
  height: calc(100vh - 71px);

}

#sidebar {
  width: 340px;
  padding: 10px;
  margin: 5px;
  overflow: auto;
}

#viewer {
  flex: 1;
}

#info-panel {
  width: 260px;
  padding: 10px;
  margin: 5px;
  overflow: auto;
  position: sticky;
  top: 0;
  align-self: flex-start;
  max-height: calc(100vh - 81px);
}

#page-content {
  flex: 1;
  padding: 20px;
}

#dendro-outputs {
  background-color: #f3f3f3;
}

.container {
  border-style: dotted;
  border-width: 1px;
  margin: 5px;


}


::-webkit-scrollbar {
  width: 4px;
  border: 1px solid #d5d5d5;
}

::-webkit-scrollbar-track {
  border-radius: 0;
  background: #eeeeee;
}

::-webkit-scrollbar-thumb {
  border-radius: 0;
  background: #b0b0b0;
}

.metadata {
  margin-top: 30px;
  padding: 5px;
  background-color: #ffffff;
  font-family: 'Roboto Mono', monospace;
  font-size: 1rem;
  text-align: left;
  color: black;
  margin-bottom: 1rem;

}

#previews {
  margin-top: 20px;
}



:root {
  --main-color: #111;
  --loader-color: #0db5f1;
  --back-color: #ceeaf4;
  --time: 3s;
  --size: 3px;
}

.loader {
  background-color: var(--main-color);
  overflow: hidden;
  width: 100%;
  height: 100%;
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  align-items: center;
  align-content: center;
  justify-content: flex-start;
  z-index: 100000;
}

#computing-popup {

  position: absolute;
  display: flex;
  flex-flow: column nowrap;
  top: 35%;
  left: 45%;
  background-color: rgba(255, 255, 255, 0.8);
  width: 30%;
  height: 30%;
  /* text centered and white */
  color: rgb(0, 0, 0);
  text-align: center;
  justify-content: center;
  border-radius: 10px;



  font-size: 1.2rem;
  pointer-events: none;
  user-select: none;
  z-index: 100000;


}

.loader__text {

  position: absolute;
  font-family: 'calibri';
  font-size: 1rem;
  font-style: italic;
  /* font color gray */
  color: #808080;
  margin-left: 5px;
  margin-top: 2px;

}

.loader__element {
  height: var(--size);
  width: 100%;
  background: var(--back-color);

}

.loader__element:before {
  content: '';
  display: block;
  background-color: var(--loader-color);
  height: var(--size);
  width: 0;
  animation: getWidth var(--time) ease-in infinite;
}

@keyframes getWidth {
  100% {
    width: 100%;
  }
}
</style>
