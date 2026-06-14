import { useState } from 'react'

const SAMPLE_PROGRAMS = [
  { id: 'novice-12', title: 'Novice 12 semanas', level: 'Novato', weeks: 12, description: 'Enfoque en progresión lineal para ganar fuerza.' },
  { id: 'peaking-8', title: 'Peaking 8 semanas', level:'Intermedio', weeks: 8, description: 'Fase de aproximación a competición, reducción de volumen.' }
]

export default function Programs() {
  const [programs] = useState(SAMPLE_PROGRAMS)
  return (
    <main className="container">
      <h1 className="text-2xl font-bold mb-4">Biblioteca de programas</h1>
      <ul className="space-y-4">
        {programs.map(p => (
          <li key={p.id} className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold">{p.title} — {p.level}</h3>
            <p className="text-sm text-gray-600">{p.weeks} semanas</p>
            <p className="mt-2">{p.description}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}
