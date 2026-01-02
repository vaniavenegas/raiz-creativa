<template>
  <div class="section-title" :class="{ 'text-center': center }">
    <p v-if="eyebrow" class="rc-muted text-overline q-mb-sm">
      {{ eyebrow }}
    </p>
    <h2 class="rc-title" :class="headingClass">
      <slot>{{ title }}</slot>
    </h2>
    <p v-if="subtitle" class="rc-text text-body1 q-mt-md">
      {{ subtitle }}
    </p>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: '',
  },
  subtitle: {
    type: String,
    default: '',
  },
  eyebrow: {
    type: String,
    default: '',
  },
  headingClass: {
    type: String,
    default: 'text-h3',
  },
  center: {
    type: Boolean,
    default: false,
  },
})
</script>
