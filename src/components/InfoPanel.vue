<script setup>
const props = defineProps({
  title: { type: String, default: "Info" },
  topDescription: { type: String, default: "" },
  entries: { type: Array, default: () => [] }
})
</script>

<template>
  <aside class="info-panel">
    <div class="info-panel__sections">
      <section class="info-panel__section info-panel__section--title">
        <h2 class="info-panel__title">{{ title }}</h2>
      </section>
      <section class="info-panel__section info-panel__section--content">
        <p v-if="props.topDescription" class="info-panel__summary">
          {{ props.topDescription }}
        </p>
        <div v-if="props.entries.length" class="info-panel__list">
          <article
            v-for="entry in props.entries"
            :key="entry.title"
            class="info-panel__entry"
          >
            <h3 class="info-panel__entry-title">{{ entry.title }}</h3>
            <p v-if="entry.description" class="info-panel__entry-text">
              {{ entry.description }}
            </p>
            <table v-if="entry.tableRows" class="info-panel__table">
              <tbody>
                <tr v-for="row in entry.tableRows" :key="row.label">
                  <th class="info-panel__table-label">{{ row.label }}</th>
                  <td class="info-panel__table-value">{{ row.value }}</td>
                </tr>
              </tbody>
            </table>
          </article>
        </div>
        <p v-else-if="!props.topDescription" class="info-panel__summary">
          Select a variant to see its description.
        </p>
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

.info-panel__table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.85rem;
}

.info-panel__table-label,
.info-panel__table-value {
  text-align: left;
  padding: 4px 0;
  border-bottom: 1px solid #e2e2e2;
}

.info-panel__table-label {
  color: #2c3e50;
  font-weight: 600;
  width: 55%;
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
