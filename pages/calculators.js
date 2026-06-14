import { useState } from 'react'
import CalculatorCard from '../components/CalculatorCard'
import { useRouter } from 'next/router'
import { t } from '../lib/translate'

function epleyOneRM(weight, reps) {
  return Math.round(weight * (1 + reps / 30))
}

function percentages(oneRM) {
  const perc = [100, 95, 90, 85, 80, 75, 70, 65, 60]
  return perc.map(p => ({ p, value: Math.round(oneRM * (p / 100)) }))
}

// Wilks formula (legacy) coefficients
const WILKS = {
  male: [-216.0475144, 16.2606339, -0.002388645, -0.00113732, 7.01863e-06, -1.291e-08],
  female: [594.31747775582, -27.23842536447, 0.82112226871, -0.00930733913, 4.731582e-05, -9.054e-08]
}

function wilks(bodyweight, total, sex = 'male') {
  const coeff = WILKS[sex]
  const w = bodyweight
  const denom = coeff[0] + coeff[1]*w + coeff[2]*Math.pow(w,2) + coeff[3]*Math.pow(w,3) + coeff[4]*Math.pow(w,4) + coeff[5]*Math.pow(w,5)
  if (!denom) return 0
  return (total * 500) / denom
}

function dotsScore(bodyweight, total, sex = 'male') {
  // DOTS (IPF) uses polynomial coefficients; for now use Wilks as fallback.
  // Replace the coeffs below with official DOTS coefficients when available.
  const coeffs = {
    male: [0,0,0,0,0,0],
    female: [0,0,0,0,0,0]
  }
  const c = coeffs[sex]
  if (c.every(v => v === 0)) return Math.round(wilks(bodyweight, total, sex))
  // evaluate polynomial a + b*w + c*w^2 + ... (not implemented until coefficients provided)
  return Math.round(wilks(bodyweight, total, sex))
}

export default function Calculators() {
  const { locale } = useRouter()
  const [weight, setWeight] = useState(100)
  const [reps, setReps] = useState(5)

  const [bw, setBw] = useState(90)
  const [total, setTotal] = useState(600)
  const [sex, setSex] = useState('male')

  const oneRM = epleyOneRM(Number(weight), Number(reps))
  const perc = percentages(oneRM)
  const wilksScore = Math.round(wilks(Number(bw), Number(total), sex))
  const dots = dotsScore(Number(bw), Number(total), sex)

  return (
    <main className="container">
      <h1 className="text-2xl font-bold mb-4">Calculadoras</h1>

      <CalculatorCard title="Calculadora 1RM (Epley)">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          <div>
            <label className="block text-sm">Carga (kg)</label>
            <input className="w-full border rounded p-2" type="number" value={weight} onChange={e => setWeight(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm">Repeticiones</label>
            <input className="w-full border rounded p-2" type="number" value={reps} onChange={e => setReps(e.target.value)} />
          </div>
          <div className="flex items-end">
            <div>
              <p className="font-semibold">1RM estimado: {oneRM} kg</p>
            </div>
          </div>
        </div>

        <div className="mt-3">
          <h4 className="font-medium">Porcentajes</h4>
          <ul className="grid grid-cols-3 gap-2 mt-2">
            {perc.map(p => (
              <li key={p.p} className="bg-gray-100 p-2 rounded">{p.p}% — {p.value} kg</li>
            ))}
          </ul>
        </div>
      </CalculatorCard>

      <CalculatorCard title="Wilks">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          <div>
            <label className="block text-sm">Peso corporal (kg)</label>
            <input className="w-full border rounded p-2" type="number" value={bw} onChange={e => setBw(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm">Total (sentadilla + press + peso muerto)</label>
            <input className="w-full border rounded p-2" type="number" value={total} onChange={e => setTotal(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm">Sexo</label>
            <select className="w-full border rounded p-2" value={sex} onChange={e => setSex(e.target.value)}>
              <option value="male">Masculino</option>
              <option value="female">Femenino</option>
            </select>
          </div>
        </div>

        <div className="mt-3">
          <p className="font-semibold">Puntuación Wilks: {wilksScore}</p>
        </div>
      </CalculatorCard>

      <CalculatorCard title="DOTS">
        <p>Puntuación DOTS (si no hay coeficientes, se muestra Wilks como fallback): <strong>{dots}</strong></p>
        <p className="text-sm text-gray-600 mt-2">{t('dotsNote', locale)}</p>
      </CalculatorCard>
    </main>
  )
}
