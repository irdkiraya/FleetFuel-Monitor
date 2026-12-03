<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue'
import { fuelService } from './services/fuelService'

// Auto-deteksi logo
const leftLogoCandidates = ['/logo.png', '/Logo.png', '/logo.jpg', '/Logo.jpg', '/logo.webp']
const rightLogoCandidates = ['/AG.png', '/ag.png', '/AG.jpg', '/ag.jpg', '/AG.webp']
const leftLogoIdx = ref(0)
const rightLogoIdx = ref(0)

const leftLogoSrc = computed(() => leftLogoIdx.value < leftLogoCandidates.length ? leftLogoCandidates[leftLogoIdx.value] : '')
const rightLogoSrc = computed(() => rightLogoIdx.value < rightLogoCandidates.length ? rightLogoCandidates[rightLogoIdx.value] : '')

const handleLogoError = (side) => {
  if (side === 'left') leftLogoIdx.value++
  if (side === 'right') rightLogoIdx.value++
}

// Autentikasi User
const USERS = [
  { email: 'driver@puskesmas.com', password: 'D123', role: 'driver', label: 'PIC / Driver' },
  { email: 'admin@puskesmas.com', password: 'A123', role: 'admin', label: 'Administrator' }
]

const currentUser = ref(null)
const loginForm = ref({ email: '', password: '' })
const loginError = ref('')

const picOptions = ['Kosasih', 'Malik Ibrahim']
const plateOptions = ['B 1064 CHX', 'B 1440 CQN']

const activeTab = ref('form')
const loading = ref(false)
const lastOdometer = ref(null)
const previewUrl = ref('')
const watermarkedBlob = ref(null)
const currentClock = ref('')
const selectedReceiptModal = ref(null)
let clockTimer = null

const isCameraOpen = ref(false)
const videoElement = ref(null)
const facingMode = ref('environment')
let mediaStream = null

const coords = ref({ lat: null, lng: null })
const form = ref({
  pic_name: 'Kosasih',
  police_number: 'B 1064 CHX',
  odometer_current: null,
  fuel_type: 'Pertalite',
  fuel_liters: null,
  total_cost: null
})

const logs = ref([])
const selectedPlate = ref('ALL')

const staticMapPreviewUrl = computed(() => {
  if (!coords.value.lat || !coords.value.lng) return ''
  const zoom = 15
  const x = Math.floor(((coords.value.lng + 180) / 360) * Math.pow(2, zoom))
  const latRad = (coords.value.lat * Math.PI) / 180
  const y = Math.floor(((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * Math.pow(2, zoom))
  return `https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/${zoom}/${y}/${x}`
})

const openLiveCamera = async () => {
  try {
    closeLiveCamera()
    isCameraOpen.value = true
    await nextTick()
    mediaStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: facingMode.value, width: { ideal: 1280 }, height: { ideal: 720 } },
      audio: false
    })
    if (videoElement.value) videoElement.value.srcObject = mediaStream
  } catch (err) {
    isCameraOpen.value = false
    alert('Kamera tidak dapat diakses: ' + err.message)
  }
}

const closeLiveCamera = () => {
  if (mediaStream) {
    mediaStream.getTracks().forEach((track) => track.stop())
    mediaStream = null
  }
  isCameraOpen.value = false
}

const switchCameraFacing = async () => {
  facingMode.value = facingMode.value === 'environment' ? 'user' : 'environment'
  await openLiveCamera()
}

