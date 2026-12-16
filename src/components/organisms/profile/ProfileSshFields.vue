<template>
  <div class="form-section">
    <div class="section-title-row">
      <Shield :size="14" />
      <span>SSH Configuration</span>
    </div>
    <div class="form-grid">
      <div class="form-group">
        <label for="ssh-host" class="form-label">SSH Host *</label>
        <input
          id="ssh-host"
          v-model="ssh.host"
          type="text"
          class="form-input"
          placeholder="123.45.67.89 atau example.com"
          required
        />
      </div>
      <div class="form-group">
        <label for="ssh-port" class="form-label">SSH Port *</label>
        <input
          id="ssh-port"
          v-model.number="ssh.port"
          type="number"
          class="form-input"
          placeholder="22"
          required
        />
      </div>
      <div class="form-group">
        <label for="ssh-username" class="form-label">SSH Username *</label>
        <input
          id="ssh-username"
          v-model="ssh.username"
          type="text"
          class="form-input"
          placeholder="ubuntu, root, dll."
          required
        />
      </div>
      <div class="form-group">
        <label for="ssh-auth-method" class="form-label">Metode Autentikasi *</label>
        <select id="ssh-auth-method" v-model="ssh.auth_method" class="form-select">
          <option
            v-for="method in SSH_AUTH_METHODS"
            :key="method.value"
            :value="method.value"
          >
            {{ method.label }}
          </option>
        </select>
      </div>

      <!-- Key Path if Key Auth -->
      <div
        v-if="ssh.auth_method === 'key_no_pass' || ssh.auth_method === 'key_with_passphrase'"
        class="form-group full-width"
      >
        <label for="ssh-key-path" class="form-label">Path Private Key *</label>
        <div class="input-browse-group">
          <input
            id="ssh-key-path"
            v-model="ssh.private_key_path"
            type="text"
            class="form-input"
            placeholder="/home/user/.ssh/id_rsa"
          />
          <button type="button" class="btn-secondary" @click="$emit('browse-key')">
            Browse
          </button>
        </div>
      </div>

      <!-- Passphrase if Key with Passphrase -->
      <div
        v-if="ssh.auth_method === 'key_with_passphrase'"
        class="form-group full-width"
      >
        <label for="ssh-passphrase" class="form-label">Passphrase Key</label>
        <input
          id="ssh-passphrase"
          v-model="ssh.passphrase"
          type="password"
          class="form-input"
          placeholder="Passphrase private key"
        />
      </div>

      <!-- SSH Password if Password Auth -->
      <div
        v-if="ssh.auth_method === 'password'"
        class="form-group full-width"
      >
        <label for="ssh-password" class="form-label">Password SSH *</label>
        <input
          id="ssh-password"
          v-model="ssh.password"
          type="password"
          class="form-input"
          placeholder="Password user SSH"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { Shield } from 'lucide-vue-next';
import { SSH_AUTH_METHODS } from '../../../constants/syncConfig.js';

defineProps({
  ssh: {
    type: Object,
    required: true,
  },
});

defineEmits(['browse-key']);
</script>

