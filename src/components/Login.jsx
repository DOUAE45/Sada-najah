import { useState } from 'react'
import { Lock, User, School } from 'lucide-react'
import './Login.css'

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    // Vérification simple - en production, cela devrait être fait côté serveur
    const savedUsername = localStorage.getItem('ecole_username') || 'fahd hanzaz'
    const savedPassword = localStorage.getItem('ecole_password') || 'sadanajah2024'

    // Si c'est la première connexion, créer les identifiants par défaut
    if (!localStorage.getItem('ecole_username')) {
      localStorage.setItem('ecole_username', 'fahd hanzaz')
      localStorage.setItem('ecole_password', 'sadanajah2024')
    }

    if (username === savedUsername && password === savedPassword) {
      localStorage.setItem('ecole_logged_in', 'true')
      onLogin()
    } else {
      setError('Nom d\'utilisateur ou mot de passe incorrect')
    }
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          <School size={48} className="school-icon" />
          <h1>École SADA NAJAH</h1>
          <p>Connexion Directeur</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="username">
              <User size={18} />
              Nom d'utilisateur
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Entrez votre nom d'utilisateur"
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">
              <Lock size={18} />
              Mot de passe
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Entrez votre mot de passe"
              required
            />
          </div>

          <button type="submit" className="login-btn">
            Se connecter
          </button>

          <div className="login-info">
            <p>Identifiants par défaut :</p>
            <p><strong>Utilisateur:</strong> fahd hanzaz</p>
            <p><strong>Mot de passe:</strong> sadanajah2024</p>
            <small>Vous pouvez modifier ces identifiants dans les paramètres après connexion</small>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login

