import { useState } from "react";
import { Eye, EyeOff, User, Mail, Lock } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";

export default function Signup() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!name || !email || !password || !confirmPassword) {
      return alert("Please fill all fields");
    }

    if (password !== confirmPassword) {
      return alert("Passwords do not match");
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/signup",
        {
          name,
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
      {/* Background */}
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
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Orange Glow */}
      <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-orange-500 opacity-30 blur-[150px] animate-pulse"></div>

      <div className="absolute right-0 bottom-10 h-80 w-80 rounded-full bg-blue-500 opacity-20 blur-[180px] animate-pulse"></div>

      {/* Floating Leaves */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <span
            key={i}
            className="absolute text-green-400 opacity-30 animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              fontSize: `${14 + Math.random() * 12}px`,
            }}
          >
            🍃
          </span>
        ))}
      </div>

      {/* Card */}
      <div className="relative flex min-h-screen items-center justify-center px-5">
        <div className="w-full max-w-md rounded-3xl border border-orange-400/30 bg-white/10 backdrop-blur-xl p-8 shadow-[0_0_40px_rgba(255,140,0,.3)]">
          <img
            src="/logo.png"
            alt="logo"
            className="mx-auto h-24 w-24 rounded-full border-2 border-orange-400"
          />

          <h1 className="mt-5 text-center text-4xl font-bold text-orange-400">
            Become a Shinobi
          </h1>

          <p className="mt-2 text-center text-gray-300">
            Join the Hidden Leaf Village
          </p>

          <form onSubmit={handleSignup}>
            {/* Name */}
            <div className="relative mt-7">
              <User className="absolute left-4 top-4 text-orange-400" />

              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl bg-black/40 border border-orange-400/30 py-3 pl-12 pr-4 text-white outline-none focus:border-orange-400"
              />
            </div>

            {/* Email */}
            <div className="relative mt-5">
              <Mail className="absolute left-4 top-4 text-orange-400" />

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl bg-black/40 border border-orange-400/30 py-3 pl-12 pr-4 text-white outline-none focus:border-orange-400"
              />
            </div>

            {/* Password */}
            <div className="relative mt-5">
              <Lock className="absolute left-4 top-4 text-orange-400" />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl bg-black/40 border border-orange-400/30 py-3 pl-12 pr-12 text-white outline-none focus:border-orange-400"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-3 text-white"
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>

            {/* Confirm Password */}
            <div className="relative mt-5">
              <Lock className="absolute left-4 top-4 text-orange-400" />

              <input
                type={showConfirm ? "text" : "password"}
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-xl bg-black/40 border border-orange-400/30 py-3 pl-12 pr-12 text-white outline-none focus:border-orange-400"
              />

              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-4 top-3 text-white"
              >
                {showConfirm ? <EyeOff /> : <Eye />}
              </button>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="mt-8 w-full rounded-xl bg-gradient-to-r from-orange-500 to-yellow-400 py-3 font-bold text-white transition hover:scale-105 hover:shadow-[0_0_30px_rgba(255,165,0,.6)]"
            >
              🍃 Create Account
            </button>
          </form>

          <p className="mt-6 text-center text-gray-300">
            Already a Shinobi?

            <Link
              to="/login"
              className="ml-2 font-semibold text-orange-400 hover:text-orange-300"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}