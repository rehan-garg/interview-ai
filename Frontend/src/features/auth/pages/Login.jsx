import '../auth.form.scss'
import { useNavigate, Link } from "react-router"
import { useAuth } from '../hooks/useAuth'
import { useState } from 'react'

export default function Login() {

    const {loading, handleLogin} = useAuth()

    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")

        try {
            await handleLogin({email, password})
            navigate('/')
        } catch (error) {
            setError(error.response?.data?.message || "Login Failed. Please check your credentials.")
        }
    }

    if(loading) {
        return (
            <main>
                <h1>Loading...</h1>
            </main>
        )
    }


    return (
        <main>
            <div className="form-container">
                <h1>Login</h1>

                {error && <p className="error-message">{error}</p>}
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input
                        onChange={(e) => setEmail(e.target.value)}
                        type="email" id="email" name="email" placeholder="Enter email adddress" />
                    </div>
                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input
                        onChange={(e) => setPassword(e.target.value)}
                        type="password" id="password" name="password" placeholder="Enter password" />
                    </div>

                    <button className="button primary-button">Login</button>
                </form>

                <p>Don't have an account? <Link to={'/register'}>Register</Link> </p>
            </div>
        </main>
    )
}