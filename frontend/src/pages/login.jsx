import { useState } from "react";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
export default function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");


const handleLogin = async(e) => {
  e.preventDefault();
  try {
    const res = await axios.post(
      "http://localhost:5000/api/auth/login",
      {
        email,
        password,
      }
    );
console.log(res.data);

//token saved
localStorage.setItem("token", res.data.token);
    toast.success(res.data.message|| "🎉 Account Created Successfully!");

    // 2 sec baad Login page
    setTimeout(() => {
      navigate("/");
    }, 2000);

    } catch (err) {
      console.log(err);

      toast.error(err.response?.data?.message || "❌ Signup Failed");
    }
  };


  return (
    <div className="relative min-h-screen overflow-hidden">

      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/Naruto.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Background Glow */}
      <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-red-600 opacity-30 blur-[150px] animate-pulse"></div>

      <div className="absolute right-0 bottom-10 h-80 w-80 rounded-full bg-orange-500 opacity-20 blur-[180px] animate-pulse"></div>

      {/* Rain Lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <span
            key={i}
            className="absolute bg-white/10"
            style={{
              left: `${Math.random() * 100}%`,
              width: "1px",
              height: `${40 + Math.random() * 80}px`,
              animation: `rain ${1 + Math.random() * 2}s linear infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Login Card */}
      <div className="relative flex items-center justify-center min-h-screen px-5">

        <div className="w-full max-w-md rounded-3xl border border-red-500/30 bg-white/10 backdrop-blur-xl p-8 shadow-[0_0_50px_rgba(255,0,0,0.25)]">

          {/* Logo */}

          <img
            src="/logo.png"
            alt="Naruto"
            className="mx-auto h-24 w-24 rounded-full border-2 border-red-500 shadow-lg shadow-red-500/40"
          />

          <h1 className="mt-5 text-center text-4xl font-bold text-red-500">
            Welcome Back
          </h1>

          <p className="mt-2 text-center text-gray-300">
            Return to the Hidden Leaf Village
          </p>

          {/* Email */}

          <div className="mt-8 relative">

            <Mail className="absolute left-4 top-4 text-red-400" />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-red-500/30 bg-black/40 py-3 pl-12 pr-4 text-white outline-none transition-all focus:border-red-500 focus:shadow-lg focus:shadow-red-500/30"
            />

          </div>

          {/* Password */}

          <div className="mt-5 relative">

            <Lock className="absolute left-4 top-4 text-red-400" />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-red-500/30 bg-black/40 py-3 pl-12 pr-12 text-white outline-none transition-all focus:border-red-500 focus:shadow-lg focus:shadow-red-500/30"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-3 text-gray-300 hover:text-red-400"
            >
              {showPassword ? <EyeOff /> : <Eye />}
            </button>

          </div>

          {/* Remember */}

          <div className="mt-5 flex items-center justify-between">

            <label className="flex items-center gap-2 text-sm text-gray-300">

              <input
                type="checkbox"
                className="accent-red-500"
              />

              Remember Me

            </label>

            <Link
              to="/forgot-password"
              className="text-sm text-red-400 hover:text-red-300"
            >
              Forgot Password?
            </Link>

          </div>

          {/* Login */}

          <button
          onClick={handleLogin}
            className="mt-8 w-full rounded-xl bg-gradient-to-r from-red-600 to-orange-500 py-3 text-lg font-bold text-white transition duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,0,0,0.6)]"
          >
            🍥 Enter Hidden Leaf 
          </button>

          {/* Divider */}

          <div className="my-8 flex items-center">

            <div className="h-px flex-1 bg-gray-600"></div>

            <span className="px-4 text-gray-400 text-sm">
              OR
            </span>

            <div className="h-px flex-1 bg-gray-600"></div>

          </div>

          {/* Signup */}

          <p className="text-center text-gray-300">

            New Shinobi?

            <Link
              to="/signup"
              className="ml-2 font-semibold text-orange-400 hover:text-orange-300"
            >
              Become a Ninja
            </Link>

          </p>

        </div>

      </div>

      {/* Animation */}
      <style>{`
        @keyframes rain{
          0%{
            transform:translateY(-120vh);
            opacity:0;
          }

          20%{
            opacity:.5;
          }

          100%{
            transform:translateY(120vh);
            opacity:0;
          }
        }
      `}</style>

    </div>
  );
}