// // // // // // import { FaChartBar, FaWallet, FaArrowUp, FaArrowDown } from "react-icons/fa";
// // // // // // const InsightCard = ({ icon, title, value, subtitle, color }) => {
// // // // // //   return (
// // // // // //     <div className="group relative rounded-xl overflow-hidden bg-[#020617] border border-white/10
// // // // // //       transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-500/10 hover:border-cyan-400/30">

// // // // // //       {/* Top Gradient Line */}
// // // // // //       <div className="absolute top-0 left-0 w-full h-[2px] 
// // // // // //         bg-gradient-to-r from-blue-500 via-cyan-400 to-green-400" />

// // // // // //       <div className="p-5 flex items-center justify-between">

// // // // // //         {/* LEFT */}
// // // // // //         <div className="flex items-center gap-4">

// // // // // //           {/* Icon */}
// // // // // //           <div className="w-10 h-10 flex items-center justify-center rounded-lg 
// // // // // //             bg-gradient-to-br from-blue-500/80 to-cyan-400/80 text-white
// // // // // //             transition-transform duration-300 group-hover:scale-110">
// // // // // //             {icon}
// // // // // //           </div>

// // // // // //           {/* Text */}
// // // // // //           <div>
// // // // // //             <p className="text-sm text-gray-400">{title}</p>
// // // // // //             <p className="text-base font-semibold text-white">
// // // // // //               {subtitle}
// // // // // //             </p>
// // // // // //           </div>

// // // // // //         </div>

// // // // // //         {/* RIGHT VALUE */}
// // // // // //         <div className="text-right">
// // // // // //           <p className={`text-xl font-bold ${color}`}>
// // // // // //             {value}
// // // // // //           </p>
// // // // // //         </div>

// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // export default InsightCard;

// // // // // import React from "react";

// // // // // const InsightCard = ({ icon, title, value, subtitle, color }) => {
// // // // //   return (
// // // // //     <div
// // // // //       className="group relative rounded-xl overflow-hidden bg-[#020617] border border-white/10
// // // // //       transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-500/10 hover:border-cyan-400/30"
// // // // //     >
// // // // //       {/* Top Gradient Line */}
// // // // //       <div
// // // // //         className="absolute top-0 left-0 w-full h-[2px] 
// // // // //         bg-gradient-to-r from-blue-500 via-cyan-400 to-green-400"
// // // // //       />

// // // // //       <div className="p-5 flex items-center justify-between">
// // // // //         {/* LEFT: icon + text */}
// // // // //         <div className="flex items-center gap-4">
// // // // //           <div
// // // // //             className="w-10 h-10 flex items-center justify-center rounded-lg 
// // // // //             bg-gradient-to-br from-blue-500/80 to-cyan-400/80 text-white
// // // // //             transition-transform duration-300 group-hover:scale-110"
// // // // //           >
// // // // //             {icon}
// // // // //           </div>

// // // // //           <div>
// // // // //             <p className="text-sm text-gray-400">{title}</p>
// // // // //             <p className="text-base font-semibold text-white">{subtitle}</p>
// // // // //           </div>
// // // // //         </div>

// // // // //         {/* RIGHT: value */}
// // // // //         <div className="text-right">
// // // // //           <p className={`text-xl font-bold ${color}`}>{value}</p>
// // // // //         </div>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default InsightCard;
// // // // import React from "react";

// // // // const InsightCard = ({ icon, title, value, subtitle, color }) => {
// // // //   return (
// // // //     <div
// // // //       className="group relative rounded-xl overflow-hidden bg-[#020617] border border-white/10
// // // //       transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-500/10 hover:border-cyan-400/30
// // // //       h-40" // increased height
// // // //     >
// // // //       {/* Top Gradient Line */}
// // // //       <div
// // // //         className="absolute top-0 left-0 w-full h-[2px] 
// // // //         bg-gradient-to-r from-blue-500 via-cyan-400 to-green-400"
// // // //       />

