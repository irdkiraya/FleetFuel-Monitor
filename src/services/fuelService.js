import { supabase } from '../supabase'

export const fuelService = {
  // 1. Ambil Kilometer terakhir berdasarkan Nomor Polisi
  async getLastOdometer(policeNumber) {
    const cleanPlate = policeNumber.trim().toUpperCase()
    const { data, error } = await supabase
      .from('fuel_logs')
      .select('odometer_current, created_at')
      .eq('police_number', cleanPlate)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()

    if (error) throw error
    return data ? Number(data.odometer_current) : 0
  },

  // 2. Upload Foto Struk yang sudah diberi watermark GPS ke Supabase Storage
  async uploadReceipt(blobFile, policeNumber) {
    const cleanPlate = policeNumber.replace(/\s+/g, '-')
    const fileName = `${cleanPlate}_${Date.now()}.jpg`

    const { error: uploadError } = await supabase.storage
      .from('fuel-receipts')
      .upload(fileName, blobFile, {
        contentType: 'image/jpeg',
        cacheControl: '3600'
      })

    if (uploadError) throw uploadError

    const { data } = supabase.storage
      .from('fuel-receipts')
      .getPublicUrl(fileName)

    return data.publicUrl
  },

  // 3. Simpan Data Pengisian BBM
  async submitFuelLog(payload) {
    const { data, error } = await supabase
      .from('fuel_logs')
      .insert([payload])
      .select()

    if (error) throw error
    return data[0]
  },

  // 4. Edit / Perbarui Log Pengisian BBM (Khusus Admin)
  async updateFuelLog(id, payload) {
    const { error } = await supabase
      .from('fuel_logs')
      .update(payload)
      .eq('id', id)

    if (error) throw error
  },

  // 5. Ambil Data Dashboard Analytics dari SQL View
  async getDashboardData() {
    const { data, error } = await supabase
      .from('v_fuel_dashboard')
      .select('*')

    if (error) throw error
    return data || []
  },

  // 6. Hapus Log Pengisian (Khusus Admin)
  async deleteFuelLog(id) {
    const { error } = await supabase
      .from('fuel_logs')
      .delete()
      .eq('id', id)

    if (error) throw error
  }
}