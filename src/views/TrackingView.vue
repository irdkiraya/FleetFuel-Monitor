<template>
  <div class="min-h-screen bg-slate-50 flex flex-col justify-between font-sans text-slate-800">
    <!-- Top Corporate Header -->
    <header class="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-lg bg-[#00529C] flex items-center justify-center text-white font-bold shadow-sm">
            AD
          </div>
          <div>
            <span class="font-extrabold text-[#00529C] tracking-tight text-sm sm:text-base block leading-none">
              ASTRA DAIHATSU
            </span>
            <span class="text-[11px] font-semibold text-[#E60012] tracking-wider uppercase">
              Portal Proses Tunggu KPM
            </span>
          </div>
        </div>

        <router-link
          to="/login"
          class="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#00529C] bg-slate-100 hover:bg-blue-50 px-3.5 py-2 rounded-lg transition-colors"
        >
          <Lock class="w-4 h-4" />
          <span>Portal HRD / PIC</span>
        </router-link>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <!-- Hero & Search Box -->
      <div class="text-center mb-8">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-[#00529C] mb-3">
          <Sparkles class="w-3.5 h-3.5" />
          Kredit Pemilikan Motor Karyawan Nasional
        </span>
        <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Cek Status Pengajuan KPM Anda
        </h1>
        <p class="text-slate-500 text-sm sm:text-base mt-2 max-w-xl mx-auto">
          Masukkan <strong>NIK Karyawan</strong> atau <strong>Nomor Registrasi KPM</strong> untuk memantau status approval HRD, nomor antrean, dan estimasi bulan proses ke dealer secara real-time.
        </p>

        <!-- Form Pencarian -->
        <form @submit.prevent="cariPengajuan" class="mt-6 max-w-xl mx-auto">
          <div class="relative flex items-center shadow-lg shadow-blue-900/5 rounded-2xl bg-white border border-slate-200 focus-within:border-[#00529C] focus-within:ring-4 focus-within:ring-blue-500/10 transition-all p-1.5">
            <Search class="w-5 h-5 text-slate-400 ml-3.5 shrink-0" />
            <input
              v-model.trim="keyword"
              type="text"
              placeholder="Contoh: 20240199 atau KPM-2026-001"
              class="w-full px-3.5 py-2.5 text-sm sm:text-base bg-transparent focus:outline-none text-slate-800 placeholder:text-slate-400"
              required
            />
            <button
              type="submit"
              :disabled="loading"
              class="bg-[#00529C] hover:bg-blue-800 disabled:bg-slate-400 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-all flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <Loader2 v-if="loading" class="w-4 h-4 animate-spin" />
              <span>{{ loading ? 'Mencari...' : 'Cek Status' }}</span>
            </button>
          </div>
        </form>
      </div>

      <!-- Hasil Pencarian Dinamis -->
      <div v-if="hasSearched" class="mt-8 transition-all duration-300">
        
        <!-- TIDAK ADA DATA -->
        <div
          v-if="!pengajuan"
          class="bg-white border-2 border-amber-200 rounded-2xl p-6 sm:p-8 text-center shadow-sm"
        >
          <div class="w-16 h-16 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-4">
            <FileQuestion class="w-9 h-9" />
          </div>
          <span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 uppercase tracking-wide mb-2">
            4. Tidak Ada Data
          </span>
          <h3 class="text-lg sm:text-xl font-bold text-slate-900">
            Data Pengajuan Tidak Ditemukan
          </h3>
          <p class="text-slate-600 text-sm max-w-md mx-auto mt-2 leading-relaxed">
            Pastikan NIK atau Nomor Registrasi yang Anda masukkan sudah benar. Jika belum diinput, silakan hubungi <strong>PIC Wilayah (HRD/ADH)</strong> cabang masing-masing.
          </p>
        </div>

        <!-- DATA DITEMUKAN -->
        <div v-else class="space-y-6">
          
          <!-- KOTAK INFORMASI ANTREAN & ESTIMASI BULAN PROSES KE DEALER -->
          <div class="bg-gradient-to-br from-blue-50 to-slate-50 border border-blue-200 rounded-2xl p-5 sm:p-6 shadow-sm">
            <div class="flex items-center justify-between mb-4 border-b border-blue-100 pb-3">
              <h3 class="text-xs font-bold uppercase tracking-wider text-[#00529C] flex items-center gap-2">
                <Hourglass class="w-4 h-4 text-[#00529C]" />
                Nomor Antrean & Estimasi Proses ke Dealer
              </h3>
              <span class="text-[11px] font-mono bg-blue-100 text-[#00529C] px-2.5 py-1 rounded-lg font-bold">
                {{ pengajuan.no_registrasi || 'KPM-SYSTEM' }}
              </span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div class="bg-white p-4 rounded-xl border border-blue-100 shadow-sm">
                <p class="text-[10px] text-slate-400 font-bold uppercase tracking-wider">No. Antrean Anda</p>
                <p class="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                  #{{ pengajuan.no_antrean || '01' }}
                </p>
              </div>

              <div class="bg-white p-4 rounded-xl border border-blue-100 shadow-sm">
                <p class="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Antrean Approved Realtime</p>
                <p class="text-xl sm:text-2xl font-extrabold text-emerald-600 mt-1">
                  #{{ antreanApprovedTerakhir }}
                </p>
              </div>

              <div class="bg-white p-4 rounded-xl border border-blue-100 shadow-sm">
                <p class="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Estimasi Jadwal Dealer</p>
                <p class="text-base sm:text-lg font-extrabold text-[#00529C] mt-1">
                  {{ hitungEstimasiBulanDealer(pengajuan.no_antrean || 1) }}
                </p>
              </div>
            </div>

            <p class="text-[11px] text-slate-500 mt-3 text-center">
              *Aturan Kuota: 10 antrean per bulan (Contoh: No 1-10 Bulan Desember, 11-20 Bulan Januari, dst) untuk proses lanjut ke dealer.
            </p>
          </div>

          <!-- Stepper Visual 3 Tahap -->
          <div class="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm">
            <div class="grid grid-cols-3 gap-2 sm:gap-4 relative">
              <!-- Step 1 -->
              <div class="flex flex-col items-center text-center">
                <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shadow-sm">
                  <Check class="w-5 h-5" />
                </div>
                <span class="text-xs font-bold text-slate-800 mt-2">1. Pengajuan Cabang</span>
                <span class="text-[11px] text-emerald-600 font-medium hidden sm:block">Approved Pejabat Cabang</span>
              </div>

              <!-- Step 2 -->
              <div class="flex flex-col items-center text-center">
                <div
                  :class="[
                    'w-10 h-10 rounded-full flex items-center justify-center font-bold shadow-sm transition-colors',
                    pengajuan.status === 'verifikasi'
                      ? 'bg-[#00529C] text-white ring-4 ring-blue-100 animate-pulse'
                      : pengajuan.status === 'approved'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#E60012] text-white'
                  ]"
                >
                  <Clock v-if="pengajuan.status === 'verifikasi'" class="w-5 h-5" />
                  <Check v-else-if="pengajuan.status === 'approved'" class="w-5 h-5" />
                  <X v-else class="w-5 h-5" />
                </div>
                <span class="text-xs font-bold text-slate-800 mt-2">2. Verifikasi & TTD HO</span>
                <span class="text-[11px] text-slate-500 hidden sm:block">
                  {{ pengajuan.status === 'verifikasi' ? 'Sedang Ditinjau' : pengajuan.status === 'approved' ? 'Approved HRD' : 'Ditolak' }}
                </span>
              </div>

              <!-- Step 3 -->
              <div class="flex flex-col items-center text-center">
                <div
                  :class="[
                    'w-10 h-10 rounded-full flex items-center justify-center font-bold shadow-sm',
                    pengajuan.status === 'approved'
                      ? 'bg-emerald-600 text-white ring-4 ring-emerald-100'
                      : 'bg-slate-200 text-slate-500'
                  ]"
                >
                  <FileCheck2 class="w-5 h-5" />
                </div>
                <span class="text-xs font-bold text-slate-800 mt-2">3. Antrean ke Dealer</span>
                <span class="text-[11px] text-slate-500 hidden sm:block">Proses Lanjut Dealer</span>
              </div>
            </div>
          </div>

          <!-- STATE 1: DALAM PROSES VERIFIKASI -->
          <div
            v-if="pengajuan.status === 'verifikasi'"
            class="bg-white border-2 border-blue-200 rounded-2xl overflow-hidden shadow-sm"
          >
            <div class="bg-[#00529C] px-6 py-3 flex items-center justify-between text-white">
              <span class="text-xs sm:text-sm font-bold flex items-center gap-2">
                <Hourglass class="w-4 h-4 animate-bounce" />
                1. Dalam Proses Verifikasi HRD HO
              </span>
              <span class="text-xs bg-white/20 px-2.5 py-0.5 rounded-full font-mono">
                {{ pengajuan.no_registrasi }}
              </span>
            </div>
            <div class="p-6 sm:p-7">
              <p class="text-slate-700 font-medium text-base">
                Pengajuan Anda sedang dalam proses verifikasi dan peninjauan dokumen oleh tim <strong>HRD Head Office (HO)</strong>.
              </p>
            </div>
          </div>

          <!-- STATE 2: APPROVED HRD — MENUNGGU ANTREAN KE DEALER -->
          <div
            v-else-if="pengajuan.status === 'approved'"
            class="bg-white border-2 border-emerald-200 rounded-2xl overflow-hidden shadow-sm"
          >
            <div class="bg-emerald-600 px-6 py-3 flex items-center justify-between text-white">
              <span class="text-xs sm:text-sm font-bold flex items-center gap-2">
                <CheckCircle2 class="w-4 h-4" />
                2. Approved HRD — Menunggu Antrean Proses ke Dealer
              </span>
              <span class="text-xs bg-white/20 px-2.5 py-0.5 rounded-full font-mono">
                {{ pengajuan.no_registrasi }}
              </span>
            </div>
            <div class="p-6 sm:p-7 space-y-4">
              <div>
                <h3 class="text-lg font-bold text-slate-900">
                  Selamat! Pengajuan Telah Disetujui (Approved) oleh HRD HO
                </h3>
                <p class="text-slate-600 text-sm mt-1">
                  Berkas dan tanda tangan digital Anda sudah lengkap disahkan oleh HO. Karena volume pengajuan nasional yang besar, pengajuan Anda kini masuk ke <strong>Antrean Proses Lanjut ke Dealer</strong> berdasarkan kelompok kuota bulanan.
                </p>
              </div>
              <div v-if="pengajuan.ttd_ho_url" class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
                <div>
                  <span class="text-xs font-bold uppercase tracking-wider text-emerald-800 block">Status Dokumen:</span>
                  <span class="text-sm font-extrabold text-emerald-900">Sah & Ditandatangani Secara Digital oleh HRD HO</span>
                </div>
                <img
                  :src="pengajuan.ttd_ho_url"
                  alt="TTD HO"
                  class="h-12 bg-white border border-emerald-200 rounded-lg p-1 object-contain shrink-0"
                />
              </div>
            </div>
          </div>

          <!-- STATE 3: DITOLAK -->
          <div
            v-else-if="pengajuan.status === 'ditolak'"
            class="bg-white border-2 border-red-200 rounded-2xl overflow-hidden shadow-sm"
          >
            <div class="bg-[#E60012] px-6 py-3 flex items-center justify-between text-white">
              <span class="text-xs sm:text-sm font-bold flex items-center gap-2">
                <XCircle class="w-4 h-4" />
                3. Ditolak
              </span>
              <span class="text-xs bg-white/20 px-2.5 py-0.5 rounded-full font-mono">
                {{ pengajuan.no_registrasi }}
              </span>
            </div>
            <div class="p-6 sm:p-7">
              <h3 class="text-lg font-bold text-slate-900">
                Pengajuan Anda Belum Dapat Disetujui
              </h3>
              <div class="mt-3 p-4 rounded-xl bg-red-50 border border-red-100 text-sm text-red-900">
                <span class="font-bold block text-xs uppercase tracking-wider text-red-700 mb-1">
                  Catatan HRD HO:
                </span>
                {{ pengajuan.catatan_ho || 'Silakan hubungi HRD / PIC cabang terkait untuk detail perbaikan berkas.' }}
              </div>
            </div>
          </div>

          <!-- Ringkasan Detail Pengajuan -->
          <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
              Detail Informasi Pengajuan
            </h4>
            <dl class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div class="bg-slate-50 p-3.5 rounded-xl">
                <dt class="text-slate-500 text-xs">Nama Karyawan / NIK</dt>
                <dd class="font-bold text-slate-900 mt-0.5">
                  {{ pengajuan.nama_karyawan }} ({{ pengajuan.nik_karyawan }})
                </dd>
              </div>
              <div class="bg-slate-50 p-3.5 rounded-xl">
                <dt class="text-slate-500 text-xs">Cabang / Wilayah</dt>
                <dd class="font-bold text-slate-900 mt-0.5">{{ pengajuan.cabang }}</dd>
              </div>
              <div class="bg-slate-50 p-3.5 rounded-xl">
                <dt class="text-slate-500 text-xs">Unit Motor & Tenor</dt>
                <dd class="font-bold text-slate-900 mt-0.5">
                  {{ pengajuan.tipe_motor }} — {{ pengajuan.tenor }} Bulan
                </dd>
              </div>
              <div class="bg-slate-50 p-3.5 rounded-xl">
                <dt class="text-slate-500 text-xs">Tanggal Pengajuan</dt>
                <dd class="font-bold text-slate-900 mt-0.5">
                  {{ formatTanggal(pengajuan.created_at) }}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <footer class="bg-white border-t border-slate-200 py-5 text-center text-xs text-slate-500">
      <div class="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
        <span>© 2026 Astra Daihatsu — Aplikasi Proses Tunggu KPM</span>
        <span class="font-semibold text-[#00529C]">Bersama, Kita Lebih Baik</span>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, onUnmounted, onMounted } from 'vue'
