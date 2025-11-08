import { useState } from 'react'
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react'
import './Calendar.css'

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date())

  const today = new Date()
  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const firstDayOfMonth = new Date(year, month, 1)
  const lastDayOfMonth = new Date(year, month + 1, 0)
  const daysInMonth = lastDayOfMonth.getDate()
  const startingDayOfWeek = firstDayOfMonth.getDay()

  const monthNames = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
  ]

  const dayNames = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam']

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
  }

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
  }

  const goToToday = () => {
    setCurrentDate(new Date())
  }

  const isToday = (day) => {
    return (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    )
  }

  const renderDays = () => {
    const days = []
    
    // Jours vides au début du mois
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>)
    }

    // Jours du mois
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(
        <div
          key={day}
          className={`calendar-day ${isToday(day) ? 'today' : ''}`}
        >
          {day}
        </div>
      )
    }

    return days
  }

  return (
    <div className="calendar-widget">
      <div className="calendar-header">
        <CalendarIcon size={20} />
        <h3>Calendrier</h3>
      </div>
      <div className="calendar-container">
        <div className="calendar-nav">
          <button onClick={goToPreviousMonth} className="nav-btn">
            <ChevronLeft size={18} />
          </button>
          <div className="calendar-month-year">
            <span className="month-name">{monthNames[month]}</span>
            <span className="year">{year}</span>
          </div>
          <button onClick={goToNextMonth} className="nav-btn">
            <ChevronRight size={18} />
          </button>
        </div>
        
        <div className="calendar-days-header">
          {dayNames.map(day => (
            <div key={day} className="day-name">{day}</div>
          ))}
        </div>
        
        <div className="calendar-days">
          {renderDays()}
        </div>
        
        <button onClick={goToToday} className="today-btn">
          Aujourd'hui
        </button>
      </div>
    </div>
  )
}

export default Calendar

