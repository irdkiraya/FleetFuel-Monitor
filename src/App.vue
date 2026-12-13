<template>
  <div class="min-h-[100dvh] bg-slate-100 text-slate-900 font-sans selection:bg-emerald-500 selection:text-white">
    <!-- ==================== HALAMAN LOGIN MODERN (1 FRAME LAYAR) ==================== -->
    <div v-if="!currentUser" class="min-h-[100dvh] flex items-center justify-center p-3.5 bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-900">
      <div class="w-full max-w-sm bg-white rounded-3xl shadow-2xl border border-emerald-100/20 overflow-hidden">
        <div class="bg-emerald-50/90 px-5 py-4 border-b border-emerald-100 flex items-center justify-between">
          <div class="w-14 h-14 rounded-2xl bg-black p-1.5 shadow-sm border border-emerald-200 flex items-center justify-center overflow-hidden">
            <img v-if="leftLogoSrc" :src="leftLogoSrc" @error="handleLogoError('left')" alt="Logo Puskesmas" class="w-full h-full object-contain" />
            <span v-else class="text-[11px] font-bold text-white tracking-wider">PKM</span>
          </div>

          <div class="text-center px-2">
            <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold tracking-wide uppercase">
              PUSKESMAS
            </span>
            <p class="text-xs font-bold text-slate-700 mt-1">FleetFuel System</p>
          </div>

          <div class="w-14 h-14 rounded-2xl bg-black p-1.5 shadow-sm border border-emerald-200 flex items-center justify-center overflow-hidden">
            <img v-if="rightLogoSrc" :src="rightLogoSrc" @error="handleLogoError('right')" alt="Logo AG" class="w-full h-full object-contain" />
            <span v-else class="text-[11px] font-bold text-white tracking-wider">AG</span>
          </div>
        </div>

        <div class="p-5">
          <div class="mb-4">
            <h1 class="text-lg font-extrabold text-slate-900 tracking-tight">Masuk ke Akun</h1>
            <p class="text-xs text-slate-500 mt-0.5">Kendali BBM Kendaraan Operasional & Ambulans</p>
          </div>

          <form @submit.prevent="handleLogin" class="space-y-3">
            <div>
              <label class="block text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1">Email User</label>
              <input
                v-model="loginForm.email"
                type="email"
                required
                placeholder="nama@puskesmas.com"
                class="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 text-slate-900 border border-slate-200 text-sm font-medium focus:bg-white focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600 outline-none transition"
              />
            </div>

            <div>
              <label class="block text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1">Password</label>
              <input
                v-model="loginForm.password"
                type="password"
                required
                placeholder="••••••••"
                class="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 text-slate-900 border border-slate-200 text-sm font-medium focus:bg-white focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600 outline-none transition"
              />
            </div>

            <div v-if="loginError" class="p-2 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-600">
              {{ loginError }}
            </div>

            <button
              type="submit"
              class="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 active:scale-[0.99] text-white font-bold rounded-xl shadow-md shadow-emerald-700/20 transition text-sm"
            >
              Masuk Aplikasi
            </button>
          </form>
        </div>

        <div class="px-5 py-2.5 bg-slate-50 border-t border-slate-100 text-center">
          <p class="text-[11px] font-medium text-slate-500">
            @2026 Fathin Fikry dev All Rights reserved
          </p>
        </div>
      </div>
    </div>

    <!-- ==================== APLIKASI UTAMA (FIXED 1 FRAME LAYAR HP) ==================== -->
    <div v-else class="flex flex-col min-h-[100dvh] justify-between">
      <!-- MODERN HERO HEADER DENGAN LOGO BESAR & STABIL -->
      <header class="bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-900 text-white sticky top-0 z-30 shadow-md border-b border-emerald-800/80">
        <div class="max-w-6xl mx-auto px-3.5 py-2.5 sm:py-3.5">
          <div class="flex items-center justify-between gap-3">
            <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-black p-1.5 border-2 border-emerald-500/40 shadow-md flex items-center justify-center overflow-hidden shrink-0">
              <img v-if="leftLogoSrc" :src="leftLogoSrc" @error="handleLogoError('left')" alt="Logo Puskesmas" class="w-full h-full object-contain" />
              <span v-else class="text-xs font-extrabold text-white tracking-wider">PKM</span>
            </div>

            <div class="flex-1 min-w-0 text-center">
              <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/70 border border-emerald-600/40 text-[10px] font-bold tracking-wider uppercase text-amber-300 mb-0.5">
                <span>{{ currentUser.label }}</span>
                <span class="text-emerald-500">•</span>
                <span class="text-emerald-200">{{ shortClock }}</span>
              </div>
              <h1 class="font-extrabold text-base sm:text-xl tracking-tight leading-tight truncate">
                FleetFuel <span class="text-emerald-300 font-semibold">Puskesmas</span>
              </h1>
              <p class="text-[10px] sm:text-xs text-emerald-200/80 truncate">
                Kendali BBM Operasional & Ambulans
              </p>
            </div>

            <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-black p-1.5 border-2 border-emerald-500/40 shadow-md flex items-center justify-center overflow-hidden shrink-0">
              <img v-if="rightLogoSrc" :src="rightLogoSrc" @error="handleLogoError('right')" alt="Logo AG" class="w-full h-full object-contain" />
              <span v-else class="text-xs font-extrabold text-white tracking-wider">AG</span>
            </div>
          </div>

          <div class="mt-2 pt-2 border-t border-emerald-800/70 flex items-center justify-between gap-2">
            <button
              type="button"
              @click="refreshGPS"
              class="px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1.5 border transition"
              :class="coords.lat
                ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
                : 'bg-amber-500/20 border-amber-400/50 text-amber-200'"
            >
              <span class="w-2 h-2 rounded-full" :class="coords.lat ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'"></span>
              <span>{{ coords.lat ? 'GPS Terkunci' : 'Mencari GPS...' }}</span>
            </button>

            <div v-if="currentUser.role === 'admin'" class="flex items-center bg-emerald-950/80 p-0.5 rounded-lg border border-emerald-700/60">
              <button
                @click="activeTab = 'form'"
                :class="activeTab === 'form' ? 'bg-emerald-600 text-white shadow-sm' : 'text-emerald-200 hover:text-white'"
                class="px-2.5 py-1 rounded-md text-[11px] font-bold transition"
              >
                Input BBM
              </button>
              <button
                @click="activeTab = 'dashboard'"
                :class="activeTab === 'dashboard' ? 'bg-emerald-600 text-white shadow-sm' : 'text-emerald-200 hover:text-white'"
                class="px-2.5 py-1 rounded-md text-[11px] font-bold transition"
              >
                Dashboard
              </button>
            </div>

            <button
              @click="handleLogout"
              class="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold shadow-sm transition"
            >
              Keluar
            </button>
          </div>
        </div>
      </header>

      <!-- ==================== TAB 1: SINGLE-FRAME DRIVER FORM (AUTO-OCR) ==================== -->
      <main v-if="activeTab === 'form'" class="flex-1 max-w-5xl w-full mx-auto px-3 py-2 sm:p-4 flex flex-col justify-between">
        <form @submit.prevent="handleSubmit" class="flex-1 flex flex-col lg:grid lg:grid-cols-12 gap-2 lg:gap-5 justify-between">
          <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 shadow-sm p-3 sm:p-5 flex-1 flex flex-col justify-between space-y-2">
            <div class="flex items-center justify-between border-b border-slate-100 pb-1.5">
              <div>
                <h2 class="text-sm sm:text-lg font-extrabold text-slate-900 tracking-tight leading-none">
                  Catat Pengisian BBM
                </h2>
                <p class="text-[10px] sm:text-xs text-slate-500 mt-0.5">Foto odometer & struk otomatis mengisi angka</p>
              </div>
              <span v-if="scanStatus" class="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-bold animate-pulse">
                {{ scanStatus }}
              </span>
              <span v-else class="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                Auto-OCR
              </span>
            </div>

            <!-- 1. Nama PIC -->
            <div>
              <label class="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                1. Nama PIC / Driver <span class="text-rose-500">*</span>
              </label>
              <div class="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-xl">
                <button
                  v-for="pic in picOptions"
                  :key="pic"
                  type="button"
                  @click="form.pic_name = pic"
                  :class="form.pic_name === pic
                    ? 'bg-white text-emerald-800 shadow-sm font-bold ring-1 ring-slate-200/80'
                    : 'text-slate-600 hover:text-slate-900 font-semibold'"
                  class="py-1.5 px-2.5 rounded-lg text-xs transition flex items-center justify-center gap-1.5"
                >
                  <span class="w-1.5 h-1.5 rounded-full" :class="form.pic_name === pic ? 'bg-emerald-600' : 'bg-slate-300'"></span>
                  <span>{{ pic }}</span>
                </button>
              </div>
            </div>

            <!-- 2. Nomor Polisi Unit -->
            <div>
              <div class="flex items-center justify-between mb-1">
                <label class="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  2. Nomor Polisi Unit <span class="text-rose-500">*</span>
                </label>
                <span class="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/80">
                  KM Akhir: <strong>{{ lastOdometer !== null ? `${lastOdometer.toLocaleString('id-ID')} km` : '...' }}</strong>
                </span>
              </div>
              <div class="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-xl">
                <button
                  v-for="plate in plateOptions"
                  :key="plate"
                  type="button"
                  @click="selectPlate(plate)"
                  :class="form.police_number === plate
                    ? 'bg-emerald-800 text-white shadow-sm font-bold'
                    : 'text-slate-700 hover:text-slate-900 font-semibold'"
                  class="py-1.5 px-2.5 rounded-lg text-xs tracking-wide transition flex items-center justify-center gap-1.5"
                >
                  <span>{{ plate }}</span>
                </button>
              </div>
            </div>

            <!-- 3. Odometer Kini + Jenis BBM -->
            <div class="grid grid-cols-12 gap-2">
              <div class="col-span-7">
                <div class="flex items-center justify-between mb-1">
                  <label class="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                    3. Odometer Kini <span class="text-rose-500">*</span>
                  </label>
                  <span v-if="tripDistance > 0" class="text-[10px] font-bold text-emerald-700">
                    +{{ tripDistance.toLocaleString('id-ID') }} km
                  </span>
                </div>
                <div class="flex items-center gap-1">
                  <div class="relative flex-1">
                    <input
                      v-model.number="form.odometer_current"
                      type="number"
                      inputmode="numeric"
                      required
                      :min="lastOdometer || 0"
                      placeholder="Auto / ketik KM"
                      class="w-full pl-2.5 pr-7 py-2 rounded-xl bg-slate-50 text-slate-900 border border-slate-200 text-xs sm:text-sm font-bold focus:bg-white focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600 outline-none"
                    />
                    <span class="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] font-bold text-slate-400">KM</span>
                  </div>
                  <input ref="odoFileInput" type="file" accept="image/*" @change="handleOdoUploadFallback" class="hidden" />
                  <button
                    type="button"
                    @click="openLiveCamera('odometer')"
                    title="Foto Speedometer / Odometer"
                    class="p-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm transition shrink-0"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><circle cx="12" cy="13" r="3"/></svg>
                  </button>
                  <button
                    type="button"
                    @click="$refs.odoFileInput.click()"
                    title="Upload Foto Odometer dari Galeri"
                    class="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition shrink-0"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
                  </button>
                </div>
              </div>

              <div class="col-span-5">
                <label class="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Jenis BBM
                </label>
                <select
                  v-model="form.fuel_type"
                  class="w-full px-2.5 py-2 rounded-xl bg-slate-50 text-slate-900 border border-slate-200 text-xs sm:text-sm font-semibold focus:bg-white focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600 outline-none"
                >
                  <option value="Pertalite">Pertalite</option>
                  <option value="Pertamax">Pertamax</option>
                  <option value="Solar / Biosolar">Solar</option>
                  <option value="Dexlite / Pertamina Dex">Dexlite</option>
                </select>
              </div>
            </div>

            <div v-if="odoPreviewUrl" class="flex items-center justify-between gap-2 px-2.5 py-1 bg-slate-900 rounded-xl text-white">
              <div class="flex items-center gap-2 min-w-0">
                <img :src="odoPreviewUrl" alt="Odometer" class="w-8 h-8 object-cover rounded-lg border border-emerald-500 shrink-0" />
                <div class="min-w-0">
                  <div class="text-[11px] font-bold text-emerald-300 truncate">
                    Foto Odometer Terlampir {{ form.odometer_current ? `(${Number(form.odometer_current).toLocaleString('id-ID')} km)` : '' }}
                  </div>
                  <div class="text-[9px] text-slate-300 truncate">Angka otomatis terbaca & dapat dikoreksi manual</div>
                </div>
              </div>
              <button type="button" @click="openLiveCamera('odometer')" class="px-2 py-1 rounded-md bg-white/10 text-amber-300 text-[10px] font-bold shrink-0">
                Foto Ulang
              </button>
            </div>

            <div v-if="form.odometer_current && lastOdometer > 0 && form.odometer_current <= lastOdometer" class="px-2.5 py-1 rounded-lg bg-rose-50 border border-rose-200 text-[10px] font-semibold text-rose-600">
              Odometer harus lebih besar dari {{ lastOdometer.toLocaleString('id-ID') }} km.
            </div>

            <!-- 4. Volume Liter & Total Biaya -->
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Volume (Liter)</label>
                <input
                  v-model.number="form.fuel_liters"
                  type="number"
                  step="0.01"
                  inputmode="decimal"
                  placeholder="0.00"
                  class="w-full px-3 py-1.5 sm:py-2 rounded-xl bg-slate-50 text-slate-900 border border-slate-200 text-xs sm:text-sm font-semibold focus:bg-white focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600 outline-none"
                />
              </div>
              <div>
                <label class="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Total Biaya (Rp)</label>
                <input
                  v-model.number="form.total_cost"
                  type="number"
                  inputmode="numeric"
                  placeholder="0"
                  class="w-full px-3 py-1.5 sm:py-2 rounded-xl bg-slate-50 text-slate-900 border border-slate-200 text-xs sm:text-sm font-semibold focus:bg-white focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600 outline-none"
                />
              </div>
            </div>

            <!-- 5. Foto Struk SPBU -->
            <div>
              <label class="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                4. Foto Struk SPBU + GPS <span class="text-rose-500">*</span>
              </label>

              <div v-if="!isCameraOpen && !previewUrl" class="flex items-center gap-2 p-1.5 rounded-xl border border-dashed border-emerald-400 bg-emerald-50/60">
                <input ref="fileInput" type="file" accept="image/*" @change="handleUploadFallback" class="hidden" />
                <button
                  type="button"
                  @click="openLiveCamera('receipt')"
                  class="flex-1 py-2 px-3 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-lg shadow-sm transition flex items-center justify-center gap-1.5"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><circle cx="12" cy="13" r="3"/></svg>
                  <span>Ambil Foto Struk</span>
                </button>
                <button
                  type="button"
                  @click="$refs.fileInput.click()"
                  class="py-2 px-3 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-bold rounded-lg transition"
                >
                  Galeri
                </button>
              </div>

              <!-- Live Camera -->
              <div v-if="isCameraOpen" class="rounded-xl overflow-hidden bg-slate-950 border border-emerald-500 shadow-lg">
                <div class="relative bg-black">
                  <video ref="videoElement" autoplay playsinline muted class="w-full max-h-52 object-cover"></video>
                  <div class="absolute inset-x-6 top-6 bottom-16 border-2 border-dashed border-amber-400/80 rounded-xl pointer-events-none flex items-start justify-center pt-1">
                    <span class="px-2 py-0.5 rounded bg-slate-950/80 text-[10px] font-bold text-amber-300">
                      {{ cameraTarget === 'odometer' ? 'Arahkan kotak ke angka Kilometer Odometer' : 'Arahkan kotak ke rincian Liter & Total Struk' }}
                    </span>
                  </div>
                  <div class="absolute bottom-2 left-2 right-2 bg-slate-900/90 backdrop-blur-md border border-emerald-500/40 rounded-lg p-1.5 text-white flex items-center gap-2">
                    <div class="w-9 h-9 rounded-md overflow-hidden border border-emerald-400/50 shrink-0 bg-slate-800">
                      <img v-if="staticMapPreviewUrl" :src="staticMapPreviewUrl" alt="Map" class="w-full h-full object-cover" />
                    </div>
                    <div class="text-[10px] leading-tight space-y-0.5 overflow-hidden">
                      <div class="text-emerald-300 font-bold truncate">{{ form.police_number }} • {{ form.pic_name }}</div>
                      <div class="text-amber-300 truncate">{{ coords.lat ? `${coords.lat.toFixed(5)}, ${coords.lng.toFixed(5)}` : 'Mencari GPS...' }}</div>
                    </div>
                  </div>
                </div>
                <div class="p-2 bg-slate-900 flex items-center justify-between gap-2">
                  <button type="button" @click="closeLiveCamera" class="px-3 py-1.5 rounded-lg bg-slate-700 text-white text-xs font-semibold">Batal</button>
                  <button type="button" @click="captureFromLiveCamera" class="px-4 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-extrabold text-xs">
                    {{ cameraTarget === 'odometer' ? 'Jepret Odometer' : 'Jepret Struk' }}
                  </button>
                  <button type="button" @click="switchCameraFacing" class="px-2.5 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs font-semibold">Putar</button>
                </div>
              </div>

              <!-- Preview Hasil Foto -->
              <div v-if="previewUrl && !isCameraOpen" class="flex items-center justify-between gap-2.5 p-1.5 bg-emerald-950 rounded-xl text-white">
                <div class="flex items-center gap-2 min-w-0">
                  <img :src="previewUrl" alt="Struk" class="w-10 h-10 object-cover rounded-lg border border-emerald-600 shrink-0" />
                  <div class="min-w-0">
                    <div class="text-xs font-bold text-emerald-300 truncate">Struk & Geotag Siap</div>
                    <div class="text-[10px] text-slate-300 truncate">Cek kembali angka BBM sebelum simpan</div>
                  </div>
                </div>
                <button type="button" @click="openLiveCamera('receipt')" class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-amber-300 text-[10px] font-bold shrink-0">
                  Ulangi
                </button>
              </div>
            </div>

            <!-- Tombol Simpan -->
            <button
              type="submit"
              :disabled="loading || isScanning || !watermarkedBlob || !form.pic_name || !form.police_number"
              class="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white font-bold rounded-xl shadow-sm transition text-xs sm:text-sm"
            >
              {{ loading ? 'Menyimpan Data...' : isScanning ? 'Membaca Angka Foto...' : 'Simpan Data Pengisian BBM' }}
            </button>
          </div>

          <!-- BARIS GPS RINGKAS DI MOBILE / PETA PENUH DI DESKTOP -->
          <div class="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 px-3.5 py-2 sm:p-5 shadow-sm space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <div class="min-w-0">
                <h3 class="text-[11px] sm:text-sm font-extrabold text-slate-900 truncate">Titik GPS SPBU</h3>
                <p class="text-[10px] sm:text-xs text-slate-500 truncate">
                  {{ coords.lat ? `${coords.lat.toFixed(6)}, ${coords.lng.toFixed(6)}` : 'Mengunci koordinat perangkat...' }}
                </p>
              </div>
              <button
                type="button"
                @click="refreshGPS"
                class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-[10px] sm:text-xs font-bold text-slate-700 transition shrink-0"
              >
                Perbarui GPS
              </button>
            </div>

            <div class="hidden lg:block rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
              <iframe
                v-if="coords.lat"
                :src="`https://maps.google.com/maps?q=${coords.lat},${coords.lng}&z=16&output=embed`"
                class="w-full h-64 border-0"
                loading="lazy"
              ></iframe>
              <div v-else class="h-64 flex items-center justify-center text-slate-400 text-xs p-4 text-center">
                Aktifkan izin lokasi (GPS) pada perangkat untuk menampilkan peta.
              </div>
            </div>
          </div>
        </form>
      </main>

      <!-- ==================== TAB 2: DASHBOARD MONITORING (ADMIN + FITUR EDIT) ==================== -->
      <main v-else-if="activeTab === 'dashboard' && currentUser.role === 'admin'" class="flex-1 max-w-6xl w-full mx-auto p-3.5 sm:p-6 space-y-4">
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 class="text-base sm:text-lg font-extrabold text-slate-900">Dashboard Monitoring BBM</h2>
            <p class="text-xs text-slate-500">Analisis rata-rata jarak tempuh & siklus pengisian kendaraan</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <select
              v-model="selectedPlate"
              class="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold bg-slate-50 text-slate-800 outline-none"
            >
              <option value="ALL">Semua Unit ({{ uniquePlates.length }})</option>
              <option v-for="plate in uniquePlates" :key="plate" :value="plate">{{ plate }}</option>
            </select>
            <button @click="exportCSV" class="px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition">
              Export CSV
            </button>
            <button @click="loadDashboard" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold transition">
              Muat Ulang
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
            <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Rata-rata Jarak Tempuh</div>
            <div class="text-2xl font-extrabold text-slate-900 mt-1">
              {{ avgDistance }} <span class="text-xs font-semibold text-slate-500">km / isi</span>
            </div>
          </div>
          <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
            <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Siklus Pengisian Ulang</div>
            <div class="text-2xl font-extrabold text-slate-900 mt-1">
              {{ avgDaysInterval }} <span class="text-xs font-semibold text-slate-500">hari sekali</span>
            </div>
          </div>
          <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
            <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Transaksi</div>
            <div class="text-2xl font-extrabold text-slate-900 mt-1">
              {{ filteredLogs.length }} <span class="text-xs font-semibold text-slate-500">log tercatat</span>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-50 border-b border-slate-200 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                <th class="p-3">Waktu</th>
                <th class="p-3">No. Polisi</th>
                <th class="p-3">PIC</th>
                <th class="p-3">KM Awal</th>
                <th class="p-3">KM Akhir</th>
                <th class="p-3">Selisih</th>
                <th class="p-3">Jeda</th>
                <th class="p-3 text-center">Bukti & Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-xs">
              <tr v-if="filteredLogs.length === 0">
                <td colspan="8" class="p-8 text-center text-slate-400">Belum ada data pengisian BBM.</td>
              </tr>
              <tr v-for="item in filteredLogs" :key="item.id" class="hover:bg-slate-50/80">
                <td class="p-3 whitespace-nowrap text-slate-600 font-medium">{{ formatDate(item.created_at) }}</td>
                <td class="p-3 font-bold text-slate-900">{{ item.police_number }}</td>
                <td class="p-3 font-medium text-slate-700">{{ item.pic_name }}</td>
                <td class="p-3 text-slate-500">{{ Number(item.odometer_before).toLocaleString('id-ID') }}</td>
                <td class="p-3 font-bold text-slate-900">{{ Number(item.odometer_current).toLocaleString('id-ID') }}</td>
                <td class="p-3">
                  <span v-if="Number(item.odometer_before) > 0" class="px-2 py-0.5 rounded-md font-bold bg-emerald-50 text-emerald-700">
                    +{{ Number(item.distance_traveled).toLocaleString('id-ID') }} km
                  </span>
                  <span v-else class="text-slate-400">Awal</span>
                </td>
                <td class="p-3">
                  <span v-if="item.days_since_last_fill !== null" class="px-2 py-0.5 rounded-md font-semibold bg-slate-100 text-slate-700">
                    {{ item.days_since_last_fill }} hr
                  </span>
                  <span v-else class="text-slate-400">-</span>
                </td>
                <td class="p-3 text-center space-x-1 whitespace-nowrap">
                  <button @click="selectedReceiptModal = item" class="px-2 py-1 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold">Struk</button>
                  <a v-if="item.latitude" :href="`https://www.google.com/maps?q=${item.latitude},${item.longitude}`" target="_blank" class="px-2 py-1 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 font-bold">Map</a>
                  <button @click="openEditModal(item)" class="px-2 py-1 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100 font-bold">Edit</button>
                  <button @click="handleDelete(item.id)" class="px-2 py-1 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 font-bold">Hapus</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>

      <!-- COMPACT APP FOOTER -->
      <footer class="py-1.5 px-3 text-center border-t border-slate-200/70 bg-white/80 backdrop-blur-sm">
        <p class="text-[10px] font-medium text-slate-500">
          @2026 Fathin Fikry dev All Rights reserved
        </p>
      </footer>

      <!-- MODAL PREVIEW STRUK & ODOMETER (ADMIN) -->
      <div v-if="selectedReceiptModal" class="fixed inset-0 z-50 bg-slate-950/75 flex items-center justify-center p-4" @click.self="selectedReceiptModal = null">
        <div class="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl">
          <div class="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 class="font-bold text-slate-900 text-sm">Bukti {{ selectedReceiptModal.police_number }}</h3>
              <p class="text-[11px] text-slate-500">{{ selectedReceiptModal.pic_name }} • {{ formatDate(selectedReceiptModal.created_at) }}</p>
            </div>
            <button @click="selectedReceiptModal = null" class="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold">✕</button>
          </div>
          <div class="p-3 bg-slate-900 flex justify-center">
            <img :src="selectedReceiptModal.receipt_url" alt="Struk" class="max-h-96 object-contain rounded-lg" />
          </div>
          <div class="px-4 py-2.5 bg-slate-50 flex justify-between items-center text-xs">
            <span class="text-slate-600 font-medium">
              {{ selectedReceiptModal.latitude ? `${selectedReceiptModal.latitude}, ${selectedReceiptModal.longitude}` : 'Tanpa GPS' }}
            </span>
            <a
              v-if="selectedReceiptModal.latitude"
              :href="`https://www.google.com/maps?q=${selectedReceiptModal.latitude},${selectedReceiptModal.longitude}`"
              target="_blank"
              class="px-3 py-1.5 rounded-lg bg-emerald-700 text-white font-bold"
            >
              Buka Maps
            </a>
          </div>
        </div>
      </div>

      <!-- ==================== MODAL EDIT DATA TRANSAKSI (KHUSUS ADMIN) ==================== -->
      <div v-if="editingLog" class="fixed inset-0 z-50 bg-slate-950/75 flex items-center justify-center p-4" @click.self="editingLog = null">
        <div class="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200">
          <div class="px-4 py-3 bg-emerald-950 text-white flex items-center justify-between">
            <div>
              <h3 class="font-extrabold text-sm">Edit Data Pengisian BBM</h3>
              <p class="text-[11px] text-emerald-300">{{ formatDate(editingLog.created_at) }}</p>
            </div>
            <button @click="editingLog = null" class="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold">✕</button>
          </div>

          <form @submit.prevent="handleUpdateLog" class="p-4 space-y-3">
            <div>
              <label class="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Nama PIC / Driver</label>
              <select
                v-model="editForm.pic_name"
                required
                class="w-full px-3 py-2 rounded-xl bg-slate-50 text-slate-900 border border-slate-200 text-xs font-bold focus:bg-white focus:border-emerald-600 outline-none"
              >
                <option v-for="pic in picOptions" :key="pic" :value="pic">{{ pic }}</option>
              </select>
            </div>

            <div>
              <label class="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Nomor Polisi Unit</label>
              <select
                v-model="editForm.police_number"
                required
                class="w-full px-3 py-2 rounded-xl bg-slate-50 text-slate-900 border border-slate-200 text-xs font-bold focus:bg-white focus:border-emerald-600 outline-none"
              >
                <option v-for="plate in plateOptions" :key="plate" :value="plate">{{ plate }}</option>
              </select>
            </div>

            <div class="grid grid-cols-2 gap-2.5">
              <div>
                <label class="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">KM Awal</label>
                <input
                  v-model.number="editForm.odometer_before"
                  type="number"
                  required
                  min="0"
                  class="w-full px-3 py-2 rounded-xl bg-slate-50 text-slate-900 border border-slate-200 text-xs font-bold focus:bg-white focus:border-emerald-600 outline-none"
                />
              </div>
              <div>
                <label class="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">KM Akhir</label>
                <input
                  v-model.number="editForm.odometer_current"
                  type="number"
                  required
                  min="0"
                  class="w-full px-3 py-2 rounded-xl bg-slate-50 text-slate-900 border border-slate-200 text-xs font-bold focus:bg-white focus:border-emerald-600 outline-none"
                />
              </div>
            </div>

            <div class="px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-xs">
              <span class="font-semibold text-emerald-800">Selisih Jarak Baru:</span>
              <span class="font-extrabold text-emerald-900">
                {{ editForm.odometer_before > 0 ? `+${Math.max(0, editForm.odometer_current - editForm.odometer_before).toLocaleString('id-ID')} km` : 'Data Awal' }}
              </span>
            </div>

            <div>
              <label class="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Volume BBM (Liter)</label>
              <input
                v-model.number="editForm.fuel_liters"
                type="number"
                step="0.01"
                min="0"
                class="w-full px-3 py-2 rounded-xl bg-slate-50 text-slate-900 border border-slate-200 text-xs font-bold focus:bg-white focus:border-emerald-600 outline-none"
              />
            </div>

            <div class="pt-2 flex items-center justify-end gap-2 border-t border-slate-100">
              <button
                type="button"
                @click="editingLog = null"
                class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
              >
                Batal
              </button>
              <button
                type="submit"
                :disabled="isUpdating"
                class="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-300 text-white text-xs font-bold shadow-sm transition"
              >
                {{ isUpdating ? 'Menyimpan...' : 'Simpan Perubahan' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue'
import { fuelService } from './services/fuelService'

const leftLogoSrc = ref('/logo.jpg')
const rightLogoSrc = ref('/ag-192.png')

const handleLogoError = (side) => {
  if (side === 'left' && leftLogoSrc.value === '/logo.jpg') {
    leftLogoSrc.value = '/logo.png'
  } else if (side === 'left') {
    leftLogoSrc.value = ''
  }
  if (side === 'right') {
    rightLogoSrc.value = ''
  }
}

const USERS = [
  { email: 'driver@puskesmas.com', password: 'D123', role: 'driver', label: 'Driver' },
  { email: 'driver@puskemas.com', password: 'D123', role: 'driver', label: 'Driver' },
  { email: 'admin@puskesmas.com', password: 'A123', role: 'admin', label: 'Admin' }
]

const currentUser = ref(null)
const loginForm = ref({ email: '', password: '' })
const loginError = ref('')

const picOptions = ['Kosasih', 'Malik Ibrahim']
const plateOptions = ['B 1064 CHX', 'B 1440 CQN']

const activeTab = ref('form')
const loading = ref(false)
const isScanning = ref(false)
const scanStatus = ref('')
const lastOdometer = ref(null)

const previewUrl = ref('')
const watermarkedBlob = ref(null)
const rawReceiptCanvas = ref(null)

const odoPreviewUrl = ref('')
const rawOdoCanvas = ref(null)

const currentClock = ref('')
const shortClock = ref('')
const selectedReceiptModal = ref(null)
let clockTimer = null

const editingLog = ref(null)
const isUpdating = ref(false)
const editForm = ref({
  pic_name: '',
  police_number: '',
  odometer_before: 0,
  odometer_current: 0,
  fuel_liters: 0
})

const isCameraOpen = ref(false)
const cameraTarget = ref('receipt')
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

const scanOdometerImage = async (canvasSource) => {
  if (!window.Tesseract) return
  try {
    isScanning.value = true
    scanStatus.value = 'Membaca KM...'
    const { data: { text } } = await window.Tesseract.recognize(canvasSource, 'eng', {
      tessedit_char_whitelist: '0123456789'
    })
    const matches = text.match(/\d{4,7}/g)
    if (matches && matches.length > 0) {
      const candidates = matches.map((n) => parseInt(n, 10)).filter((n) => !isNaN(n))
      const prev = lastOdometer.value || 0
      const validHigher = candidates.filter((n) => n > prev && (prev === 0 || n - prev < 10000))
      if (validHigher.length > 0) {
        form.value.odometer_current = validHigher[0]
      } else {
        form.value.odometer_current = Math.max(...candidates)
      }
    }
  } catch (err) {
    console.warn('OCR Odometer:', err)
  } finally {
    isScanning.value = false
    scanStatus.value = ''
  }
}

const scanReceiptImage = async (canvasSource) => {
  if (!window.Tesseract) return
  try {
    isScanning.value = true
    scanStatus.value = 'Membaca Struk...'
    const { data: { text } } = await window.Tesseract.recognize(canvasSource, 'ind+eng')
    const upperText = text.toUpperCase()

    if (upperText.includes('PERTAMAX')) form.value.fuel_type = 'Pertamax'
    else if (upperText.includes('DEXLITE') || upperText.includes('DEX')) form.value.fuel_type = 'Dexlite / Pertamina Dex'
    else if (upperText.includes('SOLAR') || upperText.includes('BIOSOLAR')) form.value.fuel_type = 'Solar / Biosolar'
    else if (upperText.includes('PERTALITE')) form.value.fuel_type = 'Pertalite'

    const literMatch = upperText.match(/(?:VOLUME|LITER|LTR|VOL)\s*[:=]?\s*(\d+[.,]\d{1,2})/i)
      || upperText.match(/(\d+[.,]\d{1,2})\s*(?:LITER|LTR|L\b)/i)
    if (literMatch) {
      const parsedLiter = parseFloat(literMatch[1].replace(',', '.'))
      if (!isNaN(parsedLiter) && parsedLiter > 0 && parsedLiter < 500) {
        form.value.fuel_liters = parsedLiter
      }
    }

    const costMatch = upperText.match(/(?:TOTAL|JUMLAH|HARGA)\s*[:=]?\s*(?:RP\.?\s*)?([\d.,]{4,12})/i)
      || upperText.match(/RP\.?\s*([\d.,]{4,12})/i)
    if (costMatch) {
      const cleanNumber = Number(costMatch[1].replace(/[^\d]/g, ''))
      if (cleanNumber >= 5000 && cleanNumber <= 50000000) {
        form.value.total_cost = cleanNumber
      }
    }
  } catch (err) {
    console.warn('OCR Struk:', err)
  } finally {
    isScanning.value = false
    scanStatus.value = ''
  }
}

const openLiveCamera = async (target = 'receipt') => {
  try {
    closeLiveCamera()
    cameraTarget.value = target
    isCameraOpen.value = true
    await nextTick()
    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error('Browser tidak mendukung kamera langsung.')
    }
    mediaStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: facingMode.value, width: { ideal: 1280 }, height: { ideal: 720 } },
      audio: false
    })
    if (videoElement.value) videoElement.value.srcObject = mediaStream
  } catch (err) {
    isCameraOpen.value = false
    alert('Tidak dapat membuka kamera: ' + err.message)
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
  await openLiveCamera(cameraTarget.value)
}