import { supabase } from '../supabase'
import {
  Search,
  Lock,
  Sparkles,
  Loader2,
  FileQuestion,
  Check,
  Clock,
  X,
  FileCheck2,
  Hourglass,
  CheckCircle2,
  XCircle
} from '@lucide/vue'

const keyword = ref('')
const loading = ref(false)
const hasSearched = ref(false)
const pengajuan = ref(null)
const antreanApprovedTerakhir = ref(0)
let realtimeChannel = null

const fetchAntreanApprovedRealtime = async () => {
  try {
    const { count, error } = await supabase
      .from('pengajuan_kpm')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'approved')

    if (!error && count !== null) {
      antreanApprovedTerakhir.value = count
    }
  } catch (err) {
    console.error('Gagal mengambil data antrean approved:', err.message)
  }
}

// Rumus Estimasi Berbasis Kelompok 10 Antrean per Bulan menuju Dealer
const hitungEstimasiBulanDealer = (noAntreanKaryawan) => {
  const antrean = Number(noAntreanKaryawan) || 1

  // Setiap 10 antrean masuk ke 1 bulan berikutnya (Contoh: 1-10 bln 1, 11-20 bln 2, dst)
  const indexBulan = Math.ceil(antrean / 10)

  const targetBulan = new Date()
  targetBulan.setMonth(targetBulan.getMonth() + (indexBulan - 1))

  const namaBulan = targetBulan.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })
  const startAntrean = Math.floor((antrean - 1) / 10) * 10 + 1
  const endAntrean = Math.ceil(antrean / 10) * 10

  return `Bulan ${namaBulan} (Kelompok Antrean #${startAntrean} s/d #${endAntrean})`
}

