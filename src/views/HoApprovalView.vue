<template>
  <div class="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col">
    <!-- Header -->
    <header class="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <span class="px-2.5 py-1 rounded-lg bg-[#E60012] text-white font-bold text-xs">
            STEP 2
          </span>
          <div>
            <h1 class="font-extrabold text-slate-900 text-sm sm:text-base leading-none">
              Workspace Verifikasi & Approval HRD HO
            </h1>
            <span class="text-xs text-slate-500">
              {{ profile?.nama || 'Admin HRD HO' }} — Head Office
            </span>
          </div>
        </div>

        <button
          @click="handleLogout"
          class="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg transition-colors cursor-pointer"
        >
          <LogOut class="w-4 h-4" />
          <span>Keluar</span>
        </button>
      </div>
    </header>

    <!-- Main Split Workspace -->
    <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
      <!-- Kolom Kiri (4 kolom): Daftar Pengajuan & Proses Antrean -->
      <div class="lg:col-span-4 space-y-4">
        <div class="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
          <div class="flex items-center justify-between mb-3">
            <h2 class="text-sm font-extrabold text-slate-900">Daftar Pengajuan Masuk</h2>
            <!-- Dropdown Filter dengan Tambahan Opsi Proses Antrean -->
            <select
              v-model="filterStatus"
              class="text-xs border border-slate-200 rounded-lg px-2.5 py-1.5 bg-slate-50 font-semibold text-slate-700 focus:outline-none"
            >
              <option value="verifikasi">Menunggu Verifikasi</option>
              <option value="antrean">Proses Antrean</option>
              <option value="approved">Approved</option>
              <option value="ditolak">Ditolak</option>
              <option value="all">Semua Data</option>
            </select>
          </div>

          <div v-if="filteredList.length === 0" class="text-center py-10 text-xs text-slate-400">
            Tidak ada data pengajuan pada kategori ini.
          </div>

          <div v-else class="space-y-2.5 max-h-[70vh] overflow-y-auto pr-1">
            <button
              v-for="(item, index) in filteredList"
              :key="item.id"
              @click="selectItem(item)"
              :class="[
                'w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer block',
                selected?.id === item.id
                  ? 'border-[#00529C] bg-blue-50/60 ring-2 ring-blue-500/15'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              ]"
            >
              <div class="flex items-center justify-between">
                <span class="text-[11px] font-mono font-bold text-[#00529C]">
                  Antrean #{{ item.no_antrean || (index + 1) }} — {{ item.no_registrasi }}
                </span>
                <span
                  :class="[
                    'px-2 py-0.5 rounded-full text-[10px] font-bold uppercase',
                    item.status === 'verifikasi'
                      ? 'bg-blue-100 text-blue-800'
                      : item.status === 'antrean'
                      ? 'bg-amber-100 text-amber-800'
                      : item.status === 'approved'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-red-100 text-red-800'
                  ]"
                >
                  {{ item.status === 'antrean' ? 'Proses Antrean' : item.status }}
                </span>
              </div>
              <p class="font-bold text-slate-900 text-sm mt-1">{{ item.nama_karyawan }}</p>
              <p class="text-xs text-slate-500 mt-0.5">
                Cabang {{ item.cabang }} • {{ item.tipe_motor }}
              </p>
            </button>
          </div>
        </div>
      </div>

      <!-- Kolom Kanan (8 kolom): Detail, PDF Viewer & Panel Tanda Tangan -->
      <div class="lg:col-span-8">
        <div
          v-if="!selected"
          class="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm h-full flex flex-col items-center justify-center min-h-[400px]"
        >
          <FileSearch class="w-12 h-12 text-slate-300 mb-3" />
          <h3 class="font-bold text-slate-700 text-base">Pilih Pengajuan untuk Diverifikasi</h3>
          <p class="text-xs text-slate-400 mt-1 max-w-sm">
            Klik salah satu nama karyawan di daftar sebelah kiri untuk memeriksa berkas PDF, mengatur nomor antrean, dan membubuhkan tanda tangan persetujuan.
          </p>
        </div>

        <div v-else class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
          <!-- Header Detail -->
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <div class="flex items-center gap-2">
                <span class="text-xs font-mono font-bold text-[#00529C] bg-blue-50 px-2.5 py-1 rounded">
                  {{ selected.no_registrasi }}
                </span>
                <!-- Input / Badge No Antrean yang diverifikasi HRD -->
                <div class="flex items-center gap-1.5 bg-amber-50 px-2.5 py-1 rounded border border-amber-200">
                  <span class="text-[11px] font-bold text-amber-800">No. Antrean:</span>
                  <input
                    v-model.number="selectedAntrean"
                    type="number"
                    min="1"
                    class="w-14 text-xs font-mono font-bold text-slate-900 bg-white border border-amber-300 rounded px-1.5 py-0.5 text-center focus:outline-none"
                  />
                </div>
              </div>
              <h2 class="text-lg font-extrabold text-slate-900 mt-1.5">
                {{ selected.nama_karyawan }} ({{ selected.nik_karyawan }})
              </h2>
              <p class="text-xs text-slate-500">
                Cabang {{ selected.cabang }} • {{ selected.tipe_motor }} ({{ selected.tenor }} Bulan)
              </p>
            </div>
            <a
              :href="selected.dokumen_pdf_url"
              target="_blank"
              class="inline-flex items-center gap-1.5 text-xs font-bold text-[#00529C] bg-blue-50 hover:bg-blue-100 px-3.5 py-2 rounded-xl transition-colors self-start"
            >
              <ExternalLink class="w-3.5 h-3.5" />
              Buka PDF di Tab Baru
            </a>
          </div>

          <!-- Embedded PDF Viewer -->
          <div>
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Pratinjau Dokumen Persyaratan (PDF)
            </label>
            <div class="border border-slate-200 rounded-xl overflow-hidden bg-slate-100 h-72">
              <iframe
                :src="selected.dokumen_pdf_url"
                class="w-full h-full"
                title="Dokumen KPM"
              ></iframe>
            </div>
          </div>

          <!-- Panel Aksi: Jika Status Masih Verifikasi / Proses Antrean -->
          <div v-if="selected.status === 'verifikasi' || selected.status === 'antrean'" class="space-y-5 pt-2">
            <!-- Kanvas Tanda Tangan Digital -->
            <div>
              <div class="flex items-center justify-between mb-1.5">
                <label class="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <PenTool class="w-3.5 h-3.5 text-[#00529C]" />
                  Tanda Tangan Digital HRD HO
                </label>
                <button
                  type="button"
                  @click="clearSignature"
                  class="text-xs font-semibold text-slate-500 hover:text-red-600 cursor-pointer"
                >
                  Hapus / Ulangi TTD
                </button>
              </div>
              <div class="border-2 border-dashed border-slate-300 rounded-xl bg-slate-50 overflow-hidden">
                <canvas ref="sigCanvas" class="w-full h-36 touch-none cursor-crosshair"></canvas>
              </div>
              <p class="text-[11px] text-slate-400 mt-1">
                Verifikasi berkas, tentukan nomor antrean di atas, lalu bubuhkan tanda tangan sebelum menyetujui.
              </p>
            </div>

            <!-- Input Catatan -->
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">
                Catatan Verifikasi / Alasan Penolakan
              </label>
              <textarea
                v-model.trim="catatanHo"
                rows="2"
                placeholder="Isi alasan jika pengajuan ditolak, atau catatan tambahan..."
                class="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-[#00529C]"
              ></textarea>
            </div>

            <!-- Tombol Keputusan -->
            <div class="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                @click="approvePengajuan"
                :disabled="processing"
                class="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-400 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <CheckCircle2 class="w-4 h-4" />
                <span>{{ processing ? 'Memproses...' : 'Approve, Simpan Antrean & TTD' }}</span>
              </button>

              <button
                @click="tolakPengajuan"
                :disabled="processing"
                class="py-2.5 px-5 rounded-xl bg-red-50 hover:bg-red-100 text-[#E60012] border border-red-200 font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <XCircle class="w-4 h-4" />
                <span>Tolak Pengajuan</span>
              </button>
            </div>
          </div>

          <!-- Jika Sudah Diputuskan -->
          <div v-else class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div>
              <span class="text-xs font-bold uppercase text-slate-500 block">Status Keputusan:</span>
              <span
                :class="[
                  'text-sm font-extrabold uppercase',
                  selected.status === 'approved' ? 'text-emerald-700' : 'text-red-700'
                ]"
              >
                {{ selected.status === 'approved' ? `Approved (Antrean #${selected.no_antrean})` : 'Ditolak' }}
              </span>
              <p v-if="selected.catatan_ho" class="text-xs text-slate-600 mt-1">
                Catatan: {{ selected.catatan_ho }}
              </p>
            </div>
            <img
              v-if="selected.ttd_ho_url"
              :src="selected.ttd_ho_url"
              alt="TTD HO"
              class="h-14 bg-white border border-slate-200 rounded-lg p-1.5 object-contain"
            />
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import SignaturePad from 'signature_pad'
import { supabase } from '../supabase'
import {
  LogOut,
  FileSearch,
  ExternalLink,
  PenTool,
  CheckCircle2,
  XCircle
} from '@lucide/vue'

