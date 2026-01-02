<template>
  <q-btn
    :label="label"
    :color="color"
    :flat="flat"
    :outline="outline"
    :unelevated="unelevated"
    :loading="loading"
    :disable="disable"
    class="rc-btn"
    v-bind="$attrs"
  >
    <slot />
  </q-btn>
</template>

<script setup>
defineProps({
  label: {
    type: String,
    default: '',
  },
  color: {
    type: String,
    default: 'primary',
  },
  flat: {
    type: Boolean,
    default: false,
  },
  outline: {
    type: Boolean,
    default: false,
  },
  unelevated: {
    type: Boolean,
    default: true,
  },
  loading: {
    type: Boolean,
    default: false,
  },
  disable: {
    type: Boolean,
    default: false,
  },
})
</script>
