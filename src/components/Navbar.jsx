import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const isAdmin = localStorage.getItem("isAdmin") === "true";
  const handleLogout = () => {
    localStorage.removeItem("auth");
    navigate("/");
  };

  return (
    <header className="flex justify-between items-center p-4 bg-white mt-5 mr-3 shadow">
      <h1 className="text-[30px] font-bold">İştirakçı Paneli</h1>
      <div className="flex items-center gap-4">
        {isAdmin && <span className="text-gray-600">👤 Admin</span>}
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white text-[20px] font-semibold hover:bg-red-800 px-5 py-1 rounded-[5px] "
        >
          Çıxış
        </button>
      </div>
    </header>
  );
}
