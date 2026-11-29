<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'

const props = defineProps<{ result: string }>()

const status = ref('')
let statusTimer: ReturnType<typeof setTimeout> | undefined

function showStatus(message: string) {
  status.value = message
  clearTimeout(statusTimer)
  statusTimer = setTimeout(() => (status.value = ''), 2500)
}

async function copy() {
  if (!props.result) return
  try {
    await navigator.clipboard.writeText(props.result)
    showStatus('Copied!')
  } catch {
    showStatus('Could not copy. Select the text and copy it manually.')
  }
}

onBeforeUnmount(() => clearTimeout(statusTimer))
</script>

<template>
  <section class="panel" aria-labelledby="result-title">
    <div class="panel-header">
      <h2 id="result-title" class="section-title">Result</h2>
      <div class="panel-actions">
        <span class="status" role="status">{{ status }}</span>
        <button type="button" class="btn btn-primary" :disabled="!result" @click="copy">Copy</button>
      </div>
    </div>
    <pre v-if="result" class="output" tabindex="0" aria-label="Generated comment">{{ result }}</pre>
    <p v-else class="output output-empty">Your comment will appear here.</p>
  </section>
</template>

<style scoped>
.panel-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.status {
  font-size: 14px;
  color: var(--text-muted);
}

.output {
  margin: 0;
  min-height: 160px;
  padding: 16px;
  overflow-x: auto;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--code-bg);
  color: var(--code-text);
  font-family: var(--font-mono);
  font-size: 16px;
  line-height: 1.3;
}
.output:focus-visible {
  outline: 3px solid var(--focus);
  outline-offset: 2px;
}

.output-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
  font-family: var(--font-sans);
}
</style>
