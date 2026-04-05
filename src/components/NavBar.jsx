// // // import { FaChartPie, FaExchangeAlt, FaLightbulb } from "react-icons/fa";
// // // import { useStore } from "../store/useStore";
// // // import { FaMoon, FaSun } from "react-icons/fa";
// // // import { useTheme } from "../hooks/useTheme";
// // // import { useNavigate } from "react-router-dom";
// // // const Navbar = () => {
// // //   const { role, setRole } = useStore();
// // //   const { darkMode, setDarkMode } = useTheme();
// // //   const navigate = useNavigate();
// // //   return (
// // //     <div className="flex justify-between items-center px-8 py-4 bg-primary border-b border-white/10">

// // //       {/* Logo */}
// // //       <h1 className="text-2xl font-bold text-light">
// // //         Finance Dashboard
// // //       </h1>

// // //       {/* Navigation Pills */}
// // //       <div  className="flex items-center gap-4">

// // //         <div className="flex gap-3 bg-secondary/50 p-1 rounded-xl">

// // //           <button onClick={() => navigate("/")}    className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm md:text-base text-light bg-secondary shadow border border-white/20"
// // //  >
// // //             <FaChartPie />
// // //             Dashboard
// // //           </button>

// // //           <button onClick={() => navigate("/transactions")}   className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm md:text-base text-light bg-secondary shadow border border-white/20"
// // // >
// // //             <FaExchangeAlt />
// // //             Transactions
// // //           </button>

// // //           <button onClick={() => navigate("/insights")}   className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm md:text-base text-light bg-secondary shadow border border-white/20
// // // ">
// // //             <FaLightbulb />
// // //             Insights
// // //           </button>

// // //         </div>

// // //         {/* Role Switch */}
// // //         <select
// // //           value={role}
// // //           onChange={(e) => setRole(e.target.value)}
// // //            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm md:text-base text-light bg-secondary shadow border border-white/20"

// // //         >
// // //           <option value="viewer">Viewer</option>
// // //           <option value="admin">Admin</option>
// // //         </select>
// // //         <button
// // //   onClick={() => setDarkMode(!darkMode)}
// // //   className="p-2 rounded-lg bg-secondary border border-white/10 hover:scale-105 transition"
// // // >
// // //   {darkMode ? <FaSun /> : <FaMoon />}
// // // </button>

// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Navbar;

// // import { FaChartPie, FaExchangeAlt, FaLightbulb, FaMoon, FaSun } from "react-icons/fa";
// // import { useStore } from "../store/useStore";
// // import { useTheme } from "../hooks/useTheme";
// // import { useNavigate } from "react-router-dom";

// // const Navbar = () => {
// //   const { role, setRole } = useStore();
// //   const { darkMode, setDarkMode } = useTheme();
// //   const navigate = useNavigate();

// //   const btn =
// //     "flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm md:text-base border transition-all duration-300";

// //   return (
// //     <div className="flex justify-between items-center px-8 py-4 bg-primary border-b border-white/10">

// //       {/* Logo */}
// //       <h1 className="text-2xl font-bold text-light">
// //         Finance Dashboard
// //       </h1>

// //       {/* Right Section */}
// //       <div className="flex items-center gap-4">

// //         {/* Navigation */}
// //         <div className="flex gap-3 bg-secondary/50 p-1 rounded-xl">

// //           <button
// //             onClick={() => navigate("/")}
// //             className={`${btn} border-white/20 text-white hover:border-white/50 hover:bg-white/5`}
// //           >
// //             <FaChartPie />
// //             Dashboard
// //           </button>

// //           <button
// //             onClick={() => navigate("/transactions")}
// //             className={`${btn} border-white/20 text-white hover:border-white/50 hover:bg-white/5`}
// //           >
// //             <FaExchangeAlt />
// //             Transactions
// //           </button>

// //           <button
// //             onClick={() => navigate("/insights")}
// //             className={`${btn} border-white/20 text-white hover:border-white/50 hover:bg-white/5`}
// //           >
// //             <FaLightbulb />
// //             Insights
// //           </button>
// //         </div>

// //         {/* Role Toggle */}
// //         <div className="flex bg-secondary/50 p-1 rounded-xl w-[200px]">
// //           <button
// //             onClick={() => setRole("viewer")}
// //             className={`${btn} flex-1 ${
// //               role === "viewer"
// //                 ? "bg-white/10 border-white/50 text-white"
// //                 : "border-white/20 text-white/70 hover:text-white hover:border-white/40"
// //             }`}
// //           >
// //             Viewer
// //           </button>

// //           <button
// //             onClick={() => setRole("admin")}
// //             className={`${btn} flex-1 ${
// //               role === "admin"
// //                 ? "bg-white/10 border-white/50 text-white"
// //                 : "border-white/20 text-white/70 hover:text-white hover:border-white/40"
// //             }`}
// //           >
// //             Admin
// //           </button>
// //         </div>

