<script setup lang="ts">
import { computed, ref, useId, type Component } from 'vue'
import { Eye, EyeOff } from 'lucide-vue-next'

defineOptions({ inheritAttrs: false })
const props = defineProps<{
  label: string
  type?: string
  error?: string
  hint?: string
  icon?: Component
  multiline?: boolean
  id?: string
}>()
const model = defineModel<string>({ required: true })

const autoId = useId()
const inputId = computed(() => props.id ?? autoId)
const visible = ref(false)
const inputType = computed(() =>
  props.type === 'password' && visible.value ? 'text' : (props.type ?? 'text'),
)
const described = computed(() => (props.error || props.hint ? `${inputId.value}-help` : undefined))
</script>

<template>
  <div class="flex flex-col gap-xs">
    <label :for="inputId" class="text-label text-text-secondary">{{ label }}</label>
    <div
      class="flex items-center gap-sm rounded-control border bg-surface px-md focus-within:ring-2"
      :class="
        error ? 'border-danger focus-within:ring-danger' : 'border-border focus-within:ring-primary'
      "
    >
      <component
        :is="icon"
        v-if="icon"
        class="size-5 shrink-0 text-text-muted"
        aria-hidden="true"
      />
      <textarea
        v-if="multiline"
        :id="inputId"
        v-model="model"
        v-bind="$attrs"
        rows="3"
        class="w-full resize-y bg-transparent py-sm outline-none focus-visible:ring-0"
        :aria-invalid="!!error"
        :aria-describedby="described"
      />
      <input
        v-else
        :id="inputId"
        v-model="model"
        v-bind="$attrs"
        :type="inputType"
        class="h-control w-full min-w-0 bg-transparent outline-none max-lg:h-11 focus-visible:ring-0"
        :aria-invalid="!!error"
        :aria-describedby="described"
      />
      <button
        v-if="type === 'password'"
        type="button"
        class="-mr-md grid size-11 shrink-0 cursor-pointer place-items-center rounded-control text-text-muted"
        :aria-label="visible ? 'Sembunyikan password' : 'Tampilkan password'"
        :aria-pressed="visible"
        @click="visible = !visible"
      >
        <component :is="visible ? EyeOff : Eye" class="size-5" aria-hidden="true" />
      </button>
    </div>
    <p
      v-if="error || hint"
      :id="`${inputId}-help`"
      class="text-caption"
      :class="error ? 'text-danger' : 'text-text-secondary'"
      :role="error ? 'alert' : undefined"
    >
      {{ error || hint }}
    </p>
  </div>
</template>
