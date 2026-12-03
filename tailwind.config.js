/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        puskesmas: {
          50: '#ECFDF5',   // Background utama (Mint sangat lembut)
          100: '#D1FAE5',  // Background sidebar & badge aktif
          600: '#059669',  // Warna utama tombol & aksen
          700: '#047857',  // Hover state
          900: '#064E3B',  // Teks judul gelap
        }
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(6, 78, 59, 0.05)',
      }
    },
  },
  plugins: [],
}