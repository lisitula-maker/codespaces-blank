import es from '../locales/es.json'
import en from '../locales/en.json'

const MAP = { es, en }

export function t(key, locale = 'es') {
  const bundle = MAP[locale] || MAP['es']
  return bundle[key] || key
}
