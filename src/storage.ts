import { supabase } from './lib/supabase'

export async function save(key: string, value: unknown): Promise<void> {
  try {
    const { error } = await supabase
      .from('items')
      .upsert({
        id: key,
        title: key,
        description: 'Storage entry',
        metadata: { value }
      }, { onConflict: 'id' })

    if (error) console.warn("Storage save failed", error)
  } catch (e) {
    console.warn("Storage save failed", e)
  }
}

export async function load<T>(key: string, fallback: T): Promise<T> {
  try {
    const { data, error } = await supabase
      .from('items')
      .select('metadata')
      .eq('id', key)
      .maybeSingle()

    if (error || !data) return fallback
    return (data.metadata as { value: T })?.value ?? fallback
  } catch {
    return fallback
  }
}

export async function remove(key: string): Promise<void> {
  try {
    await supabase
      .from('items')
      .delete()
      .eq('id', key)
  } catch {
  }
}
