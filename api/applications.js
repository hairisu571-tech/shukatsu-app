import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
)

export default async function handler(req, res) {
  const { method } = req

  if (method === 'GET') {
    const { data, error } = await supabase
      .from('applications')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) return res.status(500).json({ error: error.message })
    return res.status(200).json(data)
  }

  if (method === 'POST') {
    const { company_name, status, deadline, notes } = req.body

    const { data, error } = await supabase
      .from('applications')
      .insert([{ company_name, status, deadline, notes }])
      .select()

    if (error) return res.status(500).json({ error: error.message })
    return res.status(201).json(data[0])
  }

  if (method === 'DELETE') {
    const { id } = req.query