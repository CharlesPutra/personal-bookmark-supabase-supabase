import { createClient } from "@/src/lib/subabase/server"

export default async function Page() {
  const supabase = await createClient()
  const { data: notes } = await supabase.from('notes').select()

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Daftar Catatan</h1>
      <ul className="list-disc pl-5">
        {notes?.map((note) => (
          <li key={note.id}>{note.title}</li>
        ))}
      </ul>
    </main>
  )
}