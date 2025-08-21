import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const [user, setUser] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [isSignup, setIsSignup] = useState(false);
  const navigate = useNavigate();

  const adminCredentials = {
    email: "admin@vtp.com",
    password: "admin123",
  };

  useEffect(() => {
    const auth = localStorage.getItem("auth");
    if (auth === "true") {
      navigate("/dashboard");
    }
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSignup) {
      if (!user.email || !user.password || !user.confirmPassword) {
        alert("Bütün xanaları doldurun!");
        return;
      }
      if (user.password !== user.confirmPassword) {
        alert("Şifrələr uyğun gəlmir!");
        return;
      }

      localStorage.setItem("registeredUser", JSON.stringify(user));
      localStorage.setItem("auth", "true");
      localStorage.setItem("isAdmin", "false");
      navigate("/dashboard");
    } else {
      if (
        user.email === adminCredentials.email &&
        user.password === adminCredentials.password
      ) {
        localStorage.setItem("auth", "true");
        localStorage.setItem("isAdmin", "true");
        navigate("/dashboard");
      } else {
        const registeredUser = JSON.parse(localStorage.getItem("registeredUser"));
        if (
          registeredUser &&
          registeredUser.email === user.email &&
          registeredUser.password === user.password
        ) {
          localStorage.setItem("auth", "true");
          localStorage.setItem("isAdmin", "false");
          navigate("/dashboard");
        } else {
          alert("Email və ya şifrə yalnışdır!");
        }
      }
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg p-8 rounded-xl w-96 space-y-4"
      >
        <div className="flex justify-center">
          <img
            className="w-[60px]"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8zeGh1YMZOiAilz2Zjqz7uYBOC67bYp6aWA&s"
            alt="logo"
          />
        </div>
        <h2 className="text-2xl font-bold text-center">
          "VTP-11" idarəetmə paneli
        </h2>

        <input
          type="email"
          placeholder="Email"
          value={user.email}
          className="w-full border-2 p-2 rounded focus:outline-blue-800 cursor-pointer"
          onChange={(e) => setUser({ ...user, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Şifrə"
          value={user.password}
          className="w-full border-2 p-2 rounded focus:outline-blue-800 cursor-pointer"
          onChange={(e) => setUser({ ...user, password: e.target.value })}
        />

        {isSignup && (
          <input
            type="password"
            placeholder="Şifrəni təkrar daxil edin"
            value={user.confirmPassword}
            className="w-full border-2 p-2 rounded focus:outline-blue-800 cursor-pointer"
            onChange={(e) =>
              setUser({ ...user, confirmPassword: e.target.value })
            }
          />
        )}

        <button className="w-full bg-blue-700 text-white py-2 rounded text-[18px] font-semibold hover:bg-blue-900">
          {isSignup ? "Qeydiyyatdan keç" : "Daxil ol"}
        </button>

        <p className="text-center text-sm">
          {isSignup ? "Artıq hesabın var?" : "Hesabın yoxdur?"}{" "}
          <span
            className="text-blue-700 cursor-pointer font-semibold"
            onClick={() => setIsSignup(!isSignup)}
          >
            {isSignup ? "Daxil ol" : "Qeydiyyatdan keç"}
          </span>
        </p>
      </form>
    </div>
  );
}
