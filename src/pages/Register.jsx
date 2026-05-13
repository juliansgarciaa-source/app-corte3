import { useState } from 'react'
import { supabase } from '../supabase'
import { useNavigate } from 'react-router-dom'

export default function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleRegister = async () => {
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) setError(error.message)
    else setSuccess('¡Cuenta creada! Revisa tu correo para confirmar.')
    setLoading(false)
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.icon}>✏️</div>
        <h2 style={styles.title}>Crear Cuenta</h2>
        {error && <p style={styles.error}>{error}</p>}
        {success && <p style={styles.success}>{success}</p>}
        <input style={styles.input} type="email" placeholder="Correo electrónico"
          value={email} onChange={e => setEmail(e.target.value)} />
        <input style={styles.input} type="password" placeholder="Contraseña (mín. 6 caracteres)"
          value={password} onChange={e => setPassword(e.target.value)} />
        <button style={styles.button} onClick={handleRegister} disabled={loading}>
          {loading ? 'Registrando...' : 'Registrarse'}
        </button>
        <p style={styles.link}>¿Ya tienes cuenta? <span style={styles.linkText} onClick={() => navigate('/login')}>Inicia sesión</span></p>
      </div>
    </div>
  )
}

const styles = {
  container: { display:'flex', justifyContent:'center', alignItems:'center', height:'100vh', background:'#f0f2f5' },
  card: { background:'white', padding:'40px', borderRadius:'16px', boxShadow:'0 4px 20px rgba(0,0,0,0.1)', width:'100%', maxWidth:'380px', textAlign:'center' },
  icon: { fontSize:'48px', marginBottom:'10px' },
  title: { marginBottom:'20px', color:'#333' },
  input: { width:'100%', padding:'12px', marginBottom:'12px', borderRadius:'8px', border:'1px solid #ddd', fontSize:'14px', boxSizing:'border-box' },
  button: { width:'100%', padding:'12px', background:'#10b981', color:'white', border:'none', borderRadius:'8px', fontSize:'16px', cursor:'pointer', marginTop:'4px' },
  error: { color:'red', fontSize:'13px', marginBottom:'10px' },
  success: { color:'green', fontSize:'13px', marginBottom:'10px' },
  link: { marginTop:'16px', fontSize:'13px', color:'#666' },
  linkText: { color:'#10b981', cursor:'pointer', fontWeight:'bold' }
}