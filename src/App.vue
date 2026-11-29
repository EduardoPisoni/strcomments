<script setup lang="ts">
import { computed, ref, useTemplateRef, watch } from 'vue'
import { createBlockComment } from './core'
import { DEFAULT_TYPE, isAvailableType, type CommentTypeId } from './commentTypes'
import { readTypeParam, writeTypeParam } from './urlState'
import TypePicker from './components/TypePicker.vue'
import ResultPanel from './components/ResultPanel.vue'

const urlType = readTypeParam()
const type = ref<CommentTypeId>(isAvailableType(urlType) ? urlType : DEFAULT_TYPE)
watch(type, writeTypeParam)

const text = ref('')
const uppercase = ref(false)
const whiteLines = ref(false)
const input = useTemplateRef('input')

const result = computed(() => {
  switch (type.value) {
    case 'block':
      return createBlockComment(text.value, { uppercase: uppercase.value, whiteLines: whiteLines.value })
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
          placeholder="Example of title&#10;As many lines as you want"
          spellcheck="false"
        ></textarea>
        <div class="options">
          <label class="option"><input v-model="uppercase" type="checkbox" /> UPPERCASE</label>
          <label class="option"><input v-model="whiteLines" type="checkbox" /> White lines</label>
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
