import { useContext, useEffect } from "react";
import { AuthContext } from "../auth.context.jsx";
import { register, login, logout, getMe } from "../services/auth.api.js";


export const useAuth = () => {
    const context = useContext(AuthContext)
    const {user, setUser, loading, setLoading} = context


    const handleLogin = async ({email, password}) => {
        setLoading(true)

        try {
            const data = await login({email, password})
            setUser(data.user)
        } catch (error) {
            console.log("Error in handleLogin", error)
            throw error
        } finally {
            setLoading(false)
        }

    }

    const handleRegister = async ({username, email, password}) => {
        setLoading(true)

        try {
            const data = await register({username, email, password})
            setUser(data.user)
        } catch (error) {
            console.log("Error in handleRegister", error)
            throw error
        } finally {
            setLoading(false)
        }

    }

    const handleLogout = async () => {
        setLoading(true)

        try {
            await logout()
            setUser(null)
        } catch (error) {
            console.log("Error in handleLogout", error)
            throw error
        } finally {
            setLoading(false)
        }

    }

    useEffect(() => {
        const getAndSetUser = async () => {
            try {
                const data = await getMe()
                setUser(data.user)
            } catch (error) {
                setUser(null);
                console.log("Could not fetch authenticated user", error);
            } finally {
                setLoading(false)
            }
        }

        getAndSetUser()
    }, [])

    return { user, loading, handleRegister, handleLogin, handleLogout }
}