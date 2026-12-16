<template>
  <div class="history-container">
    <header class="main-header">
      <div class="header-title-group">
        <div class="history-header-title-row">
          <History :size="16" class="history-header-icon" />
          <h1 class="main-title">Riwayat Sync</h1>
          <span v-if="historyList.length > 0" class="history-count-badge">
            {{ historyList.length }} sesi
          </span>
        </div>
      </div>
      <div class="header-actions">
        <ThemeToggleButton />
        <button
          v-if="historyList.length > 0"
          type="button"
          class="btn-secondary"
          title="Hapus semua riwayat sync"
          @click="$emit('clear-history')"
        >
          <Trash2 :size="13" />
          <span>Bersihkan Riwayat</span>
        </button>
      </div>
    </header>

    <div class="table-card history-table-card">
      <div class="table-scroll-container">
        <table class="data-table">
          <thead>
            <tr>
              <th class="col-status">Status</th>
              <th>Koneksi</th>
              <th class="col-tables text-right">Tabel</th>
              <th class="col-rows text-right">Baris Tersalin</th>
              <th class="col-duration text-right">Durasi</th>
              <th class="col-datetime text-right">Tanggal &amp; Waktu</th>
              <th class="col-detail text-center">Detail</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="item in historyList"
              :key="item.id"
              class="history-row"
              :class="{ 'row-active': selectedItem?.id === item.id }"
              @click="selectedItem = item"
            >
              <td>
                <span
                  class="status-badge"
                  :class="{
                    completed: item.status === 'Completed',
                    partial: item.status === 'Partial',
                    aborted: item.status === 'Aborted',
                    cancelled: item.status === 'Cancelled',
                    failed: item.status === 'Failed',
                  }"
                >
                  <CheckCircle2 v-if="item.status === 'Completed'" :size="12" />
                  <AlertTriangle v-else-if="['Aborted', 'Partial', 'Cancelled'].includes(item.status)" :size="12" />
                  <XCircle v-else :size="12" />
                  <span>{{ item.status }}</span>
                </span>
              </td>
              <td>
                <div class="history-profile-cell">
                  <Database :size="13" class="history-db-icon" />
                  <span class="history-profile-name">{{ item.profile_name }}</span>
                </div>
              </td>
              <td class="history-cell-num">
                {{ item.tables_count }}
              </td>
              <td class="history-cell-num history-cell-strong">
                {{ formatNumber(item.rows_copied) }}
              </td>
              <td class="history-cell-num history-cell-muted">
                {{ item.duration_text }}
              </td>
              <td class="history-cell-num history-cell-time">
                {{ item.timestamp }}
              </td>
              <td class="text-center">
                <button
                  type="button"
                  class="btn-detail-link"
                  title="Lihat detail riwayat"
                  @click.stop="selectedItem = item"
                >
                  <Eye :size="12" />
                  <span>Buka</span>
                </button>
              </td>
            </tr>

            <tr v-if="historyList.length === 0">
              <td colspan="7" class="empty-state-cell">
                Belum ada riwayat sinkronisasi. Jalankan sinkronisasi dari tab koneksi untuk melihat riwayat di sini.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Detail Drawer Sub-component -->
    <HistoryDetailDrawer
      :item="selectedItem"
      @close="selectedItem = null"
      @rerun="handleRerun"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import ThemeToggleButton from './atoms/ThemeToggleButton.vue';
import {
  History,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Database,
  Eye,
} from 'lucide-vue-next';
import { formatNumber } from '../utils/formatters.js';
import HistoryDetailDrawer from './organisms/history/HistoryDetailDrawer.vue';

defineProps({
  historyList: {
    type: Array,
    default: () => [],
  },
});

const emit = defineEmits(['clear-history', 'rerun-sync']);

const selectedItem = ref(null);

function handleRerun(item) {
  selectedItem.value = null;
  emit('rerun-sync', item);
}

function onHistoryKeyDown(e) {
  if (e.key === 'Escape' && selectedItem.value) {
    selectedItem.value = null;
  }
}

onMounted(() => {
  window.addEventListener('keydown', onHistoryKeyDown);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onHistoryKeyDown);
});
</script>

<style scoped>
/* Modular styles imported in src/styles/history.css */
</style>