const renderWatermarkedImage = async (sourceElement, srcWidth, srcHeight) => {
  const canvas = document.createElement('canvas')
  const scale = Math.min(1, 1080 / srcWidth)
  canvas.width = Math.round(srcWidth * scale)
  canvas.height = Math.round(srcHeight * scale)
  const ctx = canvas.getContext('2d')
  ctx.drawImage(sourceElement, 0, 0, canvas.width, canvas.height)

  const barHeight = 116
  ctx.fillStyle = 'rgba(6, 78, 59, 0.95)'
  ctx.fillRect(0, canvas.height - barHeight, canvas.width, barHeight)

  const mapBoxSize = 92
  const mapX = 14
  const mapY = canvas.height - barHeight + 12
  ctx.fillStyle = '#0f172a'
  ctx.fillRect(mapX, mapY, mapBoxSize, mapBoxSize)
  ctx.strokeStyle = '#34d399'
  ctx.lineWidth = 2
  ctx.strokeRect(mapX, mapY, mapBoxSize, mapBoxSize)

  if (staticMapPreviewUrl.value) {
    await new Promise((resolve) => {
      const mapImg = new Image()
      mapImg.crossOrigin = 'anonymous'
      mapImg.onload = () => {
        ctx.drawImage(mapImg, mapX, mapY, mapBoxSize, mapBoxSize)
        ctx.fillStyle = '#ef4444'
        ctx.beginPath()
        ctx.arc(mapX + mapBoxSize / 2, mapY + mapBoxSize / 2, 6, 0, Math.PI * 2)
        ctx.fill()
        resolve()
      }
      mapImg.onerror = () => resolve()
      mapImg.src = staticMapPreviewUrl.value
    })
  }

  const textX = mapX + mapBoxSize + 16
  ctx.fillStyle = '#6ee7b7'
  ctx.font = 'bold 18px monospace'
  ctx.fillText(`UNIT: ${form.value.police_number} | PIC: ${form.value.pic_name}`, textX, mapY + 22)
  ctx.fillStyle = '#ffffff'
  ctx.font = 'bold 16px monospace'
  ctx.fillText(`ODOMETER: ${form.value.odometer_current || '-'} KM | ${form.value.fuel_type}`, textX, mapY + 48)
  ctx.fillStyle = '#fde047'
  ctx.font = '14px monospace'
  ctx.fillText(`GPS: ${coords.value.lat ? `${coords.value.lat.toFixed(6)}, ${coords.value.lng.toFixed(6)}` : 'Offline'}`, textX, mapY + 72)
  ctx.fillStyle = '#a7f3d0'
  ctx.font = '13px monospace'
  ctx.fillText(`WAKTU: ${currentClock.value}`, textX, mapY + 92)

  canvas.toBlob((blob) => {
    watermarkedBlob.value = blob
    previewUrl.value = URL.createObjectURL(blob)
  }, 'image/jpeg', 0.9)
}

const captureFromLiveCamera = async () => {
  if (!videoElement.value) return
  await renderWatermarkedImage(videoElement.value, videoElement.value.videoWidth || 1280, videoElement.value.videoHeight || 720)
  closeLiveCamera()
}

