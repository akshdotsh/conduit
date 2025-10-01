import { Link, Outlet } from 'react-router-dom'
import '../styles.css'
import { useAuth } from '../context/AuthContext.jsx'

export default function App() {
  const { user, isAuthenticated, signout } = useAuth()
  return (
    <div>
      <div className="nav">
        <div className="container nav-inner">
          <div className="brand">conduit</div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 12 }}>
            <Link to="/">Home</Link>
            <Link to="/categories">Categories</Link>
            {isAuthenticated ? (
              <>
                <span className="muted">{user?.username}</span>
                <button className="btn" onClick={signout}>Sign out</button>
              </>
            ) : (
              <>
                <Link to="/signup">Sign up</Link>
                <Link to="/signin">Sign in</Link>
              </>
            )}
          </div>
        </div>
      </div>
      <main className="container" style={{ paddingTop: 24 }}>
        <Outlet />
      </main>
    </div>
  )
}


