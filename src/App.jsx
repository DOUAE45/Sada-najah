import { useState, useEffect } from 'react'
import StudentList from './components/StudentList'
import StudentForm from './components/StudentForm'
import PaymentModal from './components/PaymentModal'
import MonthlyTotals from './components/MonthlyTotals'
import Calendar from './components/Calendar'
import Notes from './components/Notes'
import Login from './components/Login'
import { Plus, Users, DollarSign, CheckCircle, XCircle, LogOut } from 'lucide-react'
import './App.css'

const MOIS_SCOLAIRES = [
  { id: 9, nom: 'Septembre', abrev: 'Sep' },
  { id: 10, nom: 'Octobre', abrev: 'Oct' },
  { id: 11, nom: 'Novembre', abrev: 'Nov' },
  { id: 12, nom: 'Décembre', abrev: 'Déc' },
  { id: 1, nom: 'Janvier', abrev: 'Jan' },
  { id: 2, nom: 'Février', abrev: 'Fév' },
  { id: 3, nom: 'Mars', abrev: 'Mar' },
  { id: 4, nom: 'Avril', abrev: 'Avr' },
  { id: 5, nom: 'Mai', abrev: 'Mai' },
  { id: 6, nom: 'Juin', abrev: 'Juin' },
]

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [students, setStudents] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingStudent, setEditingStudent] = useState(null)
  const [paymentModal, setPaymentModal] = useState({ open: false, studentId: null })

  // Vérifier si l'utilisateur est connecté au chargement
  useEffect(() => {
    const loggedIn = localStorage.getItem('ecole_logged_in') === 'true'
    setIsLoggedIn(loggedIn)
  }, [])

  // Charger les données depuis localStorage
  useEffect(() => {
    if (isLoggedIn) {
      const saved = localStorage.getItem('ecole_students')
      if (saved) {
        setStudents(JSON.parse(saved))
      }
    }
  }, [isLoggedIn])

  const handleLogin = () => {
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    if (window.confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
      localStorage.removeItem('ecole_logged_in')
      setIsLoggedIn(false)
    }
  }

  // Sauvegarder dans localStorage
  useEffect(() => {
    if (students.length > 0) {
      localStorage.setItem('ecole_students', JSON.stringify(students))
    }
  }, [students])

  const addStudent = (studentData) => {
    const newStudent = {
      id: Date.now(),
      ...studentData,
      payments: {},
      createdAt: new Date().toISOString()
    }
    setStudents([...students, newStudent])
    setShowForm(false)
  }

  const updateStudent = (id, studentData) => {
    setStudents(students.map(s => 
      s.id === id ? { ...s, ...studentData } : s
    ))
    setEditingStudent(null)
  }

  const deleteStudent = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet élève ?')) {
      setStudents(students.filter(s => s.id !== id))
    }
  }

  const handlePayment = (studentId, month, amount) => {
    setStudents(students.map(s => {
      if (s.id === studentId) {
        const newPayments = { ...s.payments, [month]: amount }
        return { ...s, payments: newPayments }
      }
      return s
    }))
    setPaymentModal({ open: false, studentId: null })
  }

  const togglePaymentQuick = (studentId, monthId) => {
    const student = students.find(s => s.id === studentId)
    if (!student) return

    const payment = student.payments[monthId]
    const isPaid = payment && payment > 0

    if (isPaid) {
      // Marquer comme non payé
      handlePayment(studentId, monthId, 0)
    } else {
      // Marquer comme payé avec le montant mensuel par défaut
      const defaultAmount = student.monthlyAmount || 0
      handlePayment(studentId, monthId, defaultAmount)
    }
  }

  const calculateTotal = (payments) => {
    return Object.values(payments).reduce((sum, amount) => sum + (parseFloat(amount) || 0), 0)
  }

  const getTotalAllStudents = () => {
    return students.reduce((total, student) => {
      return total + calculateTotal(student.payments)
    }, 0)
  }

  const getTotalByMonth = () => {
    const totalsByMonth = {}
    MOIS_SCOLAIRES.forEach(month => {
      totalsByMonth[month.id] = students.reduce((sum, student) => {
        const payment = student.payments[month.id]
        return sum + (parseFloat(payment) || 0)
      }, 0)
    })
    return totalsByMonth
  }

  const getStudentsWithPayments = () => {
    return students.filter(student => {
      const total = calculateTotal(student.payments)
      return total > 0
    }).length
  }

  const getStudentsWithoutPayments = () => {
    return students.filter(student => {
      const total = calculateTotal(student.payments)
      return total === 0
    }).length
  }

  const formatPhoneForWhatsApp = (phone) => {
    if (!phone) return ''
    
    // Enlever tous les caractères non numériques (espaces, tirets, +, etc.)
    let cleaned = phone.replace(/[^0-9]/g, '')
    
    // Si vide après nettoyage, retourner vide
    if (!cleaned) return ''
    
    // Si le numéro commence par 0, remplacer par 212 (code Maroc)
    // Ex: 0612345678 -> 212612345678
    if (cleaned.startsWith('0') && cleaned.length === 10) {
      cleaned = '212' + cleaned.substring(1)
    }
    // Si le numéro commence par 0 et a 9 chiffres (sans le 0)
    else if (cleaned.startsWith('0') && cleaned.length === 9) {
      cleaned = '212' + cleaned.substring(1)
    }
    // Si le numéro a 9 chiffres et ne commence pas par 0 ou 212
    else if (cleaned.length === 9 && !cleaned.startsWith('212')) {
      cleaned = '212' + cleaned
    }
    // Si le numéro commence déjà par 212, le garder tel quel
    else if (cleaned.startsWith('212')) {
      // Vérifier que c'est un numéro valide (212 + 9 chiffres = 12 chiffres total)
      if (cleaned.length === 12) {
        return cleaned
      }
    }
    // Si le numéro a 10 chiffres et commence par 6 (format marocain sans 0)
    else if (cleaned.length === 10 && cleaned.startsWith('6')) {
      cleaned = '212' + cleaned
    }
    
    // Vérifier que le numéro final est valide (12 chiffres pour le Maroc)
    if (cleaned.startsWith('212') && cleaned.length === 12) {
      return cleaned
    }
    
    // Si aucun format ne correspond, essayer quand même avec 212
    if (cleaned.length >= 9 && cleaned.length <= 10) {
      return '212' + cleaned
    }
    
    return cleaned
  }

  const sendWhatsAppMessage = (phone, studentName, month, amount) => {
    const formattedPhone = formatPhoneForWhatsApp(phone)
    
    if (!formattedPhone) {
      alert('Numéro de téléphone invalide')
      return
    }
    
    const message = encodeURIComponent(
      `Bonjour,\n\nÉcole SADA NAJAH\n\nRappel de paiement pour ${studentName}.\n` +
      `Mois: ${MOIS_SCOLAIRES.find(m => m.id === month)?.nom}\n` +
      `Montant: ${amount} DH\n\nMerci de votre compréhension.`
    )
    window.open(`https://wa.me/${formattedPhone}?text=${message}`, '_blank')
  }

  const sendAutomaticReminder = (student) => {
    const unpaidMonths = MOIS_SCOLAIRES.filter(month => 
      !student.payments[month.id] || student.payments[month.id] === 0
    )
    
    if (unpaidMonths.length > 0 && student.parentPhone) {
      const monthsList = unpaidMonths.map(m => m.nom).join(', ')
      const totalUnpaid = unpaidMonths.length
      const message = encodeURIComponent(
        `Bonjour,\n\nÉcole SADA NAJAH\n\nRappel: ${totalUnpaid} mois de paiement en attente pour ${student.name}.\n` +
        `Mois non payés: ${monthsList}\n\nMerci de régulariser votre situation.`
      )
      const formattedPhone = formatPhoneForWhatsApp(student.parentPhone)
      if (formattedPhone) {
        window.open(`https://wa.me/${formattedPhone}?text=${message}`, '_blank')
      } else {
        alert('Numéro de téléphone invalide')
      }
    }
  }

  // Afficher la page de connexion si non connecté
  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="school-header">
            <h1>🏫 École SADA NAJAH</h1>
            <p className="school-subtitle">Gestion des Paiements Scolaires</p>
            <button 
              className="logout-btn"
              onClick={handleLogout}
              title="Déconnexion"
            >
              <LogOut size={18} />
              Déconnexion
            </button>
          </div>
          <div className="stats">
            <div className="stat-card">
              <Users size={24} />
              <div>
                <div className="stat-value">{students.length}</div>
                <div className="stat-label">Total Élèves</div>
              </div>
            </div>
            <div className="stat-card stat-card-success">
              <CheckCircle size={24} />
              <div>
                <div className="stat-value">{getStudentsWithPayments()}</div>
                <div className="stat-label">Ont payé</div>
              </div>
            </div>
            <div className="stat-card stat-card-danger">
              <XCircle size={24} />
              <div>
                <div className="stat-value">{getStudentsWithoutPayments()}</div>
                <div className="stat-label">N'ont pas payé</div>
              </div>
            </div>
            <div className="stat-card">
              <DollarSign size={24} />
              <div>
                <div className="stat-value">{getTotalAllStudents().toFixed(2)} DH</div>
                <div className="stat-label">Total collecté</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="toolbar">
          <button 
            className="btn btn-primary"
            onClick={() => {
              setEditingStudent(null)
              setShowForm(true)
            }}
          >
            <Plus size={20} />
            Ajouter un élève
          </button>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-main">
            <MonthlyTotals 
              months={MOIS_SCOLAIRES}
              totalsByMonth={getTotalByMonth()}
            />
          </div>
          <div className="dashboard-sidebar">
            <Calendar />
            <Notes />
          </div>
        </div>

        {showForm && (
          <StudentForm
            student={editingStudent}
            onSave={(data) => {
              if (editingStudent) {
                updateStudent(editingStudent.id, data)
              } else {
                addStudent(data)
              }
            }}
            onCancel={() => {
              setShowForm(false)
              setEditingStudent(null)
            }}
          />
        )}

        <StudentList
          students={students}
          months={MOIS_SCOLAIRES}
          onEdit={(student) => {
            setEditingStudent(student)
            setShowForm(true)
          }}
          onDelete={deleteStudent}
          onPayment={(studentId) => setPaymentModal({ open: true, studentId })}
          onTogglePayment={togglePaymentQuick}
          onWhatsApp={sendWhatsAppMessage}
          onReminder={sendAutomaticReminder}
          calculateTotal={calculateTotal}
        />

        {paymentModal.open && (
          <PaymentModal
            student={students.find(s => s.id === paymentModal.studentId)}
            months={MOIS_SCOLAIRES}
            onSave={handlePayment}
            onClose={() => setPaymentModal({ open: false, studentId: null })}
            formatPhoneForWhatsApp={formatPhoneForWhatsApp}
          />
        )}
      </main>
    </div>
  )
}

export default App

