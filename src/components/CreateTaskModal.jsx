import { useState } from "react";
import { createTask } from "../api/taskApi";

export default function CreateTaskModal({ close, refresh }) {

    const [task, setTask] = useState({
        title: "",
        description: "",
        deadline: ""
    });

    const handleChange = (e) => {
        setTask({
            ...task,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async () => {

        try {
    
            const user = JSON.parse(localStorage.getItem("user"));
    
            const payload = {
                ...task,
                deadline: new Date(task.deadline)
                    .toISOString()
                    .split("T")[0],
    
                userId: user.id     // ⭐⭐⭐ THIS FIXES EVERYTHING
            };
    
            await createTask(payload);
    
            await refresh();
            close();
    
        } catch (err) {
    
            console.log("REAL ERROR:", err.response?.data || err.message);
            alert("Failed to create task");
        }
    };
    
    

    return (

        <div className="
        fixed inset-0
        flex items-center justify-center
        bg-black/60 backdrop-blur-sm
        z-50
        ">

            <div className="
            w-[500px]
            bg-[#1E1B4B]
            p-8
            rounded-2xl
            shadow-2xl
            border border-white/10
            ">

                <h2 className="text-2xl font-bold text-white mb-6">
                    Create Task 🚀
                </h2>

                <input
                    name="title"
                    placeholder="Task Title"
                    onChange={handleChange}
                    className="w-full p-3 mb-4 rounded-lg bg-white/10 text-white"
                />

                <textarea
                    name="description"
                    placeholder="Description"
                    onChange={handleChange}
                    className="w-full p-3 mb-4 rounded-lg bg-white/10 text-white"
                />

                <input
                    type="date"
                    name="deadline"
                    onChange={handleChange}
                    className="w-full p-3 mb-6 rounded-lg bg-white/10 text-white"
                />

                <div className="flex gap-4">

                    <button
                        onClick={close}
                        className="flex-1 p-3 rounded-lg bg-gray-600 hover:bg-gray-700"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handleSubmit}
                        className="
                        flex-1
                        p-3
                        rounded-lg
                        bg-gradient-to-r
                        from-purple-600
                        to-indigo-600
                        hover:scale-105
                        transition
                        "
                    >
                        Create
                    </button>

                </div>
            </div>
        </div>
    );
}
