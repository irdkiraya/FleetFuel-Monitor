<template>
  <div class="min-h-screen bg-gradient-to-b from-green-50 via-emerald-50/40 to-slate-100 text-slate-900 font-sans overflow-x-hidden">
    <!-- HALAMAN LOGIN -->
    <div v-if="!currentUser" class="min-h-screen flex items-center justify-center p-4 sm:p-6 bg-gradient-to-br from-green-950 via-green-900 to-emerald-800">
      <div class="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-green-300/60 overflow-hidden">
        <!-- Header Logo: Ukuran & Bingkai Seragam Hitam Kiri (Logo Puskesmas) & Kanan (Logo AG) -->
        <div class="bg-gradient-to-r from-green-100 via-emerald-50 to-green-100 px-6 py-4 border-b border-green-200 flex items-center justify-between">
          <div class="w-16 h-16 rounded-2xl bg-black p-1.5 shadow-md border border-green-300/80 flex items-center justify-center overflow-hidden transition-transform duration-200 hover:scale-105">
            <img
              v-if="leftLogoSrc"
              :src="leftLogoSrc"
              @error="handleLogoError('left')"
              alt="Logo Puskesmas"
              class="w-full h-full object-contain"
            />
            <span v-else class="text-xs font-extrabold text-white tracking-wider">LOGO</span>
          </div>

          <div class="text-center px-2">
            <div class="text-[10px] font-extrabold uppercase tracking-widest text-green-800">Sistem Kendali</div>
            <div class="text-xs font-bold text-emerald-700">Armada & Ambulans</div>
          </div>

          <div class="w-16 h-16 rounded-2xl bg-black p-1.5 shadow-md border border-green-300/80 flex items-center justify-center overflow-hidden transition-transform duration-200 hover:scale-105">
            <img
              v-if="rightLogoSrc"
              :src="rightLogoSrc"
              @error="handleLogoError('right')"
              alt="Logo AG 119"
              class="w-full h-full object-contain"
            />
            <span v-else class="text-xs font-extrabold text-white tracking-wider">AG</span>
          </div>
        </div>

        <div class="p-6 sm:p-8 bg-gradient-to-b from-white to-green-50/40">
          <div class="text-center mb-6">
            <h1 class="text-2xl font-extrabold text-green-950 tracking-tight">Login Sistem BBM</h1>
            <p class="text-xs text-green-700/85 mt-1 font-medium">Kendali BBM Kendaraan Operasional & Ambulans</p>
          </div>

          <form @submit.prevent="handleLogin" class="space-y-4">
            <div>
              <label class="block text-xs font-bold text-green-900 uppercase tracking-wide mb-1.5">Email User</label>
              <input
                v-model="loginForm.email"
                type="email"
                autocomplete="email"
                required
                placeholder="Masukkan email user..."
                class="w-full px-4 py-3.5 rounded-xl bg-green-50/50 text-slate-900 border border-green-300 text-sm focus:bg-white focus:ring-2 focus:ring-green-500 focus:border-green-600 outline-none transition"
              />
            </div>

            <div>
              <label class="block text-xs font-bold text-green-900 uppercase tracking-wide mb-1.5">Password</label>
              <input
                v-model="loginForm.password"
                type="password"
                autocomplete="current-password"
                required
                placeholder="Masukkan password..."
                class="w-full px-4 py-3.5 rounded-xl bg-green-50/50 text-slate-900 border border-green-300 text-sm focus:bg-white focus:ring-2 focus:ring-green-500 focus:border-green-600 outline-none transition"
              />
            </div>

            <div v-if="loginError" class="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-600">
              ⚠️ {{ loginError }}
            </div>

            <button
              type="submit"
              class="w-full py-3.5 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 active:scale-[0.99] text-white font-bold rounded-xl shadow-lg shadow-green-600/25 transition text-sm"
            >
              🔐 Masuk Aplikasi
            </button>
          </form>
        </div>
      </div>
    </div>

    <!-- APLIKASI UTAMA (SETELAH LOGIN) -->
    <div v-else class="pb-10">
      <!-- Top App Bar Profesional: Proporsional di Layar HP maupun Desktop -->
      <header class="bg-gradient-to-r from-green-900 via-green-800 to-emerald-800 text-white shadow-lg sticky top-0 z-30 border-b border-green-600/60">
        <div class="max-w-7xl mx-auto px-3.5 sm:px-6 py-3">
          <!-- Baris Identitas Utama: Logo Kiri — Judul Tengah — Logo Kanan -->
          <div class="flex items-center justify-between gap-3">
            <!-- Sisi Kiri: Logo Puskesmas + Judul Aplikasi -->
            <div class="flex items-center gap-3 min-w-0">
              <div v-if="leftLogoSrc" class="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-black p-1 shadow-md border border-green-400/40 flex items-center justify-center overflow-hidden shrink-0">
                <img :src="leftLogoSrc" @error="handleLogoError('left')" alt="Logo Puskesmas" class="w-full h-full object-contain" />
              </div>
              <div v-else class="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-green-600 flex items-center justify-center text-white text-xl shadow shrink-0">
                🏥
              </div>

              <div class="min-w-0">
                <div class="font-extrabold text-base sm:text-lg leading-tight tracking-tight truncate">
                  FleetFuel <span class="text-green-300">Puskesmas</span>
                </div>
                <div class="flex items-center gap-1.5 mt-0.5">
                  <span class="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span class="text-[11px] text-green-100 truncate">
                    Role: <strong class="text-amber-300 uppercase">{{ currentUser.label }}</strong>
                  </span>
                </div>
              </div>
            </div>

            <!-- Navigasi Desktop (Tampil sejajar di tengah pada layar besar) -->
            <nav class="hidden lg:flex items-center bg-green-950/55 p-1 rounded-xl border border-green-400/30">
              <button
                @click="activeTab = 'form'"
                :class="activeTab === 'form' ? 'bg-green-500 text-white shadow-sm' : 'text-green-100 hover:text-white'"
                class="px-4 py-2 rounded-lg text-sm font-bold transition flex items-center gap-2"
              >
                <span>📷</span> Input Pengisian BBM
              </button>
              <button
                v-if="currentUser.role === 'admin'"
                @click="activeTab = 'dashboard'"
                :class="activeTab === 'dashboard' ? 'bg-green-500 text-white shadow-sm' : 'text-green-100 hover:text-white'"
                class="px-4 py-2 rounded-lg text-sm font-bold transition flex items-center gap-2"
              >
                <span>📈</span> Dashboard Monitoring
              </button>
            </nav>

            <!-- Sisi Kanan: Logo AG Seragam + Tombol Keluar Desktop -->
            <div class="flex items-center gap-2.5 shrink-0">
              <div v-if="rightLogoSrc" class="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-black p-1 shadow-md border border-green-400/40 flex items-center justify-center overflow-hidden shrink-0">
                <img :src="rightLogoSrc" @error="handleLogoError('right')" alt="Logo AG 119" class="w-full h-full object-contain" />
              </div>

              <button
                @click="handleLogout"
                class="hidden lg:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition shadow-sm"
              >
                Keluar
              </button>
            </div>
          </div>

          <!-- Baris Navigasi Mobile/Tablet (Rapi & Full-Width saat dibuka dari HP) -->
          <div class="lg:hidden flex items-center gap-2 mt-2.5 pt-2.5 border-t border-green-700/70">
            <nav class="flex items-center bg-green-950/55 p-1 rounded-xl border border-green-400/30 flex-1">
              <button
                @click="activeTab = 'form'"
                :class="activeTab === 'form' ? 'bg-green-500 text-white shadow-sm' : 'text-green-100 hover:text-white'"
                class="flex-1 justify-center px-3 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5"
              >
                <span>📷</span> Input BBM
              </button>
              <button
                v-if="currentUser.role === 'admin'"
                @click="activeTab = 'dashboard'"
                :class="activeTab === 'dashboard' ? 'bg-green-500 text-white shadow-sm' : 'text-green-100 hover:text-white'"
                class="flex-1 justify-center px-3 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5"
              >
                <span>📈</span> Monitoring
              </button>
            </nav>

            <button
              @click="handleLogout"
              class="px-3.5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 active:scale-95 text-white text-xs font-bold transition shadow-sm shrink-0"
            >
              Keluar
            </button>
          </div>
        </div>
      </header>

      <!-- TAB 1: INPUT PENGISIAN BBM -->
      <main v-if="activeTab === 'form'" class="max-w-7xl mx-auto px-3.5 sm:px-6 pt-4 sm:pt-6 space-y-4 sm:space-y-6">
        <!-- Banner Judul Halaman -->
        <div class="bg-white rounded-2xl border border-green-200/90 p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-green-100 text-green-800 border border-green-300 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider mb-1.5">
              🚑 FORM LAPANGAN OPERASIONAL & AMBULANS
            </span>
            <h1 class="text-xl sm:text-2xl font-extrabold text-green-950 leading-snug">Catat Pengisian BBM Baru</h1>
            <p class="text-xs sm:text-sm text-slate-600 mt-0.5">Wajib diisi setiap unit kendaraan melakukan pengisian bahan bakar di SPBU.</p>
          </div>
          <div class="self-start sm:self-center px-3.5 py-2 rounded-xl bg-green-50 border border-green-300 text-xs font-mono font-bold text-green-900 shrink-0">
            🕒 {{ currentClock }}
          </div>
        </div>

        <!-- Grid 2 Kolom -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <!-- Kolom Kiri: Form Input -->
          <form @submit.prevent="handleSubmit" class="lg:col-span-7 bg-white rounded-2xl border border-green-200/90 p-4 sm:p-6 shadow-sm space-y-5">
            <!-- 1. Multiple Choice Nama PIC -->
            <div>
              <label class="block text-xs sm:text-sm font-extrabold text-green-950 uppercase tracking-wide mb-2">
                1. Nama PIC / Pengisi BBM <span class="text-red-500">*</span>
              </label>
              <div class="grid grid-cols-2 gap-2.5 sm:gap-3">
                <button
                  v-for="pic in picOptions"
                  :key="pic"
                  type="button"
                  @click="form.pic_name = pic"
                  :class="form.pic_name === pic
                    ? 'bg-green-600 text-white border-green-600 shadow-md shadow-green-600/20 ring-2 ring-green-200'
                    : 'bg-green-50/40 text-green-950 border-green-200 hover:bg-green-100/60'"
                  class="px-3 py-3.5 rounded-xl border text-xs sm:text-sm font-bold transition flex items-center justify-center gap-2 text-center"
                >
                  <span class="shrink-0">{{ form.pic_name === pic ? '🔘' : '⚪' }}</span>
                  <span class="truncate">{{ pic }}</span>
                </button>
              </div>
            </div>

            <!-- 2. Multiple Choice Nomor Polisi -->
            <div>
              <label class="block text-xs sm:text-sm font-extrabold text-green-950 uppercase tracking-wide mb-2">
                2. Nomor Polisi (No. Pol) Kendaraan <span class="text-red-500">*</span>
              </label>
              <div class="grid grid-cols-2 gap-2.5 sm:gap-3">
                <button
                  v-for="plate in plateOptions"
                  :key="plate"
                  type="button"
                  @click="selectPlate(plate)"
                  :class="form.police_number === plate
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-md shadow-emerald-700/20 ring-2 ring-emerald-200'
                    : 'bg-green-50/40 text-green-950 border-green-200 hover:bg-green-100/60'"
                  class="px-3 py-3.5 rounded-xl border text-xs sm:text-sm font-mono font-extrabold transition flex items-center justify-center gap-2"
                >
                  <span class="shrink-0">{{ form.police_number === plate ? '🚑' : '⚪' }}</span>
                  <span>{{ plate }}</span>
                </button>
              </div>

              <!-- Info Odometer Terakhir -->
              <div class="mt-3 px-3.5 py-2.5 rounded-xl bg-green-50 border border-green-300 flex items-center justify-between gap-2 text-xs">
                <span class="text-green-900 font-bold">⏱️ Odometer terakhir ({{ form.police_number }}):</span>
                <span class="font-mono font-extrabold text-green-950 text-sm shrink-0">
                  {{ lastOdometer !== null ? `${lastOdometer.toLocaleString('id-ID')} Km` : 'Memuat...' }}
                </span>
              </div>
            </div>

            <!-- 3. Kilometer Saat Ini -->
            <div>
              <label class="block text-xs sm:text-sm font-extrabold text-green-950 uppercase tracking-wide mb-1.5">
                3. Kilometer Saat Ini (Odometer) <span class="text-red-500">*</span>
              </label>
              <div class="relative">
                <input
                  v-model.number="form.odometer_current"
                  type="number"
                  inputmode="numeric"
                  required
                  :min="lastOdometer || 0"
                  placeholder="Masukkan angka odometer saat ini"
                  class="w-full px-4 py-3.5 pr-14 rounded-xl bg-green-50/30 text-slate-900 border border-green-300 text-sm font-mono font-bold focus:bg-white focus:ring-2 focus:ring-green-500 focus:border-green-600 outline-none"
                />
                <span class="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-0.5 bg-green-100 border border-green-300 rounded text-[11px] font-extrabold text-green-800">
                  KM
                </span>
              </div>

              <div v-if="form.odometer_current && lastOdometer > 0 && form.odometer_current <= lastOdometer" class="mt-2 px-3 py-2 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-600">
                ⚠️ Angka odometer harus lebih besar dari {{ lastOdometer.toLocaleString('id-ID') }} Km.
              </div>

              <div v-else-if="tripDistance > 0" class="mt-2 px-3.5 py-2 rounded-xl bg-green-100 border border-green-300 flex justify-between items-center text-xs text-green-950">
                <span class="font-semibold">Estimasi jarak tempuh:</span>
                <span class="font-mono font-extrabold text-sm text-green-800">+{{ tripDistance.toLocaleString('id-ID') }} Km</span>
              </div>
            </div>

            <!-- Detail Tambahan -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label class="block text-xs font-bold text-green-900 mb-1">Jenis BBM</label>
                <select v-model="form.fuel_type" class="w-full px-3 py-3 rounded-xl bg-green-50/30 text-slate-900 border border-green-300 text-sm focus:bg-white focus:ring-2 focus:ring-green-500 outline-none">
                  <option value="Pertalite">Pertalite</option>
                  <option value="Pertamax">Pertamax</option>
                  <option value="Solar / Biosolar">Solar / Biosolar</option>
                  <option value="Dexlite / Pertamina Dex">Dexlite / Dex</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-bold text-green-900 mb-1">Volume (Liter)</label>
                <input
                  v-model.number="form.fuel_liters"
                  type="number"
                  inputmode="decimal"
                  step="0.01"
                  placeholder="Cth: 35.5"
                  class="w-full px-3 py-3 rounded-xl bg-green-50/30 text-slate-900 border border-green-300 text-sm font-mono focus:bg-white focus:ring-2 focus:ring-green-500 outline-none"
                />
              </div>
              <div>
                <label class="block text-xs font-bold text-green-900 mb-1">Total Biaya (Rp)</label>
                <input
                  v-model.number="form.total_cost"
                  type="number"
                  inputmode="numeric"
                  placeholder="Cth: 355000"
                  class="w-full px-3 py-3 rounded-xl bg-green-50/30 text-slate-900 border border-green-300 text-sm font-mono focus:bg-white focus:ring-2 focus:ring-green-500 outline-none"
                />
              </div>
            </div>

            <!-- 4. Foto Kamera Struk Bensin + Map Realtime -->
            <div>
              <label class="block text-xs sm:text-sm font-extrabold text-green-950 uppercase tracking-wide mb-1.5">
                4. Foto Kamera Struk Bensin (Realtime GPS & Map) <span class="text-red-500">*</span>
              </label>

              <!-- Mode Standby -->
              <div v-if="!isCameraOpen && !previewUrl" class="border-2 border-dashed border-green-400 hover:border-green-600 rounded-2xl p-5 sm:p-6 text-center bg-green-50/70 transition">
                <input
                  ref="fileInput"
                  type="file"
                  accept="image/*"
                  @change="handleUploadFallback"
                  class="hidden"
                />
                <div class="w-12 h-12 rounded-2xl bg-green-200/80 text-green-800 flex items-center justify-center text-2xl mx-auto mb-3">
                  📸
                </div>
                <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5">
                  <button
                    type="button"
                    @click="openLiveCamera"
                    class="px-5 py-3 bg-green-600 hover:bg-green-700 active:scale-[0.99] text-white text-sm font-bold rounded-xl shadow-sm transition flex items-center justify-center gap-2"
                  >
                    <span>📷</span> Buka Kamera Realtime
                  </button>
                  <button
                    type="button"
                    @click="$refs.fileInput.click()"
                    class="px-4 py-3 bg-white hover:bg-green-50 text-green-900 border border-green-300 text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5"
                  >
                    <span>📁</span> Pilih File Galeri
                  </button>
                </div>
                <p class="text-[11px] sm:text-xs text-green-800/75 mt-2.5">
                  Kamera langsung menyematkan <b>Peta Map Realtime</b>, koordinat GPS, dan timestamp SPBU pada hasil foto.
                </p>
              </div>

              <!-- Mode Live Camera Viewfinder dengan Overlay Map Realtime -->
              <div v-if="isCameraOpen" class="rounded-2xl overflow-hidden bg-slate-950 border-2 border-green-500 shadow-xl">
                <div class="relative bg-black">
                  <video
                    ref="videoElement"
                    autoplay
                    playsinline
                    muted
                    class="w-full max-h-96 object-cover"
                  ></video>

                  <!-- Overlay Geotag & Mini Map Realtime di Sudut Kamera -->
                  <div class="absolute bottom-2.5 left-2.5 right-2.5 bg-green-950/90 backdrop-blur-md border border-green-400/50 rounded-xl p-2 text-white flex items-center gap-2.5">
                    <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden border border-green-400/60 shrink-0 bg-slate-800 relative">
                      <img
                        v-if="staticMapPreviewUrl"
                        :src="staticMapPreviewUrl"
                        alt="Mini Map"
                        class="w-full h-full object-cover"
                      />
                      <div v-else class="w-full h-full flex items-center justify-center text-[10px] text-center p-1 text-green-200">
                        📍 Map GPS
                      </div>
                    </div>

                    <div class="text-[10px] sm:text-[11px] font-mono leading-snug space-y-0.5 overflow-hidden">
                      <div class="text-green-300 font-bold truncate">
                        {{ form.police_number }} • {{ form.pic_name }}
                      </div>
                      <div class="text-white font-semibold truncate">
                        KM: {{ form.odometer_current || '-' }} | {{ currentClock }}
                      </div>
                      <div class="text-amber-300 truncate">
                        {{ coords.lat ? `GPS: ${coords.lat.toFixed(6)}, ${coords.lng.toFixed(6)}` : 'Mengunci GPS...' }}
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Tombol Kontrol Kamera -->
                <div class="p-3 bg-green-950 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    @click="closeLiveCamera"
                    class="px-3.5 py-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-white text-xs font-bold"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    @click="captureFromLiveCamera"
                    class="px-5 py-2.5 rounded-xl bg-green-500 hover:bg-green-400 text-green-950 font-extrabold text-xs sm:text-sm shadow-lg flex items-center gap-1.5"
                  >
                    <span>📸</span> Ambil Foto Struk
                  </button>
                  <button
                    type="button"
                    @click="switchCameraFacing"
                    class="px-3 py-2.5 rounded-xl bg-green-900 hover:bg-green-800 text-green-200 text-xs font-bold border border-green-700"
                    title="Ganti Kamera Depan/Belakang"
                  >
                    🔄 Putar
                  </button>
                </div>
              </div>

              <!-- Preview Hasil Foto Ber-Watermark Map & GPS -->
              <div v-if="previewUrl && !isCameraOpen" class="mt-3 p-3 bg-green-950 rounded-2xl">
                <div class="flex items-center justify-between text-xs text-green-200 mb-2 px-1">
                  <span>✅ Foto Struk + Map Siap Simpan</span>
                  <button type="button" @click="openLiveCamera" class="text-amber-300 hover:underline font-bold">
                    📷 Foto Ulang
                  </button>
                </div>
                <img :src="previewUrl" alt="Preview Struk" class="w-full max-h-80 object-contain rounded-xl bg-black" />
              </div>
            </div>

            <button
              type="submit"
              :disabled="loading || !watermarkedBlob || !form.pic_name || !form.police_number"
              class="w-full py-3.5 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 active:scale-[0.99] disabled:from-slate-300 disabled:to-slate-300 disabled:cursor-not-allowed text-white font-bold rounded-xl shadow-md shadow-green-600/20 transition text-sm"
            >
              {{ loading ? 'Menyimpan Data & Mengunggah Struk...' : '💾 Simpan Data Pengisian BBM' }}
            </button>
          </form>

          <!-- Kolom Kanan: Lokasi GPS Realtime -->
          <div class="lg:col-span-5 bg-white rounded-2xl border border-green-200/90 p-4 sm:p-5 shadow-sm space-y-3.5">
            <div class="flex items-center justify-between gap-2">
              <div>
                <h2 class="text-sm sm:text-base font-extrabold text-green-950 flex items-center gap-1.5">
                  <span class="text-rose-500">🎯</span> Lokasi GPS Realtime
                </h2>
                <p class="text-[11px] sm:text-xs text-slate-500">Verifikasi titik koordinat SPBU saat pengambilan struk</p>
              </div>
              <button
                type="button"
                @click="refreshGPS"
                class="px-3 py-1.5 rounded-lg bg-green-100 border border-green-300 hover:bg-green-200 text-xs font-bold text-green-900 shrink-0"
              >
                🔄 Refresh
              </button>
            </div>

            <div class="rounded-xl overflow-hidden border border-green-200 bg-green-50/50 relative">
              <iframe
                v-if="coords.lat"
                :src="`https://maps.google.com/maps?q=${coords.lat},${coords.lng}&z=16&output=embed`"
                class="w-full h-64 sm:h-72 border-0"
                loading="lazy"
              ></iframe>
              <div v-else class="h-64 sm:h-72 flex flex-col items-center justify-center text-green-800/70 text-xs p-4 text-center">
                <span class="text-2xl mb-2">🛰️</span>
                Sedang mengunci sinyal GPS perangkat... Pastikan izin lokasi (Location) di browser aktif.
              </div>
            </div>

            <div class="p-3.5 rounded-xl bg-green-50 border border-green-200 space-y-1.5 text-xs">
              <div class="flex justify-between">
                <span class="text-green-800">Status Sinyal GPS:</span>
                <span :class="coords.lat ? 'text-green-700 font-extrabold' : 'text-amber-600 font-bold'">
                  {{ coords.lat ? 'Terkunci (Akurat)' : 'Mencari Lokasi...' }}
                </span>
              </div>
              <div class="flex justify-between font-mono">
                <span class="text-green-800">Koordinat:</span>
                <span class="text-green-950 font-bold">
                  {{ coords.lat ? `${coords.lat.toFixed(6)}, ${coords.lng.toFixed(6)}` : '-' }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <!-- TAB 2: DASHBOARD MONITORING AVG (KHUSUS ADMIN) -->
      <main v-else-if="activeTab === 'dashboard' && currentUser.role === 'admin'" class="max-w-7xl mx-auto px-3.5 sm:px-6 pt-4 sm:pt-6 space-y-5">
        <div class="bg-white rounded-2xl border border-green-200/90 p-4 sm:p-5 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h2 class="text-lg sm:text-xl font-extrabold text-green-950">Dashboard Monitoring Pemakaian BBM</h2>
            <p class="text-xs text-slate-500">Monitoring AVG Kilometer & Siklus Tanggal Pengisian Kendaraan</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <select
              v-model="selectedPlate"
              class="flex-1 sm:flex-initial px-3.5 py-2.5 rounded-xl border border-green-300 text-xs sm:text-sm font-bold bg-white text-green-950 focus:ring-2 focus:ring-green-500 outline-none"
            >
              <option value="ALL">Semua Unit ({{ uniquePlates.length }} No. Polisi)</option>
              <option v-for="plate in uniquePlates" :key="plate" :value="plate">{{ plate }}</option>
            </select>
            <button
              @click="exportCSV"
              class="px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shadow-sm"
            >
              📥 Export CSV
            </button>
            <button
              @click="loadDashboard"
              class="px-3.5 py-2.5 rounded-xl bg-green-800 text-white text-xs font-bold hover:bg-green-900 transition shadow-sm"
            >
              🔄 Refresh
            </button>
          </div>
        </div>

        <!-- KPI Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="bg-white p-5 rounded-2xl border border-green-200 shadow-sm border-l-4 border-l-green-600">
            <div class="text-xs font-bold uppercase tracking-wider text-green-700">a. AVG Pemakaian Kilometer</div>
            <div class="text-2xl sm:text-3xl font-extrabold text-green-950 mt-1.5">
              {{ avgDistance }} <span class="text-xs sm:text-sm font-semibold text-slate-500">Km / Pengisian</span>
            </div>
            <p class="text-xs text-slate-500 mt-1">Rata-rata selisih KM sebelum & sesudah isi BBM</p>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-green-200 shadow-sm border-l-4 border-l-emerald-500">
            <div class="text-xs font-bold uppercase tracking-wider text-emerald-700">b. AVG Tanggal / Siklus Isi BBM</div>
            <div class="text-2xl sm:text-3xl font-extrabold text-green-950 mt-1.5">
              {{ avgDaysInterval }} <span class="text-xs sm:text-sm font-semibold text-slate-500">Hari Sekali</span>
            </div>
            <p class="text-xs text-slate-500 mt-1">Rata-rata jeda hari antar tanggal pengisian ulang</p>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-green-200 shadow-sm border-l-4 border-l-amber-500">
            <div class="text-xs font-bold uppercase tracking-wider text-slate-600">Total Log Pengisian</div>
            <div class="text-2xl sm:text-3xl font-extrabold text-green-950 mt-1.5">
              {{ filteredLogs.length }} <span class="text-xs sm:text-sm font-semibold text-slate-500">Transaksi</span>
            </div>
            <p class="text-xs text-slate-500 mt-1">Terverifikasi foto struk & titik koordinat GPS</p>
          </div>
        </div>

        <!-- Tabel Riwayat -->
        <div class="bg-white rounded-2xl border border-green-200 shadow-sm overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-green-100/80 border-b border-green-200 text-xs font-extrabold text-green-950 uppercase whitespace-nowrap">
                <th class="p-3.5">Tanggal & Jam</th>
                <th class="p-3.5">No. Polisi</th>
                <th class="p-3.5">Nama PIC</th>
                <th class="p-3.5">KM Sebelum</th>
                <th class="p-3.5">KM Sesudah</th>
                <th class="p-3.5">Pemakaian KM</th>
                <th class="p-3.5">Interval</th>
                <th class="p-3.5 text-center">Bukti & Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-green-100 text-sm">
              <tr v-if="filteredLogs.length === 0">
                <td colspan="8" class="p-8 text-center text-slate-400">
                  Belum ada data pengisian BBM tersimpan di database.
                </td>
              </tr>
              <tr v-for="item in filteredLogs" :key="item.id" class="hover:bg-green-50/60 whitespace-nowrap">
                <td class="p-3.5 text-xs font-medium text-slate-600">{{ formatDate(item.created_at) }}</td>
                <td class="p-3.5 font-mono font-extrabold text-green-950">{{ item.police_number }}</td>
                <td class="p-3.5 font-medium">{{ item.pic_name }}</td>
                <td class="p-3.5 font-mono text-slate-500">{{ Number(item.odometer_before).toLocaleString('id-ID') }}</td>
                <td class="p-3.5 font-mono font-bold text-slate-800">{{ Number(item.odometer_current).toLocaleString('id-ID') }}</td>
                <td class="p-3.5">
                  <span v-if="Number(item.odometer_before) > 0" class="px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-800 border border-green-300">
                    +{{ Number(item.distance_traveled).toLocaleString('id-ID') }} Km
                  </span>
                  <span v-else class="text-xs text-slate-400 italic">Odometer Awal</span>
                </td>
                <td class="p-3.5">
                  <span v-if="item.days_since_last_fill !== null" class="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                    {{ item.days_since_last_fill }} Hari
                  </span>
                  <span v-else class="text-xs text-slate-400">-</span>
                </td>
                <td class="p-3.5 text-center space-x-1.5">
                  <button
                    @click="selectedReceiptModal = item"
                    class="px-2.5 py-1 rounded-lg bg-green-100 text-green-800 hover:bg-green-200 text-xs font-bold border border-green-300"
                  >
                    🧾 Struk
                  </button>
                  <a
                    v-if="item.latitude"
                    :href="`https://www.google.com/maps?q=${item.latitude},${item.longitude}`"
                    target="_blank"
                    class="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 hover:bg-emerald-200 text-xs font-bold border border-emerald-300"
                  >
                    📍 Map
                  </a>
                  <button
                    @click="handleDelete(item.id)"
                    class="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 text-xs font-bold border border-rose-200"
                    title="Hapus Data (Admin)"
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>

      <!-- MODAL PREVIEW STRUK & LOKASI (ADMIN) -->
      <div v-if="selectedReceiptModal" class="fixed inset-0 z-50 bg-slate-950/75 flex items-center justify-center p-4" @click.self="selectedReceiptModal = null">
        <div class="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-green-300">
          <div class="px-5 py-3.5 border-b border-green-200 flex items-center justify-between bg-green-50">
            <div>
              <h3 class="font-extrabold text-green-950 text-sm">Bukti Struk — {{ selectedReceiptModal.police_number }}</h3>
              <p class="text-xs text-green-800/80">PIC: {{ selectedReceiptModal.pic_name }} • {{ formatDate(selectedReceiptModal.created_at) }}</p>
            </div>
            <button @click="selectedReceiptModal = null" class="px-2.5 py-1 rounded-lg bg-white border border-green-300 hover:bg-green-100 text-xs font-bold text-green-900">✕</button>
          </div>
          <div class="p-4 bg-slate-900 flex justify-center">
            <img :src="selectedReceiptModal.receipt_url" alt="Struk SPBU" class="max-h-96 object-contain rounded-lg" />
          </div>
          <div class="px-5 py-3 bg-green-50/70 flex justify-between items-center text-xs">
            <span class="font-mono text-green-900">
              GPS: {{ selectedReceiptModal.latitude ? `${selectedReceiptModal.latitude}, ${selectedReceiptModal.longitude}` : 'Tidak tersedia' }}
            </span>
            <a
              v-if="selectedReceiptModal.latitude"
              :href="`https://www.google.com/maps?q=${selectedReceiptModal.latitude},${selectedReceiptModal.longitude}`"
              target="_blank"
              class="px-3 py-1.5 rounded-lg bg-green-600 text-white font-bold hover:bg-green-700"
            >
              Buka Google Maps
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue'
import { fuelService } from './services/fuelService'

// Auto-deteksi nama file logo huruf kecil (/logo) maupun huruf besar (/Logo) & (/AG, /ag)
const leftLogoCandidates = [
  '/logo.png', '/logo.jpg', '/logo.jpeg', '/logo.webp',
  '/Logo.png', '/Logo.jpg', '/Logo.jpeg', '/Logo.webp', '/logo.PNG', '/Logo.PNG'
]
const rightLogoCandidates = [
  '/AG.png', '/AG.jpg', '/AG.jpeg', '/AG.webp',
  '/ag.png', '/ag.jpg', '/ag.jpeg', '/ag.webp', '/AG.PNG'
]

const leftLogoIdx = ref(0)
const rightLogoIdx = ref(0)

const leftLogoSrc = computed(() =>
  leftLogoIdx.value < leftLogoCandidates.length ? leftLogoCandidates[leftLogoIdx.value] : ''
)
const rightLogoSrc = computed(() =>
  rightLogoIdx.value < rightLogoCandidates.length ? rightLogoCandidates[rightLogoIdx.value] : ''
)

const handleLogoError = (side) => {
  if (side === 'left') leftLogoIdx.value++
  if (side === 'right') rightLogoIdx.value++
}

// Konfigurasi User & Role Otorisasi
const USERS = [
  { email: 'driver@puskesmas.com', password: 'D123', role: 'driver', label: 'PIC / Driver' },
  { email: 'driver@puskemas.com', password: 'D123', role: 'driver', label: 'PIC / Driver' },
  { email: 'admin@puskesmas.com', password: 'A123', role: 'admin', label: 'Administrator' }
]

const currentUser = ref(null)
const loginForm = ref({ email: '', password: '' })
const loginError = ref('')

// Pilihan Multiple Choice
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

// State Kamera Realtime (WebRTC)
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

// URL Tile Peta Statis dari Koordinat GPS Realtime
const staticMapPreviewUrl = computed(() => {
  if (!coords.value.lat || !coords.value.lng) return ''
  const zoom = 15
  const x = Math.floor(((coords.value.lng + 180) / 360) * Math.pow(2, zoom))
  const latRad = (coords.value.lat * Math.PI) / 180
  const y = Math.floor(((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * Math.pow(2, zoom))
  return `https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/${zoom}/${y}/${x}`
})

// Buka Kamera Langsung (Webcam / Kamera HP)
const openLiveCamera = async () => {
  try {
    closeLiveCamera()
    isCameraOpen.value = true
    await nextTick()

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error('Browser tidak mendukung kamera langsung. Gunakan tombol Pilih File Galeri.')
    }

    mediaStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: facingMode.value, width: { ideal: 1280 }, height: { ideal: 720 } },
      audio: false
    })

    if (videoElement.value) {
      videoElement.value.srcObject = mediaStream
    }
  } catch (err) {
    isCameraOpen.value = false
    alert('Tidak dapat membuka kamera langsung: ' + err.message + '\nPastikan izin kamera (Camera) di browser sudah diizinkan.')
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

// Helper: Gabungkan Foto + Mini Map Tile + Watermark Geotag ke dalam 1 Canvas
const renderWatermarkedImage = async (sourceElement, srcWidth, srcHeight) => {
  const canvas = document.createElement('canvas')
  const maxWidth = 1080
  const scale = Math.min(1, maxWidth / srcWidth)
  canvas.width = Math.round(srcWidth * scale)
  canvas.height = Math.round(srcHeight * scale)

  const ctx = canvas.getContext('2d')
  ctx.drawImage(sourceElement, 0, 0, canvas.width, canvas.height)

  // Overlay Banner Bawah
  const barHeight = 116
  ctx.fillStyle = 'rgba(20, 83, 45, 0.92)'
  ctx.fillRect(0, canvas.height - barHeight, canvas.width, barHeight)

  // Gambar Kotak Mini Map di Kiri Bawah
  const mapBoxSize = 92
  const mapX = 14
  const mapY = canvas.height - barHeight + 12

  ctx.fillStyle = '#0f172a'
  ctx.fillRect(mapX, mapY, mapBoxSize, mapBoxSize)
  ctx.strokeStyle = '#86efac'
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
        ctx.strokeStyle = '#ffffff'
        ctx.lineWidth = 2
        ctx.stroke()
        resolve()
      }
      mapImg.onerror = () => resolve()
      mapImg.src = staticMapPreviewUrl.value
    })
  }

  // Teks Informasi Geotag di Sebelah Kanan Mini Map
  const textX = mapX + mapBoxSize + 14
  ctx.fillStyle = '#86efac'
  ctx.font = 'bold 18px monospace'
  ctx.fillText(`UNIT: ${form.value.police_number} | PIC: ${form.value.pic_name}`, textX, mapY + 22)

  ctx.fillStyle = '#ffffff'
  ctx.font = 'bold 16px monospace'
  ctx.fillText(`ODOMETER: ${form.value.odometer_current || '-'} KM | ${form.value.fuel_type}`, textX, mapY + 48)

  ctx.fillStyle = '#fde047'
  ctx.font = '14px monospace'
  const gpsText = coords.value.lat ? `GPS: ${coords.value.lat.toFixed(6)}, ${coords.value.lng.toFixed(6)}` : 'GPS: Offline'
  ctx.fillText(`${gpsText}`, textX, mapY + 71)

  ctx.fillStyle = '#dcfce7'
  ctx.font = '13px monospace'
  ctx.fillText(`WAKTU: ${currentClock.value}`, textX, mapY + 90)

  canvas.toBlob((blob) => {
    watermarkedBlob.value = blob
    previewUrl.value = URL.createObjectURL(blob)
  }, 'image/jpeg', 0.88)
}