// // // //       <div className="p-6 flex flex-col justify-between h-full">
// // // //         {/* LEFT: icon + text */}
// // // //         <div className="flex items-center gap-4">
// // // //           <div
// // // //             className="w-12 h-12 flex items-center justify-center rounded-lg 
// // // //             bg-gradient-to-br from-blue-500/80 to-cyan-400/80 text-white
// // // //             transition-transform duration-300 group-hover:scale-110 text-2xl"
// // // //           >
// // // //             {icon}
// // // //           </div>

// // // //           <div>
// // // //             <p className="text-2xl text-white-300 font-large">{title}</p>
// // // //           </div>
// // // //         </div>
// // // // <p className="text-4xl font-semibold text-white mt-1">{subtitle}</p>

// // // //         {/* RIGHT: value */}
// // // //         <div className="self-end">
// // // //           <p className={`text-2xl font-bold ${color}`}>{value}</p>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default InsightCard;

// // // import React from "react";

// // // const InsightCard = ({ icon, title, value, subtitle, color }) => {
// // //   return (
// // //     <div
// // //       className="group relative rounded-xl overflow-hidden bg-[#020617] border border-white/10
// // //       transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-500/10 hover:border-cyan-400/30
// // //       h-44"
// // //     >
// // //       {/* Top Gradient Line */}
// // //       <div className="absolute top-0 left-0 w-full h-[2px] 
// // //         bg-gradient-to-r from-blue-500 via-cyan-400 to-green-400" />

// // //       <div className="p-6 h-full flex flex-col justify-between">

// // //         {/* 🔝 Top Row */}
// // //         <div className="flex items-center gap-4">
// // //           {/* Icon */}
// // //           <div
// // //             className="w-12 h-12 flex items-center justify-center rounded-lg 
// // //             bg-gradient-to-br from-blue-500/80 to-cyan-400/80 text-white
// // //             transition-transform duration-300 group-hover:scale-110 text-xl"
// // //           >
// // //             {icon}
// // //           </div>

// // //           {/* Title */}
// // //           <p className="text-sm tracking-wide text-gray-400 uppercase">
// // //             {title}
// // //           </p>
// // //         </div>

// // //         {/* 🔥 Bottom Row (KEY FIX) */}
// // //         <div className="flex items-end justify-between mt-4">
          
// // //           {/* LEFT: Subtitle (Travel) */}
// // //           <p className="text-3xl font-semibold text-white">
// // //             {subtitle}
// // //           </p>

// // //           {/* RIGHT: Value */}
// // //           <p className={`text-2xl font-bold ${color}`}>
// // //             {value}
// // //           </p>

// // //         </div>

// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default InsightCard;
// // import React from "react";

// // const InsightCard = ({ icon, title, value, subtitle, color }) => {
// //   return (
// //     <div
// //       className="group relative rounded-xl overflow-hidden bg-[#020617] border border-white/10
// //       transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-500/10 hover:border-cyan-400/30
// //       h-44"
// //     >
// //       {/* Top Gradient Line */}
// //       <div className="absolute top-0 left-0 w-full h-[2px] 
// //         bg-gradient-to-r from-blue-500 via-cyan-400 to-green-400" />

// //       <div className="p-6 h-full flex flex-col justify-between">

// //         {/* 🔝 Top Row */}
// //         <div className="flex items-center gap-4">
          
// //           {/* Icon */}
// //           <div
// //             className="w-12 h-12 flex items-center justify-center rounded-lg 
// //             bg-gradient-to-br from-blue-500/80 to-cyan-400/80 text-white
// //             transition-transform duration-300 group-hover:scale-110 text-xl"
// //           >
// //             {icon}
// //           </div>

// //           {/* 🔥 Bigger Title */}
// //           <p className="text-base font-medium tracking-wide text-gray-300 uppercase">
// //             {title}
// //           </p>
// //         </div>

// //        {/* 🔥 Bottom Row */}
// // <div className="flex items-end justify-between mt-4">
  
