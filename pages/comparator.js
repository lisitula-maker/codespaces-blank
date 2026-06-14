import { useState } from 'react'
import { WEIGHT_CLASSES, findClass } from '../data/weight-classes'

export default function Comparator() {
  const [weight, setWeight] = useState(80)
  const [sex, setSex] = useState('male')
  const classes = WEIGHT_CLASSES.ipf[sex]
  const found = findClass(classes, Number(weight))

  return (
    <main className="container">
      <h1 className="text-2xl font-bold mb-4">Comparador de categorías de peso</h1>
      <div className="bg-white p-4 rounded shadow space-y-3">
        <div>
          <label className="block text-sm">Peso corporal (kg)</label>
          <input className="w-32 border p-2 rounded" type="number" value={weight} onChange={e => setWeight(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm">Sexo</label>
          <select className="w-32 border p-2 rounded" value={sex} onChange={e => setSex(e.target.value)}>
            <option value="male">Masculino</option>
            <option value="female">Femenino</option>
          </select>
        </div>
        <div>
          <p className="font-semibold">Categoría IPF estimada: {found} kg</p>
        </div>
      </div>
    </main>
  )
}
