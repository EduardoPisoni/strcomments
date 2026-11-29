<script setup lang="ts">
import { COMMENT_TYPES, type CommentTypeId } from '../commentTypes'

const model = defineModel<CommentTypeId>({ required: true })
</script>

<template>
  <fieldset class="type-picker">
    <legend class="section-title">Comment type</legend>
    <div class="type-list">
      <label
        v-for="type in COMMENT_TYPES"
        :key="type.id"
        class="type-card"
        :class="{ selected: model === type.id, disabled: !type.available }"
      >
        <input
          v-model="model"
          class="visually-hidden"
          type="radio"
          name="comment-type"
          :value="type.id"
          :disabled="!type.available"
        />
        <pre class="type-preview" aria-hidden="true">{{ type.preview }}</pre>
        <span class="type-label">
          {{ type.label }}
          <span v-if="!type.available" class="badge">Soon</span>
        </span>
      </label>
    </div>
  </fieldset>
</template>

<style scoped>
.type-picker {
  margin: 0;
  padding: 0;
  border: 0;
  min-width: 0;
}

.type-list {
  display: grid;
  gap: 12px;
}

.type-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 14px 12px;
  border: 2px solid transparent;
  border-radius: 10px;
  background: var(--surface);
  box-shadow: var(--shadow);
  cursor: pointer;
  transition: border-color 0.15s, transform 0.15s;
}
.type-card:not(.disabled):hover {
  transform: translateY(-2px);
}
.type-card.selected {
  border-color: var(--accent);
  background: var(--accent-soft);
}
.type-card.disabled {
  cursor: not-allowed;
  opacity: 0.55;
}
.type-card:has(input:focus-visible) {
  outline: 3px solid var(--focus);
  outline-offset: 2px;
}

.type-preview {
  margin: 0;
  max-width: 100%;
  overflow: hidden;
  font-family: var(--font-mono);
  font-size: 11px;
  line-height: 1.25;
  color: var(--text-muted);
}
.type-card.selected .type-preview {
  color: var(--text);
}

.type-label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
}

.badge {
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--border);
  font-size: 11px;
  font-weight: 600;
}

@media (max-width: 760px) {
  .type-list {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  }
}
</style>
