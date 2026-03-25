import { useState } from 'react'

export default function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState('')

  const validate = () => {
    const newErrors = {}
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const strongPassword = /^(?=.*[A-Z])(?=.*[0-9]).{6,}$/

    if (!emailPattern.test(email)) newErrors.email = 'Invalid email'
    if (!strongPassword.test(password)) newErrors.password = 'Weak password'

    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length === 0) {
      setSuccess('Signup successful')
      setEmail('')
      setPassword('')
    } else {
      setSuccess('')
    }
  }

  return (
    <div className="container">
      <form onSubmit={handleSubmit}>
        <h2>Signup</h2>

        <input
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {errors.password && <p className="error">{errors.password}</p>}

        <button type="submit">Register</button>

        {success && <p className="success">{success}</p>}
      </form>
    </div>
  )
}