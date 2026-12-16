<template>
  <div
    v-if="profile"
    class="confirm-modal-overlay"
    @click.self="$emit('cancel')"
  >
    <div
      class="confirm-modal-box"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-dialog-title"
    >
      <div class="confirm-modal-header">
        <AlertTriangle :size="20" class="confirm-warning-icon" />
        <h3 id="delete-dialog-title" class="confirm-title">Hapus Koneksi?</h3>
      </div>
      <p class="confirm-message">
        Apakah Anda yakin ingin menghapus koneksi <strong>"{{ profile.name }}"</strong>? Tindakan ini tidak dapat dibatalkan.
      </p>
      <div class="confirm-actions">
        <button ref="cancelBtnRef" type="button" class="btn-secondary" @click="$emit('cancel')">
          Batal
        </button>
        <button type="button" class="btn-danger-solid" @click="$emit('confirm')">
          Hapus
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue';
import { AlertTriangle } from 'lucide-vue-next';

const props = defineProps({
  profile: {
    type: Object,
    default: null,
  },
});

defineEmits(['cancel', 'confirm']);

const cancelBtnRef = ref(null);

watch(
  () => props.profile,
  async (val) => {
    if (val) {
      await nextTick();
      cancelBtnRef.value?.focus();
    }
  }
);
</script>