const elementToResizedCanvas = (sourceElement, srcWidth, srcHeight, maxWidth = 1080) => {
  const canvas = document.createElement('canvas')
  const scale = Math.min(1, maxWidth / srcWidth)
  canvas.width = Math.round(srcWidth * scale)
  canvas.height = Math.round(srcHeight * scale)
  const ctx = canvas.getContext('2d')
  ctx.drawImage(sourceElement, 0, 0, canvas.width, canvas.height)
  return canvas
}

const buildFinalEvidenceBlob = async () => {
  if (!rawReceiptCanvas.value) return null

  const receiptCvs = rawReceiptCanvas.value
  const odoCvs = rawOdoCanvas.value
  const barHeight = 112

  const finalCanvas = document.createElement('canvas')
  finalCanvas.width = receiptCvs.width

  let odoScaledHeight = 0
  if (odoCvs) {
    odoScaledHeight = Math.min(280, Math.round((odoCvs.height / odoCvs.width) * finalCanvas.width))
  }

  finalCanvas.height = odoScaledHeight + receiptCvs.height + barHeight
  const ctx = finalCanvas.getContext('2d')

  if (odoCvs && odoScaledHeight > 0) {
    ctx.drawImage(odoCvs, 0, 0, finalCanvas.width, odoScaledHeight)
    ctx.fillStyle = 'rgba(6, 78, 59, 0.85)'
    ctx.fillRect(10, 10, 230, 26)
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 13px "Plus Jakarta Sans", sans-serif'
    ctx.fillText(`ODOMETER: ${form.value.odometer_current || '-'} KM`, 18, 28)
  }

  ctx.drawImage(receiptCvs, 0, odoScaledHeight, finalCanvas.width, receiptCvs.height)

  const barY = odoScaledHeight + receiptCvs.height
  ctx.fillStyle = 'rgba(6, 78, 59, 0.94)'
  ctx.fillRect(0, barY, finalCanvas.width, barHeight)

  const mapBoxSize = 88
  const mapX = 14
  const mapY = barY + 12

  ctx.fillStyle = '#0f172a'
  ctx.fillRect(mapX, mapY, mapBoxSize, mapBoxSize)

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

  const textX = mapX + mapBoxSize + 14
  ctx.fillStyle = '#6ee7b7'
  ctx.font = 'bold 18px "Plus Jakarta Sans", sans-serif'
  ctx.fillText(`${form.value.police_number} • ${form.value.pic_name}`, textX, mapY + 22)

  ctx.fillStyle = '#ffffff'
  ctx.font = 'bold 16px "Plus Jakarta Sans", sans-serif'
  ctx.fillText(`Odometer: ${form.value.odometer_current || '-'} km • ${form.value.fuel_type}`, textX, mapY + 46)

  ctx.fillStyle = '#fde047'
  ctx.font = '600 14px "Plus Jakarta Sans", sans-serif'
  const gpsText = coords.value.lat ? `GPS: ${coords.value.lat.toFixed(6)}, ${coords.value.lng.toFixed(6)}` : 'GPS: Offline'
  ctx.fillText(gpsText, textX, mapY + 68)

  ctx.fillStyle = '#d1fae5'
  ctx.font = '500 13px "Plus Jakarta Sans", sans-serif'
  ctx.fillText(currentClock.value, textX, mapY + 88)

  return new Promise((resolve) => {
    finalCanvas.toBlob((blob) => {
      watermarkedBlob.value = blob
      previewUrl.value = URL.createObjectURL(blob)
      resolve(blob)
    }, 'image/jpeg', 0.88)
  })
}

