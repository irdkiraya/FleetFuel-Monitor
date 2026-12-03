<template>
  <div class="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
    <div class="sm:mx-auto sm:w-full sm:max-w-md text-center">
      <div class="w-12 h-12 rounded-2xl bg-[#00529C] text-white font-extrabold text-xl flex items-center justify-center mx-auto shadow-md">
        AD
      </div>
      <h2 class="mt-4 text-2xl font-extrabold text-slate-900 tracking-tight">
        Login Portal KPM (Internal)
      </h2>
      <p class="mt-1 text-sm text-slate-500">
        Khusus PIC Wilayah & HRD Head Office
      </p>
    </div>

    <div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
      <div class="bg-white py-8 px-6 shadow-xl shadow-slate-200/60 border border-slate-200 rounded-2xl sm:px-10">
        <form @submit.prevent="handleLogin" class="space-y-5">
          <div v-if="errorMsg" class="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
            <span>{{ errorMsg }}</span>
          </div>

          <div>
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              Email Akun
            </label>
            <input
              v-model.trim="email"
              type="email"
              placeholder="contoh: dki@kpm.com atau hrd@kpm.com"
              required
              class="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-[#00529C]"
            />
          </div>

          <div>
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              Password
            </label>
            <input
              v-model="password"
              type="password"
              placeholder="••••"
              required
              class="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-[#00529C]"
            />
          </div>

          <button
            type="submit"
            :disabled="loading"
            class="w-full py-2.5 px-4 rounded-xl text-sm font-bold text-white bg-[#00529C] hover:bg-blue-800 disabled:bg-slate-400 transition-all shadow-sm cursor-pointer"
          >
            <span>{{ loading ? 'Memverifikasi...' : 'Masuk ke Portal' }}</span>
          </button>
        </form>

        <div class="mt-6 pt-5 border-t border-slate-100 text-center">
          <router-link to="/" class="text-xs font-semibold text-slate-500 hover:text-[#00529C]">
            ← Kembali ke Cek Status Karyawan (Publik)
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '../supabase'

const router = useRouter()
const email = ref('')
const password = ref('')
const loading = ref(false)
const errorMsg = ref('')

const handleLogin = async () => {
  loading.value = true
  errorMsg.value = ''

  try {
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email: email.value,
      password: password.value
    })
    if (authError) throw authError

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('role, nik')
      .eq('id', authData.user.id)
      .single()

    if (profileError) throw profileError

    // Karyawan diarahkan langsung ke halaman utama tracking publik dengan NIK mereka
    if (profile.role === 'pic_wilayah') {
      router.push('/pic-dashboard')
    } else if (profile.role === 'hrd_ho') {
      router.push('/ho-approval')
    } else {
      router.push(`/?nik=${profile.nik}`)
    }
  } catch (err) {
    errorMsg.value = 'Gagal login: ' + err.message
  } finally {
    loading.value = false
  }
}
</script>