<script setup lang="ts">
import { RouterLink, type RouteLocationRaw } from 'vue-router'
import { LoaderCircle } from 'lucide-vue-next'

const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'outline' | 'danger' | 'danger-outline'
    type?: 'button' | 'submit'
    loading?: boolean
    loadingText?: string
    disabled?: boolean
    to?: RouteLocationRaw
  }>(),
  { variant: 'primary', type: 'button', loadingText: 'Memproses…', to: undefined },
)

const variants = {
  primary: 'border-primary bg-primary text-on-primary hover:bg-primary-dark',
  outline: 'border-primary bg-surface text-primary hover:bg-primary-soft',
  danger: 'border-danger bg-danger text-on-primary hover:brightness-90',
  'danger-outline': 'border-danger bg-surface text-danger hover:bg-danger-soft',
}
</script>

<template>
  <component
    :is="props.to ? RouterLink : 'button'"
    :to="props.to"
    :type="props.to ? undefined : type"
    :disabled="props.to ? undefined : disabled || loading"
    class="inline-flex h-control cursor-pointer items-center justify-center gap-sm rounded-control border px-lg text-body-small font-semibold whitespace-nowrap transition-colors duration-200 max-lg:h-11 disabled:cursor-not-allowed disabled:opacity-50"
    :class="variants[variant]"
  >
    <template v-if="loading">
      <LoaderCircle class="size-4 animate-spin" aria-hidden="true" />{{ loadingText }}
    </template>
    <slot v-else />
  </component>
</template>
