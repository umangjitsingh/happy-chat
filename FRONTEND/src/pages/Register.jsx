import React, { useState } from "react";

function Register() {
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: ""
    });

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    function handleRegister(e) {
        e.preventDefault();
        console.log(formData);
    }

    return (
        <div className="min-h-screen bg-linear-to-br from-[#02040a] via-[#050a14] to-[#0a1220] flex items-center justify-center p-4">
            <div className="w-full max-w-md">

                {/* Card */}
                <div className="bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 p-8 space-y-6">

                    {/* Header */}
                    <div className="text-center space-y-2">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-linear-to-r from-[#008000] to-[#27ae60] rounded-2xl mb-4 shadow-sm shadow-green-500/30">
                            <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </div>

                        <h1 className="text-3xl font-bold bg-linear-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
                            Create Account
                        </h1>

                        <p className="text-gray-400 text-sm">Join our community today</p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleRegister} className="space-y-5">

                        {/* Username */}
                        <div className="relative group">
                            <input
                                type="text"
                                name="username"
                                placeholder=" "
                                value={formData.username}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3.5 bg-white/5 border-2 border-white/10 rounded-xl text-gray-200 placeholder-transparent
                                           focus:border-green-600 focus:bg-white/10 focus:outline-none focus:ring-4 focus:ring-lime-400/20
                                           transition-all duration-300 peer"
                            />
                            <label className="absolute left-4 top-3.5 text-gray-400 text-sm transition-all duration-300 pointer-events-none
                                             peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base
                                             peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-red-300 peer-focus:bg-[#050a14] peer-focus:px-2
                                             peer-not-placeholder-shown:-top-2.5 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-red-300 peer-not-placeholder-shown:bg-[#050a14] peer-not-placeholder-shown:px-2">
                                Username
                            </label>
                        </div>

                        {/* Email */}
                        <div className="relative group">
                            <input
                                type="email"
                                name="email"
                                placeholder=" "
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3.5 bg-white/5 border-2 border-white/10 rounded-xl text-gray-200 placeholder-transparent
                                           focus:border-green-600 focus:bg-white/10 focus:outline-none focus:ring-4 focus:ring-lime-400/20
                                           transition-all duration-300 peer"
                            />
                            <label className="absolute left-4 top-3.5 text-gray-400 text-sm transition-all duration-300 pointer-events-none
                                             peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base
                                             peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-red-300 peer-focus:bg-[#050a14] peer-focus:px-2
                                             peer-not-placeholder-shown:-top-2.5 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-red-300 peer-not-placeholder-shown:bg-[#050a14] peer-not-placeholder-shown:px-2">
                                Email Address
                            </label>
                        </div>

                        {/* Password */}
                        <div className="relative group">
                            <input
                                type="password"
                                name="password"
                                placeholder=" "
                                value={formData.password}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3.5 bg-white/5 border-2 border-white/10 rounded-xl text-gray-200 placeholder-transparent
                                           focus:border-green-600 focus:bg-white/10 focus:outline-none focus:ring-4 focus:ring-lime-400/20
                                           transition-all duration-300 peer"
                            />
                            <label className="absolute left-4 top-3.5 text-gray-400 text-sm transition-all duration-300 pointer-events-none
                                             peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base
                                             peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-red-300 peer-focus:bg-[#050a14] peer-focus:px-2
                                             peer-not-placeholder-shown:-top-2.5 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-red-300 peer-not-placeholder-shown:bg-[#050a14] peer-not-placeholder-shown:px-2">
                                Password
                            </label>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="relative w-full py-3.5 bg-linear-to-r from-[#008000] to-green-600 text-black font-semibold rounded-xl
                                       hover:shadow-xl hover:shadow-lime-600/20 transform hover:-translate-y-0.5 active:translate-y-0
                                       transition-all duration-400 overflow-hidden group mt-6"
                        >
                            <span className="relative z-10 flex items-center justify-center gap-2">
                                Get Started
                                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </span>
                            <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-white/10"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-4 bg-[#050a14] text-gray-400">or</span>
                        </div>
                    </div>

                    {/* Login Link */}
                    <div className="text-center">
                        <p className="text-gray-400 text-sm">
                            Already have an account?
                            <a href="/login" className="text-red-300 hover:text-red-200 font-semibold hover:underline ml-1 transition-colors duration-300">
                                Sign in
                            </a>
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <p className="text-center text-gray-500 text-xs mt-6">
                    By signing up, you agree to our Terms & Privacy Policy
                </p>
            </div>
        </div>
    );
}

export default Register;