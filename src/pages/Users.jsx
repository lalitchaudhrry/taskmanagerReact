import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { getUsers } from "../api/userApi";

export default function Users(){

    const [users,setUsers] = useState([]);

    useEffect(()=>{

        const fetchUsers = async ()=>{
            const res = await getUsers();
            setUsers(res.data);
        };

        fetchUsers();

    },[]);

    return(

        <div className="flex min-h-screen bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#312E81]">

            <Sidebar/>

            <div className="flex-1">

                <Topbar/>

                <div className="p-10">

                    <h1 className="text-3xl text-white font-bold mb-8">
                        Users
                    </h1>

                    <div className="grid grid-cols-3 gap-6">

                        {users.map(user=>(

                            <div
                                key={user.id}
                                className="
                                bg-white/10
                                backdrop-blur-lg
                                border border-white/20
                                rounded-2xl
                                p-6
                                text-white
                                "
                            >

                                <h2 className="text-xl font-semibold">
                                    {user.name}
                                </h2>

                                <p className="text-gray-300">
                                    {user.email}
                                </p>

                                <span className="
                                    text-xs
                                    bg-purple-600
                                    px-3 py-1
                                    rounded-full
                                ">
                                    {user.role}
                                </span>

                            </div>

                        ))}

                    </div>

                </div>

            </div>

        </div>
    );
}
