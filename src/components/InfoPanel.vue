<script setup>
import vakLogo from "../assets/logos/VAK-logo.png"

defineProps({
  title: { type: String, default: "Info" }
})

const infoEntries = [
  {
    title: "Roosevelt Island",
    description:
      "The model is inspired by the competition entree of Oswald Matthias Ungers in the 1974 housing competition."
  },
  {
    title: "IBA '87 Berlin",
    description:
      "The model is inspired by the 1987 housing development for the Internationale Bau Ausstellung in Berlin."
  },
  {
    title: "Tour & Taxis Brussels",
    description:
      "The model is inspired by the 2025 housing development on the Tour&Taxis site in Brussels, for which a mix of building types of similar sizes was produced by a group of international designers."
  }
]
</script>

<template>
  <aside class="info-panel">
    <div class="info-panel__sections">
      <section class="info-panel__section info-panel__section--title">
        <h2 class="info-panel__title">{{ title }}</h2>
      </section>
      <section class="info-panel__section info-panel__section--content">
        <div class="info-panel__list">
          <article
            v-for="entry in infoEntries"
            :key="entry.title"
            class="info-panel__entry"
          >
            <h3 class="info-panel__entry-title">{{ entry.title }}</h3>
            <p class="info-panel__entry-text">{{ entry.description }}</p>
          </article>
        </div>
      </section>
      <section class="info-panel__section info-panel__section--actions">
        <!-- <button type="button" class="info-panel__button">
          View Workflow
        </button>
        <button type="button" class="info-panel__button info-panel__button--primary">
          Start Upload
        </button> -->
      </section>
    </div>
  </aside>
</template>

<style scoped>
.info-panel {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.info-panel__sections {
  display: grid;
  gap: 16px;
}

.info-panel__section {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-bottom: 12px;
  border-bottom: 1px solid #d7d7d7;
}

.info-panel__section--title {
  padding-bottom: 8px;
  align-items: flex-start;
}

.info-panel__section--actions {
  gap: 10px;
}

.info-panel__section:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.info-panel__title {
  margin: 0;
  font-size: 1.1rem;
}

.info-panel__logo {
  width: 72px;
  height: auto;
  object-fit: contain;
}

.info-panel__summary {
  margin: 0;
  font-size: 0.95rem;
}

.info-panel__button {
  border: 1px solid #111;
  background: #fff;
  color: #111;
  padding: 8px 12px;
  font-size: 0.9rem;
  cursor: pointer;
}

.info-panel__button--primary {
  background: #111;
  color: #fff;
}
</style>