const captureFromLiveCamera = async () => {
  if (!videoElement.value) return
  const video = videoElement.value
  await renderWatermarkedImage(video, video.videoWidth || 1280, video.videoHeight || 720)
  closeLiveCamera()
}

const handleUploadFallback = (event) => {
  const file = event.target.files[0]
  if (!file) return

  const reader = new FileReader()
  reader.onload = (e) => {
    const img = new Image()
    img.onload = async () => {
      await renderWatermarkedImage(img, img.width, img.height)
    }
    img.src = e.target.result
  }
  reader.readAsDataURL(file)
}

const handleLogin = () => {
  loginError.value = ''
  const inputEmail = loginForm.value.email.trim().toLowerCase()
  const inputPass = loginForm.value.password.trim()

  const found = USERS.find((u) => u.email === inputEmail && u.password === inputPass)
  if (!found) {
    loginError.value = 'Email atau Password salah. Periksa kembali huruf besar/kecil password.'
    return
  }

  currentUser.value = found
  localStorage.setItem('fleetfuel_user', JSON.stringify(found))
  activeTab.value = 'form'
  checkPreviousOdometer()
  if (found.role === 'admin') {
    loadDashboard()
  }
}

const handleLogout = () => {
  closeLiveCamera()
  currentUser.value = null
  localStorage.removeItem('fleetfuel_user')
  loginForm.value = { email: '', password: '' }
  activeTab.value = 'form'
}