const router = useRouter()
const profile = ref(null)
const listPengajuan = ref([])
const filterStatus = ref('verifikasi')
const selected = ref(null)
const selectedAntrean = ref(1)
const catatanHo = ref('')
const processing = ref(false)

const sigCanvas = ref(null)
let signaturePad = null

onMounted(async () => {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return router.push('/login')

  const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single()
  profile.value = data
  await fetchAllPengajuan()
})

const fetchAllPengajuan = async () => {
  const { data, error } = await supabase
    .from('pengajuan_kpm')
    .select('*')
    .order('created_at', { ascending: true })

  if (!error) {
    listPengajuan.value = data || []
    if (selected.value) {
      const updatedSelected = listPengajuan.value.find((i) => i.id === selected.value.id)
      if (updatedSelected) {
        selected.value = updatedSelected
        selectedAntrean.value = updatedSelected.no_antrean || 1
      }
    }
  }
}

const filteredList = computed(() => {
  if (filterStatus.value === 'all') return listPengajuan.value
  return listPengajuan.value.filter((item) => item.status === filterStatus.value)
})

const selectItem = async (item) => {
  selected.value = item
  selectedAntrean.value = item.no_antrean || 1
  catatanHo.value = item.catatan_ho || ''

  if (item.status === 'verifikasi' || item.status === 'antrean') {
    await nextTick()
    initSignaturePad()
  }
}