// //   <p className="text-3xl font-semibold text-white">
// //     {subtitle}
// //   </p>

// //   <p className={`text-2xl font-bold ${color}`}>
// //     {value}
// //   </p>

// // </div>

// //       </div>
// //     </div>
// //   );
// // };

// // export default InsightCard;

// import React from "react";

// const InsightCard = ({ icon, title, value, subtitle, color }) => {
//   return (
//     <div
//       className="group relative rounded-xl overflow-hidden 
//       bg-[#020617] border border-white/10
//       transition-all duration-300 hover:-translate-y-1 
//       hover:shadow-lg hover:shadow-cyan-500/10 hover:border-cyan-400/30
//       p-5 h-44 flex flex-col justify-between"
//     >
//       {/* Top Gradient Line */}
//       <div className="absolute top-0 left-0 w-full h-[2px] 
//         bg-gradient-to-r from-blue-500 via-cyan-400 to-green-400" />

//       {/* 🔝 Top Row */}
//       <div className="flex items-center gap-3">
//         <div
//           className="w-10 h-10 flex items-center justify-center rounded-lg 
//           bg-gradient-to-br from-blue-500/80 to-cyan-400/80 text-white"
//         >
//           {icon}
//         </div>

//         <p className="text-xl tracking-widest text-gray-400 uppercase">
//           {title}
//         </p>
//       </div>

//       {/* 🔥 Main Content (STACKED) */}
//       <div className="mt-3 space-y-1">
        
//         {/* BIG VALUE */}
//         <p className={`text-3xl font-bold ${color}`}>
//           {subtitle}
//         </p>

//         {/* DESCRIPTION */}
//         <p className="text-s text-gray-400 leading-snug break-words">
//           {value}
//         </p>

//       </div>
//     </div>
//   );
// };

// export default InsightCard;


import React from "react";

const InsightCard = ({ icon, title, value, subtitle, color }) => {
  return (
    <div
      className="group relative rounded-xl overflow-hidden 
      bg-[#020617] border border-white/10
      transition-all duration-300 ease-out
      hover:-translate-y-2 hover:scale-[1.02]
      hover:shadow-xl hover:shadow-cyan-500/20 hover:border-cyan-400/40
      p-5 h-44 flex flex-col justify-between"
    >
      {/* 🔥 Glow Overlay */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300 
        bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-500/10 pointer-events-none" />

      {/* ✨ Shine Effect */}
      <div className="absolute -left-1/2 top-0 w-1/2 h-full 
        bg-gradient-to-r from-transparent via-white/10 to-transparent
        skew-x-[-20deg] opacity-0 group-hover:opacity-100 
        group-hover:animate-[shine_0.8s_linear] pointer-events-none" />

      {/* Top Gradient Line */}
      <div className="absolute top-0 left-0 w-full h-[2px] 
        bg-gradient-to-r from-blue-500 via-cyan-400 to-green-400" />

      {/* 🔝 Top Row */}
      <div className="flex items-center gap-3 z-10">
        
        {/* 🔥 Icon with hover animation */}
        <div
          className="w-10 h-10 flex items-center justify-center rounded-lg 
          bg-gradient-to-br from-blue-500/80 to-cyan-400/80 text-white
          transition-all duration-300
          group-hover:scale-110 "
        >
          {icon}
        </div>

        <p className="text-large tracking-widest text-gray-400 uppercase 
          group-hover:text-cyan-300 transition">
          {title}
        </p>
      </div>

      {/* 🔥 Main Content */}
      <div className="mt-3 space-y-1 z-10">
        
        {/* BIG VALUE */}
        <p className={`text-3xl font-bold transition-all duration-300 group-hover:scale-105 ${color}`}>
          {subtitle}
        </p>

        {/* DESCRIPTION */}
        <p className="text-s text-gray-400 leading-snug break-words 
          group-hover:text-gray-300 transition">
          {value}
        </p>

      </div>
    </div>
  );
};

export default InsightCard;