<template>
  <div class="min-h-screen bg-slate-50 font-sans text-slate-800">
    <!-- Navbar -->
    <header class="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <span class="px-2.5 py-1 rounded-lg bg-[#00529C] text-white font-bold text-xs">
            STEP 1
          </span>
          <div>
            <h1 class="font-extrabold text-slate-900 text-sm sm:text-base leading-none">
              Portal PIC Wilayah (HRD / ADH)
            </h1>
            <span class="text-xs text-slate-500">
              {{ profile?.nama }} — Cabang {{ profile?.cabang }}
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

    <main class="max-w-6xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
      <!-- Kolom Kiri: Form Pengajuan Baru -->
      <div class="lg:col-span-5">
        <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h2 class="text-base font-extrabold text-slate-900 flex items-center gap-2 mb-1">
            <FilePlus2 class="w-5 h-5 text-[#00529C]" />
            Input Pengajuan KPM Baru
          </h2>
          <p class="text-xs text-slate-500 mb-5">
            Pastikan berkas fisik sudah disetujui Pejabat Cabang sebelum diunggah.
          </p>

          <form @submit.prevent="submitPengajuan" class="space-y-4">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">NIK Karyawan</label>
              <input
                v-model.trim="form.nik_karyawan"
                type="text"
                placeholder="Contoh: 2026001"
                required
                class="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-[#00529C]"
              />
            </div>

            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Nama Lengkap Karyawan</label>
              <input
                v-model.trim="form.nama_karyawan"
                type="text"
                placeholder="Nama sesuai KTP / ID Card"
                required
                class="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-[#00529C]"
              />
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Tipe Motor</label>
                <input
                  v-model.trim="form.tipe_motor"
                  type="text"
                  placeholder="Misal: Honda Vario 160"
                  required
                  class="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-[#00529C]"
                />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Tenor (Bulan)</label>
                <select
                  v-model="form.tenor"
                  class="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-[#00529C] bg-white"
                >
                  <option :value="12">12 Bulan</option>
                  <option :value="24">24 Bulan</option>
                  <option :value="36">36 Bulan</option>
                  <option :value="48">48 Bulan</option>
                </select>
              </div>
            </div>

            <!-- Upload Dokumen PDF -->
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">
                Upload Dokumen Persyaratan (PDF)
              </label>
              <label
                class="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 hover:border-[#00529C] rounded-xl p-4 cursor-pointer bg-slate-50 hover:bg-blue-50/40 transition-colors"
              >
                <UploadCloud class="w-7 h-7 text-[#00529C] mb-1" />
                <span class="text-xs font-semibold text-slate-700 text-center">
                  {{ pdfFile ? pdfFile.name : 'Klik untuk pilih file PDF (Maks. 5MB)' }}
                </span>
                <input
                  type="file"
                  accept="application/pdf"
                  @change="handleFileChange"
                  class="hidden"
                  required
                />
              </label>
            </div>

            <!-- Checkbox Approval Pejabat Cabang -->
            <label class="flex items-start gap-2.5 p-3 rounded-xl bg-blue-50/70 border border-blue-100 cursor-pointer">
              <input
                v-model="form.ttd_cabang_status"
                type="checkbox"
                required
                class="mt-0.5 rounded text-[#00529C] focus:ring-[#00529C]"
              />
              <span class="text-xs text-slate-700 font-medium leading-relaxed">
                Saya menyatakan bahwa data dan formulir ini <strong>telah di-approve oleh Pejabat Cabang</strong>.
              </span>
            </label>

            <button
              type="submit"
              :disabled="submitting"
              class="w-full py-2.5 px-4 rounded-xl bg-[#00529C] hover:bg-blue-800 disabled:bg-slate-400 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Loader2 v-if="submitting" class="w-4 h-4 animate-spin" />
              <span>{{ submitting ? 'Mengunggah Berkas...' : 'Kirim ke HRD HO' }}</span>
            </button>
          </form>
        </div>
      </div>

      <!-- Kolom Kanan: Daftar Pengajuan Cabang -->
      <div class="lg:col-span-7">
        <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-base font-extrabold text-slate-900">
              Riwayat Pengajuan Cabang ({{ daftarPengajuan.length }})
            </h2>
            <button @click="fetchPengajuan" class="text-xs font-semibold text-[#00529C] hover:underline cursor-pointer">
              Refresh
            </button>
          </div>

          <div v-if="daftarPengajuan.length === 0" class="text-center py-12 text-slate-400 text-sm">
            Belum ada data pengajuan dari cabang Anda.
          </div>

          <div v-else class="space-y-3">
            <div
              v-for="item in daftarPengajuan"
              :key="item.id"
              class="p-4 rounded-xl border border-slate-200 hover:border-blue-200 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <div class="flex items-center gap-2">
                  <span class="text-xs font-mono font-bold text-[#00529C] bg-blue-50 px-2 py-0.5 rounded">
                    {{ item.no_registrasi }}
                  </span>
                  <span class="text-xs text-slate-400">NIK: {{ item.nik_karyawan }}</span>
                </div>
                <h3 class="font-bold text-slate-900 text-sm mt-1">{{ item.nama_karyawan }}</h3>
                <p class="text-xs text-slate-500">{{ item.tipe_motor }} • {{ item.tenor }} Bulan</p>
              </div>

              <div class="flex items-center gap-3">
                <a
                  :href="item.dokumen_pdf_url"
                  target="_blank"
                  class="text-xs font-semibold text-slate-600 hover:text-[#00529C] underline"
                >
                  Lihat PDF
                </a>
                <span
                  :class="[
                    'px-2.5 py-1 rounded-full text-xs font-bold capitalize',
                    item.status === 'verifikasi'
                      ? 'bg-blue-100 text-blue-800'
                      : item.status === 'approved'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-red-100 text-red-800'
                  ]"
                >
                  {{ item.status === 'verifikasi' ? 'Proses HO' : item.status }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '../supabase'
import { FilePlus2, UploadCloud, Loader2, LogOut } from '@lucide/vue'

const router = useRouter()
const profile = ref(null)
const daftarPengajuan = ref([])
const pdfFile = ref(null)
const submitting = ref(false)

const form = ref({
  nik_karyawan: '',
  nama_karyawan: '',
  tipe_motor: '',
  tenor: 36,
  ttd_cabang_status: false
})

onMounted(async () => {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return router.push('/login')

  const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single()
  profile.value = data
  fetchPengajuan()
})

const fetchPengajuan = async () => {
  if (!profile.value) return
  const { data } = await supabase
    .from('pengajuan_kpm')
    .select('*')
    .eq('cabang', profile.value.cabang)
    .order('created_at', { ascending: false })
  daftarPengajuan.value = data || []
}

const handleFileChange = (e) => {
  const file = e.target.files[0]
  if (file && file.size > 5 * 1024 * 1024) {
    alert('Ukuran file maksimal 5MB!')
    e.target.value = ''
    return
  }
  pdfFile.value = file
}

const submitPengajuan = async () => {
  if (!pdfFile.value || !profile.value) return
  submitting.value = true

  try {
    // 1. Upload file PDF ke Supabase Storage
    const fileName = `pdf/${Date.now()}_${form.value.nik_karyawan}.pdf`
    const { error: uploadErr } = await supabase.storage
      .from('kpm-files')
      .upload(fileName, pdfFile.value)
    if (uploadErr) throw uploadErr

    // 2. Ambil Public URL file PDF
    const { data: urlData } = supabase.storage.from('kpm-files').getPublicUrl(fileName)

    // 3. Buat nomor registrasi otomatis
    const noReg = `KPM-2026-${Math.floor(1000 + Math.random() * 9000)}`

    // 4. Simpan ke database
    const { error: insertErr } = await supabase.from('pengajuan_kpm').insert({
      no_registrasi: noReg,
      nik_karyawan: form.value.nik_karyawan,
      nama_karyawan: form.value.nama_karyawan,
      cabang: profile.value.cabang,
      tipe_motor: form.value.tipe_motor,
      tenor: form.value.tenor,
      dokumen_pdf_url: urlData.publicUrl,
      ttd_cabang_status: form.value.ttd_cabang_status,
      created_by: profile.value.id
    })
    if (insertErr) throw insertErr

    alert(`Berhasil dikirim! Nomor Registrasi: ${noReg}`)
    form.value = { nik_karyawan: '', nama_karyawan: '', tipe_motor: '', tenor: 36, ttd_cabang_status: false }
    pdfFile.value = null
    fetchPengajuan()
  } catch (err) {
    alert('Gagal mengirim pengajuan: ' + err.message)
  } finally {
    submitting.value = false
  }
}

const handleLogout = async () => {
  await supabase.auth.signOut()
  router.push('/login')
}
</script>