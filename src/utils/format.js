export function getConfig(){
  const locale = import.meta.env.VITE_LOCALE || 'en-IN'
  const currency = import.meta.env.VITE_CURRENCY || 'INR'
  const tax = Number(import.meta.env.VITE_TAX_RATE || 0)
  return { locale, currency, tax }
}

export function formatCurrency(value, locale, currency){
  const cfg = getConfig()
  const loc = locale || cfg.locale
  const cur = currency || cfg.currency
  const num = Number(value)
  if (Number.isNaN(num)) return ''
  return new Intl.NumberFormat(loc, { style: 'currency', currency: cur }).format(num)
}

export function formatDate(value, options = {}){
  if (!value) return ''
  const d = (typeof value === 'string' || typeof value === 'number') ? new Date(value) : value
  if (!(d instanceof Date) || Number.isNaN(d.getTime())) return ''
  const defaultOpts = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }
  const cfg = getConfig()
  return new Intl.DateTimeFormat(cfg.locale || 'en-IN', { ...defaultOpts, ...options }).format(d)
}

export default { formatCurrency, formatDate, getConfig }
