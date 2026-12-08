import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/Auth/AuthContext";
import { Spinner } from "@heroui/react";

const Error = ({ className }) => <p className={`${className} text-red-500`}>Invalid Email or Password, Please check your credentials and try again</p>;

const PleaseLogOutFirst = ({ className }) => <p className={`${className}`}>Please Log Out First</p>;

const Login = () => {
    const { user, login, loginLoading, loginError } = useAuth();

    const [alreadyLogged, setAlreadyLogged] = useState(false);

    const [userData, setUserData] = useState({
        email: "",
        password: ""
    });
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({ email: '', password: '' });

    const validate = () => {
        const newErrors = { email: '', password: '' };
        let isValid = true;

        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(userData.email)) {
            newErrors.email = "Please enter a valid Email.";
        }

        if (userData.password.includes(' ')) {
            newErrors.password = 'Password cannot contain spaces.';
            isValid = false;
        } else if (userData.password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters long.';
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (user) { setAlreadyLogged(true); return; }
        if (!validate()) return;

        login(userData);
        setAlreadyLogged(false);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#090b10] px-4">
            <div className="w-full my-8 max-w-md bg-black rounded-lg shadow-md p-8 border-t-4 border-red-600">
                <div className="mb-6 text-center">
                    <h1 className="text-2xl font-bold text-white">Sign In</h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Enter your credentials to access your account
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {loginError && <Error className="text-center my-2" />}
                    <div>
                        <label
                            htmlFor="username"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Email
                        </label>
                        <input
                            id="username"
                            type="text"
                            value={userData.email}
                            onChange={(e) => {
                                setUserData({ ...userData, email: e.target.value });
                                if (errors.email) setErrors({ ...errors, email: '' });
                            }}
                            placeholder="Enter your Email"
                            className={`w-full px-3.5 py-2.5 border rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent transition ${errors.email
                                ? 'border-red-500 focus:ring-red-500'
                                : 'border-gray-300 focus:ring-red-600'
                                }`}
                        />
                        {errors.email && (
                            <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
                        )}
                    </div>

                    <div>
                        <div className="flex items-center justify-between mb-1">
                            <label
                                htmlFor="password"
                                className="block text-sm font-medium text-gray-700"
                            >
                                Password
                            </label>
                        </div>
                        <div className="relative">
                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                value={userData.password}
                                onChange={(e) => {
                                    setUserData({ ...userData, password: e.target.value });
                                    if (errors.password) setErrors({ ...errors, password: '' });
                                }}
                                placeholder="Enter your password"
                                className={`w-full px-3.5 py-2.5 border rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent transition pr-16 ${errors.password
                                    ? 'border-red-500 focus:ring-red-500'
                                    : 'border-gray-300 focus:ring-red-600'
                                    }`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute inset-y-0 right-0 px-3 text-xs font-medium text-gray-500 hover:text-gray-700 active:text-gray-700"
                            >
                                {showPassword ? 'Hide' : 'Show'}
                            </button>
                        </div>
                        {errors.password && (
                            <p className="mt-1.5 text-xs text-red-600">{errors.password}</p>
                        )}
                    </div>

                    {alreadyLogged && <PleaseLogOutFirst className="text-blue-600" />}

                    <button
                        type="submit"
                        disabled={loginLoading}
                        className="w-full py-2.5 px-4 bg-red-600 flex justify-center items-center enabled:hover:bg-red-700 enabled:active:bg-red-800 text-white font-semibold rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2 transition cursor-pointer disabled:opacity-80 disabled:cursor-not-allowed"
                    >
                        {loginLoading ? <Spinner color="white" /> : <span>Sign In</span>}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-600">
                    Don't have an account?
                    <Link
                        to="/register"
                        className="ml-1.5 font-medium text-red-600 hover:text-red-700 hover:underline active:text-red-700 active:underline"
                    >
                        Create one
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;