<template>
  <div class="api-card">
    <h2>Axios API Example</h2>
    
    <div class="controls">
      <button @click="getExample" :disabled="loading">GET Request</button>
      <button @click="postExample" :disabled="loading">POST Request</button>
      <button @click="clearLogs" :disabled="loading">Clear Logs</button>
    </div>

    <div class="logs">
      <h3>Response Logs ({{ logs.length }})</h3>
      <div class="log-list">
        <div v-for="(log, index) in logs" :key="index" :class="['log-item', log.type]">
          <div class="log-header">
            <span class="log-method">{{ log.method }}</span>
            <span class="log-time">{{ log.timestamp }}</span>
          </div>
          <div class="log-content">
            <pre>{{ log.data }}</pre>
          </div>
        </div>
        <div v-if="logs.length === 0" class="empty-logs">
          No requests yet. Click a button to make a request.
        </div>
      </div>
    </div>

    <div v-if="loading" class="loading">
      Loading...
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useApi } from '../plugins/api'

const api = useApi()
const loading = ref(false)
const logs = ref([])

const addLog = (method, data, type = 'success') => {
  logs.value.unshift({
    method,
    data: typeof data === 'string' ? data : JSON.stringify(data, null, 2),
    type,
    timestamp: new Date().toLocaleTimeString()
  })
  // Keep only last 20 logs
  if (logs.value.length > 20) {
    logs.value.pop()
  }
}

const getExample = async () => {
  loading.value = true
  try {
    // Example GET request - adjust URL as needed
    const response = await api.get('/test')
    addLog('GET', response.data, 'success')
  } catch (error) {
    const errorData = {
      message: error.message,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data
    }
    addLog('GET', errorData, 'error')
  } finally {
    loading.value = false
  }
}

const postExample = async () => {
  loading.value = true
  try {
    // Example POST request - adjust URL and payload as needed
    const payload = {
      message: 'Hello from Vue!',
      timestamp: new Date().toISOString()
    }
    const response = await api.post('/test', payload)
    addLog('POST', response.data, 'success')
  } catch (error) {
    const errorData = {
      message: error.message,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data
    }
    addLog('POST', errorData, 'error')
  } finally {
    loading.value = false
  }
}

const clearLogs = () => {
  logs.value = []
}
</script>

<style scoped>
.api-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

h2 {
  margin-bottom: 15px;
  color: #333;
}

.controls {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

button {
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  background: #667eea;
  color: white;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s;
}

button:hover:not(:disabled) {
  background: #5568d3;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(102, 126, 234, 0.3);
}

button:disabled {
  background: #ccc;
  cursor: not-allowed;
  transform: none;
}

.logs {
  margin-bottom: 15px;
}

.logs h3 {
  font-size: 1rem;
  margin-bottom: 10px;
  color: #666;
}

.log-list {
  max-height: 300px;
  overflow-y: auto;
  background: #f9f9f9;
  border-radius: 6px;
  padding: 10px;
}

.log-item {
  margin-bottom: 15px;
  padding: 12px;
  border-radius: 6px;
  border-left: 4px solid #667eea;
}

.log-item.error {
  border-left-color: #ef4444;
  background: #fee;
}

.log-item.success {
  border-left-color: #10b981;
  background: #efe;
}

.log-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.log-method {
  background: #667eea;
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: bold;
}

.log-item.error .log-method {
  background: #ef4444;
}

.log-time {
  color: #999;
  font-size: 0.8rem;
}

.log-content pre {
  margin: 0;
  font-size: 0.85rem;
  color: #333;
  white-space: pre-wrap;
  word-wrap: break-word;
}

.empty-logs {
  text-align: center;
  color: #999;
  padding: 20px;
  font-style: italic;
}

.loading {
  text-align: center;
  color: #667eea;
  font-weight: 500;
  padding: 10px;
}
</style>

