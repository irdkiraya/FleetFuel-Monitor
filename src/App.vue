<template>
  <div class="min-h-screen bg-emerald-50/40 text-slate-900 font-sans">
    <!-- HALAMAN LOGIN -->
    <div v-if="!currentUser" class="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-emerald-950 via-teal-900 to-emerald-800">
      <div class="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-emerald-100 overflow-hidden">
        <!-- Header Logo: Sisi Kiri (Logo Puskesmas) & Sisi Kanan (AG Tanpa Kotak Kaku) -->
        <div class="bg-gradient-to-r from-emerald-50 to-teal-50 px-6 py-4 border-b border-emerald-100 flex items-center justify-between min-h-[78px]">
          <img
            v-if="leftLogoSrc"
            :src="leftLogoSrc"
            @error="handleLogoError('left')"
            alt="Logo Puskesmas"
            class="h-12 w-auto object-contain"
          />
          <span v-else class="text-xs font-extrabold text-emerald-700 tracking-wider">LOGO</span>

          <img
            v-if="rightLogoSrc"
            :src="rightLogoSrc"
            @error="handleLogoError('right')"
            alt="Logo AG 119"
            class="h-14 w-auto object-contain drop-shadow-md"
          />
          <span v-else class="text-xs font-extrabold text-emerald-700 tracking-wider">AG</span>
        </div>

        <div class="p-6 sm:p-8">
          <div class="text-center mb-6">
            <span class="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold mb-2">
              🏥 PUSKESMAS FLEETFUEL MONITOR
            </span>
            <h1 class="text-2xl font-extrabold text-slate-900">Login Sistem BBM</h1>
            <p class="text-xs text-slate-500 mt-1">Kendali BBM Kendaraan Operasional & Ambulans</p>
          </div>

          <form @submit.prevent="handleLogin" class="space-y-4">
            <div>
              <label class="block text-xs font-bold text-slate-700 uppercase mb-1.5">Email User</label>
              <input
                v-model="loginForm.email"
                type="email"
                required
                placeholder="Contoh: driver@puskemas.com"
                class="w-full px-4 py-3 rounded-xl bg-white text-slate-900 border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
              />
            </div>

            <div>
              <label class="block text-xs font-bold text-slate-700 uppercase mb-1.5">Password</label>
              <input
                v-model="loginForm.password"
                type="password"
                required
                placeholder="Masukkan password..."
                class="w-full px-4 py-3 rounded-xl bg-white text-slate-900 border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
              />
            </div>

            <div v-if="loginError" class="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-600">
              ⚠️ {{ loginError }}
            </div>

            <button
              type="submit"
              class="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-md shadow-emerald-600/20 transition text-sm"
            >
              🔐 Masuk Aplikasi
            </button>
          </form>

          <!-- Info Akun Akses -->
          <div class="mt-6 pt-4 border-t border-slate-100 text-[11px] text-slate-500 space-y-1.5">
            <div class="font-bold text-slate-700">Daftar Akses Pengguna:</div>
            <div class="flex justify-between items-center bg-emerald-50/60 p-2.5 rounded-lg border border-emerald-100">
              <span><b>PIC / Driver:</b> driver@puskemas.com</span>
              <span class="font-mono font-bold text-emerald-800 bg-white px-2 py-0.5 rounded border border-emerald-200">D123</span>
            </div>
            <div class="flex justify-between items-center bg-emerald-50/60 p-2.5 rounded-lg border border-emerald-100">
              <span><b>Admin (Full):</b> Admin@puskesmas.com</span>
              <span class="font-mono font-bold text-emerald-800 bg-white px-2 py-0.5 rounded border border-emerald-200">A123</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- APLIKASI UTAMA (SETELAH LOGIN) -->
    <div v-else>
      <!-- Top Navbar Khas Puskesmas (Hijau Emerald & Teal) -->
      <header class="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-800 text-white shadow-lg sticky top-0 z-30 border-b border-emerald-700/60">
        <div class="max-w-7xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <!-- Sisi Kiri: Logo Puskesmas + Judul -->
          <div class="flex items-center gap-3">
            <div v-if="leftLogoSrc" class="bg-white/95 p-1.5 rounded-xl shadow-sm">
              <img :src="leftLogoSrc" @error="handleLogoError('left')" alt="Logo Puskesmas" class="h-9 w-auto object-contain" />
            </div>
            <div v-else class="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white text-xl shadow">
              🏥
            </div>
            <div>
              <div class="font-extrabold text-base sm:text-lg leading-tight tracking-tight">
                FleetFuel <span class="text-emerald-300">Puskesmas</span>
              </div>
              <div class="text-[11px] text-emerald-100/90">
                Role: <span class="text-amber-300 font-bold uppercase">{{ currentUser.label }}</span>
              </div>
            </div>
          </div>

          <!-- Navigasi Tengah (Hanya Admin yang memiliki akses Dashboard Monitoring) -->
          <nav class="flex items-center bg-emerald-950/60 p-1 rounded-xl border border-emerald-600/40 backdrop-blur-sm">
            <button
              @click="activeTab = 'form'"
              :class="activeTab === 'form' ? 'bg-emerald-500 text-white shadow-sm' : 'text-emerald-100 hover:text-white'"
              class="px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition flex items-center gap-2"
            >
              <span>📷</span> Input Pengisian BBM
            </button>
            <button
              v-if="currentUser.role === 'admin'"
              @click="activeTab = 'dashboard'"
              :class="activeTab === 'dashboard' ? 'bg-emerald-500 text-white shadow-sm' : 'text-emerald-100 hover:text-white'"
              class="px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition flex items-center gap-2"
            >
              <span>📈</span> Dashboard Monitoring
            </button>
          </nav>

          <!-- Sisi Kanan: Logo AG Tanpa Background Putih (Dinamis) + Tombol Logout -->
          <div class="flex items-center gap-3">
            <img
              v-if="rightLogoSrc"
              :src="rightLogoSrc"
              @error="handleLogoError('right')"
              alt="Logo AG 119"
              class="h-12 w-auto object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:scale-105"
            />
            <button
              @click="handleLogout"
              class="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition shadow-sm"
            >
              Keluar
            </button>
          </div>
        </div>
      </header>

      <!-- TAB 1: INPUT PENGISIAN BBM (PIC/Driver & Admin) -->
      <main v-if="activeTab === 'form'" class="max-w-7xl mx-auto p-4 sm:p-6 space-y-5">
        <div class="bg-white rounded-2xl border border-emerald-100 p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
          <div>
            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold uppercase tracking-wider mb-2">
              🚑 FORM LAPANGAN OPERASIONAL & AMBULANS
            </span>
            <h1 class="text-2xl font-extrabold text-slate-900">Catat Pengisian BBM Baru</h1>
            <p class="text-sm text-slate-500 mt-0.5">Wajib diisi setiap unit kendaraan melakukan pengisian bahan bakar di SPBU.</p>
          </div>
          <div class="px-3.5 py-2 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs font-mono font-bold text-emerald-900">
            🕒 {{ currentClock }}
          </div>
        </div>

        <!-- Grid 2 Kolom -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <!-- Kolom Kiri: Form Input -->
          <form @submit.prevent="handleSubmit" class="lg:col-span-7 bg-white rounded-2xl border border-emerald-100 p-6 shadow-sm space-y-5">
            <!-- 1. Multiple Choice Nama PIC -->
            <div>
              <label class="block text-sm font-bold text-slate-800 mb-2">
                1. Nama PIC / Pengisi BBM <span class="text-red-500">*</span>
              </label>
              <div class="grid grid-cols-2 gap-3">
                <button
                  v-for="pic in picOptions"
                  :key="pic"
                  type="button"
                  @click="form.pic_name = pic"
                  :class="form.pic_name === pic
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm ring-2 ring-emerald-200'
                    : 'bg-white text-slate-800 border-slate-300 hover:bg-emerald-50/50'"
                  class="px-4 py-3.5 rounded-xl border text-sm font-bold transition flex items-center justify-center gap-2"
                >
                  <span>{{ form.pic_name === pic ? '🔘' : '⚪' }}</span>
                  <span>{{ pic }}</span>
                </button>
              </div>
            </div>

            <!-- 2. Multiple Choice Nomor Polisi -->
            <div>
              <label class="block text-sm font-bold text-slate-800 mb-2">
                2. Nomor Polisi (No. Pol) Kendaraan <span class="text-red-500">*</span>
              </label>
              <div class="grid grid-cols-2 gap-3">
                <button
                  v-for="plate in plateOptions"
                  :key="plate"
                  type="button"
                  @click="selectPlate(plate)"
                  :class="form.police_number === plate
                    ? 'bg-teal-700 text-white border-teal-700 shadow-sm ring-2 ring-teal-200'
                    : 'bg-white text-slate-800 border-slate-300 hover:bg-teal-50/50'"
                  class="px-4 py-3.5 rounded-xl border text-sm font-mono font-extrabold transition flex items-center justify-center gap-2"
                >
                  <span>{{ form.police_number === plate ? '🚑' : '⚪' }}</span>
                  <span>{{ plate }}</span>
                </button>
              </div>

              <!-- Info Odometer Terakhir -->
              <div class="mt-3 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-xs">
                <span class="text-emerald-800 font-semibold">⏱️ Odometer terakhir ({{ form.police_number }}):</span>
                <span class="font-mono font-extrabold text-emerald-950 text-sm">
                  {{ lastOdometer !== null ? `${lastOdometer.toLocaleString('id-ID')} Km` : 'Memuat...' }}
                </span>
              </div>
            </div>

            <!-- 3. Kilometer Saat Ini -->
            <div>
              <label class="block text-sm font-bold text-slate-800 mb-1.5">
                3. Kilometer Saat Ini (Odometer) <span class="text-red-500">*</span>
              </label>
              <div class="relative">
                <input
                  v-model.number="form.odometer_current"
                  type="number"
                  required
                  :min="lastOdometer || 0"
                  placeholder="Masukkan angka odometer saat ini"
                  class="w-full px-4 py-3 pr-14 rounded-xl bg-white text-slate-900 border border-slate-300 text-sm font-mono focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                />
                <span class="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-0.5 bg-emerald-50 border border-emerald-200 rounded text-[11px] font-bold text-emerald-700">
                  KM
                </span>
              </div>

              <div v-if="form.odometer_current && lastOdometer > 0 && form.odometer_current <= lastOdometer" class="mt-2 px-3 py-2 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-600">
                ⚠️ Angka odometer harus lebih besar dari {{ lastOdometer.toLocaleString('id-ID') }} Km.
              </div>

              <div v-else-if="tripDistance > 0" class="mt-2 px-4 py-2 rounded-xl bg-teal-50 border border-teal-200 flex justify-between items-center text-xs text-teal-900">
                <span>Estimasi jarak tempuh sejak isi terakhir:</span>
                <span class="font-mono font-extrabold text-sm">+{{ tripDistance.toLocaleString('id-ID') }} Km</span>
              </div>
            </div>

            <!-- Detail Tambahan -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Jenis BBM</label>
                <select v-model="form.fuel_type" class="w-full px-3 py-2.5 rounded-xl bg-white text-slate-900 border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-none">
                  <option value="Pertalite">Pertalite</option>
                  <option value="Pertamax">Pertamax</option>
                  <option value="Solar / Biosolar">Solar / Biosolar</option>
                  <option value="Dexlite / Pertamina Dex">Dexlite / Dex</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Volume (Liter)</label>
                <input
                  v-model.number="form.fuel_liters"
                  type="number"
                  step="0.01"
                  placeholder="Cth: 35.5"
                  class="w-full px-3 py-2.5 rounded-xl bg-white text-slate-900 border border-slate-300 text-sm font-mono focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Total Biaya (Rp)</label>
                <input
                  v-model.number="form.total_cost"
                  type="number"
                  placeholder="Cth: 355000"
                  class="w-full px-3 py-2.5 rounded-xl bg-white text-slate-900 border border-slate-300 text-sm font-mono focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
            </div>

            <!-- 4. Foto Struk Bensin (Realtime Geotag) -->
            <div>
              <label class="block text-sm font-bold text-slate-800 mb-1.5">
                4. Foto Struk Bensin (Realtime Geotag) <span class="text-red-500">*</span>
              </label>
              <div class="border-2 border-dashed border-emerald-300 hover:border-emerald-500 rounded-2xl p-6 text-center bg-emerald-50/40 transition">
                <input
                  ref="cameraInput"
                  type="file"
                  accept="image/*"
                  capture="environment"
                  @change="handleCaptureReceipt"
                  class="hidden"
                />
                <div class="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-2xl mx-auto mb-3">
                  📷
                </div>
                <button
                  type="button"
                  @click="$refs.cameraInput.click()"
                  class="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-xl shadow-sm transition"
                >
                  Ambil Foto Struk SPBU Sekarang
                </button>
                <p class="text-xs text-slate-500 mt-2">
                  Otomatis menyematkan timestamp & koordinat GPS lokasi SPBU pada foto struk.
                </p>
              </div>

              <!-- Preview Struk Ber-Watermark -->
              <div v-if="previewUrl" class="mt-3 p-3 bg-emerald-950 rounded-2xl">
                <div class="flex items-center justify-between text-xs text-emerald-200 mb-2 px-1">
                  <span>✅ Preview Struk Terverifikasi GPS</span>
                  <button type="button" @click="$refs.cameraInput.click()" class="text-amber-300 hover:underline font-semibold">Foto Ulang</button>
                </div>
                <img :src="previewUrl" alt="Preview Struk" class="w-full max-h-72 object-contain rounded-xl bg-black" />
              </div>
            </div>

            <button
              type="submit"
              :disabled="loading || !watermarkedBlob || !form.pic_name || !form.police_number"
              class="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold rounded-xl shadow-md shadow-emerald-600/20 transition text-sm"
            >
              {{ loading ? 'Menyimpan Data & Mengunggah Struk...' : '💾 Simpan Data Pengisian BBM' }}
            </button>
          </form>

          <!-- Kolom Kanan: Lokasi GPS Realtime -->
          <div class="lg:col-span-5 bg-white rounded-2xl border border-emerald-100 p-5 shadow-sm space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <h2 class="text-base font-extrabold text-slate-900 flex items-center gap-1.5">
                  <span class="text-rose-500">🎯</span> Lokasi GPS Realtime
                </h2>
                <p class="text-xs text-slate-500">Verifikasi titik koordinat SPBU saat pengambilan struk</p>
              </div>
              <button
                type="button"
                @click="refreshGPS"
                class="px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-xs font-bold text-emerald-800"
              >
                🔄 Refresh GPS
              </button>
            </div>

            <div class="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 relative">
              <iframe
                v-if="coords.lat"
                :src="`https://maps.google.com/maps?q=${coords.lat},${coords.lng}&z=16&output=embed`"
                class="w-full h-72 border-0"
                loading="lazy"
              ></iframe>
              <div v-else class="h-72 flex flex-col items-center justify-center text-slate-500 text-xs p-4 text-center">
                <span class="text-2xl mb-2">🛰️</span>
                Sedang mengunci sinyal GPS perangkat... Pastikan izin lokasi (Location) di browser aktif.
              </div>
            </div>

            <div class="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-100 space-y-1 text-xs">
              <div class="flex justify-between">
                <span class="text-slate-600">Status Sinyal GPS:</span>
                <span :class="coords.lat ? 'text-emerald-700 font-bold' : 'text-amber-600 font-bold'">
                  {{ coords.lat ? 'Terkunci (Akurat)' : 'Mencari Lokasi...' }}
                </span>
              </div>
              <div class="flex justify-between font-mono">
                <span class="text-slate-600">Latitude / Longitude:</span>
                <span class="text-slate-900 font-semibold">
                  {{ coords.lat ? `${coords.lat.toFixed(6)}, ${coords.lng.toFixed(6)}` : '-' }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <!-- TAB 2: DASHBOARD MONITORING AVG (KHUSUS ADMIN) -->
      <main v-else-if="activeTab === 'dashboard' && currentUser.role === 'admin'" class="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
        <div class="bg-white rounded-2xl border border-emerald-100 p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 class="text-xl font-extrabold text-slate-900">Dashboard Monitoring Pemakaian BBM</h2>
            <p class="text-xs text-slate-500">Otorisasi Admin Puskesmas: Monitoring AVG Kilometer & Siklus Tanggal Pengisian</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <select
              v-model="selectedPlate"
              class="px-4 py-2.5 rounded-xl border border-emerald-200 text-sm font-bold bg-white text-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none"
            >
              <option value="ALL">Semua Unit ({{ uniquePlates.length }} No. Polisi)</option>
              <option v-for="plate in uniquePlates" :key="plate" :value="plate">{{ plate }}</option>
            </select>
            <button
              @click="exportCSV"
              class="px-3.5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition shadow-sm"
            >
              📥 Export CSV
            </button>
            <button
              @click="loadDashboard"
              class="px-3.5 py-2.5 rounded-xl bg-emerald-800 text-white text-xs font-bold hover:bg-emerald-900 transition shadow-sm"
            >
              🔄 Muat Ulang
            </button>
          </div>
        </div>

        <!-- KPI Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm border-l-4 border-l-emerald-500">
            <div class="text-xs font-bold uppercase tracking-wider text-emerald-700">a. AVG Pemakaian Kilometer</div>
            <div class="text-3xl font-extrabold text-slate-900 mt-2">
              {{ avgDistance }} <span class="text-sm font-semibold text-slate-500">Km / Pengisian</span>
            </div>
            <p class="text-xs text-slate-500 mt-1.5">Rata-rata selisih KM sebelum & sesudah isi BBM</p>
          </div>

          <div class="bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm border-l-4 border-l-teal-500">
            <div class="text-xs font-bold uppercase tracking-wider text-teal-700">b. AVG Tanggal / Siklus Isi BBM</div>
            <div class="text-3xl font-extrabold text-slate-900 mt-2">
              {{ avgDaysInterval }} <span class="text-sm font-semibold text-slate-500">Hari Sekali</span>
            </div>
            <p class="text-xs text-slate-500 mt-1.5">Rata-rata jeda hari antar tanggal pengisian ulang</p>
          </div>

          <div class="bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm border-l-4 border-l-amber-500">
            <div class="text-xs font-bold uppercase tracking-wider text-slate-600">Total Log Pengisian</div>
            <div class="text-3xl font-extrabold text-slate-900 mt-2">
              {{ filteredLogs.length }} <span class="text-sm font-semibold text-slate-500">Transaksi</span>
            </div>
            <p class="text-xs text-slate-500 mt-1.5">Terverifikasi foto struk & titik koordinat GPS</p>
          </div>
        </div>

        <!-- Tabel Riwayat -->
        <div class="bg-white rounded-2xl border border-emerald-100 shadow-sm overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-emerald-50/80 border-b border-emerald-100 text-xs font-extrabold text-emerald-950 uppercase">
                <th class="p-4">Tanggal & Jam</th>
                <th class="p-4">No. Polisi</th>
                <th class="p-4">Nama PIC</th>
                <th class="p-4">KM Sebelum</th>
                <th class="p-4">KM Sesudah</th>
                <th class="p-4">Pemakaian KM</th>
                <th class="p-4">Interval Tanggal</th>
                <th class="p-4 text-center">Bukti & Aksi Admin</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-sm">
              <tr v-if="filteredLogs.length === 0">
                <td colspan="8" class="p-8 text-center text-slate-400">
                  Belum ada data pengisian BBM tersimpan di database.
                </td>
              </tr>
              <tr v-for="item in filteredLogs" :key="item.id" class="hover:bg-emerald-50/40">
                <td class="p-4 whitespace-nowrap text-xs font-medium text-slate-600">{{ formatDate(item.created_at) }}</td>
                <td class="p-4 font-mono font-extrabold text-slate-900">{{ item.police_number }}</td>
                <td class="p-4 font-medium">{{ item.pic_name }}</td>
                <td class="p-4 font-mono text-slate-500">{{ Number(item.odometer_before).toLocaleString('id-ID') }}</td>
                <td class="p-4 font-mono font-bold text-slate-800">{{ Number(item.odometer_current).toLocaleString('id-ID') }}</td>
                <td class="p-4">
                  <span v-if="Number(item.odometer_before) > 0" class="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    +{{ Number(item.distance_traveled).toLocaleString('id-ID') }} Km
                  </span>
                  <span v-else class="text-xs text-slate-400 italic">Odometer Awal</span>
                </td>
                <td class="p-4">
                  <span v-if="item.days_since_last_fill !== null" class="px-2.5 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200">
                    {{ item.days_since_last_fill }} Hari
                  </span>
                  <span v-else class="text-xs text-slate-400">-</span>
                </td>
                <td class="p-4 text-center space-x-1.5 whitespace-nowrap">
                  <button
                    @click="selectedReceiptModal = item"
                    class="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-bold border border-emerald-200"
                  >
                    🧾 Struk
                  </button>
                  <a
                    v-if="item.latitude"
                    :href="`https://www.google.com/maps?q=${item.latitude},${item.longitude}`"
                    target="_blank"
                    class="px-2.5 py-1 rounded-lg bg-teal-50 text-teal-700 hover:bg-teal-100 text-xs font-bold border border-teal-200"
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
        <div class="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-emerald-200">
          <div class="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between bg-emerald-50/50">
            <div>
              <h3 class="font-extrabold text-slate-900 text-sm">Bukti Struk — {{ selectedReceiptModal.police_number }}</h3>
              <p class="text-xs text-slate-500">PIC: {{ selectedReceiptModal.pic_name }} • {{ formatDate(selectedReceiptModal.created_at) }}</p>
            </div>
            <button @click="selectedReceiptModal = null" class="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-xs font-bold">✕</button>
          </div>
          <div class="p-4 bg-slate-900 flex justify-center">
            <img :src="selectedReceiptModal.receipt_url" alt="Struk SPBU" class="max-h-96 object-contain rounded-lg" />
          </div>
          <div class="px-5 py-3 bg-slate-50 flex justify-between items-center text-xs">
            <span class="font-mono text-slate-600">
              GPS: {{ selectedReceiptModal.latitude ? `${selectedReceiptModal.latitude}, ${selectedReceiptModal.longitude}` : 'Tidak tersedia' }}
            </span>
            <a
              v-if="selectedReceiptModal.latitude"
              :href="`https://www.google.com/maps?q=${selectedReceiptModal.latitude},${selectedReceiptModal.longitude}`"
              target="_blank"
              class="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold hover:bg-emerald-700"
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
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { fuelService } from './services/fuelService'

// Sisi Kiri: /Logo | Sisi Kanan: /AG (auto-deteksi ekstensi .png, .jpg, .jpeg, .webp)
const logoExtensions = ['.png', '.jpg', '.jpeg', '.webp', '.PNG', '.JPG']
const leftLogoIdx = ref(0)
const rightLogoIdx = ref(0)

const leftLogoSrc = computed(() =>
  leftLogoIdx.value < logoExtensions.length ? `/Logo${logoExtensions[leftLogoIdx.value]}` : ''
)
const rightLogoSrc = computed(() =>
  rightLogoIdx.value < logoExtensions.length ? `/AG${logoExtensions[rightLogoIdx.value]}` : ''
)

const handleLogoError = (side) => {
  if (side === 'left') leftLogoIdx.value++
  if (side === 'right') rightLogoIdx.value++
}

// Konfigurasi User & Role Otorisasi
const USERS = [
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

// Proses Login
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
  if (clockTimer) clearInterval(clockTimer)
})

