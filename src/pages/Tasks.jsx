import { useEffect, useState , useCallback} from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import TaskCard from "../components/TaskCard";
import CreateTaskModal from "../components/CreateTaskModal";
import { getTasks } from "../api/taskApi";

export default function Tasks(){

    const [tasks,setTasks] = useState([]);
    const [loading,setLoading] = useState(true);
    const [showModal,setShowModal] = useState(false);

    const fetchTasks = useCallback(async () => {

        try{
            setLoading(true);
    
            const user = JSON.parse(localStorage.getItem("user"));

            const res = await getTasks(user.id);

            setTasks(res.data); //
    
        }catch(err){
            console.log("Failed to fetch tasks");
        }
        finally{
            setLoading(false);
        }
    
    }, []);
    
    useEffect(()=>{
        fetchTasks();
    },[fetchTasks]);
    
    

    return(

        <div className="flex min-h-screen bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#312E81]">

            <Sidebar/>

            <div className="flex-1">

                <Topbar/>

                <div className="p-10">

                    {/* HEADER */}
                    <div className="flex justify-between items-center mb-10">

                        <h1 className="text-3xl text-white font-bold">
                            Tasks
                        </h1>

                        <button
                            onClick={()=>setShowModal(true)}
                            className="
                            px-6 py-3
                            rounded-xl
                            bg-gradient-to-r
                            from-purple-600
                            to-indigo-600
                            hover:scale-105
                            transition
                            shadow-lg
                            ">
                            + Create Task
                        </button>

                    </div>

                    {/* STATES */}

                    {loading ? (

                        <p className="text-gray-400 text-lg">
                            Loading tasks...
                        </p>

                    ) : tasks.length === 0 ? (

                        <p className="text-gray-400 text-lg">
                            No tasks yet. Create one 🚀
                        </p>

                    ) : (

                        <div className="
                            grid 
                            gap-6
                            sm:grid-cols-1
                            md:grid-cols-2
                            xl:grid-cols-3
                        ">

                            {tasks.map(task=>(

                                <TaskCard
                                    key={task.id}
                                    task={task}
                                    refresh={fetchTasks}
                                />

                            ))}

                        </div>

                    )}

                </div>

            </div>

            {/* CREATE MODAL */}
            {showModal && (
                <CreateTaskModal
                    close={()=>setShowModal(false)}
                    refresh={fetchTasks}
                />
            )}

        </div>
    );
}
