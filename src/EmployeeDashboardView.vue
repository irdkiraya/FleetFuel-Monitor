<template>
  <div class="min-h-screen bg-slate-50 p-6 font-sans">
    <div class="max-w-4xl mx-auto">
      <div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex justify-between items-center mb-6">
        <div>
          <h1 class="text-xl font-bold text-slate-900">Dashboard Karyawan</h1>
          <p class="text-xs text-slate-500">Pantau riwayat pengajuan KPM Anda secara real-time.</p>
        </div>
        <button @click="handleLogout" class="px-4 py-2 bg-red-50 text-red-600 font-semibold rounded-xl text-xs hover:bg-red-100 transition-all cursor-pointer">
          Keluar
        </button>
      </div>

      <div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <h2 class="text-sm font-bold uppercase tracking-wider text-slate-600 mb-4">Pengajuan KPM Saya</h2>
        <div v-if="loading" class="text-sm text-slate-500">Memuat data...</div>
        <div v-else-if="listPengajuan.length === 0" class="text-sm text-slate-500 py-6 text-center">
          Belum ada data pengajuan KPM ditemukan untuk NIK akun ini.
        </div>
        <div v-else class="space-y-3">
          <div v-for="item in listPengajuan" :key="item.id" class="p-4 rounded-xl border border-slate-200 bg-slate-50 flex justify-between items-center">
            <div>
              <p class="text-xs font-bold text-[#00529C]">{{ item.no_registrasi || item.id }}</p>
              <h3 class="text-sm font-bold text-slate-800">{{ item.nama_karyawan }} - {{ item.unit_motor }}</h3>
              <p class="text-xs text-slate-500">Cabang: {{ item.cabang }} | Tenor: {{ item.tenor }} Bulan</p>
            </div>
            <span class="px-3 py-1 text-xs font-bold rounded-full bg-blue-100 text-blue-800">
              {{ item.status || 'Sedang Diproses' }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '../supabase'

const router = useRouter()
const listPengajuan = ref([])
const loading = ref(true)

const loadData = async () => {
  try {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/login')
      return
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('nik')
      .eq('id', user.id)
      .single()

    if (profile && profile.nik) {
      const { data } = await supabase
        .from('pengajuan_kpm')
        .select('*')
        .eq('nik', profile.nik)

      listPengajuan.value = data || []
    }
  } catch (err) {
    console.error('Gagal memuat data:', err.message)
  } finally {
    loading.value = false
  }
}

const handleLogout = async () => {
  await supabase.auth.signOut()
  router.push('/login')
}

onMounted(() => {
  loadData()
})
</script>