import { ref } from "vue"

const infoPanelTitle = ref("Info")
const infoPanelEntries = ref([])

function setInfoPanel({ title, entries }) {
  infoPanelTitle.value = title || "Info"
  infoPanelEntries.value = Array.isArray(entries) ? entries : []
}

function clearInfoPanel() {
  infoPanelTitle.value = "Info"
  infoPanelEntries.value = []
}

export { infoPanelTitle, infoPanelEntries, setInfoPanel, clearInfoPanel }
