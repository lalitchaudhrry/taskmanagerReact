import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async () => {
        try {
            const res = await api.post("/api/users/login", {
                email,
                password
            });

            console.log(res.data);

            // ✅ STORE LOGIN STATE
            localStorage.setItem("user", JSON.stringify(res.data));

            // ✅ PREVENT BACK BUTTON TO LOGIN
            navigate("/dashboard");

        } catch {
            alert("Invalid credentials");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center 
        bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#312E81]">

            <div className="
                w-[420px]
                p-10
                rounded-3xl
                backdrop-blur-xl
                bg-white/10
                border border-white/20
                shadow-2xl
            ">

                <div className="mb-10 text-center">
                    <h1 className="text-4xl font-bold text-white mb-2">
                        Welcome Back 👋
                    </h1>
                    <p className="text-gray-300">
                        Login to manage your tasks
                    </p>
                </div>

                <div className="space-y-5">
                    <input
                        placeholder="Email"
                        onChange={(e)=>setEmail(e.target.value)}
                        className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white"
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        onChange={(e)=>setPassword(e.target.value)}
                        className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white"
                    />
                </div>

                <button
                    onClick={handleLogin}
                    className="w-full mt-8 p-4 rounded-xl font-semibold text-white
                    bg-gradient-to-r from-purple-600 to-indigo-600 hover:scale-[1.02]"
                >
                    Login
                </button>

                <p className="text-gray-400 text-center mt-6">
                    Don't have an account?{" "}
                    <span
                        onClick={() => navigate("/register")}
                        className="text-purple-400 cursor-pointer hover:underline"
                    >
                        Register
                    </span>
                </p>

            </div>
        </div>
    );
}
