<template>
  <div class="min-h-[100dvh] bg-slate-100 text-slate-900 font-sans selection:bg-emerald-500 selection:text-white">
    <!-- ==================== HALAMAN LOGIN MODERN (1 FRAME LAYAR) ==================== -->
    <div v-if="!currentUser" class="min-h-[100dvh] flex items-center justify-center p-3.5 bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-900">
      <div class="w-full max-w-sm bg-white rounded-3xl shadow-2xl border border-emerald-100/20 overflow-hidden">
        <!-- Header Logo Kompak & Sejajar -->
        <div class="bg-emerald-50/90 px-5 py-3.5 border-b border-emerald-100 flex items-center justify-between">
          <div class="w-13 h-13 w-12 h-12 rounded-2xl bg-black p-1.5 shadow-sm border border-emerald-200 flex items-center justify-center overflow-hidden">
            <img v-if="leftLogoSrc" :src="leftLogoSrc" @error="handleLogoError('left')" alt="Logo Puskesmas" class="w-full h-full object-contain" />
            <span v-else class="text-[10px] font-bold text-white tracking-wider">LOGO</span>
          </div>

          <div class="text-center px-2">
            <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold tracking-wide uppercase">
              PUSKESMAS
            </span>
            <p class="text-[11px] font-semibold text-slate-500 mt-0.5">FleetFuel System</p>
          </div>

          <div class="w-12 h-12 rounded-2xl bg-black p-1.5 shadow-sm border border-emerald-200 flex items-center justify-center overflow-hidden">
            <img v-if="rightLogoSrc" :src="rightLogoSrc" @error="handleLogoError('right')" alt="Logo AG" class="w-full h-full object-contain" />
            <span v-else class="text-[10px] font-bold text-white tracking-wider">AG</span>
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

        <!-- Footer Developer Login -->
        <div class="px-5 py-2.5 bg-slate-50 border-t border-slate-100 text-center">
          <p class="text-[11px] font-medium text-slate-400">
            Developed by <span class="font-bold text-emerald-700">Fathin Fikry Dev</span>
          </p>
        </div>
      </div>
    </div>

    <!-- ==================== APLIKASI UTAMA (1 FRAME LAYAR PENUH) ==================== -->
    <div v-else class="flex flex-col min-h-[100dvh] justify-between">
      <!-- COMPACT STICKY APP HEADER -->
      <header class="bg-emerald-900 text-white sticky top-0 z-30 shadow-sm border-b border-emerald-800">
        <div class="max-w-6xl mx-auto px-3 py-1.5 flex items-center justify-between gap-2">
          <!-- Kiri: Logo Puskesmas + Identitas Kompak -->
          <div class="flex items-center gap-2 min-w-0">
            <div class="w-8 h-8 rounded-xl bg-black p-1 border border-emerald-700/80 flex items-center justify-center overflow-hidden shrink-0">
              <img v-if="leftLogoSrc" :src="leftLogoSrc" @error="handleLogoError('left')" alt="Logo" class="w-full h-full object-contain" />
              <span v-else class="text-[9px] font-bold text-white">PKM</span>
            </div>
            <div class="min-w-0 leading-tight">
              <div class="font-extrabold text-xs sm:text-sm tracking-tight truncate">
                FleetFuel <span class="text-emerald-300 font-semibold">Puskesmas</span>
              </div>
              <div class="flex items-center gap-1 text-[10px] text-emerald-200/90 font-medium">
                <span class="uppercase font-bold text-amber-300">{{ currentUser.label }}</span>
                <span>•</span>
                <span class="truncate">{{ shortClock }}</span>
              </div>
            </div>
          </div>

          <!-- Tengah (Khusus Admin): Switch Tab Kompak -->
          <nav v-if="currentUser.role === 'admin'" class="hidden sm:flex items-center bg-emerald-950/60 p-0.5 rounded-xl border border-emerald-700/60">
            <button
              @click="activeTab = 'form'"
              :class="activeTab === 'form' ? 'bg-emerald-600 text-white shadow-sm' : 'text-emerald-200 hover:text-white'"
              class="px-3 py-1 rounded-lg text-xs font-bold transition"
            >
              Input BBM
            </button>
            <button
              @click="activeTab = 'dashboard'"
              :class="activeTab === 'dashboard' ? 'bg-emerald-600 text-white shadow-sm' : 'text-emerald-200 hover:text-white'"
              class="px-3 py-1 rounded-lg text-xs font-bold transition"
            >
              Dashboard
            </button>
          </nav>

          <!-- Kanan: Status GPS Pill + Logo AG + Keluar -->
          <div class="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              @click="refreshGPS"
              :title="coords.lat ? `${coords.lat.toFixed(5)}, ${coords.lng.toFixed(5)}` : 'Klik untuk refresh GPS'"
              class="px-2 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 border transition"
              :class="coords.lat
                ? 'bg-emerald-950/70 border-emerald-600/60 text-emerald-300'
                : 'bg-amber-500/20 border-amber-400/50 text-amber-200'"
            >
              <span class="w-1.5 h-1.5 rounded-full" :class="coords.lat ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'"></span>
              <span>{{ coords.lat ? 'GPS OK' : 'GPS' }}</span>
            </button>

            <div v-if="rightLogoSrc" class="w-8 h-8 rounded-xl bg-black p-1 border border-emerald-700/80 flex items-center justify-center overflow-hidden shrink-0">
              <img :src="rightLogoSrc" @error="handleLogoError('right')" alt="AG" class="w-full h-full object-contain" />
            </div>

            <button
              @click="handleLogout"
              class="px-2.5 py-1.5 rounded-xl bg-rose-600/90 hover:bg-rose-600 text-white text-[10px] sm:text-xs font-bold transition"
            >
              Keluar
            </button>
          </div>
        </div>

        <!-- Tab Bar Mobile Khusus Admin -->
        <div v-if="currentUser.role === 'admin'" class="sm:hidden px-3 pb-1.5 flex gap-1.5">
          <button
            @click="activeTab = 'form'"
            :class="activeTab === 'form' ? 'bg-emerald-600 text-white' : 'bg-emerald-950/60 text-emerald-200'"
            class="flex-1 py-1 rounded-lg text-[11px] font-bold transition"
          >
            Input Pengisian BBM
          </button>
          <button
            @click="activeTab = 'dashboard'"
            :class="activeTab === 'dashboard' ? 'bg-emerald-600 text-white' : 'bg-emerald-950/60 text-emerald-200'"
            class="flex-1 py-1 rounded-lg text-[11px] font-bold transition"
          >
            Dashboard Admin
          </button>
        </div>
      </header>

      <!-- ==================== TAB 1: SINGLE-FRAME DRIVER FORM ==================== -->
      <main v-if="activeTab === 'form'" class="flex-1 max-w-5xl w-full mx-auto px-2.5 py-2 sm:p-4 flex flex-col justify-center">
        <form @submit.prevent="handleSubmit" class="grid grid-cols-1 lg:grid-cols-12 gap-2.5 lg:gap-5 items-start">
          <!-- KARTU UTAMA INPUT (DIRANCANG MUAT 1 FRAME LAYAR HP) -->
          <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 shadow-sm p-3 sm:p-5 space-y-2.5">
            <!-- Baris Header Form Super Ringkas -->
            <div class="flex items-center justify-between border-b border-slate-100 pb-1.5">
              <div>
                <h1 class="text-sm sm:text-lg font-extrabold text-slate-900 tracking-tight leading-none">
                  Catat Pengisian BBM
                </h1>
                <p class="text-[10px] sm:text-xs text-slate-500 mt-0.5">Isi data unit & lampirkan foto struk SPBU</p>
              </div>
              <span class="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                Operasional
              </span>
            </div>

            <!-- 1. Segmented Control: Nama PIC -->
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

            <!-- 2. Segmented Control: Nomor Polisi + Badge Odometer Terakhir -->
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

            <!-- 3. Odometer Saat Ini + Jenis BBM (2 Kolom Sejajar) -->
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
                <div class="relative">
                  <input
                    v-model.number="form.odometer_current"
                    type="number"
                    inputmode="numeric"
                    required
                    :min="lastOdometer || 0"
                    placeholder="Contoh: 45210"
                    class="w-full pl-3 pr-9 py-2 rounded-xl bg-slate-50 text-slate-900 border border-slate-200 text-xs sm:text-sm font-bold focus:bg-white focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600 outline-none"
                  />
                  <span class="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400">KM</span>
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

            <div v-if="form.odometer_current && lastOdometer > 0 && form.odometer_current <= lastOdometer" class="px-2.5 py-1 rounded-lg bg-rose-50 border border-rose-200 text-[10px] font-semibold text-rose-600">
              Odometer harus lebih besar dari {{ lastOdometer.toLocaleString('id-ID') }} km.
            </div>

            <!-- 4. Volume Liter & Total Rupiah (2 Kolom Sejajar) -->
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

            <!-- 5. Foto Struk SPBU (Compact Action Bar / Live Viewfinder) -->
            <div>
              <label class="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                4. Foto Struk SPBU + GPS <span class="text-rose-500">*</span>
              </label>

              <!-- Mode Standby Kompak -->
              <div v-if="!isCameraOpen && !previewUrl" class="flex items-center gap-2 p-1.5 rounded-xl border border-dashed border-emerald-400 bg-emerald-50/60">
                <input ref="fileInput" type="file" accept="image/*" @change="handleUploadFallback" class="hidden" />
                <button
                  type="button"
                  @click="openLiveCamera"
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

              <!-- Mode Live Camera Viewfinder -->
              <div v-if="isCameraOpen" class="rounded-xl overflow-hidden bg-slate-950 border border-emerald-500 shadow-lg">
                <div class="relative bg-black">
                  <video ref="videoElement" autoplay playsinline muted class="w-full max-h-52 object-cover"></video>
                  <div class="absolute bottom-2 left-2 right-2 bg-slate-900/90 backdrop-blur-md border border-emerald-500/40 rounded-lg p-2 text-white flex items-center gap-2">
                    <div class="w-10 h-10 rounded-md overflow-hidden border border-emerald-400/50 shrink-0 bg-slate-800">
                      <img v-if="staticMapPreviewUrl" :src="staticMapPreviewUrl" alt="Map" class="w-full h-full object-cover" />
                    </div>
                    <div class="text-[10px] leading-tight space-y-0.5 overflow-hidden">
                      <div class="text-emerald-300 font-bold truncate">{{ form.police_number }} • {{ form.pic_name }}</div>
                      <div class="text-white font-semibold">KM: {{ form.odometer_current || '-' }} • {{ shortClock }}</div>
                      <div class="text-amber-300 truncate">{{ coords.lat ? `${coords.lat.toFixed(5)}, ${coords.lng.toFixed(5)}` : 'Mencari GPS...' }}</div>
                    </div>
                  </div>
                </div>
                <div class="p-2 bg-slate-900 flex items-center justify-between gap-2">
                  <button type="button" @click="closeLiveCamera" class="px-3 py-1.5 rounded-lg bg-slate-700 text-white text-xs font-semibold">Batal</button>
                  <button type="button" @click="captureFromLiveCamera" class="px-4 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-extrabold text-xs">Jepret Struk</button>
                  <button type="button" @click="switchCameraFacing" class="px-2.5 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs font-semibold">Putar</button>
                </div>
              </div>

              <!-- Preview Hasil Foto Kompak -->
              <div v-if="previewUrl && !isCameraOpen" class="flex items-center justify-between gap-2.5 p-1.5 bg-emerald-950 rounded-xl text-white">
                <div class="flex items-center gap-2 min-w-0">
                  <img :src="previewUrl" alt="Struk" class="w-10 h-10 object-cover rounded-lg border border-emerald-600 shrink-0" />
                  <div class="min-w-0">
                    <div class="text-xs font-bold text-emerald-300 truncate">Struk & Geotag Siap</div>
                    <div class="text-[10px] text-slate-300 truncate">Foto telah dikunci dengan GPS</div>
                  </div>
                </div>
                <button type="button" @click="openLiveCamera" class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-amber-300 text-[10px] font-bold shrink-0">
                  Ulangi
                </button>
              </div>
            </div>

            <!-- Tombol Simpan Utama -->
            <button
              type="submit"
              :disabled="loading || !watermarkedBlob || !form.pic_name || !form.police_number"
              class="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white font-bold rounded-xl shadow-sm transition text-xs sm:text-sm"
            >
              {{ loading ? 'Menyimpan Data...' : 'Simpan Data Pengisian BBM' }}
            </button>
          </div>

          <!-- KOLOM KANAN: STATUS GPS KOMPAK DI MOBILE / PETA PENUH DI DESKTOP -->
          <div class="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 px-3 py-2 sm:p-5 shadow-sm space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <div class="min-w-0">
                <h2 class="text-[11px] sm:text-sm font-extrabold text-slate-900 truncate">Titik GPS SPBU</h2>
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

            <!-- Peta ditampilkan khusus di layar Desktop (lg) agar tidak memakan tinggi frame HP -->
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

      <!-- ==================== TAB 2: DASHBOARD MONITORING (ADMIN) ==================== -->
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
                <th class="p-3 text-center">Bukti</th>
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
                  <button @click="handleDelete(item.id)" class="px-2 py-1 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 font-bold">Hapus</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>

      <!-- COMPACT APP FOOTER (FATHIN FIKRY DEV) -->
      <footer class="py-1.5 px-3 text-center border-t border-slate-200/70 bg-white/70 backdrop-blur-sm">
        <p class="text-[10px] font-medium text-slate-400">
          FleetFuel Puskesmas • Developed by <span class="font-bold text-emerald-700">Fathin Fikry Dev</span>
        </p>
      </footer>

      <!-- MODAL PREVIEW STRUK (ADMIN) -->
      <div v-if="selectedReceiptModal" class="fixed inset-0 z-50 bg-slate-950/75 flex items-center justify-center p-4" @click.self="selectedReceiptModal = null">
        <div class="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl">
          <div class="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 class="font-bold text-slate-900 text-sm">Struk {{ selectedReceiptModal.police_number }}</h3>
              <p class="text-[11px] text-slate-500">{{ selectedReceiptModal.pic_name }} • {{ formatDate(selectedReceiptModal.created_at) }}</p>
            </div>
            <button @click="selectedReceiptModal = null" class="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold">✕</button>
          </div>
          <div class="p-3 bg-slate-900 flex justify-center">
            <img :src="selectedReceiptModal.receipt_url" alt="Struk" class="max-h-80 object-contain rounded-lg" />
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
    </div>
  </div>
