import { supabase } from '../supabase'
import { useNavigate } from 'react-router-dom'

export default function Dashboard({ session }) {
  const navigate = useNavigate()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/login')
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.statusBadge}>
          <span style={styles.dot}></span> En línea
        </div>
        <div style={styles.avatar}>👤</div>
        <h2 style={styles.title}>Panel de Usuario</h2>
        <div style={styles.infoBox}>
          <p style={styles.label}>Correo electrónico</p>
          <p style={styles.value}>{session.user.email}</p>
        </div>
        <div style={styles.infoBox}>
          <p style={styles.label}>ID de usuario</p>
          <p style={styles.value} >{session.user.id.substring(0,16)}...</p>
        </div>
        <div style={styles.infoBox}>
          <p style={styles.label}>Último acceso</p>
          <p style={styles.value}>{new Date(session.user.last_sign_in_at).toLocaleString('es-CO')}</p>
        </div>
        <button style={styles.button} onClick={handleLogout}>
          🔓 Cerrar Sesión
        </button>
      </div>
    </div>
  )
}

const styles = {
  container: { display:'flex', justifyContent:'center', alignItems:'center', height:'100vh', background:'#f0f2f5' },
  card: { background:'white', padding:'40px', borderRadius:'16px', boxShadow:'0 4px 20px rgba(0,0,0,0.1)', width:'100%', maxWidth:'380px', textAlign:'center' },
  statusBadge: { display:'inline-flex', alignItems:'center', gap:'6px', background:'#d1fae5', color:'#065f46', padding:'4px 12px', borderRadius:'20px', fontSize:'13px', fontWeight:'bold', marginBottom:'16px' },
  dot: { width:'8px', height:'8px', background:'#10b981', borderRadius:'50%', display:'inline-block' },
  avatar: { fontSize:'64px', marginBottom:'10px' },
  title: { marginBottom:'20px', color:'#333' },
  infoBox: { background:'#f9fafb', borderRadius:'8px', padding:'12px', marginBottom:'10px', textAlign:'left' },
  label: { fontSize:'11px', color:'#999', margin:'0 0 4px 0', textTransform:'uppercase' },
  value: { fontSize:'14px', color:'#333', margin:0, wordBreak:'break-all' },
  button: { width:'100%', padding:'12px', background:'#ef4444', color:'white', border:'none', borderRadius:'8px', fontSize:'16px', cursor:'pointer', marginTop:'16px' }
}