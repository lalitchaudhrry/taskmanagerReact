import { LayoutDashboard, CheckSquare, Users, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Sidebar() {

    const navigate = useNavigate();

    const handleLogout = () => {
        // ✅ CLEAR LOGIN STATE
        localStorage.removeItem("user");

        // ✅ KILL HISTORY (BACK BUTTON FIX)
        navigate("/login", { replace: true });
    };

    return (
        <div className="
        w-64 
        h-screen 
        bg-white/10 
        backdrop-blur-xl
        border-r border-white/20
        p-6
        flex flex-col
        ">

            <h1 className="text-2xl font-bold text-white mb-10">
                ⚡ TaskFlow
            </h1>

            <nav className="space-y-4 flex-1">

                <SidebarItem
                    icon={<LayoutDashboard />}
                    text="Dashboard"
                    onClick={() => navigate("/dashboard")}
                />

                <SidebarItem
                    icon={<CheckSquare />}
                    text="Tasks"
                    onClick={() => navigate("/tasks")}
                />

                <SidebarItem
                    icon={<Users />}
                    text="Users"
                    onClick={() => navigate("/users")}
                />

            </nav>

            {/* ✅ LOGOUT */}
            <SidebarItem
                icon={<LogOut />}
                text="Logout"
                onClick={handleLogout}
            />

        </div>
    );
}

function SidebarItem({ icon, text, onClick }) {
    return (
        <div
            onClick={onClick}
            className="
            flex items-center gap-3
            p-3 rounded-xl
            cursor-pointer
            transition
            text-gray-300
            hover:bg-white/10
            hover:text-white
        ">
            {icon}
            {text}
        </div>
    );
}