const selectPlate = async (plate) => {
  form.value.police_number = plate
  await checkPreviousOdometer()
}

const updateClock = () => {
  currentClock.value = new Date().toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  }) + ' WIB'
}

const refreshGPS = () => {
  if ('geolocation' in navigator) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        coords.value = { lat: pos.coords.latitude, lng: pos.coords.longitude }
      },
      (err) => console.warn('GPS Error:', err.message),
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }
}

const checkPreviousOdometer = async () => {
  if (!form.value.police_number) {
    lastOdometer.value = null
    return
  }
  try {
    lastOdometer.value = await fuelService.getLastOdometer(form.value.police_number)
  } catch (e) {
    lastOdometer.value = 0
  }
}

const loadDashboard = async () => {
  try {
    logs.value = await fuelService.getDashboardData()
  } catch (e) {
    console.error('Gagal memuat dashboard:', e.message)
  }
}

const handleDelete = async (id) => {
  if (!confirm('Yakin ingin menghapus data transaksi BBM ini?')) return
  try {
    await fuelService.deleteFuelLog(id)
    await loadDashboard()
    await checkPreviousOdometer()
  } catch (e) {
    alert('Gagal menghapus data: ' + e.message)
  }
}

const exportCSV = () => {
  if (!filteredLogs.value.length) {
    alert('Tidak ada data untuk diexport.')
    return
  }
  const headers = ['Tanggal', 'No Polisi', 'Nama PIC', 'KM Sebelum', 'KM Sesudah', 'Pemakaian KM', 'Interval Hari', 'Liter', 'Latitude', 'Longitude']
  const rows = filteredLogs.value.map((item) => [
    `"${formatDate(item.created_at)}"`,
    `"${item.police_number}"`,
    `"${item.pic_name}"`,
    item.odometer_before,
    item.odometer_current,
    item.distance_traveled,
    item.days_since_last_fill ?? '',
    item.fuel_liters ?? 0,
    item.latitude ?? '',
    item.longitude ?? ''
  ])

  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
  const encodedUri = encodeURI(csvContent)
  const link = document.createElement('a')
  link.setAttribute('href', encodedUri)
  link.setAttribute('download', `Laporan_BBM_Puskesmas_${selectedPlate.value}_${new Date().toISOString().slice(0, 10)}.csv`)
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
    if (currentUser.value.role === 'admin') {
      await loadDashboard()
    }
  }
})

