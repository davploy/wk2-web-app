import { ref } from "vue"

const infoPanelTitle = ref("Info")
const infoPanelTopDescription = ref("")
const infoPanelEntries = ref([])

function setInfoPanel({ title, topDescription, entries }) {
  infoPanelTitle.value = title || "Info"
  infoPanelTopDescription.value = topDescription || ""
  infoPanelEntries.value = Array.isArray(entries) ? entries : []
}

function clearInfoPanel() {
  infoPanelTitle.value = "Info"
  infoPanelTopDescription.value = ""
  infoPanelEntries.value = []
}

export {
  infoPanelTitle,
  infoPanelTopDescription,
  infoPanelEntries,
  setInfoPanel,
  clearInfoPanel
}
