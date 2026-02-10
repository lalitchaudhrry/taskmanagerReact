import { deleteTask, updateStatus, assignTask } from "../api/taskApi";
import { getUsers } from "../api/userApi";
import { useEffect, useState } from "react";
import EditTaskModal from "./EditTaskModal";

export default function TaskCard({task, refresh}){

    const [users,setUsers] = useState([]);
    const [showEdit,setShowEdit] = useState(false);

    useEffect(()=>{

        const fetchUsers = async ()=>{
            const res = await getUsers();
            setUsers(res.data);
        };

        fetchUsers();

    },[]);

    const handleDelete = async ()=>{
        if(!window.confirm("Delete this task?")) return;
        await deleteTask(task.id);
        await refresh();
    };

    const handleStatus = async ()=>{

        const next =
            task.status === "TODO"
                ? "IN_PROGRESS"
                : task.status === "IN_PROGRESS"
                ? "DONE"
                : "TODO";

        await updateStatus(task.id, next);
        await refresh();
    };

    const handleAssign = async (userId)=>{

        if(!userId) return;

        await assignTask(task.id, userId);
        await refresh();
    };

    return(

        <>
        <div className="
            bg-white/10 
            border border-white/20 
            p-6 
            rounded-2xl 
            backdrop-blur-xl
            hover:scale-[1.02]
            transition
            shadow-lg
        ">

            {/* HEADER */}
            <div className="flex justify-between items-center">

                <h2 className="text-xl text-white font-bold">
                    {task.title}
                </h2>

                <span className="
                    text-xs
                    px-3 py-1
                    rounded-full
                    bg-indigo-500/30
                    text-indigo-200
                ">
                    {task.status}
                </span>

            </div>

            <p className="text-gray-300 mt-3">
                {task.description}
            </p>

            <p className="text-sm text-indigo-300 mt-3">
                Deadline: {task.deadline?.split("T")[0]}
            </p>

            <p className="text-sm text-gray-400 mt-2">
    Assigned to: {task.assignedUserName || "You"}
</p>


            {/* ACTIONS */}
            <div className="flex gap-3 mt-5">

                <button
                    onClick={handleStatus}
                    className="
                        flex-1
                        bg-indigo-600 
                        hover:bg-indigo-700 
                        p-2 
                        rounded-lg
                        transition
                    "
                >
                    Change Status
                </button>

                <button
                    onClick={()=>setShowEdit(true)}
                    className="
                        flex-1
                        bg-yellow-500
                        hover:bg-yellow-600
                        p-2
                        rounded-lg
                        transition
                    "
                >
                    Edit
                </button>

                <button
                    onClick={handleDelete}
                    className="
                        flex-1
                        bg-red-600 
                        hover:bg-red-700 
                        p-2 
                        rounded-lg
                        transition
                    "
                >
                    Delete
                </button>

            </div>

        </div>

        {/* EDIT MODAL */}
        {showEdit && (
            <EditTaskModal
                task={task}
                close={()=>setShowEdit(false)}
                refresh={refresh}
            />
        )}

        </>
    );
}