// //         {/* Theme Toggle */}
// //         <button
// //           onClick={() => setDarkMode(!darkMode)}
// //           className="p-2 rounded-lg bg-secondary border border-white/20 hover:scale-105 transition"
// //         >
// //           {darkMode ? <FaSun /> : <FaMoon />}
// //         </button>

// //       </div>
// //     </div>
// //   );
// // };

// // export default Navbar;
// import { FaChartPie, FaExchangeAlt, FaLightbulb, FaMoon, FaSun,FaChartLine } from "react-icons/fa";
// import { useStore } from "../store/useStore";
// import { useTheme } from "../context/ThemeContext";
// import { useNavigate } from "react-router-dom";
// import { useEffect } from "react";



// const Navbar = () => {
//   const { role, setRole } = useStore();
//   const { darkMode, setDarkMode } = useTheme();
//   const navigate = useNavigate();
  

//   const control =
//     "w-[160px] flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm md:text-base border border-white/20 bg-secondary text-white shadow transition-all duration-300 hover:border-white/50 hover:bg-white/5";

//   return (
//     <div className="flex justify-between items-center px-8 py-4 bg-primary border-b border-white/10">

//     <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-500 to-green-400 bg-clip-text text-transparent">
//   FinTrack
// </h1>

//       {/* Right Section */}
//       <div className="flex items-center gap-4">

//         {/* Navigation */}
//         <button onClick={() => navigate("/")} className={control}>
//           <FaChartPie />
//           Dashboard
//         </button>

//         <button onClick={() => navigate("/transactions")} className={control}>
//           <FaExchangeAlt />
//           Transactions
//         </button>

//         <button onClick={() => navigate("/insights")} className={control}>
//           <FaLightbulb />
//           Insights
//         </button>

// <select
//   value={role}
//   onChange={(e) => setRole(e.target.value)}
//   className="select-dark rounded-lg  bg-secondary text-sm md:text-base shadow px-6 py-2 hover:border-white/50 hover:bg-white/5"
// >
//   <option value="viewer">Viewer</option>
//   <option value="admin">Admin</option>
// </select>
 

//         {/* Theme Toggle (same size too) */}
//         <button
//           onClick={() => setDarkMode(!darkMode)}
//           className="select-dark rounded-lg  bg-secondary text-sm md:text-base shadow px-4 py-3 hover:border-white/50 hover:bg-white/5"
//         >
//           {darkMode ? <FaSun /> : <FaMoon />}
//         </button>

//       </div>
//     </div>
//   );
// };

// export default Navbar;

import { useState } from "react";
import { FaChartPie, FaExchangeAlt, FaLightbulb, FaMoon, FaSun, FaBars, FaTimes } from "react-icons/fa";
import { useStore } from "../store/useStore";
import { useTheme } from "../context/ThemeContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { role, setRole } = useStore();
  const { darkMode, setDarkMode } = useTheme();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  const control =
    "flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm md:text-base border border-white/20 bg-secondary text-white shadow transition-all duration-300 hover:border-white/50 hover:bg-white/5";

  return (
    <div className="bg-primary border-b border-white/10 text-white">
      {/* Top bar */}
      <div className="flex justify-between items-center px-4 sm:px-8 py-4">
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-500 to-green-400 bg-clip-text text-transparent">
          FinTrack
        </h1>

        {/* Desktop Buttons */}
        <div className="hidden sm:flex items-center gap-4">
          <button onClick={() => navigate("/")} className={control}><FaChartPie /> Dashboard</button>
          <button onClick={() => navigate("/transactions")} className={control}><FaExchangeAlt /> Transactions</button>
          <button onClick={() => navigate("/insights")} className={control}><FaLightbulb /> Insights</button>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="rounded-lg select-dark text-sm md:text-base shadow px-4 py-2 hover:border-white/50 hover:bg-white/5"
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="rounded-lg select-dark text-sm md:text-base shadow px-4 py-2 hover:border-white/50 hover:bg-white/5 flex items-center justify-center"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>

        {/* Hamburger Icon */}
        <button
          className="sm:hidden p-2 rounded-lg bg-secondary text-white hover:bg-white/10 transition"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="sm:hidden flex flex-col px-4 pb-4 gap-3 bg-primary border-t border-white/10">
          <button onClick={() => { navigate("/"); setMenuOpen(false); }} className={control}> <FaChartPie /> Dashboard </button>
          <button onClick={() => { navigate("/transactions"); setMenuOpen(false); }} className={control}> <FaExchangeAlt /> Transactions </button>
          <button onClick={() => { navigate("/insights"); setMenuOpen(false); }} className={control}> <FaLightbulb /> Insights </button>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="rounded-lg bg-secondary text-sm md:text-base shadow px-4 py-2 hover:border-white/50 hover:bg-white/5"
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="rounded-lg bg-secondary text-sm md:text-base shadow px-4 py-2 hover:border-white/50 hover:bg-white/5 flex items-center justify-center"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>
      )}
    </div>
  );
};

export default Navbar;