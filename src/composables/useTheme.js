import { ref, computed } from 'vue';

const STORAGE_KEY = 'db-sync-theme';
const THEME_ORDER = ['system', 'light', 'dark'];

const themeMode = ref('system');

function applyTheme(mode) {
  const root = document.documentElement;
  if (mode === 'light' || mode === 'dark') {
    root.setAttribute('data-theme', mode);
  } else {
    root.removeAttribute('data-theme');
  }
}

export function initTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const initial = THEME_ORDER.includes(saved) ? saved : 'system';
    themeMode.value = initial;
    applyTheme(initial);
  } catch (e) {
    console.error('Error loading theme from localStorage:', e);
    applyTheme('system');
  }
}

export function useTheme() {
  const themeLabel = computed(() => {
    if (themeMode.value === 'light') return 'Tampilan: Terang (klik untuk Gelap)';
    if (themeMode.value === 'dark') return 'Tampilan: Gelap (klik untuk Sistem)';
    return 'Tampilan: Sistem (klik untuk Terang)';
  });

  function cycleTheme() {
    const idx = THEME_ORDER.indexOf(themeMode.value);
    const next = THEME_ORDER[(idx + 1) % THEME_ORDER.length];
    themeMode.value = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {
      console.error('Error saving theme to localStorage:', e);
    }
    applyTheme(next);
  }

  return {
    themeMode,
    themeLabel,
    cycleTheme,
  };
}
