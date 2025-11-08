import { useState } from 'react'
import { X, Send, Check, XCircle } from 'lucide-react'
import './PaymentModal.css'

const PaymentModal = ({ student, months, onSave, onClose, formatPhoneForWhatsApp }) => {
  const [payments, setPayments] = useState({})
  const [selectedMonth, setSelectedMonth] = useState(null)
  const [amount, setAmount] = useState('')

  if (!student) return null

  const handleMonthClick = (monthId) => {
    setSelectedMonth(monthId)
    setAmount(student.payments[monthId] || student.monthlyAmount || '')
  }

  const handleSavePayment = () => {
    if (!selectedMonth) {
      alert('Veuillez sélectionner un mois')
      return
    }
    const paymentAmount = parseFloat(amount) || 0
    onSave(student.id, selectedMonth, paymentAmount)
  }

  const handleDeletePayment = (monthId) => {
    if (window.confirm('Voulez-vous supprimer ce paiement ?')) {
      onSave(student.id, monthId, 0)
    }
  }

  const togglePaymentStatus = (monthId) => {
    const payment = student.payments[monthId]
    const isPaid = payment && payment > 0
    
    if (isPaid) {
      // Marquer comme non payé
      onSave(student.id, monthId, 0)
    } else {
      // Marquer comme payé avec le montant mensuel par défaut
      const defaultAmount = student.monthlyAmount || 0
      onSave(student.id, monthId, defaultAmount)
    }
  }

  const sendWhatsAppReminder = (monthId) => {
    if (!student.parentPhone) {
      alert('Aucun numéro de téléphone enregistré pour ce parent')
      return
    }
    const month = months.find(m => m.id === monthId)
    const message = encodeURIComponent(
      `Bonjour,\n\nÉcole SADA NAJAH\n\nRappel de paiement pour ${student.name}.\n` +
      `Mois: ${month?.nom}\n` +
      `Montant: ${student.monthlyAmount || amount || 0} DH\n\nMerci de votre compréhension.`
    )
    const formattedPhone = formatPhoneForWhatsApp ? formatPhoneForWhatsApp(student.parentPhone) : student.parentPhone.replace(/[^0-9]/g, '')
    if (formattedPhone) {
      window.open(`https://wa.me/${formattedPhone}?text=${message}`, '_blank')
    } else {
      alert('Numéro de téléphone invalide')
    }
  }

  const calculateTotal = () => {
    return Object.values(student.payments || {}).reduce(
      (sum, amount) => sum + (parseFloat(amount) || 0),
      0
    )
  }

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <div className="modal-header">
          <h2>Paiements - {student.name}</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="modal-content">
          <div className="payment-summary-box">
            <div className="summary-row">
              <span>Total payé:</span>
              <strong>{calculateTotal().toFixed(2)} DH</strong>
            </div>
            <div className="summary-row">
              <span>Montant mensuel:</span>
              <strong>{student.monthlyAmount || 0} DH</strong>
            </div>
          </div>

          <div className="months-grid">
            {months.map(month => {
              const payment = student.payments[month.id]
              const isPaid = payment && payment > 0
              const isSelected = selectedMonth === month.id

              return (
                <div
                  key={month.id}
                  className={`month-card ${isPaid ? 'paid' : 'unpaid'} ${isSelected ? 'selected' : ''}`}
                  onClick={() => handleMonthClick(month.id)}
                >
                  <div className="month-header">
                    <span className="month-name">{month.nom}</span>
                    {isPaid && (
                      <span className="payment-amount">{payment} DH</span>
                    )}
                  </div>
                  <div className="month-actions">
                    <button
                      className={`btn-toggle-payment ${isPaid ? 'paid' : 'unpaid'}`}
                      onClick={(e) => {
                        e.stopPropagation()
                        togglePaymentStatus(month.id)
                      }}
                      title={isPaid ? 'Marquer comme non payé' : 'Marquer comme payé'}
                    >
                      {isPaid ? (
                        <>
                          <Check size={16} />
                          Payé
                        </>
                      ) : (
                        <>
                          <XCircle size={16} />
                          Non payé
                        </>
                      )}
                    </button>
                    {isPaid && (
                      <button
                        className="btn-delete-payment"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleDeletePayment(month.id)
                        }}
                        title="Supprimer le paiement"
                      >
                        Supprimer
                      </button>
                    )}
                    {!isPaid && student.parentPhone && (
                      <button
                        className="btn-send-reminder"
                        onClick={(e) => {
                          e.stopPropagation()
                          sendWhatsAppReminder(month.id)
                        }}
                        title="Envoyer un rappel WhatsApp"
                      >
                        <Send size={14} />
                        Rappel
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {selectedMonth && (
            <div className="payment-form">
              <h3>
                Paiement pour {months.find(m => m.id === selectedMonth)?.nom}
              </h3>
              <div className="form-row">
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Montant en DH"
                  min="0"
                  step="0.01"
                />
                <button
                  className="btn btn-primary"
                  onClick={handleSavePayment}
                >
                  Enregistrer
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Fermer
          </button>
        </div>
      </div>
    </div>
  )
}

export default PaymentModal

