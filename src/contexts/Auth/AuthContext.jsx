import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext({});

const AuthProvider = ({ children }) => {
    const navigate = useNavigate();
    const [user, setUser] = useState(sessionStorage?.user ? sessionStorage.user : null);

    const [loginLoading, setLoginLoading] = useState(false);
    const [loginError, setLoginError] = useState(false);

    const [registerLoading, setRegisterLoading] = useState(false);
    const [registerError, setRegisterError] = useState(false);

    async function login(data) {
        setLoginLoading(false);
        setLoginError(false);

        const api = "https://depi-auth-trial.vercel.app/api/auth/login";
        const options = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        };

        try {
            setLoginLoading(true);
            const request = await fetch(api, options);
            const response = await request.json();
            if (response.success === false) { throw new Error(response.message); }
            sessionStorage.user = JSON.stringify(response?.user);
            navigate("/");
        }
        catch (e) {
            setLoginError(true);
            console.log(e);
        }
        finally {
            setLoginLoading(false);
        }
    }

    async function register(data) {
        setRegisterLoading(false);
        setRegisterError(false);

        const api = "https://depi-auth-trial.vercel.app/api/auth/register";
        const options = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        };

        try {
            setRegisterLoading(true);
            const request = await fetch(api, options);
            const response = await request.json();
            if (!response.success) {
                throw new Error(response.message);
            }
            navigate("/login");
        }
        catch (e) {
            setRegisterError(true);
            console.log(e);
        }
        finally {
            setRegisterLoading(false);
        }
    }

    function logOut() {
        if (sessionStorage?.user !== "null" && sessionStorage?.user !== "undefined" && sessionStorage.user) {
            sessionStorage.removeItem("user");
            navigate("/");
        }
    }

    useEffect(() => { setUser(sessionStorage.user !== "undefined" && sessionStorage.user !== "null" && sessionStorage.user ? JSON.parse(sessionStorage.user) : null); }, [sessionStorage.user]);

    return (
        <AuthContext.Provider value={{ user, login, register, loginLoading, loginError, registerLoading, registerError }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;

export const useAuth = () => useContext(AuthContext);
