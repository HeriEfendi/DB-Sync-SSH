<template>
  <div>
    <!-- Remote Database Configuration -->
    <div class="form-section">
      <div class="section-title-row">
        <Server :size="14" />
        <span>Remote Database Configuration</span>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label for="remote-db-host" class="form-label">Host Database (relatif terhadap server) *</label>
          <input
            id="remote-db-host"
            v-model="remoteDb.host"
            type="text"
            class="form-input"
            placeholder="localhost"
            required
          />
        </div>
        <div class="form-group">
          <label for="remote-db-port" class="form-label">Port Database *</label>
          <input
            id="remote-db-port"
            v-model.number="remoteDb.port"
            type="number"
            class="form-input"
            placeholder="3306"
            required
          />
        </div>
        <div class="form-group">
          <label for="remote-db-user" class="form-label">User Database *</label>
          <input
            id="remote-db-user"
            v-model="remoteDb.username"
            type="text"
            class="form-input"
            placeholder="db_user"
            required
          />
        </div>
        <div class="form-group">
          <label for="remote-db-password" class="form-label">Password Database</label>
          <input
            id="remote-db-password"
            v-model="remoteDb.password"
            type="password"
            class="form-input"
            placeholder="db_password"
          />
        </div>
        <div class="form-group full-width">
          <label for="remote-db-name" class="form-label">Nama Database *</label>
          <input
            id="remote-db-name"
            v-model="remoteDb.database"
            type="text"
            class="form-input"
            placeholder="olshoperp_staging"
            required
          />
        </div>
      </div>
    </div>

    <!-- Local Database Configuration -->
    <div class="form-section">
      <div class="section-title-row">
        <HardDrive :size="14" />
        <span>Local Database Configuration</span>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label for="local-db-host" class="form-label">Host Lokal *</label>
          <input
            id="local-db-host"
            v-model="localDb.host"
            type="text"
            class="form-input"
            placeholder="127.0.0.1"
            required
          />
        </div>
        <div class="form-group">
          <label for="local-db-port" class="form-label">Port Lokal *</label>
          <input
            id="local-db-port"
            v-model.number="localDb.port"
            type="number"
            class="form-input"
            placeholder="3306"
            required
          />
        </div>
        <div class="form-group">
          <label for="local-db-user" class="form-label">User Lokal *</label>
          <input
            id="local-db-user"
            v-model="localDb.username"
            type="text"
            class="form-input"
            placeholder="root"
            required
          />
        </div>
        <div class="form-group">
          <label for="local-db-password" class="form-label">Password Lokal</label>
          <input
            id="local-db-password"
            v-model="localDb.password"
            type="password"
            class="form-input"
            placeholder=""
          />
        </div>
        <div class="form-group full-width">
          <label for="local-db-name" class="form-label">Nama Database Lokal *</label>
          <input
            id="local-db-name"
            v-model="localDb.database"
            type="text"
            class="form-input"
            placeholder="staging_olshoperp2"
            required
          />
        </div>

        <div class="form-group full-width form-group-spaced">
          <label for="local-db-docker" class="check-label">
            <input id="local-db-docker" v-model="localDb.use_docker" type="checkbox" />
            <span>Gunakan Kontainer Docker untuk MySQL Lokal</span>
          </label>
        </div>

        <div v-if="localDb.use_docker" class="form-group full-width">
          <label for="local-db-container" class="form-label">Nama Kontainer Docker *</label>
          <input
            id="local-db-container"
            v-model="localDb.docker_container"
            type="text"
            class="form-input"
            placeholder="mis. mysql_staging atau my-mariadb"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Server, HardDrive } from 'lucide-vue-next';

defineProps({
  remoteDb: {
    type: Object,
    required: true,
  },
  localDb: {
    type: Object,
    required: true,
  },
});
</script>