</template>

<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue'
import { fuelService } from './services/fuelService'

const leftLogoCandidates = ['/logo.png', '/logo.jpg', '/logo.jpeg', '/Logo.png', '/Logo.jpg']
const rightLogoCandidates = ['/ag-192.png', '/AG.png', '/AG.jpg', '/ag.png']

const leftLogoIdx = ref(0)
const rightLogoIdx = ref(0)

const leftLogoSrc = computed(() => (leftLogoIdx.value < leftLogoCandidates.length ? leftLogoCandidates[leftLogoIdx.value] : ''))
const rightLogoSrc = computed(() => (rightLogoIdx.value < rightLogoCandidates.length ? rightLogoCandidates[rightLogoIdx.value] : ''))

const handleLogoError = (side) => {
  if (side === 'left') leftLogoIdx.value++
  if (side === 'right') rightLogoIdx.value++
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
const lastOdometer = ref(null)
const previewUrl = ref('')
const watermarkedBlob = ref(null)
const currentClock = ref('')
const shortClock = ref('')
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
  await openLiveCamera()
}

const renderWatermarkedImage = async (sourceElement, srcWidth, srcHeight) => {
  const canvas = document.createElement('canvas')
  const maxWidth = 1080
  const scale = Math.min(1, maxWidth / srcWidth)
  canvas.width = Math.round(srcWidth * scale)
  canvas.height = Math.round(srcHeight * scale)

  const ctx = canvas.getContext('2d')
  ctx.drawImage(sourceElement, 0, 0, canvas.width, canvas.height)

  const barHeight = 112
  ctx.fillStyle = 'rgba(6, 78, 59, 0.92)'
  ctx.fillRect(0, canvas.height - barHeight, canvas.width, barHeight)

  const mapBoxSize = 88
  const mapX = 14
  const mapY = canvas.height - barHeight + 12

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

  canvas.toBlob((blob) => {
    watermarkedBlob.value = blob
    previewUrl.value = URL.createObjectURL(blob)
  }, 'image/jpeg', 0.88)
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
    alert('Data pengisian BBM berhasil disimpan.')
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