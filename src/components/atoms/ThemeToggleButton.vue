<template>
  <button
    type="button"
    class="btn-icon"
    :title="themeLabel"
    :aria-label="themeLabel"
    @click="cycleTheme"
  >
    <Sun v-if="themeMode === 'light'" :size="15" />
    <Moon v-else-if="themeMode === 'dark'" :size="15" />
    <Monitor v-else :size="15" />
  </button>
</template>

<script setup>
import { Sun, Moon, Monitor } from 'lucide-vue-next';
import { useTheme } from '../../composables/useTheme.js';

const { themeMode, themeLabel, cycleTheme } = useTheme();
</script>
