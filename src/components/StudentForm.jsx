import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import './StudentForm.css'

const StudentForm = ({ student, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    class: '',
    parentName: '',
    parentPhone: '',
    monthlyAmount: ''
  })

  useEffect(() => {
    if (student) {
      setFormData({
        name: student.name || '',
        class: student.class || '',
        parentName: student.parentName || '',
        parentPhone: student.parentPhone || '',
        monthlyAmount: student.monthlyAmount || ''
      })
    }
  }, [student])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.class) {
      alert('Veuillez remplir au moins le nom et la classe de l\'élève')
      return
    }
    onSave({
      ...formData,
      monthlyAmount: parseFloat(formData.monthlyAmount) || 0
    })
  }

  return (
    <div className="form-overlay">
      <div className="form-container">
        <div className="form-header">
          <h2>{student ? 'Modifier l\'élève' : 'Ajouter un élève'}</h2>
          <button className="close-btn" onClick={onCancel}>
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="student-form">
          <div className="form-group">
            <label htmlFor="name">Nom de l'élève *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Ex: Jean Dupont"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="class">Classe *</label>
            <input
              type="text"
              id="class"
              name="class"
              value={formData.class}
              onChange={handleChange}
              placeholder="Ex: CP, CE1, CM2..."
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="parentName">Nom du parent</label>
            <input
              type="text"
              id="parentName"
              name="parentName"
              value={formData.parentName}
              onChange={handleChange}
              placeholder="Ex: Marie Dupont"
            />
          </div>

          <div className="form-group">
            <label htmlFor="parentPhone">Téléphone WhatsApp</label>
            <input
              type="tel"
              id="parentPhone"
              name="parentPhone"
              value={formData.parentPhone}
              onChange={handleChange}
              placeholder="Ex: 0612345678 ou +212612345678"
            />
            <small className="form-hint">
              Format: 0 suivi du numéro (ex: 0612345678) ou +212 (ex: +212612345678)
            </small>
          </div>

          <div className="form-group">
            <label htmlFor="monthlyAmount">Montant mensuel (DH)</label>
            <input
              type="number"
              id="monthlyAmount"
              name="monthlyAmount"
              value={formData.monthlyAmount}
              onChange={handleChange}
              placeholder="Ex: 50"
              min="0"
              step="0.01"
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Annuler
            </button>
            <button type="submit" className="btn btn-primary">
              {student ? 'Modifier' : 'Ajouter'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default StudentForm

