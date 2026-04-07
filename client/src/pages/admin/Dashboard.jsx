// import { useEffect, useState } from "react";
// import Sidebar from "../../components/Sidebar";
// import Navbar from "../../components/Navbar";
// import DashboardCards from "../../components/DashboardCards";
// import API from "../../services/api";
// import "../../assets/css/AdminDashboard.css";

// function AdminDashboard() {
//     const [stats, setStats] = useState(null);

//     useEffect(() => {
//         const fetchStats = async () => {
//             try {
//                 const res = await API.get("/admin/dashboard");
//                 setStats(res.data);
//             } catch (err) {
//                 console.error("Dashboard error:", err);
//             }
//         };

//         fetchStats();
//     }, []);

//     if (!stats) return <p>Loading dashboard...</p>;

//     return (
//         <div className="dashboard-container">
//             <Sidebar />

//             <div className="main">
//                 <Navbar />

//                 <div className="main-content">
//                     <h1 className="page-title">Dashboard</h1>

//                     <DashboardCards stats={stats} />
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default AdminDashboard;

import "../../assets/css/Dashboard.css";

function AdminDashboard() {
    return (
        <div className="admin-wrapper">
            <h1>Dashboard</h1>

            <div className="cards">
                <div className="card blue">Shipped Orders</div>
                <div className="card pink">Pending Orders</div>
                <div className="card purple">New Orders</div>
            </div>
        </div>
    );
}

export default AdminDashboard;