const processCapturedSource = async (sourceEl, w, h, target) => {
  const cvs = elementToResizedCanvas(sourceEl, w, h)
  if (target === 'odometer') {
    rawOdoCanvas.value = cvs
    odoPreviewUrl.value = cvs.toDataURL('image/jpeg', 0.85)
    await scanOdometerImage(cvs)
    if (rawReceiptCanvas.value) await buildFinalEvidenceBlob()
  } else {
    rawReceiptCanvas.value = cvs
    await scanReceiptImage(cvs)
    await buildFinalEvidenceBlob()
  }
}

const captureFromLiveCamera = async () => {
  if (!videoElement.value) return
  const target = cameraTarget.value
  const w = videoElement.value.videoWidth || 1280
  const h = videoElement.value.videoHeight || 720
  await processCapturedSource(videoElement.value, w, h, target)
  closeLiveCamera()
}

const handleUploadFallback = (event) => {
  const file = event.target.files[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (e) => {
    const img = new Image()
    img.onload = async () => await processCapturedSource(img, img.width, img.height, 'receipt')
    img.src = e.target.result
  }
  reader.readAsDataURL(file)
}

const handleOdoUploadFallback = (event) => {
  const file = event.target.files[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (e) => {
    const img = new Image()
    img.onload = async () => await processCapturedSource(img, img.width, img.height, 'odometer')
    img.src = e.target.result
  }
  reader.readAsDataURL(file)
}

const handleLogin = () => {
  loginError.value = ''
  const found = USERS.find(
    (u) => u.email === loginForm.value.email.trim().toLowerCase() && u.password === loginForm.value.password.trim()
  )
  if (!found) {
    loginError.value = 'Email atau password tidak sesuai.'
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
  const now = new Date()
  currentClock.value = now.toLocaleString('id-ID', {
    day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit'
  }) + ' WIB'
  shortClock.value = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB'
}

const refreshGPS = () => {
  if ('geolocation' in navigator) {
    navigator.geolocation.getCurrentPosition(
      (pos) => { coords.value = { lat: pos.coords.latitude, lng: pos.coords.longitude } },
      () => {},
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
  } catch {
    lastOdometer.value = 0
  }
}

const loadDashboard = async () => {
  try {
    logs.value = await fuelService.getDashboardData()
  } catch (e) {
    console.error(e.message)
  }
}

const openEditModal = (item) => {
  editingLog.value = item
  editForm.value = {
    pic_name: item.pic_name,
    police_number: item.police_number,
    odometer_before: Number(item.odometer_before) || 0,
    odometer_current: Number(item.odometer_current) || 0,
    fuel_liters: Number(item.fuel_liters) || 0
  }
}

const handleUpdateLog = async () => {
  if (!editingLog.value) return
  if (editForm.value.odometer_before > 0 && editForm.value.odometer_current <= editForm.value.odometer_before) {
    alert('KM Akhir harus lebih besar dari KM Awal.')
    return
  }

  try {
    isUpdating.value = true
    await fuelService.updateFuelLog(editingLog.value.id, {
      pic_name: editForm.value.pic_name,
      police_number: editForm.value.police_number,
      odometer_before: editForm.value.odometer_before,
      odometer_current: editForm.value.odometer_current,
      fuel_liters: editForm.value.fuel_liters || 0
    })
    editingLog.value = null
    await loadDashboard()
    await checkPreviousOdometer()
    alert('Data berhasil diperbarui.')
  } catch (e) {
    alert('Gagal memperbarui data: ' + e.message)
  } finally {
    isUpdating.value = false
  }
}

const handleDelete = async (id) => {
  if (!confirm('Hapus data transaksi BBM ini?')) return
  try {
    await fuelService.deleteFuelLog(id)
    await loadDashboard()
    await checkPreviousOdometer()
  } catch (e) {
    alert('Gagal menghapus: ' + e.message)
  }
}

const exportCSV = () => {
  if (!filteredLogs.value.length) return alert('Tidak ada data.')
  const headers = ['Tanggal', 'No Polisi', 'PIC', 'KM Awal', 'KM Akhir', 'Selisih KM', 'Interval Hari', 'Liter', 'Lat', 'Lng']
  const rows = filteredLogs.value.map((item) => [
    `"${formatDate(item.created_at)}"`, `"${item.police_number}"`, `"${item.pic_name}"`,
    item.odometer_before, item.odometer_current, item.distance_traveled,
    item.days_since_last_fill ?? '', item.fuel_liters ?? 0, item.latitude ?? '', item.longitude ?? ''
  ])
  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
  const link = document.createElement('a')
  link.setAttribute('href', encodeURI(csvContent))
  link.setAttribute('download', `Laporan_BBM_${selectedPlate.value}_${new Date().toISOString().slice(0, 10)}.csv`)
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
      alert(`Odometer harus lebih besar dari ${prevKm.toLocaleString('id-ID')} km.`)
      loading.value = false
      return
    }
    const finalBlob = await buildFinalEvidenceBlob()
    const receiptUrl = await fuelService.uploadReceipt(finalBlob, cleanPlate)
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
    alert('Data pengisian BBM berhasil disimpan.')
    form.value.odometer_current = null
    form.value.fuel_liters = null
    form.value.total_cost = null
    previewUrl.value = ''
    watermarkedBlob.value = null
    rawReceiptCanvas.value = null
    odoPreviewUrl.value = ''
    rawOdoCanvas.value = null
    await checkPreviousOdometer()
    if (currentUser.value.role === 'admin') {
      await loadDashboard()
      activeTab.value = 'dashboard'
    }
  } catch (err) {
    alert('Gagal menyimpan: ' + err.message)
  } finally {
    loading.value = false
  }
}

const uniquePlates = computed(() => [...new Set(logs.value.map((l) => l.police_number))])
const filteredLogs = computed(() => (selectedPlate.value === 'ALL' ? logs.value : logs.value.filter((l) => l.police_number === selectedPlate.value)))
const avgDistance = computed(() => {
  const valid = filteredLogs.value.filter((l) => Number(l.odometer_before) > 0 && Number(l.distance_traveled) > 0)
  if (!valid.length) return 0
  return Math.round(valid.reduce((sum, item) => sum + Number(item.distance_traveled), 0) / valid.length).toLocaleString('id-ID')
})
const avgDaysInterval = computed(() => {
  const valid = filteredLogs.value.filter((l) => l.days_since_last_fill !== null)
  if (!valid.length) return 0
  return (valid.reduce((sum, item) => sum + Number(item.days_since_last_fill), 0) / valid.length).toFixed(1)
})
const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
</script>