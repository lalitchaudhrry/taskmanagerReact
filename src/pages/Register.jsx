import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Register() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        role: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleRegister = async () => {
        try {

            await api.post("/api/users/register", form);

            alert("Registered Successfully!");

            navigate("/"); // back to login

        } catch {
            alert("Registration failed");
        }
    };

    return (
        <div className="
            min-h-screen
            flex
            items-center
            justify-center
            bg-gradient-to-br
            from-[#0f0f1a]
            via-[#151530]
            to-[#1a1a40]
        ">

            {/* Glow */}
            <div className="
                absolute
                w-[500px]
                h-[500px]
                bg-purple-600
                opacity-20
                blur-3xl
                rounded-full
                -z-10
            "/>

            <div className="
                w-[420px]
                p-10
                rounded-3xl
                backdrop-blur-xl
                bg-white/5
                border border-white/10
                shadow-2xl
            ">

                {/* Title */}
                <h1 className="
                    text-4xl
                    font-bold
                    text-white
                    mb-2
                    text-center
                ">
                    Create Account
                </h1>

                <p className="text-gray-400 text-center mb-8">
                    Join TaskFlow and manage work smarter 🚀
                </p>

                {/* Inputs */}
                <div className="space-y-5">

                    <Input
                        placeholder="Full Name"
                        name="name"
                        onChange={handleChange}
                    />

                    <Input
                        placeholder="Email"
                        name="email"
                        onChange={handleChange}
                    />

                    <Input
                        placeholder="Password"
                        type="password"
                        name="password"
                        onChange={handleChange}
                    />

                    <Input
                        placeholder="Role (ADMIN / USER)"
                        name="role"
                        onChange={handleChange}
                    />

                </div>

                {/* Button */}
                <button
                    onClick={handleRegister}
                    className="
                        mt-8
                        w-full
                        py-4
                        rounded-xl
                        font-semibold
                        text-lg
                        text-white
                        bg-gradient-to-r
                        from-purple-600
                        to-indigo-600
                        hover:scale-105
                        transition
                        shadow-lg
                    "
                >
                    Register
                </button>

                {/* Login redirect */}
                <p className="text-gray-400 text-center mt-6">
                    Already have an account?{" "}
                    <span
                        onClick={() => navigate("/")}
                        className="text-purple-400 cursor-pointer hover:underline"
                    >
                        Login
                    </span>
                </p>

            </div>
        </div>
    );
}


/* 🔥 Reusable Input */
function Input({ placeholder, type="text", name, onChange }) {

    return (
        <input
            type={type}
            name={name}
            placeholder={placeholder}
            onChange={onChange}
            className="
                w-full
                p-4
                rounded-xl
                bg-white/10
                border border-white/20
                text-white
                placeholder-gray-400
                focus:outline-none
                focus:ring-2
                focus:ring-purple-500
                transition
            "
        />
    );
}
