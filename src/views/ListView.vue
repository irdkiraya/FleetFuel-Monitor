<template>
  <div class="max-w-6xl mx-auto p-4 space-y-6">
    <!-- Filter Unit Kendaraan -->
    <div class="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
      <div>
        <h2 class="text-lg font-bold text-slate-800">Dashboard Monitoring BBM</h2>
        <p class="text-xs text-slate-500">Analisis rata-rata jarak tempuh & siklus tanggal pengisian</p>
      </div>
      <select
        v-model="selectedPlate"
        class="px-4 py-2 rounded-xl border border-slate-300 text-sm font-semibold bg-slate-50"
      >
        <option value="ALL">Semua Nomor Polisi ({{ uniquePlates.length }} Unit)</option>
        <option v-for="plate in uniquePlates" :key="plate" :value="plate">{{ plate }}</option>
      </select>
    </div>

    <!-- KPI Cards: a. AVG Kilometer Sebelum & Sesudah | b. AVG Tanggal Pengisian -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <span class="text-xs font-semibold uppercase tracking-wider text-slate-400">a. AVG Pemakaian KM (Sebelum → Sesudah)</span>
        <div class="text-3xl font-extrabold text-blue-600 mt-2">
          {{ avgDistance }} <span class="text-base font-medium text-slate-500">Km / isi</span>
        </div>
        <p class="text-xs text-slate-500 mt-1">Rata-rata selisih odometer antar pengisian</p>
      </div>

      <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <span class="text-xs font-semibold uppercase tracking-wider text-slate-400">b. AVG Tanggal / Siklus Pengisian</span>
        <div class="text-3xl font-extrabold text-emerald-600 mt-2">
          {{ avgDaysInterval }} <span class="text-base font-medium text-slate-500">Hari sekali</span>
        </div>
        <p class="text-xs text-slate-500 mt-1">Rata-rata jeda hari pengisian ulang BBM</p>
      </div>

      <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <span class="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Transaksi Tercatat</span>
        <div class="text-3xl font-extrabold text-slate-800 mt-2">
          {{ filteredLogs.length }} <span class="text-base font-medium text-slate-500">Pengisian</span>
        </div>
        <p class="text-xs text-slate-500 mt-1">Dilengkapi bukti struk & titik GPS</p>
      </div>
    </div>

    <!-- Tabel Riwayat Pengisian -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase">
            <th class="p-4">Tanggal Isi</th>
            <th class="p-4">No. Polisi</th>
            <th class="p-4">Nama PIC</th>
            <th class="p-4">KM Sebelum</th>
            <th class="p-4">KM Sesudah</th>
            <th class="p-4">Selisih KM</th>
            <th class="p-4">Jeda Hari</th>
            <th class="p-4 text-center">Struk & Map</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100 text-sm">
          <tr v-for="item in filteredLogs" :key="item.id" class="hover:bg-slate-50">
            <td class="p-4 whitespace-nowrap">{{ formatDate(item.created_at) }}</td>
            <td class="p-4 font-mono font-bold text-slate-800">{{ item.police_number }}</td>
            <td class="p-4">{{ item.pic_name }}</td>
            <td class="p-4 font-mono text-slate-500">{{ Number(item.odometer_before).toLocaleString('id-ID') }}</td>
            <td class="p-4 font-mono font-semibold text-slate-800">{{ Number(item.odometer_current).toLocaleString('id-ID') }}</td>
            <td class="p-4">
              <span v-if="item.odometer_before > 0" class="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700">
                +{{ Number(item.distance_traveled).toLocaleString('id-ID') }} Km
              </span>
              <span v-else class="text-xs text-slate-400">Data Awal</span>
            </td>
            <td class="p-4">
              <span v-if="item.days_since_last_fill !== null" class="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700">
                {{ item.days_since_last_fill }} Hari
              </span>
              <span v-else class="text-xs text-slate-400">-</span>
            </td>
            <td class="p-4 text-center space-x-2 whitespace-nowrap">
              <a :href="item.receipt_url" target="_blank" class="text-xs font-semibold text-blue-600 hover:underline">Lihat Struk</a>
              <a
                v-if="item.latitude"
                :href="`https://www.google.com/maps?q=${item.latitude},${item.longitude}`"
                target="_blank"
                class="text-xs font-semibold text-emerald-600 hover:underline"
              >
                📍 Peta
              </a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { fuelService } from '../services/fuelService'

const logs = ref([])
const selectedPlate = ref('ALL')

const loadData = async () => {
  logs.value = await fuelService.getDashboardData()
}

onMounted(loadData)

const uniquePlates = computed(() => [...new Set(logs.value.map((l) => l.police_number))])

const filteredLogs = computed(() => {
  if (selectedPlate.value === 'ALL') return logs.value
  return logs.value.filter((l) => l.police_number === selectedPlate.value)
})

// a. Hitung AVG Pemakaian Kilometer (hanya transaksi yang punya odometer sebelumnya)
const avgDistance = computed(() => {
  const valid = filteredLogs.value.filter((l) => Number(l.odometer_before) > 0 && Number(l.distance_traveled) > 0)
  if (!valid.length) return 0
  const total = valid.reduce((sum, item) => sum + Number(item.distance_traveled), 0)
  return Math.round(total / valid.length).toLocaleString('id-ID')
})

// b. Hitung AVG Tanggal / Interval Hari Pengisian
const avgDaysInterval = computed(() => {
  const valid = filteredLogs.value.filter((l) => l.days_since_last_fill !== null)
  if (!valid.length) return 0
  const total = valid.reduce((sum, item) => sum + Number(item.days_since_last_fill), 0)
  return (total / valid.length).toFixed(1)
})

const formatDate = (dateStr) => {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>