const initSignaturePad = () => {
  if (!sigCanvas.value) return
  const canvas = sigCanvas.value
  const ratio = Math.max(window.devicePixelRatio || 1, 1)
  canvas.width = canvas.offsetWidth * ratio
  canvas.height = canvas.offsetHeight * ratio
  const ctx = canvas.getContext('2d')
  ctx.scale(ratio, ratio)

  signaturePad = new SignaturePad(canvas, {
    penColor: '#00529C'
  })
}

const clearSignature = () => {
  if (signaturePad) signaturePad.clear()
}

const approvePengajuan = async () => {
  if (!signaturePad || signaturePad.isEmpty()) {
    alert('Harap bubuhkan tanda tangan digital terlebih dahulu!')
    return
  }

  processing.value = true
  try {
    const dataUrl = signaturePad.toDataURL('image/png')
    const blob = await (await fetch(dataUrl)).blob()
    const fileName = `ttd/ttd_${selected.value.no_registrasi}_${Date.now()}.png`

    const { error: uploadErr } = await supabase.storage
      .from('kpm-files')
      .upload(fileName, blob, { contentType: 'image/png' })
    if (uploadErr) throw uploadErr

    const { data: urlData } = supabase.storage.from('kpm-files').getPublicUrl(fileName)

    // Simpan nomor antrean yang diverifikasi HRD beserta status approved dan TTD
    const { error: updateErr } = await supabase
      .from('pengajuan_kpm')
      .update({
        status: 'approved',
        no_antrean: Number(selectedAntrean.value) || 1,
        ttd_ho_url: urlData.publicUrl,
        catatan_ho: catatanHo.value || null,
        updated_at: new Date().toISOString()
      })
      .eq('id', selected.value.id)

    if (updateErr) throw updateErr

    alert('Pengajuan berhasil diverifikasi, nomor antrean tersimpan, dan status di-approve!')
    await fetchAllPengajuan()
  } catch (err) {
    alert('Gagal menyimpan approval: ' + err.message)
  } finally {
    processing.value = false
  }
}

const tolakPengajuan = async () => {
  if (!catatanHo.value) {
    alert('Harap isi alasan penolakan pada kolom catatan agar diketahui cabang & karyawan.')
    return
  }

  processing.value = true
  try {
    const { error } = await supabase
      .from('pengajuan_kpm')
      .update({
        status: 'ditolak',
        catatan_ho: catatanHo.value,
        updated_at: new Date().toISOString()
      })
      .eq('id', selected.value.id)

    if (error) throw error

    alert('Pengajuan telah ditolak.')
    await fetchAllPengajuan()
  } catch (err) {
    alert('Gagal menolak pengajuan: ' + err.message)
  } finally {
    processing.value = false
  }
}

const handleLogout = async () => {
  await supabase.auth.signOut()
  router.push('/login')
}
</script>