const cariPengajuan = async () => {
  if (!keyword.value) return
  loading.value = true
  hasSearched.value = false

  await fetchAntreanApprovedRealtime()

  if (realtimeChannel) {
    supabase.removeChannel(realtimeChannel)
  }

  try {
    const { data, error } = await supabase
      .from('pengajuan_kpm')
      .select('*')
      .or(`nik_karyawan.eq.${keyword.value},no_registrasi.ilike.${keyword.value}`)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()

    if (error) throw error
    pengajuan.value = data
    hasSearched.value = true

    if (data) {
      subscribeRealtime(data.id)
    }
  } catch (err) {
    console.error('Gagal mencari data:', err.message)
    pengajuan.value = null
    hasSearched.value = true
  } finally {
    loading.value = false
  }
}

const subscribeRealtime = (id) => {
  realtimeChannel = supabase
    .channel(`kpm-status-${id}`)
    .on(
      'postgres_changes',
      {
        event: 'UPDATE',
        schema: 'public',
        table: 'pengajuan_kpm',
        filter: `id=eq.${id}`
      },
      (payload) => {
        pengajuan.value = payload.new
        fetchAntreanApprovedRealtime()
      }
    )
    .subscribe()
}

const formatTanggal = (isoString) => {
  if (!isoString) return '-'
  return new Date(isoString).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}

onMounted(() => {
  fetchAntreanApprovedRealtime()
})

onUnmounted(() => {
  if (realtimeChannel) {
    supabase.removeChannel(realtimeChannel)
  }
})
</script>