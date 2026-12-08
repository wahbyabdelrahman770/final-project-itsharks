import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/Auth/AuthContext";
import { Spinner } from "@heroui/react";
import { useTheme } from "../../contexts/ThemeProvider";

const Error = ({ isDark }) => (
    <p
        className={`text-center text-sm font-medium ${isDark ? "text-red-400" : "text-red-600"
            }`}
    >
        Email is Already Registered, Please enter another Email
    </p>
);

const Register = () => {
    const { register, registerLoading, registerError } = useAuth();
    const { theme } = useTheme();
    const isDark = theme === "dark";

    const [userData, setUserData] = useState({
        name: "",
        email: "",
        password: "",
        gender: "",
    });
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({
        name: "",
        email: "",
        password: "",
        gender: "",
    });

    const genderOptions = [
        { value: "male", label: "Male" },
        { value: "female", label: "Female" },
    ];

    const validate = () => {
        const newErrors = { name: "", email: "", password: "", gender: "" };
        let isValid = true;

        if (userData.name.includes(" ")) {
            newErrors.name = "name cannot contain spaces.";
            isValid = false;
        } else if (userData.name.length < 3) {
            newErrors.name = "Username must be at least 3 characters long.";
            isValid = false;
        }

        if (userData.password.includes(" ")) {
            newErrors.password = "Password cannot contain spaces.";
            isValid = false;
        } else if (userData.password.length < 8) {
            newErrors.password = "Password must be at least 8 characters long.";
            isValid = false;
        }

        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(userData.email)) {
            newErrors.email = "Please enter a valid Email.";
            isValid = false;
        }

        if (!userData.gender) {
            newErrors.gender = "Please select a gender.";
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;

        register(userData);
    };

    return (
        <div
            className={`min-h-screen flex items-center justify-center px-4 transition-colors ${isDark ? "bg-[#090b10]" : "bg-[#f4f5f7]"
                }`}
        >
            <div
                className={`w-full my-8 max-w-md rounded-lg p-8 border-t-4 border-red-600 border transition-colors ${isDark
                    ? "bg-black border-x-white/10 border-b-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
                    : "bg-white border-x-black/10 border-b-black/10 shadow-[0_14px_35px_rgba(0,0,0,0.08)]"
                    }`}
            >
                <div className="mb-6 text-center">
                    <h1
                        className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"
                            }`}
                    >
                        Create new Account
                    </h1>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {registerError && <Error isDark={isDark} />}

                    <div>
                        <label
                            htmlFor="name"
                            className={`block text-sm font-medium mb-1 ${isDark ? "text-gray-300" : "text-gray-700"
                                }`}
                        >
                            Username
                        </label>
                        <input
                            id="name"
                            type="text"
                            value={userData.name}
                            onChange={(e) => {
                                setUserData({ ...userData, name: e.target.value });
                                if (errors.name) setErrors({ ...errors, name: "" });
                            }}
                            placeholder="Enter your Username"
                            className={`w-full px-3.5 py-2.5 border rounded-md focus:outline-none focus:ring-2 focus:border-transparent transition ${isDark
                                ? "bg-[#111318] text-white placeholder-gray-500"
                                : "bg-gray-50 text-gray-900 placeholder-gray-400"
                                } ${errors.name
                                    ? "border-red-500 focus:ring-red-500"
                                    : isDark
                                        ? "border-white/15 focus:ring-red-600"
                                        : "border-gray-300 focus:ring-red-600"
                                }`}
                        />
                        {errors.name && (
                            <p
                                className={`mt-1.5 text-xs ${isDark ? "text-red-400" : "text-red-600"
                                    }`}
                            >
                                {errors.name}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="email"
                            className={`block text-sm font-medium mb-1 ${isDark ? "text-gray-300" : "text-gray-700"
                                }`}
                        >
                            Email
                        </label>
                        <input
                            id="email"
                            type="text"
                            value={userData.email}
                            onChange={(e) => {
                                setUserData({ ...userData, email: e.target.value });
                                if (errors.email) setErrors({ ...errors, email: "" });
                            }}
                            placeholder="Enter your Email"
                            className={`w-full px-3.5 py-2.5 border rounded-md focus:outline-none focus:ring-2 focus:border-transparent transition ${isDark
                                ? "bg-[#111318] text-white placeholder-gray-500"
                                : "bg-gray-50 text-gray-900 placeholder-gray-400"
                                } ${errors.email
                                    ? "border-red-500 focus:ring-red-500"
                                    : isDark
                                        ? "border-white/15 focus:ring-red-600"
                                        : "border-gray-300 focus:ring-red-600"
                                }`}
                        />
                        {errors.email && (
                            <p
                                className={`mt-1.5 text-xs ${isDark ? "text-red-400" : "text-red-600"
                                    }`}
                            >
                                {errors.email}
                            </p>
                        )}
                    </div>

                    <div>
                        <div className="flex items-center justify-between mb-1">
                            <label
                                htmlFor="password"
                                className={`block text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-700"
                                    }`}
                            >
                                Password
                            </label>
                        </div>
                        <div className="relative">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                value={userData.password}
                                onChange={(e) => {
                                    setUserData({ ...userData, password: e.target.value });
                                    if (errors.password) setErrors({ ...errors, password: "" });
                                }}
                                placeholder="Enter your password"
                                className={`w-full px-3.5 py-2.5 border rounded-md focus:outline-none focus:ring-2 focus:border-transparent transition pr-16 ${isDark
                                    ? "bg-[#111318] text-white placeholder-gray-500"
                                    : "bg-gray-50 text-gray-900 placeholder-gray-400"
                                    } ${errors.password
                                        ? "border-red-500 focus:ring-red-500"
                                        : isDark
                                            ? "border-white/15 focus:ring-red-600"
                                            : "border-gray-300 focus:ring-red-600"
                                    }`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className={`absolute inset-y-0 right-1.5 my-1.5 px-2.5 rounded text-xs font-medium transition cursor-pointer ${isDark
                                    ? "text-gray-400 hover:text-white hover:bg-white/10 active:text-white active:bg-white/10"
                                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-200/80 active:text-gray-900 active:bg-gray-200/80"
                                    }`}
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        </div>
                        {errors.password && (
                            <p
                                className={`mt-1.5 text-xs ${isDark ? "text-red-400" : "text-red-600"
                                    }`}
                            >
                                {errors.password}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            className={`block text-sm font-medium mb-1.5 ${isDark ? "text-gray-300" : "text-gray-700"
                                }`}
                        >
                            Gender
                        </label>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                            {genderOptions.map((option) => {
                                const isSelected = userData.gender === option.value;
                                return (
                                    <button
                                        key={option.value}
                                        type="button"
                                        onClick={() => {
                                            setUserData({ ...userData, gender: option.value });
                                            if (errors.gender) setErrors({ ...errors, gender: "" });
                                        }}
                                        className={`py-2.5 px-2 text-xs sm:text-sm font-medium rounded-md border text-center transition cursor-pointer focus:outline-none ${isSelected
                                            ? "bg-red-600 border-red-600 text-white"
                                            : errors.gender
                                                ? isDark
                                                    ? "bg-[#111318] border-red-500 text-gray-200 hover:bg-white/10 active:bg-white/10"
                                                    : "bg-gray-50 border-red-500 text-gray-900 hover:bg-gray-100 active:bg-gray-100"
                                                : isDark
                                                    ? "bg-[#111318] border-white/15 text-gray-200 hover:border-white/30 hover:bg-white/5 active:border-white/30 active:bg-white/5"
                                                    : "bg-gray-50 border-gray-300 text-gray-800 hover:bg-gray-100 active:bg-gray-100"
                                            }`}
                                    >
                                        {option.label}
                                    </button>
                                );
                            })}
                        </div>
                        {errors.gender && (
                            <p
                                className={`mt-1.5 text-xs ${isDark ? "text-red-400" : "text-red-600"
                                    }`}
                            >
                                {errors.gender}
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={registerLoading}
                        className={`w-full py-2.5 px-4 bg-red-600 flex justify-center items-center enabled:hover:bg-red-700 enabled:active:bg-red-800 text-white font-semibold rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-600 transition cursor-pointer disabled:opacity-80 disabled:cursor-not-allowed ${isDark
                            ? "focus:ring-offset-2 focus:ring-offset-black"
                            : "focus:ring-offset-2 focus:ring-offset-white"
                            }`}
                    >
                        {registerLoading ? <Spinner color="white" /> : <span>Register</span>}
                    </button>
                </form>

                <p
                    className={`mt-6 pt-5 border-t text-center text-sm ${isDark
                        ? "text-gray-400 border-white/10"
                        : "text-gray-600 border-gray-200"
                        }`}
                >
                    Already have an account?
                    <Link
                        to="/login"
                        className="font-medium ml-1.5 text-red-600 hover:text-red-700 hover:underline active:text-red-700 active:underline"
                    >
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Register;