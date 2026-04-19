/**
 * KpiCard — carte statistique individuelle
 * Props:
 *   label : string
 *   value : number
 *   color : 'blue' | 'orange' | 'green' | 'red'
 */
export default function KpiCard({ label, value, color = 'blue' }) {
  return (
    <div className={`kpi kpi-${color}`}>
      <div className="kpi-label">{label}</div>
      <div className="kpi-val">{value}</div>
    </div>
  )
}