const handleUploadFallback = (event) => {
  const file = event.target.files[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (e) => {
    const img = new Image()
    img.onload = async () => await renderWatermarkedImage(img, img.width, img.height)
    img.src = e.target.result
  }
  reader.readAsDataURL(file)
}

const handleLogin = () => {
  loginError.value = ''
  const found = USERS.find((u) => u.email === loginForm.value.email.trim().toLowerCase() && u.password === loginForm.value.password.trim())
  if (!found) {
    loginError.value = 'Email atau Password salah.'
    return
  }
  currentUser.value = found
  localStorage.setItem('fleetfuel_user', JSON.stringify(found))
  activeTab.value = 'form'
  checkPreviousOdometer()
  if (found.role === 'admin') loadDashboard()
}

const handleLogout = () => {
  closeLiveCamera()
  currentUser.value = null
  localStorage.removeItem('fleetfuel_user')
  loginForm.value = { email: '', password: '' }
}

const selectPlate = async (plate) => {
  form.value.police_number = plate
  await checkPreviousOdometer()
}

const updateClock = () => {
  currentClock.value = new Date().toLocaleString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' WIB'
}

const refreshGPS = () => {
  if ('geolocation' in navigator) {
    navigator.geolocation.getCurrentPosition(
      (pos) => { coords.value = { lat: pos.coords.latitude, lng: pos.coords.longitude } },
      (err) => console.warn(err.message),
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }
}

const checkPreviousOdometer = async () => {
  if (!form.value.police_number) return
  try {
    lastOdometer.value = await fuelService.getLastOdometer(form.value.police_number)
  } catch (e) {
    lastOdometer.value = 0
  }
}

const loadDashboard = async () => {
  try { logs.value = await fuelService.getDashboardData() } catch (e) { console.error(e) }
}

const handleDelete = async (id) => {
  if (!confirm('Hapus data transaksi ini?')) return
  await fuelService.deleteFuelLog(id)
  await loadDashboard()
  await checkPreviousOdometer()
}

const exportCSV = () => {
  if (!filteredLogs.value.length) return alert('Tidak ada data.')
  const headers = ['Tanggal', 'No Polisi', 'Nama PIC', 'KM Sebelum', 'KM Sesudah', 'Pemakaian KM', 'Interval Hari', 'Liter']
  const rows = filteredLogs.value.map(i => [`"${formatDate(i.created_at)}"`, `"${i.police_number}"`, `"${i.pic_name}"`, i.odometer_before, i.odometer_current, i.distance_traveled, i.days_since_last_fill ?? '', i.fuel_liters ?? 0])
  const csv = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n')
  const link = document.createElement('a')
  link.setAttribute('href', encodeURI(csv))
  link.setAttribute('download', `Laporan_BBM_${Date.now()}.csv`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

onMounted(async () => {
  updateClock()
  clockTimer = setInterval(updateClock, 1000)
  refreshGPS()
  const saved = localStorage.getItem('fleetfuel_user')
  if (saved) {
    currentUser.value = JSON.parse(saved)
    await checkPreviousOdometer()
    if (currentUser.value.role === 'admin') await loadDashboard()
  }
})

onUnmounted(() => {
  closeLiveCamera()
  if (clockTimer) clearInterval(clockTimer)
})

const tripDistance = computed(() => (!lastOdometer.value || !form.value.odometer_current) ? 0 : Math.max(0, form.value.odometer_current - lastOdometer.value))

const handleSubmit = async () => {
  try {
    loading.value = true
    const prevKm = lastOdometer.value ?? (await fuelService.getLastOdometer(form.value.police_number))
    if (prevKm > 0 && form.value.odometer_current <= prevKm) {
      alert(`Kilometer harus lebih besar dari ${prevKm.toLocaleString('id-ID')} KM!`)
      loading.value = false
      return
    }
    const receiptUrl = await fuelService.uploadReceipt(watermarkedBlob.value, form.value.police_number)
    await fuelService.submitFuelLog({
      pic_name: form.value.pic_name,
      police_number: form.value.police_number,
      odometer_before: prevKm,
      odometer_current: form.value.odometer_current,
      fuel_liters: form.value.fuel_liters || 0,
      receipt_url: receiptUrl,
      latitude: coords.value.lat,
      longitude: coords.value.lng
    })
    alert('Log BBM berhasil disimpan!')
    form.value.odometer_current = null
    form.value.fuel_liters = null
    form.value.total_cost = null
    previewUrl.value = ''
    watermarkedBlob.value = null
    await checkPreviousOdometer()
    if (currentUser.value.role === 'admin') {
      await loadDashboard()
      activeTab.value = 'dashboard'
    }
  } catch (err) {
    alert('Gagal: ' + err.message)
  } finally {
    loading.value = false
  }
}

const uniquePlates = computed(() => [...new Set(logs.value.map(l => l.police_number))])
const filteredLogs = computed(() => selectedPlate.value === 'ALL' ? logs.value : logs.value.filter(l => l.police_number === selectedPlate.value))
const avgDistance = computed(() => {
  const valid = filteredLogs.value.filter(l => Number(l.distance_traveled) > 0)
  return valid.length ? Math.round(valid.reduce((s, i) => s + Number(i.distance_traveled), 0) / valid.length).toLocaleString('id-ID') : 0
})
const avgDaysInterval = computed(() => {
  const valid = filteredLogs.value.filter(l => l.days_since_last_fill !== null)
  return valid.length ? (valid.reduce((s, i) => s + Number(i.days_since_last_fill), 0) / valid.length).toFixed(1) : 0
})
const formatDate = (d) => new Date(d).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
</script>

<template>
  <div class="min-h-screen bg-[#F0FDF4] text-slate-800 font-sans antialiased selection:bg-emerald-500 selection:text-white flex flex-col justify-between">
    
    <div>
      <!-- HALAMAN LOGIN -->
      <div v-if="!currentUser" class="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-emerald-950 via-green-900 to-teal-900">
        <div class="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-emerald-100 overflow-hidden backdrop-blur-xl">
          <div class="bg-gradient-to-r from-emerald-50 via-green-50/50 to-emerald-50 px-6 py-5 border-b border-emerald-100 flex items-center justify-between">
            <div class="w-14 h-14 rounded-2xl bg-slate-900 p-1.5 shadow-md flex items-center justify-center overflow-hidden">
              <img v-if="leftLogoSrc" :src="leftLogoSrc" @error="handleLogoError('left')" class="w-full h-full object-contain" />
              <span v-else class="text-xs font-bold text-white">LOGO</span>
            </div>
            <div class="w-14 h-14 rounded-2xl bg-slate-900 p-1.5 shadow-md flex items-center justify-center overflow-hidden">
              <img v-if="rightLogoSrc" :src="rightLogoSrc" @error="handleLogoError('right')" class="w-full h-full object-contain" />
              <span v-else class="text-xs font-bold text-white">AG</span>
            </div>
          </div>

          <div class="p-8">
            <div class="text-center mb-6">
              <h1 class="text-2xl font-black text-slate-900 tracking-tight">FleetFuel Puskesmas</h1>
              <p class="text-xs text-emerald-700 font-medium mt-1">Portal Manajemen BBM & Ambulans Terpadu</p>
            </div>

            <form @submit.prevent="handleLogin" class="space-y-4">
              <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Email Pengguna</label>
                <input v-model="loginForm.email" type="email" required placeholder="nama@puskesmas.com" class="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none transition" />
              </div>
              <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Password</label>
                <input v-model="loginForm.password" type="password" required placeholder="••••••••" class="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none transition" />
              </div>

              <div v-if="loginError" class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-600">
                ⚠️ {{ loginError }}
              </div>

              <button type="submit" class="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg shadow-emerald-600/25 transition text-sm">
                Masuk Sistem
              </button>
            </form>
          </div>
        </div>
      </div>

      <!-- APLIKASI UTAMA (DASHBOARD & FORM) -->
      <div v-else class="min-h-screen flex flex-col">
        <!-- Top Navbar Modern -->
        <header class="bg-emerald-900 text-white shadow-md sticky top-0 z-30 border-b border-emerald-800">
          <div class="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div class="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
              <div class="flex items-center gap-2.5">
                <div class="w-10 h-10 rounded-xl bg-slate-900 p-1 flex items-center justify-center border border-emerald-700 shadow">
                  <img v-if="leftLogoSrc" :src="leftLogoSrc" @error="handleLogoError('left')" class="w-full h-full object-contain" />
                </div>
                <div>
                  <span class="font-black text-base tracking-tight">FleetFuel <span class="text-emerald-300">Puskesmas</span></span>
                  <span class="block text-[11px] text-emerald-200">Role: <strong class="text-amber-300 uppercase">{{ currentUser.label }}</strong></span>
                </div>
              </div>
              <div v-if="rightLogoSrc" class="sm:hidden w-10 h-10 rounded-xl bg-slate-900 p-1 flex items-center justify-center border border-emerald-700">
                <img :src="rightLogoSrc" @error="handleLogoError('right')" class="w-full h-full object-contain" />
              </div>
            </div>

            <div class="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end border-t border-emerald-800/80 pt-2 sm:border-0 sm:pt-0">
              <nav class="flex bg-emerald-950/60 p-1 rounded-xl border border-emerald-700/50">
                <button @click="activeTab = 'form'" :class="activeTab === 'form' ? 'bg-emerald-600 text-white shadow' : 'text-emerald-200 hover:text-white'" class="px-4 py-2 rounded-lg text-xs font-bold transition">
                  📷 Input BBM
                </button>
                <button v-if="currentUser.role === 'admin'" @click="activeTab = 'dashboard'" :class="activeTab === 'dashboard' ? 'bg-emerald-600 text-white shadow' : 'text-emerald-200 hover:text-white'" class="px-4 py-2 rounded-lg text-xs font-bold transition">
                  📊 Dashboard
                </button>
              </nav>

              <div v-if="rightLogoSrc" class="hidden sm:flex w-10 h-10 rounded-xl bg-slate-900 p-1 items-center justify-center border border-emerald-700 shadow">
                <img :src="rightLogoSrc" @error="handleLogoError('right')" class="w-full h-full object-contain" />
              </div>

              <button @click="handleLogout" class="px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition shadow">
                Keluar
              </button>
            </div>
          </div>
        </header>

        <!-- TAB 1: FORM INPUT BENTO GRID -->
        <main v-if="activeTab === 'form'" class="max-w-7xl mx-auto p-4 sm:p-6 space-y-6 flex-1 w-full">
          <div class="bg-white rounded-3xl border border-emerald-100 p-6 shadow-soft flex flex-wrap items-center justify-between gap-4">
            <div>
              <span class="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-[11px] font-black uppercase tracking-widest border border-emerald-200">
                Form Lapangan Operasional
              </span>
              <h1 class="text-2xl font-black text-slate-900 mt-2">Catat Pengisian BBM Baru</h1>
              <p class="text-xs text-slate-500 mt-0.5">Wajib diisi setiap unit kendaraan setelah pengisian di SPBU.</p>
            </div>
            <div class="px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono font-bold text-slate-700">
              🕒 {{ currentClock }}
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <!-- Kolom Form (7 Kolom) -->
            <form @submit.prevent="handleSubmit" class="lg:col-span-7 bg-white rounded-3xl border border-emerald-100 p-6 sm:p-8 shadow-soft space-y-6">
              <div>
                <label class="block text-xs font-extrabold uppercase text-slate-600 mb-2">1. Nama PIC / Driver *</label>
                <div class="grid grid-cols-2 gap-3">
                  <button v-for="pic in picOptions" :key="pic" type="button" @click="form.pic_name = pic" :class="form.pic_name === pic ? 'bg-emerald-600 text-white border-emerald-600 shadow-md ring-2 ring-emerald-200' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'" class="p-3.5 rounded-2xl border text-sm font-bold transition flex items-center justify-center gap-2">
                    <span>{{ form.pic_name === pic ? '🔘' : '⚪' }}</span> {{ pic }}
                  </button>
                </div>
              </div>

              <div>
                <label class="block text-xs font-extrabold uppercase text-slate-600 mb-2">2. Nomor Polisi Kendaraan *</label>
                <div class="grid grid-cols-2 gap-3">
                  <button v-for="plate in plateOptions" :key="plate" type="button" @click="selectPlate(plate)" :class="form.police_number === plate ? 'bg-emerald-800 text-white border-emerald-800 shadow-md ring-2 ring-emerald-200' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'" class="p-3.5 rounded-2xl border text-sm font-mono font-black transition flex items-center justify-center gap-2">
                    <span>{{ form.police_number === plate ? '🚑' : '⚪' }}</span> {{ plate }}
                  </button>
                </div>
                <div class="mt-3 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 flex justify-between text-xs font-bold text-emerald-900">
                  <span>⏱️ Odometer Sebelumnya:</span>
                  <span class="font-mono text-sm">{{ lastOdometer !== null ? `${lastOdometer.toLocaleString('id-ID')} KM` : 'Memuat...' }}</span>
                </div>
              </div>

              <div>
                <label class="block text-xs font-extrabold uppercase text-slate-600 mb-2">3. Kilometer Saat Ini (Odometer) *</label>
                <input v-model.number="form.odometer_current" type="number" required placeholder="Masukkan angka odometer..." class="w-full px-4 py-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-mono focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none transition" />
                <div v-if="tripDistance > 0" class="mt-2 px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 flex justify-between text-xs text-emerald-900">
                  <span class="font-semibold">Estimasi Jarak Tempuh:</span>
                  <span class="font-mono font-bold">+{{ tripDistance.toLocaleString('id-ID') }} KM</span>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Jenis BBM</label>
                  <select v-model="form.fuel_type" class="w-full px-3 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white outline-none">
                    <option value="Pertalite">Pertalite</option>
                    <option value="Pertamax">Pertamax</option>
                    <option value="Solar">Solar / Biosolar</option>
                    <option value="Dexlite">Dexlite</option>
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Liter</label>
                  <input v-model.number="form.fuel_liters" type="number" step="0.01" placeholder="35.5" class="w-full px-3 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono outline-none" />
                </div>
                <div>
                  <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Total Biaya (Rp)</label>
                  <input v-model.number="form.total_cost" type="number" placeholder="355000" class="w-full px-3 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono outline-none" />
                </div>
              </div>

              <div>
                <label class="block text-xs font-extrabold uppercase text-slate-600 mb-2">4. Foto Struk Bensin (Realtime GPS & Map) *</label>
                
                <div v-if="!isCameraOpen && !previewUrl" class="border-2 border-dashed border-emerald-200 hover:border-emerald-500 rounded-3xl p-6 text-center bg-emerald-50/40 transition">
                  <input ref="fileInput" type="file" accept="image/*" @change="handleUploadFallback" class="hidden" />
                  <div class="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center text-xl mx-auto mb-3">📸</div>
                  <div class="flex flex-wrap justify-center gap-2">
                    <button type="button" @click="openLiveCamera" class="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow transition">Buka Kamera Realtime</button>
                    <button type="button" @click="$refs.fileInput.click()" class="px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-bold rounded-xl transition">Pilih File Galeri</button>
                  </div>
                </div>

                <div v-if="isCameraOpen" class="rounded-2xl overflow-hidden bg-slate-950 border-2 border-emerald-500 shadow-xl">
                  <div class="relative bg-black">
                    <video ref="videoElement" autoplay playsinline muted class="w-full max-h-80 object-cover"></video>
                    <div class="absolute bottom-3 left-3 right-3 bg-emerald-950/90 backdrop-blur border border-emerald-500/50 rounded-xl p-2.5 text-white flex items-center gap-3">
                      <div class="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-slate-800">
                        <img v-if="staticMapPreviewUrl" :src="staticMapPreviewUrl" class="w-full h-full object-cover" />
                      </div>
                      <div class="text-[11px] font-mono leading-tight space-y-0.5">
                        <div class="text-emerald-300 font-bold">{{ form.police_number }} • {{ form.pic_name }}</div>
                        <div>KM: {{ form.odometer_current || '-' }}</div>
                        <div class="text-amber-300">GPS: {{ coords.lat ? `${coords.lat.toFixed(5)}, ${coords.lng.toFixed(5)}` : 'Mencari...' }}</div>
                      </div>
                    </div>
                  </div>
                  <div class="p-3 bg-emerald-950 flex justify-between">
                    <button type="button" @click="closeLiveCamera" class="px-3 py-1.5 rounded-lg bg-slate-700 text-white text-xs font-bold">Batal</button>
                    <button type="button" @click="captureFromLiveCamera" class="px-5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs">📸 Ambil Foto</button>
                    <button type="button" @click="switchCameraFacing" class="px-3 py-1.5 rounded-lg bg-emerald-900 text-emerald-200 text-xs font-bold">🔄 Putar</button>
                  </div>
                </div>

                <div v-if="previewUrl && !isCameraOpen" class="mt-3 p-3 bg-slate-900 rounded-2xl">
                  <div class="flex justify-between text-xs text-emerald-300 mb-2">
                    <span>✅ Foto Struk Ber-Watermark Siap</span>
                    <button type="button" @click="openLiveCamera" class="text-amber-300 font-bold hover:underline">Foto Ulang</button>
                  </div>
                  <img :src="previewUrl" class="w-full max-h-60 object-contain rounded-xl bg-black" />
                </div>
              </div>

              <button type="submit" :disabled="loading || !watermarkedBlob" class="w-full py-4 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-bold rounded-2xl shadow-lg transition text-sm">
                {{ loading ? 'Menyimpan...' : '💾 Simpan Data Pengisian BBM' }}
              </button>
            </form>

            <!-- Kolom Peta GPS (5 Kolom) -->
            <div class="lg:col-span-5 bg-white rounded-3xl border border-emerald-100 p-6 shadow-soft space-y-4 sticky top-20">
              <div class="flex items-center justify-between">
                <div>
                  <h2 class="font-black text-slate-900">Lokasi GPS Realtime</h2>
                  <p class="text-xs text-slate-500">Koordinat SPBU saat pengambilan struk</p>
                </div>
                <button type="button" @click="refreshGPS" class="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 hover:bg-emerald-100">🔄 Refresh</button>
              </div>

              <div class="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
                <iframe v-if="coords.lat" :src="`https://maps.google.com/maps?q=${coords.lat},${coords.lng}&z=16&output=embed`" class="w-full h-80 border-0"></iframe>
                <div v-else class="h-80 flex flex-col items-center justify-center text-xs text-slate-400 p-4 text-center">
                  <span class="text-3xl mb-2">🛰️</span> Mengunci sinyal GPS perangkat...
                </div>
              </div>

              <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1 font-mono">
                <div class="flex justify-between"><span class="text-slate-500">Status:</span> <span class="text-emerald-600 font-bold">{{ coords.lat ? 'Terkunci (Akurat)' : 'Mencari...' }}</span></div>
                <div class="flex justify-between"><span class="text-slate-500">Koordinat:</span> <span class="font-bold">{{ coords.lat ? `${coords.lat.toFixed(5)}, ${coords.lng.toFixed(5)}` : '-' }}</span></div>
              </div>
            </div>
          </div>
        </main>

        <!-- TAB 2: DASHBOARD MONITORING (ADMIN) -->
        <main v-else-if="activeTab === 'dashboard' && currentUser.role === 'admin'" class="max-w-7xl mx-auto p-4 sm:p-6 space-y-6 flex-1 w-full">
          <div class="bg-white rounded-3xl border border-emerald-100 p-6 shadow-soft flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 class="text-xl font-black text-slate-900">Dashboard Monitoring Pemakaian BBM</h2>
              <p class="text-xs text-slate-500">Analisis AVG Kilometer, Siklus Pengisian, & Log Transaksi</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <select v-model="selectedPlate" class="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold bg-slate-50 outline-none">
                <option value="ALL">Semua Unit ({{ uniquePlates.length }} Polisi)</option>
                <option v-for="plate in uniquePlates" :key="plate" :value="plate">{{ plate }}</option>
              </select>
              <button @click="exportCSV" class="px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow">📥 Export CSV</button>
              <button @click="loadDashboard" class="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold shadow">🔄 Muat Ulang</button>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="bg-white p-6 rounded-3xl border border-emerald-100 shadow-soft border-l-4 border-l-emerald-600">
              <span class="text-xs font-black uppercase tracking-wider text-emerald-800">a. AVG Pemakaian Kilometer</span>
              <div class="text-3xl font-black text-slate-900 mt-2">{{ avgDistance }} <span class="text-sm font-medium text-slate-400">KM/Isi</span></div>
            </div>
            <div class="bg-white p-6 rounded-3xl border border-emerald-100 shadow-soft border-l-4 border-l-teal-500">
              <span class="text-xs font-black uppercase tracking-wider text-teal-800">b. AVG Siklus Isi BBM</span>
              <div class="text-3xl font-black text-slate-900 mt-2">{{ avgDaysInterval }} <span class="text-sm font-medium text-slate-400">Hari Sekali</span></div>
            </div>
            <div class="bg-white p-6 rounded-3xl border border-emerald-100 shadow-soft border-l-4 border-l-amber-500">
              <span class="text-xs font-black uppercase tracking-wider text-slate-600">Total Log Pengisian</span>
              <div class="text-3xl font-black text-slate-900 mt-2">{{ filteredLogs.length }} <span class="text-sm font-medium text-slate-400">Transaksi</span></div>
            </div>
          </div>

          <div class="bg-white rounded-3xl border border-emerald-100 shadow-soft overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-slate-50 border-b border-slate-100 text-[11px] font-black text-slate-600 uppercase tracking-wider">
                  <th class="p-4">Tanggal & Jam</th>
                  <th class="p-4">No. Polisi</th>
                  <th class="p-4">PIC</th>
                  <th class="p-4">KM Sebelum</th>
                  <th class="p-4">KM Sesudah</th>
                  <th class="p-4">Pemakaian KM</th>
                  <th class="p-4">Interval</th>
                  <th class="p-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 text-sm">
                <tr v-if="!filteredLogs.length">
                  <td colspan="8" class="p-8 text-center text-slate-400 font-medium">Belum ada data pengisian BBM.</td>
                </tr>
                <tr v-for="item in filteredLogs" :key="item.id" class="hover:bg-slate-50/60 transition">
                  <td class="p-4 text-xs text-slate-500">{{ formatDate(item.created_at) }}</td>
                  <td class="p-4 font-mono font-black text-slate-900">{{ item.police_number }}</td>
                  <td class="p-4 font-medium">{{ item.pic_name }}</td>
                  <td class="p-4 font-mono text-slate-500">{{ Number(item.odometer_before).toLocaleString('id-ID') }}</td>
                  <td class="p-4 font-mono font-bold text-slate-800">{{ Number(item.odometer_current).toLocaleString('id-ID') }}</td>
                  <td class="p-4"><span class="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">+{{ Number(item.distance_traveled).toLocaleString('id-ID') }} KM</span></td>
                  <td class="p-4"><span class="px-2.5 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200">{{ item.days_since_last_fill ?? '-' }} Hari</span></td>
                  <td class="p-4 text-center space-x-1">
                    <button @click="selectedReceiptModal = item" class="px-3 py-1 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-bold border border-emerald-200">🧾 Struk</button>
                    <a v-if="item.latitude" :href="`https://www.google.com/maps?q=${item.latitude},${item.longitude}`" target="_blank" class="px-3 py-1 rounded-xl bg-teal-50 text-teal-700 hover:bg-teal-100 text-xs font-bold border border-teal-200">📍 Map</a>
                    <button @click="handleDelete(item.id)" class="px-3 py-1 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100 text-xs font-bold border border-rose-200">🗑️</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </main>

        <!-- MODAL STRUK -->
        <div v-if="selectedReceiptModal" class="fixed inset-0 z-50 bg-slate-950/80 flex items-center justify-center p-4 backdrop-blur-sm" @click.self="selectedReceiptModal = null">
          <div class="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200">
            <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div>
                <h3 class="font-black text-slate-900">Bukti Struk — {{ selectedReceiptModal.police_number }}</h3>
                <p class="text-xs text-slate-500">PIC: {{ selectedReceiptModal.pic_name }} • {{ formatDate(selectedReceiptModal.created_at) }}</p>
              </div>
              <button @click="selectedReceiptModal = null" class="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-xs font-bold">✕</button>
            </div>
            <div class="p-4 bg-slate-900 flex justify-center">
              <img :src="selectedReceiptModal.receipt_url" class="max-h-96 object-contain rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- FOOTER / HAK CIPTA DINAMIS & MODERN -->
    <footer class="py-6 text-center border-t border-emerald-100 bg-white/50 backdrop-blur-sm mt-8">
      <div class="max-w-7xl mx-auto px-4 space-y-1">
        <p class="text-xs font-mono font-medium text-emerald-900">
          🕒 {{ currentClock }}
        </p>
        <p class="text-xs font-bold tracking-wide text-slate-500">
          ©2026 Fathin Fikry dev. All rights reserved.
        </p>
      </div>
    </footer>

  </div>
</template>