import { useState } from "react";
import { updateTask } from "../api/taskApi";

export default function EditTaskModal({ task, close, refresh }) {

  const [data, setData] = useState({
    title: task.title,
    description: task.description,
    deadline: task.deadline
        ? new Date(task.deadline).toISOString().split("T")[0]
        : ""
});


    const handleChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value
        });
    };

    const handleUpdate = async () => {

        try {
    
            const res = await updateTask(task.id, data);
    
            console.log("UPDATE SUCCESS:", res.data);
            alert("Update Successful!");
            await refresh();
            close();
    
        } catch (err) {
    
            console.log("REAL ERROR ->", err.response?.data || err.message);
    
            
        }
    };
    

    return (

        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

            <div className="w-[520px] bg-[#1E1B4B] p-8 rounded-2xl border border-white/10 shadow-2xl">

                <h2 className="text-2xl text-white mb-6 font-bold">
                    Edit Task
                </h2>

                <input
                    name="title"
                    value={data.title}
                    onChange={handleChange}
                    className="w-full p-3 mb-4 bg-white/10 rounded text-white"
                />

                <textarea
                    name="description"
                    value={data.description}
                    onChange={handleChange}
                    className="w-full p-3 mb-4 bg-white/10 rounded text-white"
                />

                <input
                    type="date"
                    name="deadline"
                    value={data.deadline || ""}
                    onChange={handleChange}
                    className="w-full p-3 mb-6 bg-white/10 rounded text-white"
                />

                <div className="flex gap-4">

                    <button
                        onClick={close}
                        className="flex-1 p-3 bg-gray-600 rounded-lg">
                        Cancel
                    </button>

                    <button
                        onClick={handleUpdate}
                        className="flex-1 p-3 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600">
                        Update
                    </button>

                </div>

            </div>

        </div>
    );
}
