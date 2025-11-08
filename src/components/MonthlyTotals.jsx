import { Calendar, DollarSign } from 'lucide-react'
import './MonthlyTotals.css'

const MonthlyTotals = ({ months, totalsByMonth }) => {
  const grandTotal = Object.values(totalsByMonth).reduce((sum, total) => sum + total, 0)

  return (
    <div className="monthly-totals-section">
      <div className="section-header">
        <Calendar size={20} />
        <h3>Totaux par mois</h3>
      </div>
      <div className="months-totals-grid">
        {months.map(month => {
          const total = totalsByMonth[month.id] || 0
          return (
            <div key={month.id} className="month-total-card">
              <div className="month-total-header">
                <span className="month-total-name">{month.nom}</span>
                <DollarSign size={16} className="dollar-icon" />
              </div>
              <div className="month-total-amount">
                {total.toFixed(2)} DH
              </div>
            </div>
          )
        })}
      </div>
      <div className="grand-total">
        <span className="grand-total-label">Total général :</span>
        <span className="grand-total-value">{grandTotal.toFixed(2)} DH</span>
      </div>
    </div>
  )
}

export default MonthlyTotals