const tripDistance = computed(() => {
  if (!lastOdometer.value || !form.value.odometer_current) return 0
  return Math.max(0, form.value.odometer_current - lastOdometer.value)
})

const handleCaptureReceipt = (event) => {
  const file = event.target.files[0]
  if (!file) return

  const reader = new FileReader()
  reader.onload = (e) => {
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement('canvas')
      const maxWidth = 1000
      const scale = Math.min(1, maxWidth / img.width)
      canvas.width = img.width * scale
      canvas.height = img.height * scale

      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)

      const barHeight = 88
      ctx.fillStyle = 'rgba(6, 78, 59, 0.88)'
      ctx.fillRect(0, canvas.height - barHeight, canvas.width, barHeight)

      ctx.fillStyle = '#6ee7b7'
      ctx.font = 'bold 18px monospace'
      ctx.fillText(`UNIT: ${form.value.police_number} | PIC: ${form.value.pic_name} | KM: ${form.value.odometer_current || '-'}`, 16, canvas.height - 54)

      ctx.fillStyle = '#ffffff'
      ctx.font = '14px monospace'
      const gpsText = coords.value.lat ? `GPS: ${coords.value.lat.toFixed(6)}, ${coords.value.lng.toFixed(6)}` : 'GPS: Offline'
      ctx.fillText(`${currentClock.value} | ${gpsText}`, 16, canvas.height - 22)

      canvas.toBlob((blob) => {
        watermarkedBlob.value = blob
        previewUrl.value = URL.createObjectURL(blob)
      }, 'image/jpeg', 0.85)
    }
    img.src = e.target.result
  }
  reader.readAsDataURL(file)
}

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