onUnmounted(() => {
  closeLiveCamera()
  if (clockTimer) clearInterval(clockTimer)
})

const tripDistance = computed(() => {
  if (!lastOdometer.value || !form.value.odometer_current) return 0
  return Math.max(0, form.value.odometer_current - lastOdometer.value)
})

const handleSubmit = async () => {
  try {
    loading.value = true
    const cleanPlate = form.value.police_number.trim().toUpperCase()
    const prevKm = lastOdometer.value ?? (await fuelService.getLastOdometer(cleanPlate))

    if (prevKm > 0 && form.value.odometer_current <= prevKm) {
      alert(`Kilometer saat ini harus lebih besar dari odometer terakhir (${prevKm.toLocaleString('id-ID')} Km)!`)
      loading.value = false
      return
    }

    const receiptUrl = await fuelService.uploadReceipt(watermarkedBlob.value, cleanPlate)

    await fuelService.submitFuelLog({
      pic_name: form.value.pic_name,
      police_number: cleanPlate,
      odometer_before: prevKm,
      odometer_current: form.value.odometer_current,
      fuel_liters: form.value.fuel_liters || 0,
      receipt_url: receiptUrl,
      latitude: coords.value.lat,
      longitude: coords.value.lng
    })

    alert('Data pengisian BBM berhasil disimpan!')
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
    alert('Gagal menyimpan data: ' + err.message)
  } finally {
    loading.value = false
  }
}

const uniquePlates = computed(() => [...new Set(logs.value.map((l) => l.police_number))])

const filteredLogs = computed(() => {
  if (selectedPlate.value === 'ALL') return logs.value
  return logs.value.filter((l) => l.police_number === selectedPlate.value)
})

const avgDistance = computed(() => {
  const valid = filteredLogs.value.filter((l) => Number(l.odometer_before) > 0 && Number(l.distance_traveled) > 0)
  if (!valid.length) return 0
  const total = valid.reduce((sum, item) => sum + Number(item.distance_traveled), 0)
  return Math.round(total / valid.length).toLocaleString('id-ID')
})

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