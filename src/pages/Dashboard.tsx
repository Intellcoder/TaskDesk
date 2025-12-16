import { useState } from "react";
import SideBar from "../components/SideBar";
import { BiSearch, BiMenu } from "react-icons/bi";
import { IoIosNotificationsOutline } from "react-icons/io";
import { FaRegMessage } from "react-icons/fa6";
import people from "../assets/peoples.png";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const stats = [
    { title: "Total Properties", value: "124", color: "bg-blue-500" },
    { title: "Taxes Collected", value: "₦1,234,567", color: "bg-green-500" },
    { title: "Pending Receipts", value: "12", color: "bg-yellow-500" },
  ];

  const recentActivities = [
    {
      name: "John Doe",
      action: "Paid Tax",
      amount: "₦120,000",
      date: "2025-12-15",
    },
    {
      name: "Jane Smith",
      action: "Paid Tax",
      amount: "₦75,000",
      date: "2025-12-14",
    },
    {
      name: "Michael Lee",
      action: "Pending Tax",
      amount: "₦50,000",
      date: "2025-12-13",
    },
  ];

  return (
    <div className="flex bg-gray-100 min-h-screen relative">
      {/* Sidebar for Desktop */}
      <SideBar />

      {/* Mobile Sidebar Overlay */}
      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex">
          <SideBar
            mobileOpen={true}
            onClose={() => setMobileSidebarOpen(false)}
          />
          {/* Overlay background */}
          <div
            className="flex-1 bg-black/60 bg-opacity-50"
            onClick={() => setMobileSidebarOpen(false)}
          />
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <nav className="flex justify-between items-center p-4 bg-white shadow-md">
          <div className="flex items-center gap-4">
            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded hover:bg-gray-200 transition"
              onClick={() => setMobileSidebarOpen(true)}
            >
              <BiMenu size={24} />
            </button>

            {/* Search */}
            <div className="hidden md:flex items-center w-[60%] bg-gray-100 p-2 rounded-xl focus-within:ring-2 ring-blue-500">
              <BiSearch className="text-gray-500 mr-2" size={22} />
              <input
                type="text"
                placeholder="Search..."
                className="w-full bg-transparent outline-none text-gray-700"
              />
            </div>
          </div>

          {/* Notifications & Messages */}
          <div className="flex items-center gap-4">
            <IoIosNotificationsOutline
              size={28}
              className="text-gray-600 hover:text-blue-600 cursor-pointer transition"
            />
            <FaRegMessage
              size={28}
              className="text-gray-600 hover:text-green-600 cursor-pointer transition"
            />
            <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
              M
            </div>
          </div>
        </nav>

        {/* Hero Card */}
        <section className="m-6 bg-white rounded-2xl shadow-lg p-6 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex-1">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              Welcome back, Micheal
            </h1>
            <p className="text-gray-600 text-lg mb-4">
              Instantly calculate taxes and generate receipts with ease.
            </p>
            <Link
              to="/calculate"
              className="inline-block bg-gradient-to-r from-blue-600 to-indigo-500 text-white font-semibold px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition"
            >
              Calculate Tax
            </Link>
          </div>
          <div className="flex-1 flex justify-center">
            <img
              src={people}
              alt="Team Illustration"
              className="w-full max-w-md h-auto object-contain"
            />
          </div>
        </section>

        {/* Stats Cards */}
        <section className="m-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className={`p-4 rounded-xl shadow hover:shadow-lg transition ${stat.color} text-white`}
            >
              <h2 className="text-sm">{stat.title}</h2>
              <p className="text-2xl font-bold mt-2">{stat.value}</p>
            </div>
          ))}
        </section>

        {/* Recent Activities */}
        <section className="m-6 bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Recent Activities</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="p-3 text-gray-500">Name</th>
                  <th className="p-3 text-gray-500">Action</th>
                  <th className="p-3 text-gray-500">Amount</th>
                  <th className="p-3 text-gray-500">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentActivities.map((activity, index) => (
                  <tr
                    key={index}
                    className="border-b border-gray-100 hover:bg-gray-50 transition"
                  >
                    <td className="p-3">{activity.name}</td>
                    <td className="p-3">{activity.action}</td>
                    <td className="p-3">{activity.amount}</td>
                    <td className="p-3">{activity.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
