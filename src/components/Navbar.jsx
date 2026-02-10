import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <div className="flex justify-between items-center px-8 py-4 bg-[var(--color-light)] shadow-lg">

            <h1 className="text-2xl font-bold text-[var(--color-primary)]">
                TaskManager
            </h1>

            <div className="flex gap-6">
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/login">Logout</Link>
            </div>

        </div>
    );
}
