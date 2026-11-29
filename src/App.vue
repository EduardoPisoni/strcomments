<script setup lang="ts">
import { computed, reactive, ref, useTemplateRef, watch } from 'vue'
import { COMMENT_STYLES, createBlockComment, hasTerminator, MIN_BLOCK_WIDTH } from './core'
import { DEFAULT_TYPE, isAvailableType, type CommentTypeId } from './commentTypes'
import { readTypeParam, writeTypeParam } from './urlState'
import { loadPreferences, savePreferences } from './preferences'
import TypePicker from './components/TypePicker.vue'
import ResultPanel from './components/ResultPanel.vue'

const urlType = readTypeParam()
const type = ref<CommentTypeId>(isAvailableType(urlType) ? urlType : DEFAULT_TYPE)
watch(type, writeTypeParam)

const prefs = reactive(loadPreferences())
watch(prefs, () => savePreferences({ ...prefs }), { deep: true })

const text = ref('')
const input = useTemplateRef('input')

const styleOptions = Object.values(COMMENT_STYLES)
const currentStyle = computed(() => COMMENT_STYLES[prefs.style])

/** Smallest width that still fits the box with the current style's prefix. */
const minWidth = computed(() => {
  const style = currentStyle.value
  return MIN_BLOCK_WIDTH + (style.kind === 'line' ? style.prefix.length + 1 : 0)
})

const wrapEnabled = computed({
  get: () => prefs.maxWidth !== null,
  set: (enabled: boolean) => (prefs.maxWidth = enabled ? 80 : null),
})

/** Width actually applied: the input may be empty or below the minimum while typing. */
const effectiveMaxWidth = computed(() => {
  const value = prefs.maxWidth
  if (value === null || !Number.isFinite(value)) return undefined
  return Math.max(Math.round(value), minWidth.value)
})

const terminatorWarning = computed(() => {
  const style = currentStyle.value
  if (style.kind !== 'wrap' || !hasTerminator(text.value, prefs.style)) return ''
  return `Your text contains ${style.close}, which would end the comment early. It was changed to ${style.terminators[0][1]} in the result.`
})

const result = computed(() => {
  switch (type.value) {
    case 'block':
      return createBlockComment(text.value, {
        uppercase: prefs.uppercase,
        whiteLines: prefs.whiteLines,
        style: prefs.style,
        maxWidth: effectiveMaxWidth.value,
      })
    default:
      return ''
  }
})

function clear() {
  text.value = ''
  input.value?.focus()
}
</script>

<template>
  <header class="site-header">
    <div class="container">
      <h1 class="brand">
        <span class="brand-mark" aria-hidden="true">/*/</span>
        <span><strong class="brand-highlight">STR</strong>Comments</span>
        <span class="brand-mark" aria-hidden="true">/*/</span>
      </h1>
      <p class="tagline">// Create <b>structured comments</b> for your code //</p>
    </div>
  </header>

  <main class="container layout">
    <aside class="sidebar">
      <TypePicker v-model="type" />
    </aside>

    <div class="content">
      <section class="panel" aria-labelledby="write-title">
        <div class="panel-header">
          <h2 id="write-title" class="section-title">Write your comment</h2>
          <button type="button" class="btn btn-link" :disabled="!text" @click="clear">Clear</button>
        </div>
        <textarea
          ref="input"
          v-model="text"
          class="input"
          rows="6"
          aria-labelledby="write-title"
          aria-describedby="terminator-warning"
          placeholder="Example of title&#10;As many lines as you want"
          spellcheck="false"
        ></textarea>
        <p id="terminator-warning" class="notice" role="status">{{ terminatorWarning }}</p>

        <div class="settings">
          <label class="field">
            <span class="field-label">Comment style</span>
            <select v-model="prefs.style" class="select">
              <option v-for="style in styleOptions" :key="style.id" :value="style.id">
                {{ style.label }} ({{ style.languages }})
              </option>
            </select>
          </label>

          <div class="field">
            <label class="option">
              <input v-model="wrapEnabled" type="checkbox" />
              Max width
            </label>
            <div class="width-input">
              <input
                v-model.number="prefs.maxWidth"
                class="number"
                type="number"
                :min="minWidth"
                max="300"
                step="1"
                :disabled="!wrapEnabled"
                aria-label="Maximum line width in characters"
              />
              <span class="field-hint">columns</span>
            </div>
          </div>
        </div>

        <div class="options">
          <label class="option"><input v-model="prefs.uppercase" type="checkbox" /> UPPERCASE</label>
          <label class="option"><input v-model="prefs.whiteLines" type="checkbox" /> White lines</label>
        </div>
      </section>

      <ResultPanel :result="result" />
    </div>
  </main>

  <footer class="site-footer">
    <div class="container">
      Created by
      <a href="https://www.linkedin.com/in/eduardo-pisoni/" target="_blank" rel="noopener">Eduardo Pisoni</a>
      · v2
    </div>
  </footer>
</template>
