import "../assets/css/Dashboard.css";
import { FaTruck, FaClock, FaShoppingCart } from "react-icons/fa";

function DashboardCards({ stats }) {
    const cardData = [
        { title: "Shipped Orders", value: stats.shipped, color: "blue", icon: <FaTruck /> },
        { title: "Pending Orders", value: stats.pending, color: "pink", icon: <FaClock /> },
        { title: "New Orders", value: stats.newOrders, color: "purple", icon: <FaShoppingCart /> },
    ];

    return (
        <div className="cards">
            {cardData.map((card, index) => (
                <div key={index} className={`card ${card.color}`}>
                    <div className="card-icon">{card.icon}</div>
                    <p>{card.title}</p>
                    <h2>{card.value}</h2>
                </div>
            ))}
        </div>
    );
}

export default DashboardCards;