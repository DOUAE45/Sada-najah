import { Edit, Trash2, DollarSign, MessageCircle, Bell } from 'lucide-react'
import './StudentList.css'

const StudentList = ({ 
  students, 
  months, 
  onEdit, 
  onDelete, 
  onPayment, 
  onTogglePayment,
  onWhatsApp, 
  onReminder,
  calculateTotal 
}) => {
  const getPaymentStatus = (student, monthId) => {
    const payment = student.payments[monthId]
    if (!payment || payment === 0) {
      return { status: 'unpaid', label: 'Non payé', class: 'unpaid' }
    }
    return { status: 'paid', label: `${payment} DH`, class: 'paid' }
  }

  // Séparer les étudiants qui ont payé et ceux qui n'ont pas payé
  const studentsWithPayments = students.filter(student => {
    const total = calculateTotal(student.payments)
    return total > 0
  })

  const studentsWithoutPayments = students.filter(student => {
    const total = calculateTotal(student.payments)
    return total === 0
  })

  const renderStudentCard = (student) => {
    const total = calculateTotal(student.payments)
    const paidMonths = Object.values(student.payments).filter(p => p && p > 0).length
    const totalMonths = months.length

    return (
          <div key={student.id} className="student-card">
            <div className="student-header">
              <div className="student-info">
                <h3>{student.name}</h3>
                <div className="student-details">
                  <span>Classe: {student.class}</span>
                  {student.parentName && (
                    <span>Parent: {student.parentName}</span>
                  )}
                  {student.parentPhone && (
                    <span className="phone">
                      📱 {student.parentPhone}
                    </span>
                  )}
                </div>
              </div>
              <div className="student-actions">
                <button
                  className="btn btn-small btn-success"
                  onClick={() => onReminder(student)}
                  title="Envoyer rappel automatique"
                >
                  <Bell size={16} />
                </button>
                {student.parentPhone && (
                  <button
                    className="btn btn-small btn-success"
                    onClick={() => {
                      const unpaidMonths = months.filter(m => 
                        !student.payments[m.id] || student.payments[m.id] === 0
                      )
                      if (unpaidMonths.length > 0) {
                        const month = unpaidMonths[0].id
                        const amount = student.monthlyAmount || 0
                        onWhatsApp(student.parentPhone, student.name, month, amount)
                      }
                    }}
                    title="Contacter via WhatsApp"
                  >
                    <MessageCircle size={16} />
                  </button>
                )}
                <button
                  className="btn btn-small btn-secondary"
                  onClick={() => onEdit(student)}
                  title="Modifier"
                >
                  <Edit size={16} />
                </button>
                <button
                  className="btn btn-small btn-danger"
                  onClick={() => onDelete(student.id)}
                  title="Supprimer"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>

            <div className="payment-summary">
              <div className="summary-item">
                <span className="summary-label">Total payé:</span>
                <span className="summary-value">{total.toFixed(2)} DH</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Mois payés:</span>
                <span className="summary-value">{paidMonths}/{totalMonths}</span>
              </div>
              <button
                className="btn btn-small btn-primary"
                onClick={() => onPayment(student.id)}
              >
                <DollarSign size={16} />
                Gérer les paiements
              </button>
            </div>

            <div className="payment-months">
              {months.map(month => {
                const paymentStatus = getPaymentStatus(student, month.id)
                return (
                  <div
                    key={month.id}
                    className={`month-badge ${paymentStatus.class}`}
                    title={`${month.nom}: ${paymentStatus.label} - Cliquez pour basculer`}
                    onClick={() => onTogglePayment && onTogglePayment(student.id, month.id)}
                    style={{ cursor: onTogglePayment ? 'pointer' : 'default' }}
                  >
                    <span className="month-name">{month.abrev}</span>
                    {paymentStatus.status === 'paid' && (
                      <span className="month-amount">{student.payments[month.id]} DH</span>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
    )
  }

  return (
    <div className="student-list-container">
      {studentsWithPayments.length > 0 && (
        <div className="student-section">
          <h2 className="section-title section-title-paid">
            ✅ Élèves qui ont payé ({studentsWithPayments.length})
          </h2>
          <div className="student-list">
            {studentsWithPayments.map(student => renderStudentCard(student))}
          </div>
        </div>
      )}

      {studentsWithoutPayments.length > 0 && (
        <div className="student-section">
          <h2 className="section-title section-title-unpaid">
            ❌ Élèves qui n'ont pas payé ({studentsWithoutPayments.length})
          </h2>
          <div className="student-list">
            {studentsWithoutPayments.map(student => renderStudentCard(student))}
          </div>
        </div>
      )}

      {students.length === 0 && (
        <div className="empty-state">
          <p>Aucun élève enregistré. Ajoutez votre premier élève pour commencer.</p>
        </div>
      )}
    </div>
  )
}

export default StudentList

