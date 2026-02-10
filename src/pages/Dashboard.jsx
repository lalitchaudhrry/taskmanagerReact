import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import TaskCard from "../components/TaskCard";
import CreateTaskModal from "../components/CreateTaskModal";
import { getTasks } from "../api/taskApi";

export default function Dashboard() {

    const [tasks, setTasks] = useState([]);
    const [showModal, setShowModal] = useState(false);

    const fetchTasks = async () => {
        try {
    
            const user = JSON.parse(localStorage.getItem("user"));
    
            const res = await getTasks(user.id);
    
            setTasks(res.data);
    
        } catch {
            console.log("Failed to fetch tasks");
        }
    };
    
    useEffect(() => {
        fetchTasks();
    }, []);

    const total = tasks.length;
    const inProgress = tasks.filter(t => t.status === "IN_PROGRESS").length;
    const done = tasks.filter(t => t.status === "DONE").length;

    return (

        <div className="flex min-h-screen bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#312E81]">

            <Sidebar />

            <div className="flex-1">

                <Topbar />

                <div className="p-10">

                    {/* Header */}
                    <div className="flex justify-between items-center mb-10">

                        <h1 className="text-3xl font-bold text-white">
                            Tasks
                        </h1>

                        <button
                            onClick={() => setShowModal(true)}
                            className="
                            px-6 py-3
                            rounded-xl
                            bg-gradient-to-r
                            from-purple-600
                            to-indigo-600
                            hover:scale-105
                            transition
                            shadow-lg
                            "
                        >
                            + Create Task
                        </button>

                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-6 mb-10">
                        <StatCard title="Total Tasks" value={total} />
                        <StatCard title="In Progress" value={inProgress} />
                        <StatCard title="Completed" value={done} />
                    </div>

                    {/* Tasks */}
                    <div className=" grid 
    gap-6
    sm:grid-cols-1
    md:grid-cols-2
    xl:grid-cols-3">

                        {tasks.length === 0 ? (
                            <p className="text-gray-400 text-lg">
                                No tasks yet. Create one 🚀
                            </p>
                        ) : (
                            tasks.map(task => (
                                <TaskCard 
                                    key={task.id} 
                                    task={task}
                                    refresh={fetchTasks}
                                />
                            ))
                            
                        )}

                    </div>

                </div>

            </div>

            {showModal && (
                <CreateTaskModal
                    close={() => setShowModal(false)}
                    refresh={fetchTasks}
                />
            )}

        </div>
    );
}


/* STAT CARD */

function StatCard({ title, value }) {
    return (
        <div className="
        p-6
        rounded-2xl
        bg-gradient-to-r
        from-purple-600
        to-indigo-600
        shadow-xl
        ">
            <p className="text-gray-200 text-sm">{title}</p>
            <h2 className="text-3xl font-bold text-white">{value}</h2>
        </div>
    );
}
