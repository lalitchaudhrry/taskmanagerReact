import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Topbar() {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);

    const user = JSON.parse(localStorage.getItem("user"));

    const handleLogout = () => {
        localStorage.removeItem("user");
        localStorage.removeItem("isLoggedIn");
        navigate("/login", { replace: true });
    };

    return (
        <div className="flex justify-between items-center px-10 py-4 relative">

            <h1 className="text-white text-xl font-semibold">Dashboard</h1>

            {/* Avatar */}
            <div className="relative">
                <div
                    onClick={() => setOpen(!open)}
                    className="
                        w-10 h-10
                        rounded-full
                        bg-purple-600
                        flex items-center justify-center
                        text-white font-bold
                        cursor-pointer
                        select-none
                    "
                >
                    {user?.name?.charAt(0).toUpperCase()}
                </div>

                {/* Dropdown */}
                {open && (
                    <div className="
                        absolute right-0 mt-2
                        w-40
                        bg-[#1E1B4B]
                        border border-white/10
                        rounded-xl
                        shadow-xl
                        overflow-hidden
                        z-50
                    ">
                        <div className="px-4 py-3 text-sm text-gray-300 border-b border-white/10">
                            {user?.name}
                        </div>

                        <button
                            onClick={handleLogout}
                            className="
                                w-full
                                text-left
                                px-4 py-3
                                text-red-400
                                hover:bg-white/10
                                transition
                            "
                        >
                            Logout
                        </button>
                    </div>
                )}
            </div>

        </div>
    );
}
