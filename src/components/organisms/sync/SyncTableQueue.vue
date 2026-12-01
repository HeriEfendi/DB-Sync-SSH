<template>
  <aside class="table-queue-container">
    <div class="table-queue-toolbar">
      <span class="table-queue-title">Tabel ({{ tables.length }})</span>
      <div class="table-queue-tabs">
        <button
          v-for="tab in filterTabs"
          :key="tab.key"
          type="button"
          class="table-queue-tab"
          :class="{ active: activeFilter === tab.key }"
          @click="activeFilter = tab.key"
        >
          <span v-if="tab.key === 'failed' && tab.count > 0" class="tab-dot dot-error"></span>
          <span>{{ tab.label }} ({{ tab.count }})</span>
        </button>
      </div>
    </div>

    <div class="table-queue-box">
      <button
        v-for="item in filteredItems"
        :key="item.name"
        type="button"
        :title="`${item.name} — ${item.label}. Klik untuk filter log tabel ini.`"
        class="table-queue-row"
        :class="[
          `is-${item.status}`,
          { 'is-selected': selectedTable === item.name }
        ]"
        @click="$emit('select-table', item.name)"
      >
        <span class="table-queue-name-wrap">
          <Loader2
            v-if="item.status === 'running'"
            :size="14"
            class="table-queue-icon is-running"
          />
          <CheckCircle2
            v-else-if="item.status === 'completed'"
            :size="14"
            class="table-queue-icon is-completed"
          />
          <XCircle
            v-else-if="item.status === 'failed'"
            :size="14"
            class="table-queue-icon is-failed"
          />
          <MinusCircle
            v-else-if="item.status === 'skipped'"
            :size="14"
            class="table-queue-icon is-muted"
          />
          <Ban
            v-else-if="item.status === 'cancelled'"
            :size="14"
            class="table-queue-icon is-muted"
          />
          <Clock
            v-else
            :size="14"
            class="table-queue-icon is-muted"
          />
          <span class="table-queue-name">{{ item.name }}</span>
        </span>

        <span class="table-queue-badge" :class="`status-${item.status}`">
          {{ item.label }}
        </span>
      </button>

      <div v-if="filteredItems.length === 0" class="table-queue-empty">
        Tidak ada tabel pada status ini.
      </div>
    </div>
  </aside>
</template>

<script setup>
import { ref, computed } from 'vue';
import { Loader2, CheckCircle2, XCircle, MinusCircle, Clock, Ban } from 'lucide-vue-next';
import { extractTableName } from '../../../utils/formatters.js';

const props = defineProps({
  tables: { type: Array, default: () => [] },
  progress: { type: Object, required: true },
  logs: { type: Array, default: () => [] },
  result: { type: Object, default: null },
  isFinished: { type: Boolean, default: false },
  selectedTable: { type: String, default: '' },
});

defineEmits(['select-table']);

const activeFilter = ref('all');

const STATUS_LABELS = {
  failed: 'Gagal',
  running: 'Proses',
  completed: 'Selesai',
  skipped: 'Dilewati',
  cancelled: 'Batal',
  pending: 'Antri',
};

function extractAnyTableName(log) {
  if (!log) return null;
  if (log.table_name) return log.table_name;
  const fromBracket = extractTableName(log.message);
  if (fromBracket) return fromBracket;
  const fromQuote = log.message?.match(/tabel\s+'([^']+)'/i);
  return fromQuote ? fromQuote[1] : null;
}

const tableItems = computed(() => {
  const completedSet = new Set(props.progress?.completed_table_names || []);
  const skippedSet = new Set(props.progress?.skipped_table_names || []);
  const failedSet = new Set(
    (props.result?.failures || []).map((f) => f.table_name).filter(Boolean)
  );
  const seenInLogs = new Set();

  for (const log of props.logs || []) {
    const tbl = extractAnyTableName(log);
    if (!tbl) continue;
    seenInLogs.add(tbl);
    if (log.type === 'error') {
      failedSet.add(tbl);
    }
  }

  const currentName = props.progress?.current_table_name;
  const isCancelled = props.isFinished && props.result?.status === 'cancelled';

  return (props.tables || []).map((name) => {
    let status = 'pending';
    if (failedSet.has(name)) {
      status = 'failed';
    } else if (skippedSet.has(name)) {
      status = 'skipped';
    } else if (completedSet.has(name)) {
      status = 'completed';
    } else if (!props.isFinished && (name === currentName || seenInLogs.has(name))) {
      status = 'running';
    } else if (isCancelled) {
      status = 'cancelled';
    }

    return {
      name,
      status,
      label: STATUS_LABELS[status],
    };
  });
});

const counts = computed(() => {
  const summary = { all: tableItems.value.length, failed: 0, done: 0 };
  for (const item of tableItems.value) {
    if (item.status === 'failed') summary.failed += 1;
    else if (item.status === 'completed' || item.status === 'skipped') summary.done += 1;
  }
  return summary;
});

const filterTabs = computed(() => [
  { key: 'all', label: 'Semua', count: counts.value.all },
  { key: 'failed', label: 'Gagal', count: counts.value.failed },
  { key: 'done', label: 'Selesai', count: counts.value.done },
]);

const STATUS_ORDER = {
  failed: 0,
  completed: 1,
  skipped: 2,
  cancelled: 3,
  running: 4,
  pending: 5,
};

const filteredItems = computed(() => {
  if (activeFilter.value === 'all') {
    return [...tableItems.value].sort(
      (a, b) => (STATUS_ORDER[a.status] ?? 5) - (STATUS_ORDER[b.status] ?? 5)
    );
  }
  if (activeFilter.value === 'done') {
    return tableItems.value.filter((i) => i.status === 'completed' || i.status === 'skipped');
  }
  return tableItems.value.filter((i) => i.status === activeFilter.value);
});
</script>
