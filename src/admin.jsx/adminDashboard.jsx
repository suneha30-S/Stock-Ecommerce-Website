import { Outlet } from "react-router-dom";
import HeaderOfAdmin from "./adminDasboard/header";
import SlideBar from "./adminDasboard/slideBar";


function AdminDashboard (){
    return (
        <div className="flex min-h-screen">
            <div className="w-64 bg-gray-900 text-white">
            <SlideBar />
            </div>
            <div className="w-[100%]">
            <HeaderOfAdmin />
            <main className="p-6">
            <Outlet />
            </main>
            </div>
        </div>
        
    )
}

export default AdminDashboard;