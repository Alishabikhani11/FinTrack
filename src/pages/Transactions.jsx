// // // // // // // // // // // // // // import { useState } from "react";
// // // // // // // // // // // // // // import { useStore } from "../store/useStore";
// // // // // // // // // // // // // // import {
// // // // // // // // // // // // // //   FaShoppingCart,
// // // // // // // // // // // // // //   FaUtensils,
// // // // // // // // // // // // // //   FaCar,
// // // // // // // // // // // // // //   FaHome,
// // // // // // // // // // // // // //   FaMoneyBillWave,
// // // // // // // // // // // // // //   FaFilm,
// // // // // // // // // // // // // //   FaHeartbeat,
// // // // // // // // // // // // // //   FaPlane,
// // // // // // // // // // // // // //   FaBook,
// // // // // // // // // // // // // // } from "react-icons/fa";

// // // // // // // // // // // // // // const getIcon = (category) => {
// // // // // // // // // // // // // //   switch (category) {
// // // // // // // // // // // // // //     case "Food":
// // // // // // // // // // // // // //       return <FaUtensils />;
// // // // // // // // // // // // // //     case "Shopping":
// // // // // // // // // // // // // //       return <FaShoppingCart />;
// // // // // // // // // // // // // //     case "Transport":
// // // // // // // // // // // // // //       return <FaCar />;
// // // // // // // // // // // // // //     case "Rent":
// // // // // // // // // // // // // //       return <FaHome />;
// // // // // // // // // // // // // //     case "Entertainment":
// // // // // // // // // // // // // //       return <FaFilm />;
// // // // // // // // // // // // // //     case "Health":
// // // // // // // // // // // // // //       return <FaHeartbeat />;
// // // // // // // // // // // // // //     case "Travel":
// // // // // // // // // // // // // //       return <FaPlane />;
// // // // // // // // // // // // // //     case "Education":
// // // // // // // // // // // // // //       return <FaBook />;
// // // // // // // // // // // // // //     default:
// // // // // // // // // // // // // //       return <FaMoneyBillWave />;
// // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // };

// // // // // // // // // // // // // // const Transactions = () => {
// // // // // // // // // // // // // //   const { transactions } = useStore();

// // // // // // // // // // // // // //   const [search, setSearch] = useState("");
// // // // // // // // // // // // // //   const [categoryFilter, setCategoryFilter] = useState("all");
// // // // // // // // // // // // // //   const [typeFilter, setTypeFilter] = useState("all");
// // // // // // // // // // // // // //   const [sort, setSort] = useState("latest");

// // // // // // // // // // // // // //   // 🔍 Filter Logic
// // // // // // // // // // // // // //   let filtered = transactions.filter((t) => {
// // // // // // // // // // // // // //     return (
// // // // // // // // // // // // // //       t.category.toLowerCase().includes(search.toLowerCase()) &&
// // // // // // // // // // // // // //       (categoryFilter === "all" || t.category === categoryFilter) &&
// // // // // // // // // // // // // //       (typeFilter === "all" || t.type === typeFilter)
// // // // // // // // // // // // // //     );
// // // // // // // // // // // // // //   });

// // // // // // // // // // // // // //   // 📅 Sorting
// // // // // // // // // // // // // //   if (sort === "latest") {
// // // // // // // // // // // // // //     filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
// // // // // // // // // // // // // //   } else {
// // // // // // // // // // // // // //     filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
// // // // // // // // // // // // // //   }

// // // // // // // // // // // // // //   return (
// // // // // // // // // // // // // //     <div className="min-h-screen bg-primary text-light px-4 md:px-8 py-8 flex justify-center">

// // // // // // // // // // // // // //       {/* 🔥 MAIN CENTER CONTAINER */}
// // // // // // // // // // // // // //       <div className="w-full max-w-7xl ">

// // // // // // // // // // // // // //         {/* Heading */}
// // // // // // // // // // // // // //         <h1 className="text-4xl font-bold mb-8 ">
// // // // // // // // // // // // // //           Transactions
// // // // // // // // // // // // // //         </h1>

// // // // // // // // // // // // // //         {/* 💎 FILTER CARD */}
// // // // // // // // // // // // // //         <div className="bg-secondary p-6 rounded-2xl border border-white/10 mb-10 justify-center items-center">

// // // // // // // // // // // // // //           <div className="grid grid-cols-1 md:grid-cols-4 gap-4 justify-center">

// // // // // // // // // // // // // //             {/* 🔍 Search */}
// // // // // // // // // // // // // //             <div className="flex flex-col ">
// // // // // // // // // // // // // //               <label className="text-xs text-light/60 mb-1">Search</label>
// // // // // // // // // // // // // //               <input
// // // // // // // // // // // // // //                 type="text"
// // // // // // // // // // // // // //                 placeholder="Search..."
// // // // // // // // // // // // // //                 value={search}
// // // // // // // // // // // // // //                 onChange={(e) => setSearch(e.target.value)}
// // // // // // // // // // // // // //                 className="px-3 py-2 rounded-lg bg-primary border border-white/10 outline-none text-sm"
// // // // // // // // // // // // // //               />
// // // // // // // // // // // // // //             </div>

// // // // // // // // // // // // // //             {/* 🧩 Category */}
// // // // // // // // // // // // // //             <div className="flex flex-col">
// // // // // // // // // // // // // //               <label className="text-xs text-light/60 mb-1">Category</label>
// // // // // // // // // // // // // //               <select
// // // // // // // // // // // // // //                 value={categoryFilter}
// // // // // // // // // // // // // //                 onChange={(e) => setCategoryFilter(e.target.value)}
// // // // // // // // // // // // // //                 className="px-3 py-2 rounded-lg bg-primary border border-white/10 text-sm"
// // // // // // // // // // // // // //               >
// // // // // // // // // // // // // //                 <option value="all">All</option>
// // // // // // // // // // // // // //                 <option value="Food">Food</option>
// // // // // // // // // // // // // //                 <option value="Shopping">Shopping</option>
// // // // // // // // // // // // // //                 <option value="Transport">Transport</option>
// // // // // // // // // // // // // //                 <option value="Rent">Rent</option>
// // // // // // // // // // // // // //                 <option value="Groceries">Groceries</option>
// // // // // // // // // // // // // //                 <option value="Entertainment">Entertainment</option>
// // // // // // // // // // // // // //                 <option value="Health">Health</option>
// // // // // // // // // // // // // //                 <option value="Travel">Travel</option>
// // // // // // // // // // // // // //                 <option value="Education">Education</option>
// // // // // // // // // // // // // //               </select>
// // // // // // // // // // // // // //             </div>

// // // // // // // // // // // // // //             {/* 📅 Sort */}
// // // // // // // // // // // // // //             <div className="flex flex-col">
// // // // // // // // // // // // // //               <label className="text-xs text-light/60 mb-1">Sort by Date</label>
// // // // // // // // // // // // // //               <select
// // // // // // // // // // // // // //                 value={sort}
// // // // // // // // // // // // // //                 onChange={(e) => setSort(e.target.value)}
// // // // // // // // // // // // // //                 className="px-3 py-2 rounded-lg bg-primary border border-white/10 text-sm"
// // // // // // // // // // // // // //               >
// // // // // // // // // // // // // //                 <option value="latest">Latest</option>
// // // // // // // // // // // // // //                 <option value="oldest">Oldest</option>
// // // // // // // // // // // // // //               </select>
// // // // // // // // // // // // // //             </div>

// // // // // // // // // // // // // //             {/* 💰 Type */}
// // // // // // // // // // // // // //             <div className="flex flex-col">
// // // // // // // // // // // // // //               <label className="text-xs text-light/60 mb-1">Type</label>
// // // // // // // // // // // // // //               <select
// // // // // // // // // // // // // //                 value={typeFilter}
// // // // // // // // // // // // // //                 onChange={(e) => setTypeFilter(e.target.value)}
// // // // // // // // // // // // // //                 className="px-3 py-2 rounded-lg bg-primary border border-white/10 text-sm"
// // // // // // // // // // // // // //               >
// // // // // // // // // // // // // //                 <option value="all">All</option>
// // // // // // // // // // // // // //                 <option value="income">Income</option>
// // // // // // // // // // // // // //                 <option value="expense">Expense</option>
// // // // // // // // // // // // // //               </select>
// // // // // // // // // // // // // //             </div>

// // // // // // // // // // // // // //           </div>
// // // // // // // // // // // // // //         </div>

// // // // // // // // // // // // // //         {/* 💎 TRANSACTION LIST CONTAINER */}
// // // // // // // // // // // // // //         <div className="bg-secondary p-6 rounded-2xl border border-white/10">

// // // // // // // // // // // // // //           <div className="space-y-4">

// // // // // // // // // // // // // //             {filtered.map((t) => (
// // // // // // // // // // // // // //               <div
// // // // // // // // // // // // // //                 key={t.id}
// // // // // // // // // // // // // //                 className="flex justify-between items-center bg-primary p-4 rounded-xl border border-white/10 
// // // // // // // // // // // // // //                 hover:bg-white/5 transition hover:scale-[1.01]"
// // // // // // // // // // // // // //               >

// // // // // // // // // // // // // //                 {/* Left */}
// // // // // // // // // // // // // //                 <div className="flex items-center gap-4">

// // // // // // // // // // // // // //                   <div className="text-xl p-3 bg-secondary rounded-lg">
// // // // // // // // // // // // // //                     {getIcon(t.category)}
// // // // // // // // // // // // // //                   </div>

// // // // // // // // // // // // // //                   <div>
// // // // // // // // // // // // // //                     <p className="font-semibold text-lg">
// // // // // // // // // // // // // //                       {t.category}
// // // // // // // // // // // // // //                     </p>
// // // // // // // // // // // // // //                     <p className="text-sm text-light/60">
// // // // // // // // // // // // // //                       {t.date}
// // // // // // // // // // // // // //                     </p>
// // // // // // // // // // // // // //                   </div>

// // // // // // // // // // // // // //                 </div>

// // // // // // // // // // // // // //                 {/* Right */}
// // // // // // // // // // // // // //                 <div className="text-right">

// // // // // // // // // // // // // //                   <p
// // // // // // // // // // // // // //                     className={`text-lg font-bold ${
// // // // // // // // // // // // // //                       t.type === "income"
// // // // // // // // // // // // // //                         ? "text-green-400"
// // // // // // // // // // // // // //                         : "text-red-400"
// // // // // // // // // // // // // //                     }`}
// // // // // // // // // // // // // //                   >
// // // // // // // // // // // // // //                     {t.type === "income" ? "+" : "-"} ₹{t.amount}
// // // // // // // // // // // // // //                   </p>

// // // // // // // // // // // // // //                   <p className="text-sm text-light/60 capitalize">
// // // // // // // // // // // // // //                     {t.type}
// // // // // // // // // // // // // //                   </p>

// // // // // // // // // // // // // //                 </div>

// // // // // // // // // // // // // //               </div>
// // // // // // // // // // // // // //             ))}

// // // // // // // // // // // // // //             {/* Empty State */}
// // // // // // // // // // // // // //             {filtered.length === 0 && (
// // // // // // // // // // // // // //               <div className="text-center text-light/60 mt-10 text-lg">
// // // // // // // // // // // // // //                 No transactions found
// // // // // // // // // // // // // //               </div>
// // // // // // // // // // // // // //             )}

// // // // // // // // // // // // // //           </div>

// // // // // // // // // // // // // //         </div>

// // // // // // // // // // // // // //       </div>
// // // // // // // // // // // // // //     </div>
// // // // // // // // // // // // // //   );
// // // // // // // // // // // // // // };

// // // // // // // // // // // // // // export default Transactions;
// // // // // // // // // // // import { useState } from "react";
// // // // // // // // // // // import { useStore } from "../store/useStore";
// // // // // // // // // // // import {
// // // // // // // // // // //   FaShoppingCart,
// // // // // // // // // // //   FaUtensils,
// // // // // // // // // // //   FaCar,
// // // // // // // // // // //   FaHome,
// // // // // // // // // // //   FaMoneyBillWave,
// // // // // // // // // // //   FaFilm,
// // // // // // // // // // //   FaHeartbeat,
// // // // // // // // // // //   FaPlane,
// // // // // // // // // // //   FaBook,
// // // // // // // // // // // } from "react-icons/fa";

// // // // // // // // // // // const getIcon = (category) => {
// // // // // // // // // // //   switch (category) {
// // // // // // // // // // //     case "Food":
// // // // // // // // // // //       return <FaUtensils />;
// // // // // // // // // // //     case "Shopping":
// // // // // // // // // // //       return <FaShoppingCart />;
// // // // // // // // // // //     case "Transport":
// // // // // // // // // // //       return <FaCar />;
// // // // // // // // // // //     case "Rent":
// // // // // // // // // // //       return <FaHome />;
// // // // // // // // // // //     case "Entertainment":
// // // // // // // // // // //       return <FaFilm />;
// // // // // // // // // // //     case "Health":
// // // // // // // // // // //       return <FaHeartbeat />;
// // // // // // // // // // //     case "Travel":
// // // // // // // // // // //       return <FaPlane />;
// // // // // // // // // // //     case "Education":
// // // // // // // // // // //       return <FaBook />;
// // // // // // // // // // //     default:
// // // // // // // // // // //       return <FaMoneyBillWave />;
// // // // // // // // // // //   }
// // // // // // // // // // // };

// // // // // // // // // // // const Transactions = () => {
// // // // // // // // // // //   const { transactions } = useStore();

// // // // // // // // // // //   const [search, setSearch] = useState("");
// // // // // // // // // // //   const [categoryFilter, setCategoryFilter] = useState("all");
// // // // // // // // // // //   const [typeFilter, setTypeFilter] = useState("all");
// // // // // // // // // // //   const [sort, setSort] = useState("latest");

// // // // // // // // // // //   // ✅ Correct Filter Logic
// // // // // // // // // // //   let filtered = transactions.filter((t) => {
// // // // // // // // // // //     const matchesSearch = t.category
// // // // // // // // // // //       .toLowerCase()
// // // // // // // // // // //       .includes(search.toLowerCase());

// // // // // // // // // // //     const matchesCategory =
// // // // // // // // // // //       categoryFilter === "all" || t.category === categoryFilter;

// // // // // // // // // // //     const matchesType =
// // // // // // // // // // //       typeFilter === "all" || t.type === typeFilter;

// // // // // // // // // // //     return matchesSearch && matchesCategory && matchesType;
// // // // // // // // // // //   });

// // // // // // // // // // //   // ✅ Sorting
// // // // // // // // // // //   filtered.sort((a, b) =>
// // // // // // // // // // //     sort === "latest"
// // // // // // // // // // //       ? new Date(b.date) - new Date(a.date)
// // // // // // // // // // //       : new Date(a.date) - new Date(b.date)
// // // // // // // // // // //   );

// // // // // // // // // // //   return (
// // // // // // // // // // //     <div className="min-h-screen bg-primary text-light px-4 md:px-8 py-8 flex justify-center">

// // // // // // // // // // //       {/* 🔥 MAIN CONTAINER */}
// // // // // // // // // // //       <div className="w-full max-w-[1400px] mx-auto">

// // // // // // // // // // //         {/* 💎 HEADING (LEFT + CLEAN SPACING) */}
// // // // // // // // // // //         <div className="h-[20vh] flex items-center">
// // // // // // // // // // //           <h1 className="text-4xl font-bold">
// // // // // // // // // // //             Transactions
// // // // // // // // // // //           </h1>
// // // // // // // // // // //         </div>

// // // // // // // // // // //         {/* 💎 FILTER CARD */}
// // // // // // // // // // //         <div className="bg-secondary p-6 rounded-2xl border border-white/10 mb-10">

// // // // // // // // // // //           <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

// // // // // // // // // // //             {/* Search */}
// // // // // // // // // // //             <div className="flex flex-col">
// // // // // // // // // // //               <label className="text-xs text-light/60 mb-1">Search</label>
// // // // // // // // // // //               <input
// // // // // // // // // // //                 type="text"
// // // // // // // // // // //                 placeholder="Search..."
// // // // // // // // // // //                 value={search}
// // // // // // // // // // //                 onChange={(e) => setSearch(e.target.value)}
// // // // // // // // // // //                 className="px-3 py-2 rounded-lg bg-primary border border-white/10 outline-none text-sm"
// // // // // // // // // // //               />
// // // // // // // // // // //             </div>

// // // // // // // // // // //             {/* Category */}
// // // // // // // // // // //             <div className="flex flex-col">
// // // // // // // // // // //               <label className="text-xs text-light/60 mb-1">Category</label>
// // // // // // // // // // //               <select
// // // // // // // // // // //                 value={categoryFilter}
// // // // // // // // // // //                 onChange={(e) => setCategoryFilter(e.target.value)}
// // // // // // // // // // //                 className="px-3 py-2 rounded-lg bg-primary border border-white/10 text-sm"
// // // // // // // // // // //               >
// // // // // // // // // // //                 <option value="all">All</option>
// // // // // // // // // // //                 <option value="Food">Food</option>
// // // // // // // // // // //                 <option value="Shopping">Shopping</option>
// // // // // // // // // // //                 <option value="Transport">Transport</option>
// // // // // // // // // // //                 <option value="Rent">Rent</option>
// // // // // // // // // // //                 <option value="Groceries">Groceries</option>
// // // // // // // // // // //                 <option value="Entertainment">Entertainment</option>
// // // // // // // // // // //                 <option value="Health">Health</option>
// // // // // // // // // // //                 <option value="Travel">Travel</option>
// // // // // // // // // // //                 <option value="Education">Education</option>
// // // // // // // // // // //               </select>
// // // // // // // // // // //             </div>

// // // // // // // // // // //             {/* Sort */}
// // // // // // // // // // //             <div className="flex flex-col">
// // // // // // // // // // //               <label className="text-xs text-light/60 mb-1">Sort by Date</label>
// // // // // // // // // // //               <select
// // // // // // // // // // //                 value={sort}
// // // // // // // // // // //                 onChange={(e) => setSort(e.target.value)}
// // // // // // // // // // //                 className="px-3 py-2 rounded-lg bg-primary border border-white/10 text-sm"
// // // // // // // // // // //               >
// // // // // // // // // // //                 <option value="latest">Latest</option>
// // // // // // // // // // //                 <option value="oldest">Oldest</option>
// // // // // // // // // // //               </select>
// // // // // // // // // // //             </div>

// // // // // // // // // // //             {/* Type */}
// // // // // // // // // // //             <div className="flex flex-col">
// // // // // // // // // // //               <label className="text-xs text-light/60 mb-1">Type</label>
// // // // // // // // // // //               <select
// // // // // // // // // // //                 value={typeFilter}
// // // // // // // // // // //                 onChange={(e) => setTypeFilter(e.target.value)}
// // // // // // // // // // //                 className="px-3 py-2 rounded-lg bg-primary border border-white/10 text-sm"
// // // // // // // // // // //               >
// // // // // // // // // // //                 <option value="all">All</option>
// // // // // // // // // // //                 <option value="income">Income</option>
// // // // // // // // // // //                 <option value="expense">Expense</option>
// // // // // // // // // // //               </select>
// // // // // // // // // // //             </div>

// // // // // // // // // // //           </div>
// // // // // // // // // // //         </div>

// // // // // // // // // // //         {/* 💎 TRANSACTIONS LIST */}
// // // // // // // // // // //         <div className="bg-secondary p-6 rounded-2xl border border-white/10">

// // // // // // // // // // //           <div className="space-y-4">

// // // // // // // // // // //             {filtered.map((t) => (
// // // // // // // // // // //               <div
// // // // // // // // // // //                 key={t.id}
// // // // // // // // // // //                 className="flex justify-between items-center bg-primary p-4 rounded-xl border border-white/10 
// // // // // // // // // // //                 hover:bg-white/5 hover:scale-[1.01] transition duration-200"
// // // // // // // // // // //               >

// // // // // // // // // // //                 {/* LEFT */}
// // // // // // // // // // //                 <div className="flex items-center gap-4">

// // // // // // // // // // //                   <div className="text-xl p-3 bg-secondary rounded-lg">
// // // // // // // // // // //                     {getIcon(t.category)}
// // // // // // // // // // //                   </div>

// // // // // // // // // // //                   <div>
// // // // // // // // // // //                     <p className="font-semibold text-lg">
// // // // // // // // // // //                       {t.category}
// // // // // // // // // // //                     </p>
// // // // // // // // // // //                     <p className="text-sm text-light/60">
// // // // // // // // // // //                       {t.date}
// // // // // // // // // // //                     </p>
// // // // // // // // // // //                   </div>

// // // // // // // // // // //                 </div>

// // // // // // // // // // //                 {/* RIGHT */}
// // // // // // // // // // //                 <div className="text-right">

// // // // // // // // // // //                   <p
// // // // // // // // // // //                     className={`text-lg font-bold ${
// // // // // // // // // // //                       t.type === "income"
// // // // // // // // // // //                         ? "text-green-400"
// // // // // // // // // // //                         : "text-red-400"
// // // // // // // // // // //                     }`}
// // // // // // // // // // //                   >
// // // // // // // // // // //                     {t.type === "income" ? "+" : "-"} ₹{t.amount}
// // // // // // // // // // //                   </p>

// // // // // // // // // // //                   <p className="text-sm text-light/60 capitalize">
// // // // // // // // // // //                     {t.type}
// // // // // // // // // // //                   </p>

// // // // // // // // // // //                 </div>

// // // // // // // // // // //               </div>
// // // // // // // // // // //             ))}

// // // // // // // // // // //             {/* EMPTY STATE */}
// // // // // // // // // // //             {filtered.length === 0 && (
// // // // // // // // // // //               <div className="text-center text-light/60 mt-10 text-lg">
// // // // // // // // // // //                 No transactions found
// // // // // // // // // // //               </div>
// // // // // // // // // // //             )}

// // // // // // // // // // //           </div>

// // // // // // // // // // //         </div>

// // // // // // // // // // //       </div>
// // // // // // // // // // //     </div>
// // // // // // // // // // //   );
// // // // // // // // // // // };

// // // // // // // // // // // export default Transactions;


// // // // // // // // // // // // import { useState } from "react";
// // // // // // // // // // // // import { useStore } from "../store/useStore";
// // // // // // // // // // // // import {
// // // // // // // // // // // //   FaShoppingCart,
// // // // // // // // // // // //   FaUtensils,
// // // // // // // // // // // //   FaCar,
// // // // // // // // // // // //   FaHome,
// // // // // // // // // // // //   FaMoneyBillWave,
// // // // // // // // // // // //   FaFilm,
// // // // // // // // // // // //   FaHeartbeat,
// // // // // // // // // // // //   FaPlane,
// // // // // // // // // // // //   FaBook,
// // // // // // // // // // // // } from "react-icons/fa";

// // // // // // // // // // // // const getIcon = (category) => {
// // // // // // // // // // // //   switch (category) {
// // // // // // // // // // // //     case "Food": return <FaUtensils />;
// // // // // // // // // // // //     case "Shopping": return <FaShoppingCart />;
// // // // // // // // // // // //     case "Transport": return <FaCar />;
// // // // // // // // // // // //     case "Rent": return <FaHome />;
// // // // // // // // // // // //     case "Entertainment": return <FaFilm />;
// // // // // // // // // // // //     case "Health": return <FaHeartbeat />;
// // // // // // // // // // // //     case "Travel": return <FaPlane />;
// // // // // // // // // // // //     case "Education": return <FaBook />;
// // // // // // // // // // // //     case "Freelance": return <FaMoneyBillWave />;
// // // // // // // // // // // //     default: return <FaMoneyBillWave />;
// // // // // // // // // // // //   }
// // // // // // // // // // // // };

// // // // // // // // // // // // const Transactions = () => {
// // // // // // // // // // // //   const { transactions, role, setTransactions } = useStore();

// // // // // // // // // // // //   const [search, setSearch] = useState("");
// // // // // // // // // // // //   const [categoryFilter, setCategoryFilter] = useState("all");
// // // // // // // // // // // //   const [typeFilter, setTypeFilter] = useState("all");
// // // // // // // // // // // //   const [sort, setSort] = useState("latest");

// // // // // // // // // // // //   const [showForm, setShowForm] = useState(false);
// // // // // // // // // // // //   const [editingTx, setEditingTx] = useState(null);

// // // // // // // // // // // //   const [formData, setFormData] = useState({
// // // // // // // // // // // //     category: "",
// // // // // // // // // // // //     amount: "",
// // // // // // // // // // // //     type: "expense",
// // // // // // // // // // // //     date: "",
// // // // // // // // // // // //   });

// // // // // // // // // // // //   // ✅ Filter
// // // // // // // // // // // //   let filtered = transactions.filter((t) => {
// // // // // // // // // // // //   const category = t.category.trim().toLowerCase();
// // // // // // // // // // // //   const type = t.type.trim().toLowerCase();
// // // // // // // // // // // //   const searchValue = search.trim().toLowerCase();

// // // // // // // // // // // //   const matchesSearch =
// // // // // // // // // // // //     category.includes(searchValue) ||
// // // // // // // // // // // //     type.includes(searchValue);

// // // // // // // // // // // //   const matchesCategory =
// // // // // // // // // // // //     categoryFilter === "all" ||
// // // // // // // // // // // //     category === categoryFilter.toLowerCase();

// // // // // // // // // // // //   const matchesType =
// // // // // // // // // // // //     typeFilter === "all" ||
// // // // // // // // // // // //     type === typeFilter.toLowerCase();

// // // // // // // // // // // //   return matchesSearch && matchesCategory && matchesType;
// // // // // // // // // // // // });

// // // // // // // // // // // //   // ✅ Sort
// // // // // // // // // // // //   filtered.sort((a, b) =>
// // // // // // // // // // // //     sort === "latest"
// // // // // // // // // // // //       ? new Date(b.date) - new Date(a.date)
// // // // // // // // // // // //       : new Date(a.date) - new Date(b.date)
// // // // // // // // // // // //   );

// // // // // // // // // // // //   // ✅ Add / Edit
// // // // // // // // // // // //   const handleSubmit = () => {
// // // // // // // // // // // //     if (!formData.category || !formData.amount || !formData.date) return;

// // // // // // // // // // // //     if (editingTx) {
// // // // // // // // // // // //       setTransactions((prev) =>
// // // // // // // // // // // //         prev.map((t) =>
// // // // // // // // // // // //           t.id === editingTx.id ? { ...t, ...formData } : t
// // // // // // // // // // // //         )
// // // // // // // // // // // //       );
// // // // // // // // // // // //     } else {
// // // // // // // // // // // //       const newTx = {
// // // // // // // // // // // //         id: Date.now(),
// // // // // // // // // // // //         ...formData,
// // // // // // // // // // // //         amount: Number(formData.amount),
// // // // // // // // // // // //       };

// // // // // // // // // // // //       setTransactions((prev) => [newTx, ...prev]);
// // // // // // // // // // // //     }

// // // // // // // // // // // //     setShowForm(false);
// // // // // // // // // // // //     setEditingTx(null);
// // // // // // // // // // // //     setFormData({
// // // // // // // // // // // //       category: "",
// // // // // // // // // // // //       amount: "",
// // // // // // // // // // // //       type: "expense",
// // // // // // // // // // // //       date: "",
// // // // // // // // // // // //     });
// // // // // // // // // // // //   };

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <div className="min-h-screen bg-primary text-light px-4 md:px-8 py-8 flex justify-center">

// // // // // // // // // // // //       <div className="w-full max-w-[1400px]">

// // // // // // // // // // // //         {/* Heading */}
// // // // // // // // // // // // <div className="h-[25vh] flex items-end pb-4">          <h1 className="text-4xl font-bold">Transactions</h1>
// // // // // // // // // // // //         </div>

// // // // // // // // // // // //         {/* ✅ ADMIN ADD BUTTON */}
// // // // // // // // // // // //         {role === "admin" && (
// // // // // // // // // // // //           <div className="flex justify-end mb-4">
// // // // // // // // // // // //             <button
// // // // // // // // // // // //               onClick={() => setShowForm(true)}
// // // // // // // // // // // //               className="bg-secondary px-4 py-2 rounded-lg border border-white/10 hover:scale-105 transition"
// // // // // // // // // // // //             >
// // // // // // // // // // // //               + Add Transaction
// // // // // // // // // // // //             </button>
// // // // // // // // // // // //           </div>
// // // // // // // // // // // //         )}

// // // // // // // // // // // //         {/* Filters */}
// // // // // // // // // // // //         <div className="bg-secondary p-6 rounded-2xl border border-white/10 mb-10">
// // // // // // // // // // // //           <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

// // // // // // // // // // // //             <input
// // // // // // // // // // // //               placeholder="Search..."
// // // // // // // // // // // //               value={search}
// // // // // // // // // // // //               onChange={(e) => setSearch(e.target.value)}
// // // // // // // // // // // //               className="px-3 py-2 rounded-lg bg-primary border border-white/10 text-sm"
// // // // // // // // // // // //             />

// // // // // // // // // // // //             <select
// // // // // // // // // // // //               value={categoryFilter}
// // // // // // // // // // // //               onChange={(e) => setCategoryFilter(e.target.value)}
// // // // // // // // // // // //               className="px-3 py-2 rounded-lg bg-primary border border-white/10 text-sm"
// // // // // // // // // // // //             >
// // // // // // // // // // // //               <option value="all">All</option>
// // // // // // // // // // // //               <option value="Food">Food</option>
// // // // // // // // // // // //               <option value="Shopping">Shopping</option>
// // // // // // // // // // // //               <option value="Transport">Transport</option>
// // // // // // // // // // // //               <option value="Rent">Rent</option>
// // // // // // // // // // // //               <option value="Freelance">Freelance</option>
// // // // // // // // // // // //             </select>

// // // // // // // // // // // //             <select
// // // // // // // // // // // //               value={sort}
// // // // // // // // // // // //               onChange={(e) => setSort(e.target.value)}
// // // // // // // // // // // //               className="px-3 py-2 rounded-lg bg-primary border border-white/10 text-sm"
// // // // // // // // // // // //             >
// // // // // // // // // // // //               <option value="latest">Latest</option>
// // // // // // // // // // // //               <option value="oldest">Oldest</option>
// // // // // // // // // // // //             </select>

// // // // // // // // // // // //             <select
// // // // // // // // // // // //               value={typeFilter}
// // // // // // // // // // // //               onChange={(e) => setTypeFilter(e.target.value)}
// // // // // // // // // // // //               className="px-3 py-2 rounded-lg bg-primary border border-white/10 text-sm"
// // // // // // // // // // // //             >
// // // // // // // // // // // //               <option value="all">All</option>
// // // // // // // // // // // //               <option value="income">Income</option>
// // // // // // // // // // // //               <option value="expense">Expense</option>
// // // // // // // // // // // //             </select>

// // // // // // // // // // // //           </div>
// // // // // // // // // // // //         </div>

// // // // // // // // // // // //         {/* Transactions */}
// // // // // // // // // // // //         <div className="bg-secondary p-6 rounded-2xl border border-white/10">

// // // // // // // // // // // //           {filtered.map((t) => (
// // // // // // // // // // // //             <div key={t.id} className="flex justify-between items-center bg-primary p-4 rounded-xl mb-3">

// // // // // // // // // // // //               <div className="flex gap-4 items-center">
// // // // // // // // // // // //                 <div className="p-3 bg-secondary rounded-lg">
// // // // // // // // // // // //                   {getIcon(t.category)}
// // // // // // // // // // // //                 </div>
// // // // // // // // // // // //                 <div>
// // // // // // // // // // // //                   <p>{t.category}</p>
// // // // // // // // // // // //                   <p className="text-sm text-light/60">{t.date}</p>
// // // // // // // // // // // //                 </div>
// // // // // // // // // // // //               </div>

// // // // // // // // // // // //               <div className="text-right">
// // // // // // // // // // // //                 <p className={t.type === "income" ? "text-green-400" : "text-red-400"}>
// // // // // // // // // // // //                   ₹{t.amount}
// // // // // // // // // // // //                 </p>

// // // // // // // // // // // //                 {/* ✅ EDIT BUTTON */}
// // // // // // // // // // // //                 {role === "admin" && (
// // // // // // // // // // // //                   <button
// // // // // // // // // // // //                     onClick={() => {
// // // // // // // // // // // //                       setEditingTx(t);
// // // // // // // // // // // //                       setFormData(t);
// // // // // // // // // // // //                       setShowForm(true);
// // // // // // // // // // // //                     }}
// // // // // // // // // // // //                     className="text-xs text-light/60"
// // // // // // // // // // // //                   >
// // // // // // // // // // // //                     Edit
// // // // // // // // // // // //                   </button>
// // // // // // // // // // // //                 )}
// // // // // // // // // // // //               </div>

// // // // // // // // // // // //             </div>
// // // // // // // // // // // //           ))}

// // // // // // // // // // // //         </div>

// // // // // // // // // // // //         {/* FORM MODAL */}
// // // // // // // // // // // //         {showForm && (
// // // // // // // // // // // //           <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

// // // // // // // // // // // //             <div className="bg-secondary p-6 rounded-xl w-80">

// // // // // // // // // // // //               <h2 className="mb-3">
// // // // // // // // // // // //                 {editingTx ? "Edit" : "Add"} Transaction
// // // // // // // // // // // //               </h2>

// // // // // // // // // // // //               <input
// // // // // // // // // // // //                 placeholder="Category"
// // // // // // // // // // // //                 value={formData.category}
// // // // // // // // // // // //                 onChange={(e) =>
// // // // // // // // // // // //                   setFormData({ ...formData, category: e.target.value })
// // // // // // // // // // // //                 }
// // // // // // // // // // // //                 className="w-full mb-2 p-2 bg-primary rounded"
// // // // // // // // // // // //               />

// // // // // // // // // // // //               <input
// // // // // // // // // // // //                 type="number"
// // // // // // // // // // // //                 placeholder="Amount"
// // // // // // // // // // // //                 value={formData.amount}
// // // // // // // // // // // //                 onChange={(e) =>
// // // // // // // // // // // //                   setFormData({ ...formData, amount: e.target.value })
// // // // // // // // // // // //                 }
// // // // // // // // // // // //                 className="w-full mb-2 p-2 bg-primary rounded"
// // // // // // // // // // // //               />

// // // // // // // // // // // //               <input
// // // // // // // // // // // //                 type="date"
// // // // // // // // // // // //                 value={formData.date}
// // // // // // // // // // // //                 onChange={(e) =>
// // // // // // // // // // // //                   setFormData({ ...formData, date: e.target.value })
// // // // // // // // // // // //                 }
// // // // // // // // // // // //                 className="w-full mb-2 p-2 bg-primary rounded"
// // // // // // // // // // // //               />

// // // // // // // // // // // //               <select
// // // // // // // // // // // //                 value={formData.type}
// // // // // // // // // // // //                 onChange={(e) =>
// // // // // // // // // // // //                   setFormData({ ...formData, type: e.target.value })
// // // // // // // // // // // //                 }
// // // // // // // // // // // //                 className="w-full mb-2 p-2 bg-primary rounded"
// // // // // // // // // // // //               >
// // // // // // // // // // // //                 <option value="expense">Expense</option>
// // // // // // // // // // // //                 <option value="income">Income</option>
// // // // // // // // // // // //               </select>

// // // // // // // // // // // //               <button onClick={handleSubmit} className="w-full bg-primary p-2 rounded">
// // // // // // // // // // // //                 Save
// // // // // // // // // // // //               </button>

// // // // // // // // // // // //             </div>
// // // // // // // // // // // //           </div>
// // // // // // // // // // // //         )}

// // // // // // // // // // // //       </div>
// // // // // // // // // // // //     </div>
// // // // // // // // // // // //   );
// // // // // // // // // // // // };

// // // // // // // // // // // // export default Transactions;
// // // // // // // // // // import { useState } from "react";
// // // // // // // // // // import { useStore } from "../store/useStore";
// // // // // // // // // // import Navbar from "../components/NavBar";
// // // // // // // // // // import {
// // // // // // // // // //   FaShoppingCart,
// // // // // // // // // //   FaUtensils,
// // // // // // // // // //   FaCar,
// // // // // // // // // //   FaHome,
// // // // // // // // // //   FaMoneyBillWave,
// // // // // // // // // //   FaFilm,
// // // // // // // // // //   FaHeartbeat,
// // // // // // // // // //   FaPlane,
// // // // // // // // // //   FaBook,
// // // // // // // // // // } from "react-icons/fa";

// // // // // // // // // // const getIcon = (category) => {
// // // // // // // // // //   switch (category) {
// // // // // // // // // //     case "Food": return <FaUtensils />;
// // // // // // // // // //     case "Shopping": return <FaShoppingCart />;
// // // // // // // // // //     case "Transport": return <FaCar />;
// // // // // // // // // //     case "Rent": return <FaHome />;
// // // // // // // // // //     case "Entertainment": return <FaFilm />;
// // // // // // // // // //     case "Health": return <FaHeartbeat />;
// // // // // // // // // //     case "Travel": return <FaPlane />;
// // // // // // // // // //     case "Education": return <FaBook />;
// // // // // // // // // //     default: return <FaMoneyBillWave />;
// // // // // // // // // //   }
// // // // // // // // // // };

// // // // // // // // // // const Transactions = () => {
// // // // // // // // // //   const { transactions, role, setTransactions } = useStore();

// // // // // // // // // //   const [search, setSearch] = useState("");
// // // // // // // // // //   const [categoryFilter, setCategoryFilter] = useState("all");
// // // // // // // // // //   const [typeFilter, setTypeFilter] = useState("all");
// // // // // // // // // //   const [sort, setSort] = useState("latest");

// // // // // // // // // //   const [showForm, setShowForm] = useState(false);
// // // // // // // // // //   const [editingTx, setEditingTx] = useState(null);

// // // // // // // // // //   const [formData, setFormData] = useState({
// // // // // // // // // //     category: "",
// // // // // // // // // //     amount: "",
// // // // // // // // // //     type: "expense",
// // // // // // // // // //     date: "",
// // // // // // // // // //   });
// // // // // // // // // //   const uniqueCategories = [
// // // // // // // // // //   ...new Set(transactions.map((t) => t.category)),
// // // // // // // // // // ];

// // // // // // // // // //   // ✅ Filter
// // // // // // // // // //   let filtered = transactions.filter((t) => {
// // // // // // // // // //     return (
// // // // // // // // // //       t.category.toLowerCase().includes(search.toLowerCase()) &&
// // // // // // // // // //       (categoryFilter === "all" || t.category === categoryFilter) &&
// // // // // // // // // //       (typeFilter === "all" || t.type === typeFilter)
// // // // // // // // // //     );
// // // // // // // // // //   });

// // // // // // // // // //   // ✅ Sort
// // // // // // // // // //   filtered.sort((a, b) =>
// // // // // // // // // //     sort === "latest"
// // // // // // // // // //       ? new Date(b.date) - new Date(a.date)
// // // // // // // // // //       : new Date(a.date) - new Date(b.date)
// // // // // // // // // //   );

// // // // // // // // // //   // ✅ Add / Edit
// // // // // // // // // //   const handleSubmit = () => {
// // // // // // // // // //     if (!formData.category || !formData.amount || !formData.date) return;

// // // // // // // // // //     if (editingTx) {
// // // // // // // // // //       setTransactions((prev) =>
// // // // // // // // // //         prev.map((t) =>
// // // // // // // // // //           t.id === editingTx.id ? { ...t, ...formData } : t
// // // // // // // // // //         )
// // // // // // // // // //       );
// // // // // // // // // //     } else {
// // // // // // // // // //       const newTx = {
// // // // // // // // // //         id: Date.now(),
// // // // // // // // // //         ...formData,
// // // // // // // // // //         amount: Number(formData.amount),
// // // // // // // // // //       };

// // // // // // // // // //       setTransactions((prev) => [newTx, ...prev]);
// // // // // // // // // //     }

// // // // // // // // // //     setShowForm(false);
// // // // // // // // // //     setEditingTx(null);
// // // // // // // // // //     setFormData({
// // // // // // // // // //       category: "",
// // // // // // // // // //       amount: "",
// // // // // // // // // //       type: "expense",
// // // // // // // // // //       date: "",
// // // // // // // // // //     });
// // // // // // // // // //   };

// // // // // // // // // //   return (
// // // // // // // // // //     <div className="min-h-screen bg-primary text-light">

// // // // // // // // // //   <Navbar />

// // // // // // // // // //   <div className="px-4 md:px-8 py-8 flex justify-center">
// // // // // // // // // //     <div className="w-full max-w-[1400px]">

// // // // // // // // // //      <div className="min-h-screen bg-primary text-light px-4 md:px-8 py-8 flex justify-center">

// // // // // // // // // //       <div className="w-full max-w-[1400px]">

// // // // // // // // // //         {/* Heading */}
// // // // // // // // // //       <div className="flex items-center justify-between mb-6">
// // // // // // // // // //   <h1 className="text-3xl md:text-4xl font-semibold">
// // // // // // // // // //     Transactions
// // // // // // // // // //   </h1>
// // // // // // // // // // </div>
// // // // // // // // // //         {/* ✅ ADMIN ADD BUTTON */}
// // // // // // // // // //         {role === "admin" && (
// // // // // // // // // //           <div className="flex justify-end mb-4">
// // // // // // // // // //             <button
// // // // // // // // // //               onClick={() => setShowForm(true)}
// // // // // // // // // //               className="bg-secondary px-4 py-2 rounded-lg border border-white/10 hover:scale-105 transition"
// // // // // // // // // //             >
// // // // // // // // // //               + Add Transaction
// // // // // // // // // //             </button>
// // // // // // // // // //           </div>
// // // // // // // // // //         )}

// // // // // // // // // //         {/* Filters */}
// // // // // // // // // //         <div className="bg-secondary p-6 rounded-2xl border border-white/10 mb-10">
// // // // // // // // // //           <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

// // // // // // // // // //             <input
// // // // // // // // // //               placeholder="Search Transaction"
// // // // // // // // // //               value={search}
// // // // // // // // // //               onChange={(e) => setSearch(e.target.value)}
// // // // // // // // // //               className="px-3 py-2 rounded-lg bg-primary border border-white/10 text-sm"
// // // // // // // // // //             />

// // // // // // // // // //             <select
// // // // // // // // // //   value={categoryFilter}
// // // // // // // // // //   onChange={(e) => setCategoryFilter(e.target.value)}
// // // // // // // // // //   className="px-3 py-2 rounded-lg bg-primary border border-white/10 text-sm"
// // // // // // // // // // >
// // // // // // // // // //   <option value="all">Select Category</option>

// // // // // // // // // //   {uniqueCategories.map((cat) => (
// // // // // // // // // //     <option key={cat} value={cat}>
// // // // // // // // // //       {cat}
// // // // // // // // // //     </option>
// // // // // // // // // //   ))}
// // // // // // // // // // </select>

// // // // // // // // // //             <select
// // // // // // // // // //               value={sort}
// // // // // // // // // //               onChange={(e) => setSort(e.target.value)}
// // // // // // // // // //               className="px-3 py-2 rounded-lg bg-primary border border-white/10 text-sm"
// // // // // // // // // //             >
// // // // // // // // // //               <option value="latest">Latest</option>
// // // // // // // // // //               <option value="oldest">Oldest</option>
// // // // // // // // // //             </select>

// // // // // // // // // //             <select
// // // // // // // // // //               value={typeFilter}
// // // // // // // // // //               onChange={(e) => setTypeFilter(e.target.value)}
// // // // // // // // // //               className="px-3 py-2 rounded-lg bg-primary border border-white/10 text-sm"
// // // // // // // // // //             >
// // // // // // // // // //               <option value="all">All</option>
// // // // // // // // // //               <option value="income">Income</option>
// // // // // // // // // //               <option value="expense">Expense</option>
// // // // // // // // // //             </select>

// // // // // // // // // //           </div>
// // // // // // // // // //         </div>

// // // // // // // // // //         {/* Transactions */}
// // // // // // // // // //         <div className="bg-secondary p-6 rounded-2xl border border-white/10">
// // // // // // // // // // {filtered.length === 0 ? (
// // // // // // // // // //   <div className="text-center text-light/60 py-10 text-lg">
// // // // // // // // // //     No transactions found
// // // // // // // // // //   </div>
// // // // // // // // // // ) : (
// // // // // // // // // //   filtered.map((t) => (
// // // // // // // // // //     <div
// // // // // // // // // //       key={t.id}
// // // // // // // // // //       className="flex justify-between items-center bg-primary p-4 rounded-xl mb-3"
// // // // // // // // // //     >
// // // // // // // // // //       <div className="flex gap-4 items-center">
// // // // // // // // // //         <div className="p-3 bg-secondary rounded-lg">
// // // // // // // // // //           {getIcon(t.category)}
// // // // // // // // // //         </div>
// // // // // // // // // //         <div>
// // // // // // // // // //           <p>{t.category}</p>
// // // // // // // // // //           <p className="text-sm text-light/60">{t.date}</p>
// // // // // // // // // //         </div>
// // // // // // // // // //       </div>

// // // // // // // // // //       <div className="text-right">
// // // // // // // // // //   <p className={t.type === "income" ? "text-green-400" : "text-red-400"}>
// // // // // // // // // //     ₹{t.amount}
// // // // // // // // // //   </p>

// // // // // // // // // //   <p className="text-xs text-light/60">
// // // // // // // // // //     {t.type === "income" ? "Income" : "Expense"}
// // // // // // // // // //   </p>

// // // // // // // // // //         {role === "admin" && (
// // // // // // // // // //           <button
// // // // // // // // // //             onClick={() => {
// // // // // // // // // //               setEditingTx(t);
// // // // // // // // // //               setFormData(t);
// // // // // // // // // //               setShowForm(true);
// // // // // // // // // //             }}
// // // // // // // // // //             className="text-xs text-light/60"
// // // // // // // // // //           >
// // // // // // // // // //             Edit
// // // // // // // // // //           </button>
// // // // // // // // // //         )}
// // // // // // // // // //       </div>
// // // // // // // // // //     </div>
// // // // // // // // // //   ))
// // // // // // // // // // )}

// // // // // // // // // //         </div>

// // // // // // // // // //         {/* FORM MODAL */}
// // // // // // // // // //         {showForm && (
// // // // // // // // // //           <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

// // // // // // // // // //             <div className="bg-secondary p-6 rounded-xl w-80">

// // // // // // // // // //               <h2 className="mb-3">
// // // // // // // // // //                 {editingTx ? "Edit" : "Add"} Transaction
// // // // // // // // // //               </h2>

// // // // // // // // // //               <input
// // // // // // // // // //                 placeholder="Category"
// // // // // // // // // //                 value={formData.category}
// // // // // // // // // //                 onChange={(e) =>
// // // // // // // // // //                   setFormData({ ...formData, category: e.target.value })
// // // // // // // // // //                 }
// // // // // // // // // //                 className="w-full mb-2 p-2 bg-primary rounded"
// // // // // // // // // //               />

// // // // // // // // // //               <input
// // // // // // // // // //                 type="number"
// // // // // // // // // //                 placeholder="Amount"
// // // // // // // // // //                 value={formData.amount}
// // // // // // // // // //                 onChange={(e) =>
// // // // // // // // // //                   setFormData({ ...formData, amount: e.target.value })
// // // // // // // // // //                 }
// // // // // // // // // //                 className="w-full mb-2 p-2 bg-primary rounded"
// // // // // // // // // //               />

// // // // // // // // // //               <input
// // // // // // // // // //                 type="date"
// // // // // // // // // //                 value={formData.date}
// // // // // // // // // //                 onChange={(e) =>
// // // // // // // // // //                   setFormData({ ...formData, date: e.target.value })
// // // // // // // // // //                 }
// // // // // // // // // //                 className="w-full mb-2 p-2 bg-primary rounded"
// // // // // // // // // //               />

// // // // // // // // // //               <select
// // // // // // // // // //                 value={formData.type}
// // // // // // // // // //                 onChange={(e) =>
// // // // // // // // // //                   setFormData({ ...formData, type: e.target.value })
// // // // // // // // // //                 }
// // // // // // // // // //                 className="w-full mb-2 p-2 bg-primary rounded"
// // // // // // // // // //               >
// // // // // // // // // //                 <option value="expense">Expense</option>
// // // // // // // // // //                 <option value="income">Income</option>
// // // // // // // // // //               </select>

// // // // // // // // // //               <button onClick={handleSubmit} className="w-full bg-primary p-2 rounded">
// // // // // // // // // //                 Save
// // // // // // // // // //               </button>

// // // // // // // // // //             </div>
// // // // // // // // // //           </div>
// // // // // // // // // //         )}

// // // // // // // // // //       </div>
// // // // // // // // // //     </div>

// // // // // // // // // //     </div>
// // // // // // // // // //   </div>

// // // // // // // // // // </div>
// // // // // // // // // //   )
// // // // // // // // // // };

// // // // // // // // // // export default Transactions;

// // // // // // // // // import { useState } from "react";
// // // // // // // // // import { useStore } from "../store/useStore";
// // // // // // // // // import Navbar from "../components/NavBar";
// // // // // // // // // import {
// // // // // // // // //   FaShoppingCart,
// // // // // // // // //   FaUtensils,
// // // // // // // // //   FaCar,
// // // // // // // // //   FaHome,
// // // // // // // // //   FaMoneyBillWave,
// // // // // // // // //   FaFilm,
// // // // // // // // //   FaHeartbeat,
// // // // // // // // //   FaPlane,
// // // // // // // // //   FaBook,
// // // // // // // // // } from "react-icons/fa";

// // // // // // // // // // Map categories to icons
// // // // // // // // // const getIcon = (category) => {
// // // // // // // // //   switch (category) {
// // // // // // // // //     case "Food":
// // // // // // // // //       return <FaUtensils />;
// // // // // // // // //     case "Shopping":
// // // // // // // // //       return <FaShoppingCart />;
// // // // // // // // //     case "Transport":
// // // // // // // // //       return <FaCar />;
// // // // // // // // //     case "Rent":
// // // // // // // // //       return <FaHome />;
// // // // // // // // //     case "Entertainment":
// // // // // // // // //       return <FaFilm />;
// // // // // // // // //     case "Health":
// // // // // // // // //       return <FaHeartbeat />;
// // // // // // // // //     case "Travel":
// // // // // // // // //       return <FaPlane />;
// // // // // // // // //     case "Education":
// // // // // // // // //       return <FaBook />;
// // // // // // // // //     default:
// // // // // // // // //       return <FaMoneyBillWave />;
// // // // // // // // //   }
// // // // // // // // // };

// // // // // // // // // // Default categories for dropdown
// // // // // // // // // const categoryOptions = [
// // // // // // // // //   "Food",
// // // // // // // // //   "Shopping",
// // // // // // // // //   "Transport",
// // // // // // // // //   "Rent",
// // // // // // // // //   "Entertainment",
// // // // // // // // //   "Health",
// // // // // // // // //   "Travel",
// // // // // // // // //   "Education",
// // // // // // // // //   "Salary",
// // // // // // // // //   "Freelance",
// // // // // // // // //   "Investments",
// // // // // // // // //   "Bills",
// // // // // // // // //   "Gift",
// // // // // // // // // ];

// // // // // // // // // const Transactions = () => {
// // // // // // // // //   const { transactions, role, setTransactions } = useStore();

// // // // // // // // //   const [search, setSearch] = useState("");
// // // // // // // // //   const [categoryFilter, setCategoryFilter] = useState("all");
// // // // // // // // //   const [typeFilter, setTypeFilter] = useState("all");
// // // // // // // // //   const [sort, setSort] = useState("latest");

// // // // // // // // //   const [showForm, setShowForm] = useState(false);
// // // // // // // // //   const [editingTx, setEditingTx] = useState(null);

// // // // // // // // //   const [formData, setFormData] = useState({
// // // // // // // // //     category: "",
// // // // // // // // //     amount: "",
// // // // // // // // //     type: "expense",
// // // // // // // // //     date: "",
// // // // // // // // //   });

// // // // // // // // //   const uniqueCategories = [
// // // // // // // // //     ...new Set(transactions.map((t) => t.category)),
// // // // // // // // //   ];

// // // // // // // // //   // Filter & search
// // // // // // // // //   let filtered = transactions.filter((t) => {
// // // // // // // // //     return (
// // // // // // // // //       t.category.toLowerCase().includes(search.toLowerCase()) &&
// // // // // // // // //       (categoryFilter === "all" || t.category === categoryFilter) &&
// // // // // // // // //       (typeFilter === "all" || t.type === typeFilter)
// // // // // // // // //     );
// // // // // // // // //   });

// // // // // // // // //   // Sort
// // // // // // // // //   filtered.sort((a, b) =>
// // // // // // // // //     sort === "latest"
// // // // // // // // //       ? new Date(b.date) - new Date(a.date)
// // // // // // // // //       : new Date(a.date) - new Date(b.date)
// // // // // // // // //   );

// // // // // // // // //   // Add / Edit
// // // // // // // // //   const handleSubmit = () => {
// // // // // // // // //     if (!formData.category || !formData.amount || !formData.date) return;

// // // // // // // // //     if (editingTx) {
// // // // // // // // //       setTransactions((prev) =>
// // // // // // // // //         prev.map((t) =>
// // // // // // // // //           t.id === editingTx.id ? { ...t, ...formData, amount: Number(formData.amount) } : t
// // // // // // // // //         )
// // // // // // // // //       );
// // // // // // // // //     } else {
// // // // // // // // //       const newTx = {
// // // // // // // // //         id: Date.now(),
// // // // // // // // //         ...formData,
// // // // // // // // //         amount: Number(formData.amount),
// // // // // // // // //       };
// // // // // // // // //       setTransactions((prev) => [newTx, ...prev]);
// // // // // // // // //     }

// // // // // // // // //     setShowForm(false);
// // // // // // // // //     setEditingTx(null);
// // // // // // // // //     setFormData({
// // // // // // // // //       category: "",
// // // // // // // // //       amount: "",
// // // // // // // // //       type: "expense",
// // // // // // // // //       date: "",
// // // // // // // // //     });
// // // // // // // // //   };

// // // // // // // // //   return (
// // // // // // // // //     <div className="min-h-screen bg-primary text-light">
// // // // // // // // //       <Navbar />

// // // // // // // // //       <div className="px-4 md:px-8 py-8 flex justify-center">
// // // // // // // // //         <div className="w-full max-w-[1400px]">
// // // // // // // // //           {/* Heading */}
// // // // // // // // //           <div className="flex items-center justify-between mb-6">
// // // // // // // // //             <h1 className="text-3xl md:text-4xl font-semibold">
// // // // // // // // //               Transactions
// // // // // // // // //             </h1>
// // // // // // // // //           </div>

// // // // // // // // //           {/* Admin Add Button */}
// // // // // // // // //           {role === "admin" && (
// // // // // // // // //             <div className="flex justify-end mb-4">
// // // // // // // // //               <button
// // // // // // // // //                 onClick={() => setShowForm(true)}
// // // // // // // // //                 className="bg-secondary px-4 py-2 rounded-lg border border-white/10 hover:scale-105 transition"
// // // // // // // // //               >
// // // // // // // // //                 + Add Transaction
// // // // // // // // //               </button>
// // // // // // // // //             </div>
// // // // // // // // //           )}

// // // // // // // // //           {/* Filters */}
// // // // // // // // //           <div className="bg-secondary p-6 rounded-2xl border border-white/10 mb-10">
// // // // // // // // //             <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
// // // // // // // // //               <input
// // // // // // // // //                 placeholder="Search Transaction"
// // // // // // // // //                 value={search}
// // // // // // // // //                 onChange={(e) => setSearch(e.target.value)}
// // // // // // // // //                 className="px-3 py-2 rounded-lg bg-primary border border-white/10 text-sm"
// // // // // // // // //               />

// // // // // // // // //               <select
// // // // // // // // //                 value={categoryFilter}
// // // // // // // // //                 onChange={(e) => setCategoryFilter(e.target.value)}
// // // // // // // // //                 className="px-3 py-2 rounded-lg bg-primary border border-white/10 text-sm"
// // // // // // // // //               >
// // // // // // // // //                 <option value="all">All Categories</option>
// // // // // // // // //                 {uniqueCategories.map((cat) => (
// // // // // // // // //                   <option key={cat} value={cat}>
// // // // // // // // //                     {cat}
// // // // // // // // //                   </option>
// // // // // // // // //                 ))}
// // // // // // // // //               </select>

// // // // // // // // //               <select
// // // // // // // // //                 value={sort}
// // // // // // // // //                 onChange={(e) => setSort(e.target.value)}
// // // // // // // // //                 className="px-3 py-2 rounded-lg bg-primary border border-white/10 text-sm"
// // // // // // // // //               >
// // // // // // // // //                 <option value="latest">Latest</option>
// // // // // // // // //                 <option value="oldest">Oldest</option>
// // // // // // // // //               </select>

// // // // // // // // //               <select
// // // // // // // // //                 value={typeFilter}
// // // // // // // // //                 onChange={(e) => setTypeFilter(e.target.value)}
// // // // // // // // //                 className="px-3 py-2 rounded-lg bg-primary border border-white/10 text-sm"
// // // // // // // // //               >
// // // // // // // // //                 <option value="all">All Types</option>
// // // // // // // // //                 <option value="income">Income</option>
// // // // // // // // //                 <option value="expense">Expense</option>
// // // // // // // // //               </select>
// // // // // // // // //             </div>
// // // // // // // // //           </div>

// // // // // // // // //           {/* Transactions List */}
// // // // // // // // //           <div className="bg-secondary p-6 rounded-2xl border border-white/10">
// // // // // // // // //             {filtered.length === 0 ? (
// // // // // // // // //               <div className="text-center text-light/60 py-10 text-lg">
// // // // // // // // //                 No transactions found
// // // // // // // // //               </div>
// // // // // // // // //             ) : (
// // // // // // // // //               filtered.map((t) => (
// // // // // // // // //                 <div
// // // // // // // // //                   key={t.id}
// // // // // // // // //                   className="flex justify-between items-center bg-primary p-4 rounded-xl mb-3"
// // // // // // // // //                 >
// // // // // // // // //                   <div className="flex gap-4 items-center">
// // // // // // // // //                     <div className="p-3 bg-secondary rounded-lg">{getIcon(t.category)}</div>
// // // // // // // // //                     <div>
// // // // // // // // //                       <p>{t.category}</p>
// // // // // // // // //                       <p className="text-sm text-light/60">{t.date}</p>
// // // // // // // // //                     </div>
// // // // // // // // //                   </div>

// // // // // // // // //                   <div className="text-right">
// // // // // // // // //                     <p className={t.type === "income" ? "text-green-400" : "text-red-400"}>
// // // // // // // // //                       ₹{t.amount}
// // // // // // // // //                     </p>

// // // // // // // // //                     <p className="text-xs text-light/60">
// // // // // // // // //                       {t.type === "income" ? "Income" : "Expense"}
// // // // // // // // //                     </p>

// // // // // // // // //                     {role === "admin" && (
// // // // // // // // //                       <button
// // // // // // // // //                         onClick={() => {
// // // // // // // // //                           setEditingTx(t);
// // // // // // // // //                           setFormData(t);
// // // // // // // // //                           setShowForm(true);
// // // // // // // // //                         }}
// // // // // // // // //                         className="text-xs text-light/60"
// // // // // // // // //                       >
// // // // // // // // //                         Edit
// // // // // // // // //                       </button>
// // // // // // // // //                     )}
// // // // // // // // //                   </div>
// // // // // // // // //                 </div>
// // // // // // // // //               ))
// // // // // // // // //             )}
// // // // // // // // //           </div>

// // // // // // // // //           {/* FORM MODAL */}
// // // // // // // // //           {showForm && (
// // // // // // // // //             <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
// // // // // // // // //               <div className="bg-secondary p-6 rounded-xl w-80">
// // // // // // // // //                 <h2 className="mb-3">{editingTx ? "Edit" : "Add"} Transaction</h2>

// // // // // // // // //                 {/* ✅ Dropdown for category */}
// // // // // // // // //                 <select
// // // // // // // // //                   value={formData.category}
// // // // // // // // //                   onChange={(e) =>
// // // // // // // // //                     setFormData({ ...formData, category: e.target.value })
// // // // // // // // //                   }
// // // // // // // // //                   className="w-full mb-2 p-2 bg-primary rounded"
// // // // // // // // //                 >
// // // // // // // // //                   <option value="">Select Category</option>
// // // // // // // // //                   {categoryOptions.map((cat) => (
// // // // // // // // //                     <option key={cat} value={cat}>
// // // // // // // // //                       {cat}
// // // // // // // // //                     </option>
// // // // // // // // //                   ))}
// // // // // // // // //                 </select>

// // // // // // // // //                 <input
// // // // // // // // //                   type="number"
// // // // // // // // //                   placeholder="Amount"
// // // // // // // // //                   value={formData.amount}
// // // // // // // // //                   onChange={(e) =>
// // // // // // // // //                     setFormData({ ...formData, amount: e.target.value })
// // // // // // // // //                   }
// // // // // // // // //                   className="w-full mb-2 p-2 bg-primary rounded"
// // // // // // // // //                 />

// // // // // // // // //                 <input
// // // // // // // // //                   type="date"
// // // // // // // // //                   value={formData.date}
// // // // // // // // //                   onChange={(e) =>
// // // // // // // // //                     setFormData({ ...formData, date: e.target.value })
// // // // // // // // //                   }
// // // // // // // // //                   className="w-full mb-2 p-2 bg-primary rounded"
// // // // // // // // //                 />

// // // // // // // // //                 <select
// // // // // // // // //                   value={formData.type}
// // // // // // // // //                   onChange={(e) =>
// // // // // // // // //                     setFormData({ ...formData, type: e.target.value })
// // // // // // // // //                   }
// // // // // // // // //                   className="w-full mb-2 p-2 bg-primary rounded"
// // // // // // // // //                 >
// // // // // // // // //                   <option value="expense">Expense</option>
// // // // // // // // //                   <option value="income">Income</option>
// // // // // // // // //                 </select>

// // // // // // // // //                 <button
// // // // // // // // //                   onClick={handleSubmit}
// // // // // // // // //                   className="w-full bg-primary p-2 rounded"
// // // // // // // // //                 >
// // // // // // // // //                   Save
// // // // // // // // //                 </button>
// // // // // // // // //               </div>
// // // // // // // // //             </div>
// // // // // // // // //           )}
// // // // // // // // //         </div>
// // // // // // // // //       </div>
// // // // // // // // //     </div>
// // // // // // // // //   );
// // // // // // // // // };

// // // // // // // // // export default Transactions;


// // // // // // // // import { useState } from "react";
// // // // // // // // import { useStore } from "../store/useStore";
// // // // // // // // import Navbar from "../components/NavBar";
// // // // // // // // import {
// // // // // // // //   FaShoppingCart,
// // // // // // // //   FaUtensils,
// // // // // // // //   FaCar,
// // // // // // // //   FaHome,
// // // // // // // //   FaMoneyBillWave,
// // // // // // // //   FaFilm,
// // // // // // // //   FaHeartbeat,
// // // // // // // //   FaPlane,
// // // // // // // //   FaBook,
// // // // // // // // } from "react-icons/fa";

// // // // // // // // // Icon mapping
// // // // // // // // const getIcon = (category) => {
// // // // // // // //   switch (category) {
// // // // // // // //     case "Food":
// // // // // // // //       return <FaUtensils />;
// // // // // // // //     case "Shopping":
// // // // // // // //       return <FaShoppingCart />;
// // // // // // // //     case "Transport":
// // // // // // // //       return <FaCar />;
// // // // // // // //     case "Rent":
// // // // // // // //       return <FaHome />;
// // // // // // // //     case "Entertainment":
// // // // // // // //       return <FaFilm />;
// // // // // // // //     case "Health":
// // // // // // // //       return <FaHeartbeat />;
// // // // // // // //     case "Travel":
// // // // // // // //       return <FaPlane />;
// // // // // // // //     case "Education":
// // // // // // // //       return <FaBook />;
// // // // // // // //     default:
// // // // // // // //       return <FaMoneyBillWave />;
// // // // // // // //   }
// // // // // // // // };

// // // // // // // // const categoryOptions = [
// // // // // // // //   "Food",
// // // // // // // //   "Shopping",
// // // // // // // //   "Transport",
// // // // // // // //   "Rent",
// // // // // // // //   "Entertainment",
// // // // // // // //   "Health",
// // // // // // // //   "Travel",
// // // // // // // //   "Education",
// // // // // // // //   "Salary",
// // // // // // // //   "Freelance",
// // // // // // // //   "Investments",
// // // // // // // //   "Bills",
// // // // // // // //   "Gift",
// // // // // // // // ];

// // // // // // // // const Transactions = () => {
// // // // // // // //   const { transactions, role, setTransactions } = useStore();

// // // // // // // //   const [search, setSearch] = useState("");
// // // // // // // //   const [showForm, setShowForm] = useState(false);
// // // // // // // //   const [editingTx, setEditingTx] = useState(null);

// // // // // // // //   const [formData, setFormData] = useState({
// // // // // // // //     category: "",
// // // // // // // //     amount: "",
// // // // // // // //     type: "expense",
// // // // // // // //     date: "",
// // // // // // // //   });

// // // // // // // //   // Filter
// // // // // // // //   const filtered = transactions
// // // // // // // //     .filter((t) =>
// // // // // // // //       t.category.toLowerCase().includes(search.toLowerCase())
// // // // // // // //     )
// // // // // // // //     .sort((a, b) => new Date(b.date) - new Date(a.date));

// // // // // // // //   // Submit
// // // // // // // //   const handleSubmit = () => {
// // // // // // // //     if (!formData.category || !formData.amount || !formData.date) return;

// // // // // // // //     if (editingTx) {
// // // // // // // //       setTransactions((prev) =>
// // // // // // // //         prev.map((t) =>
// // // // // // // //           t.id === editingTx.id
// // // // // // // //             ? { ...t, ...formData, amount: Number(formData.amount) }
// // // // // // // //             : t
// // // // // // // //         )
// // // // // // // //       );
// // // // // // // //     } else {
// // // // // // // //       const newTx = {
// // // // // // // //         id: Date.now(),
// // // // // // // //         ...formData,
// // // // // // // //         amount: Number(formData.amount),
// // // // // // // //       };
// // // // // // // //       setTransactions((prev) => [newTx, ...prev]);
// // // // // // // //     }

// // // // // // // //     setShowForm(false);
// // // // // // // //     setEditingTx(null);
// // // // // // // //     setFormData({
// // // // // // // //       category: "",
// // // // // // // //       amount: "",
// // // // // // // //       type: "expense",
// // // // // // // //       date: "",
// // // // // // // //     });
// // // // // // // //   };

// // // // // // // //   return (
// // // // // // // //     <div className="min-h-screen bg-[hsl(var(--background))] text-[hsl(var(--foreground))]">
// // // // // // // //       <Navbar />

// // // // // // // //       <div className="px-4 md:px-8 py-8 flex justify-center">
// // // // // // // //         <div className="w-full max-w-[1200px]">

// // // // // // // //           {/* Heading */}
// // // // // // // //           <h1 className="text-3xl md:text-4xl font-semibold mb-6">
// // // // // // // //             Transactions
// // // // // // // //           </h1>

// // // // // // // //           {/* Add Button */}
// // // // // // // //           {role === "admin" && (
// // // // // // // //             <div className="flex justify-end mb-4">
// // // // // // // //               <button
// // // // // // // //                 onClick={() => setShowForm(true)}
// // // // // // // //                 className="px-4 py-2 rounded-xl bg-[hsl(var(--primary))] text-white hover:opacity-90 transition"
// // // // // // // //               >
// // // // // // // //                 + Add Transaction
// // // // // // // //               </button>
// // // // // // // //             </div>
// // // // // // // //           )}

// // // // // // // //           {/* Search Bar */}
// // // // // // // //           <div className="mb-6">
// // // // // // // //             <p className="text-sm text-[hsl(var(--muted-foreground))] mb-2">
// // // // // // // //               {filtered.length} records found
// // // // // // // //             </p>

// // // // // // // //             <div className="flex gap-4 items-center bg-[hsl(var(--card))] p-4 rounded-2xl border border-[hsl(var(--border))]">
// // // // // // // //               <input
// // // // // // // //                 placeholder="Search by name or category..."
// // // // // // // //                 value={search}
// // // // // // // //                 onChange={(e) => setSearch(e.target.value)}
// // // // // // // //                 className="flex-1 bg-transparent outline-none text-sm"
// // // // // // // //               />

// // // // // // // //               <button className="px-4 py-2 rounded-xl border border-[hsl(var(--border))] hover:bg-white/5">
// // // // // // // //                 Filters
// // // // // // // //               </button>
// // // // // // // //             </div>
// // // // // // // //           </div>

// // // // // // // //           {/* Transactions List */}
// // // // // // // //           <div className="bg-[hsl(var(--card))] p-4 rounded-2xl border border-[hsl(var(--border))]">

// // // // // // // //             {filtered.length === 0 ? (
// // // // // // // //               <div className="text-center text-[hsl(var(--muted-foreground))] py-10">
// // // // // // // //                 No transactions found
// // // // // // // //               </div>
// // // // // // // //             ) : (
// // // // // // // //               filtered.map((t) => (
// // // // // // // //                 <div
// // // // // // // //                   key={t.id}
// // // // // // // //                   className="flex justify-between items-center p-4 rounded-xl hover:bg-white/5 hover:scale-[1.01] transition mb-2"
// // // // // // // //                 >
// // // // // // // //                   {/* LEFT */}
// // // // // // // //                   <div className="flex items-center gap-4">
// // // // // // // //                     <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-[hsl(var(--muted))] text-[hsl(var(--primary))] text-lg">
// // // // // // // //                       {getIcon(t.category)}
// // // // // // // //                     </div>

// // // // // // // //                     <div>
// // // // // // // //                       <p className="font-medium">{t.category}</p>
// // // // // // // //                       <p className="text-sm text-[hsl(var(--muted-foreground))]">
// // // // // // // //                         {t.category} • {t.date}
// // // // // // // //                       </p>
// // // // // // // //                     </div>
// // // // // // // //                   </div>

// // // // // // // //                   {/* RIGHT */}
// // // // // // // //                   <div className="text-right">
// // // // // // // //                     <span
// // // // // // // //                       className={`text-xs px-3 py-1 rounded-full mb-1 inline-block
// // // // // // // //                       ${
// // // // // // // //                         t.type === "income"
// // // // // // // //                           ? "bg-green-500/10 text-green-400"
// // // // // // // //                           : "bg-red-500/10 text-red-400"
// // // // // // // //                       }`}
// // // // // // // //                     >
// // // // // // // //                       {t.type.toUpperCase()}
// // // // // // // //                     </span>

// // // // // // // //                     <p
// // // // // // // //                       className={`font-semibold ${
// // // // // // // //                         t.type === "income"
// // // // // // // //                           ? "text-green-400"
// // // // // // // //                           : "text-red-400"
// // // // // // // //                       }`}
// // // // // // // //                     >
// // // // // // // //                       {t.type === "income" ? "+" : "-"}₹{t.amount}
// // // // // // // //                     </p>

// // // // // // // //                     {role === "admin" && (
// // // // // // // //                       <button
// // // // // // // //                         onClick={() => {
// // // // // // // //                           setEditingTx(t);
// // // // // // // //                           setFormData(t);
// // // // // // // //                           setShowForm(true);
// // // // // // // //                         }}
// // // // // // // //                         className="text-xs text-[hsl(var(--muted-foreground))]"
// // // // // // // //                       >
// // // // // // // //                         Edit
// // // // // // // //                       </button>
// // // // // // // //                     )}
// // // // // // // //                   </div>
// // // // // // // //                 </div>
// // // // // // // //               ))
// // // // // // // //             )}
// // // // // // // //           </div>

// // // // // // // //           {/* MODAL */}
// // // // // // // //           {showForm && (
// // // // // // // //             <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
// // // // // // // //               <div className="bg-[hsl(var(--card))] p-6 rounded-xl w-80 border border-[hsl(var(--border))]">
// // // // // // // //                 <h2 className="mb-3 font-semibold">
// // // // // // // //                   {editingTx ? "Edit" : "Add"} Transaction
// // // // // // // //                 </h2>

// // // // // // // //                 <select
// // // // // // // //                   value={formData.category}
// // // // // // // //                   onChange={(e) =>
// // // // // // // //                     setFormData({ ...formData, category: e.target.value })
// // // // // // // //                   }
// // // // // // // //                   className="w-full mb-2 p-2 bg-[hsl(var(--muted))] rounded"
// // // // // // // //                 >
// // // // // // // //                   <option value="">Select Category</option>
// // // // // // // //                   {categoryOptions.map((cat) => (
// // // // // // // //                     <option key={cat}>{cat}</option>
// // // // // // // //                   ))}
// // // // // // // //                 </select>

// // // // // // // //                 <input
// // // // // // // //                   type="number"
// // // // // // // //                   placeholder="Amount"
// // // // // // // //                   value={formData.amount}
// // // // // // // //                   onChange={(e) =>
// // // // // // // //                     setFormData({ ...formData, amount: e.target.value })
// // // // // // // //                   }
// // // // // // // //                   className="w-full mb-2 p-2 bg-[hsl(var(--muted))] rounded"
// // // // // // // //                 />

// // // // // // // //                 <input
// // // // // // // //                   type="date"
// // // // // // // //                   value={formData.date}
// // // // // // // //                   onChange={(e) =>
// // // // // // // //                     setFormData({ ...formData, date: e.target.value })
// // // // // // // //                   }
// // // // // // // //                   className="w-full mb-2 p-2 bg-[hsl(var(--muted))] rounded"
// // // // // // // //                 />

// // // // // // // //                 <select
// // // // // // // //                   value={formData.type}
// // // // // // // //                   onChange={(e) =>
// // // // // // // //                     setFormData({ ...formData, type: e.target.value })
// // // // // // // //                   }
// // // // // // // //                   className="w-full mb-2 p-2 bg-[hsl(var(--muted))] rounded"
// // // // // // // //                 >
// // // // // // // //                   <option value="expense">Expense</option>
// // // // // // // //                   <option value="income">Income</option>
// // // // // // // //                 </select>

// // // // // // // //                 <button
// // // // // // // //                   onClick={handleSubmit}
// // // // // // // //                   className="w-full bg-[hsl(var(--primary))] p-2 rounded text-white"
// // // // // // // //                 >
// // // // // // // //                   Save
// // // // // // // //                 </button>
// // // // // // // //               </div>
// // // // // // // //             </div>
// // // // // // // //           )}

// // // // // // // //         </div>
// // // // // // // //       </div>
// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // };

// // // // // // // // export default Transactions;

// // // // // // // import { useState } from "react";
// // // // // // // import { useStore } from "../store/useStore";
// // // // // // // import Navbar from "../components/NavBar";
// // // // // // // import {
// // // // // // //   FaShoppingCart,
// // // // // // //   FaUtensils,
// // // // // // //   FaCar,
// // // // // // //   FaHome,
// // // // // // //   FaMoneyBillWave,
// // // // // // //   FaFilm,
// // // // // // //   FaHeartbeat,
// // // // // // //   FaPlane,
// // // // // // //   FaBook,
// // // // // // // } from "react-icons/fa";

// // // // // // // // Icon mapping
// // // // // // // const getIcon = (category) => {
// // // // // // //   switch (category) {
// // // // // // //     case "Food":
// // // // // // //       return <FaUtensils />;
// // // // // // //     case "Shopping":
// // // // // // //       return <FaShoppingCart />;
// // // // // // //     case "Transport":
// // // // // // //       return <FaCar />;
// // // // // // //     case "Rent":
// // // // // // //       return <FaHome />;
// // // // // // //     case "Entertainment":
// // // // // // //       return <FaFilm />;
// // // // // // //     case "Health":
// // // // // // //       return <FaHeartbeat />;
// // // // // // //     case "Travel":
// // // // // // //       return <FaPlane />;
// // // // // // //     case "Education":
// // // // // // //       return <FaBook />;
// // // // // // //     default:
// // // // // // //       return <FaMoneyBillWave />;
// // // // // // //   }
// // // // // // // };

// // // // // // // const categoryOptions = [
// // // // // // //   "Food",
// // // // // // //   "Shopping",
// // // // // // //   "Transport",
// // // // // // //   "Rent",
// // // // // // //   "Entertainment",
// // // // // // //   "Health",
// // // // // // //   "Travel",
// // // // // // //   "Education",
// // // // // // //   "Salary",
// // // // // // //   "Freelance",
// // // // // // //   "Investments",
// // // // // // //   "Bills",
// // // // // // //   "Gift",
// // // // // // // ];

// // // // // // // const Transactions = () => {
// // // // // // //   const { transactions, role, setTransactions } = useStore();

// // // // // // //   const [search, setSearch] = useState("");
// // // // // // //   const [showForm, setShowForm] = useState(false);
// // // // // // //   const [editingTx, setEditingTx] = useState(null);

// // // // // // //   const [formData, setFormData] = useState({
// // // // // // //     category: "",
// // // // // // //     amount: "",
// // // // // // //     type: "expense",
// // // // // // //     date: "",
// // // // // // //   });

// // // // // // //   // Filter
// // // // // // //   const filtered = transactions
// // // // // // //     .filter((t) =>
// // // // // // //       t.category.toLowerCase().includes(search.toLowerCase())
// // // // // // //     )
// // // // // // //     .sort((a, b) => new Date(b.date) - new Date(a.date));

// // // // // // //   // Submit
// // // // // // //   const handleSubmit = () => {
// // // // // // //     if (!formData.category || !formData.amount || !formData.date) return;

// // // // // // //     if (editingTx) {
// // // // // // //       setTransactions((prev) =>
// // // // // // //         prev.map((t) =>
// // // // // // //           t.id === editingTx.id
// // // // // // //             ? { ...t, ...formData, amount: Number(formData.amount) }
// // // // // // //             : t
// // // // // // //         )
// // // // // // //       );
// // // // // // //     } else {
// // // // // // //       const newTx = {
// // // // // // //         id: Date.now(),
// // // // // // //         ...formData,
// // // // // // //         amount: Number(formData.amount),
// // // // // // //       };
// // // // // // //       setTransactions((prev) => [newTx, ...prev]);
// // // // // // //     }

// // // // // // //     setShowForm(false);
// // // // // // //     setEditingTx(null);
// // // // // // //     setFormData({
// // // // // // //       category: "",
// // // // // // //       amount: "",
// // // // // // //       type: "expense",
// // // // // // //       date: "",
// // // // // // //     });
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <div className="min-h-screen bg-[hsl(var(--background))] text-[hsl(var(--foreground))]">
// // // // // // //       <Navbar />

// // // // // // //       <div className="px-4 md:px-8 py-8 flex justify-center">
// // // // // // //         <div className="w-full max-w-[1200px]">

// // // // // // //           {/* Heading */}
// // // // // // //           <h1 className="text-3xl md:text-4xl font-semibold mb-6">
// // // // // // //             Transactions
// // // // // // //           </h1>

// // // // // // //           {/* Add Button */}
// // // // // // //           {role === "admin" && (
// // // // // // //             <div className="flex justify-end mb-4">
// // // // // // //               <button
// // // // // // //                 onClick={() => setShowForm(true)}
// // // // // // //                 className="px-4 py-2 rounded-xl bg-[hsl(var(--primary))] text-white hover:opacity-90 transition"
// // // // // // //               >
// // // // // // //                 + Add Transaction
// // // // // // //               </button>
// // // // // // //             </div>
// // // // // // //           )}

// // // // // // //           {/* Search Bar */}
// // // // // // //           <div className="mb-6">
// // // // // // //             <p className="text-sm text-[hsl(var(--muted-foreground))] mb-2">
// // // // // // //               {filtered.length} records found
// // // // // // //             </p>

// // // // // // //             <div className="flex gap-4 items-center bg-[hsl(var(--card))] p-4 rounded-2xl border border-[hsl(var(--border))]">
// // // // // // //               <input
// // // // // // //                 placeholder="Search by name or category..."
// // // // // // //                 value={search}
// // // // // // //                 onChange={(e) => setSearch(e.target.value)}
// // // // // // //                 className="flex-1 bg-transparent outline-none text-sm"
// // // // // // //               />

// // // // // // //               <button className="px-4 py-2 rounded-xl border border-[hsl(var(--border))] hover:bg-white/5">
// // // // // // //                 Filters
// // // // // // //               </button>
// // // // // // //             </div>
// // // // // // //           </div>

// // // // // // //           {/* Transactions List */}
// // // // // // //           <div className="bg-[hsl(var(--card))] p-4 rounded-2xl border border-[hsl(var(--border))]">

// // // // // // //             {filtered.length === 0 ? (
// // // // // // //               <div className="text-center text-[hsl(var(--muted-foreground))] py-10">
// // // // // // //                 No transactions found
// // // // // // //               </div>
// // // // // // //             ) : (
// // // // // // //               filtered.map((t) => (
// // // // // // //                 <div
// // // // // // //                   key={t.id}
// // // // // // //                   className="flex justify-between items-center p-4 rounded-xl hover:bg-white/5 hover:scale-[1.01] transition mb-2"
// // // // // // //                 >
// // // // // // //                   {/* LEFT */}
// // // // // // //                   <div className="flex items-center gap-4">
// // // // // // //                     <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-[hsl(var(--muted))] text-[hsl(var(--primary))] text-lg">
// // // // // // //                       {getIcon(t.category)}
// // // // // // //                     </div>

// // // // // // //                     <div>
// // // // // // //                       <p className="font-medium">{t.category}</p>
// // // // // // //                       <p className="text-sm text-[hsl(var(--muted-foreground))]">
// // // // // // //                         {t.category} • {t.date}
// // // // // // //                       </p>
// // // // // // //                     </div>
// // // // // // //                   </div>

// // // // // // //                   {/* RIGHT */}
// // // // // // //                   <div className="text-right">
// // // // // // //                     <span
// // // // // // //                       className={`text-xs px-3 py-1 rounded-full mb-1 inline-block
// // // // // // //                       ${
// // // // // // //                         t.type === "income"
// // // // // // //                           ? "bg-green-500/10 text-green-400"
// // // // // // //                           : "bg-red-500/10 text-red-400"
// // // // // // //                       }`}
// // // // // // //                     >
// // // // // // //                       {t.type.toUpperCase()}
// // // // // // //                     </span>

// // // // // // //                     <p
// // // // // // //                       className={`font-semibold ${
// // // // // // //                         t.type === "income"
// // // // // // //                           ? "text-green-400"
// // // // // // //                           : "text-red-400"
// // // // // // //                       }`}
// // // // // // //                     >
// // // // // // //                       {t.type === "income" ? "+" : "-"}₹{t.amount}
// // // // // // //                     </p>

// // // // // // //                     {role === "admin" && (
// // // // // // //                       <button
// // // // // // //                         onClick={() => {
// // // // // // //                           setEditingTx(t);
// // // // // // //                           setFormData(t);
// // // // // // //                           setShowForm(true);
// // // // // // //                         }}
// // // // // // //                         className="text-xs text-[hsl(var(--muted-foreground))]"
// // // // // // //                       >
// // // // // // //                         Edit
// // // // // // //                       </button>
// // // // // // //                     )}
// // // // // // //                   </div>
// // // // // // //                 </div>
// // // // // // //               ))
// // // // // // //             )}
// // // // // // //           </div>

// // // // // // //           {/* MODAL */}
// // // // // // //           {showForm && (
// // // // // // //             <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
// // // // // // //               <div className="bg-[hsl(var(--card))] p-6 rounded-xl w-80 border border-[hsl(var(--border))]">
// // // // // // //                 <h2 className="mb-3 font-semibold">
// // // // // // //                   {editingTx ? "Edit" : "Add"} Transaction
// // // // // // //                 </h2>

// // // // // // //                 <select
// // // // // // //                   value={formData.category}
// // // // // // //                   onChange={(e) =>
// // // // // // //                     setFormData({ ...formData, category: e.target.value })
// // // // // // //                   }
// // // // // // //                   className="w-full mb-2 p-2 bg-[hsl(var(--muted))] rounded"
// // // // // // //                 >
// // // // // // //                   <option value="">Select Category</option>
// // // // // // //                   {categoryOptions.map((cat) => (
// // // // // // //                     <option key={cat}>{cat}</option>
// // // // // // //                   ))}
// // // // // // //                 </select>

// // // // // // //                 <input
// // // // // // //                   type="number"
// // // // // // //                   placeholder="Amount"
// // // // // // //                   value={formData.amount}
// // // // // // //                   onChange={(e) =>
// // // // // // //                     setFormData({ ...formData, amount: e.target.value })
// // // // // // //                   }
// // // // // // //                   className="w-full mb-2 p-2 bg-[hsl(var(--muted))] rounded"
// // // // // // //                 />

// // // // // // //                 <input
// // // // // // //                   type="date"
// // // // // // //                   value={formData.date}
// // // // // // //                   onChange={(e) =>
// // // // // // //                     setFormData({ ...formData, date: e.target.value })
// // // // // // //                   }
// // // // // // //                   className="w-full mb-2 p-2 bg-[hsl(var(--muted))] rounded"
// // // // // // //                 />

// // // // // // //                 <select
// // // // // // //                   value={formData.type}
// // // // // // //                   onChange={(e) =>
// // // // // // //                     setFormData({ ...formData, type: e.target.value })
// // // // // // //                   }
// // // // // // //                   className="w-full mb-2 p-2 bg-[hsl(var(--muted))] rounded"
// // // // // // //                 >
// // // // // // //                   <option value="expense">Expense</option>
// // // // // // //                   <option value="income">Income</option>
// // // // // // //                 </select>

// // // // // // //                 <button
// // // // // // //                   onClick={handleSubmit}
// // // // // // //                   className="w-full bg-[hsl(var(--primary))] p-2 rounded text-white"
// // // // // // //                 >
// // // // // // //                   Save
// // // // // // //                 </button>
// // // // // // //               </div>
// // // // // // //             </div>
// // // // // // //           )}

// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default Transactions;
// // // // // // import { useState } from "react";
// // // // // // import { useStore } from "../store/useStore";
// // // // // // import Navbar from "../components/NavBar";
// // // // // // import {
// // // // // //   FaShoppingCart,
// // // // // //   FaUtensils,
// // // // // //   FaCar,
// // // // // //   FaHome,
// // // // // //   FaMoneyBillWave,
// // // // // //   FaFilm,
// // // // // //   FaHeartbeat,
// // // // // //   FaPlane,
// // // // // //   FaBook,
// // // // // //   FaWifi,
// // // // // //   FaGift,
// // // // // // } from "react-icons/fa";

// // // // // // // Map categories to icons
// // // // // // const getIcon = (category) => {
// // // // // //   switch (category) {
// // // // // //     case "Food":
// // // // // //       return <FaUtensils />;
// // // // // //     case "Shopping":
// // // // // //       return <FaShoppingCart />;
// // // // // //     case "Transport":
// // // // // //       return <FaCar />;
// // // // // //     case "Rent":
// // // // // //       return <FaHome />;
// // // // // //     case "Entertainment":
// // // // // //       return <FaFilm />;
// // // // // //     case "Health":
// // // // // //       return <FaHeartbeat />;
// // // // // //     case "Travel":
// // // // // //       return <FaPlane />;
// // // // // //     case "Education":
// // // // // //       return <FaBook />;
// // // // // //     case "Bills":
// // // // // //       return <FaWifi />;
// // // // // //     case "Gift":
// // // // // //       return <FaGift />;
// // // // // //     default:
// // // // // //       return <FaMoneyBillWave />;
// // // // // //   }
// // // // // // };

// // // // // // // Gradient colors for cards
// // // // // // const cardColors = [
// // // // // //   "from-purple-500 to-pink-500",
// // // // // //   "from-green-400 to-emerald-500",
// // // // // //   "from-rose-500 to-red-600",
// // // // // //   "from-amber-400 to-orange-500",
// // // // // //   "from-blue-500 to-cyan-400",
// // // // // //   "from-indigo-500 to-purple-500",
// // // // // // ];

// // // // // // export default function Transactions() {
// // // // // //   const { transactions, role, setTransactions } = useStore();
// // // // // //   const [search, setSearch] = useState("");
// // // // // //   const [categoryFilter, setCategoryFilter] = useState("all");
// // // // // //   const [typeFilter, setTypeFilter] = useState("all");
// // // // // //   const [sort, setSort] = useState("latest");

// // // // // //   // Filter transactions
// // // // // //   let filtered = transactions.filter((t) => {
// // // // // //     return (
// // // // // //       t.category.toLowerCase().includes(search.toLowerCase()) &&
// // // // // //       (categoryFilter === "all" || t.category === categoryFilter) &&
// // // // // //       (typeFilter === "all" || t.type === typeFilter)
// // // // // //     );
// // // // // //   });

// // // // // //   // Sort
// // // // // //   filtered.sort((a, b) =>
// // // // // //     sort === "latest"
// // // // // //       ? new Date(b.date) - new Date(a.date)
// // // // // //       : new Date(a.date) - new Date(b.date)
// // // // // //   );

// // // // // //   return (
// // // // // //     <div className="min-h-screen bg-[hsl(var(--background))] text-[hsl(var(--foreground))] dark:bg-[hsl(var(--primary))] dark:text-[hsl(var(--foreground))]">
// // // // // //       <Navbar />

// // // // // //       <div className="px-4 md:px-8 py-8 flex justify-center">
// // // // // //         <div className="w-full max-w-[1400px]">
// // // // // //           {/* Heading */}
// // // // // //           <div className="flex items-center justify-between mb-6">
// // // // // //             <h1 className="text-3xl md:text-4xl font-semibold text-light">
// // // // // //               Transactions
// // // // // //             </h1>
// // // // // //           </div>

// // // // // //           {/* Filters */}
// // // // // //           <div className="bg-secondary p-6 rounded-2xl border border-white/10 mb-10">
// // // // // //             <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
// // // // // //               <input
// // // // // //                 placeholder="Search Transaction"
// // // // // //                 value={search}
// // // // // //                 onChange={(e) => setSearch(e.target.value)}
// // // // // //                 className="px-3 py-2 rounded-lg bg-primary border border-white/10 text-sm"
// // // // // //               />

// // // // // //               <select
// // // // // //                 value={categoryFilter}
// // // // // //                 onChange={(e) => setCategoryFilter(e.target.value)}
// // // // // //                 className="px-3 py-2 rounded-lg bg-primary border border-white/10 text-sm"
// // // // // //               >
// // // // // //                 <option value="all">All Categories</option>
// // // // // //                 {[...new Set(transactions.map((t) => t.category))].map(
// // // // // //                   (cat) => (
// // // // // //                     <option key={cat} value={cat}>
// // // // // //                       {cat}
// // // // // //                     </option>
// // // // // //                   )
// // // // // //                 )}
// // // // // //               </select>

// // // // // //               <select
// // // // // //                 value={sort}
// // // // // //                 onChange={(e) => setSort(e.target.value)}
// // // // // //                 className="px-3 py-2 rounded-lg bg-primary border border-white/10 text-sm"
// // // // // //               >
// // // // // //                 <option value="latest">Latest</option>
// // // // // //                 <option value="oldest">Oldest</option>
// // // // // //               </select>

// // // // // //               <select
// // // // // //                 value={typeFilter}
// // // // // //                 onChange={(e) => setTypeFilter(e.target.value)}
// // // // // //                 className="px-3 py-2 rounded-lg bg-primary border border-white/10 text-sm"
// // // // // //               >
// // // // // //                 <option value="all">All Types</option>
// // // // // //                 <option value="income">Income</option>
// // // // // //                 <option value="expense">Expense</option>
// // // // // //               </select>
// // // // // //             </div>
// // // // // //           </div>

// // // // // //           {/* Transactions List */}
// // // // // //           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// // // // // //             {filtered.length === 0 ? (
// // // // // //               <div className="text-center text-light/60 py-10 text-lg">
// // // // // //                 No transactions found
// // // // // //               </div>
// // // // // //             ) : (
// // // // // //               filtered.map((t, idx) => (
// // // // // //                 <div
// // // // // //                   key={t.id}
// // // // // //                   className={`relative rounded-2xl p-6 border border-white/10 flex flex-col gap-2 overflow-hidden`}
// // // // // //                 >
// // // // // //                   {/* Gradient Background */}
// // // // // //                   <div
// // // // // //                     className={`absolute inset-0 opacity-20 blur-xl bg-gradient-to-br ${cardColors[idx % cardColors.length]}`}
// // // // // //                   ></div>

// // // // // //                   {/* Card content */}
// // // // // //                   <div className="relative z-10 flex justify-between items-start">
// // // // // //                     <div className="flex gap-4 items-center">
// // // // // //                       <div className="p-3 bg-secondary rounded-lg text-2xl">
// // // // // //                         {getIcon(t.category)}
// // // // // //                       </div>
// // // // // //                       <div className="flex flex-col gap-1">
// // // // // //                         <p className="font-semibold text-lg">{t.category}</p>
// // // // // //                         <p className="text-light/60 text-sm">{t.description}</p>
// // // // // //                         <p className="text-light/50 text-xs">{t.date}</p>
// // // // // //                       </div>
// // // // // //                     </div>
// // // // // //                     <div className="text-right">
// // // // // //                       <p
// // // // // //                         className={
// // // // // //                           t.type === "income"
// // // // // //                             ? "text-green-400 font-bold text-lg"
// // // // // //                             : "text-red-400 font-bold text-lg"
// // // // // //                         }
// // // // // //                       >
// // // // // //                         ₹{t.amount}
// // // // // //                       </p>
// // // // // //                       <p className="text-xs text-light/60 capitalize">
// // // // // //                         {t.type}
// // // // // //                       </p>
// // // // // //                     </div>
// // // // // //                   </div>
// // // // // //                 </div>
// // // // // //               ))
// // // // // //             )}
// // // // // //           </div>
// // // // // //         </div>
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // }
// // // // // import { useState } from "react";
// // // // // import { useStore } from "../store/useStore";
// // // // // import Navbar from "../components/NavBar";
// // // // // import {
// // // // //   FaShoppingCart,
// // // // //   FaUtensils,
// // // // //   FaCar,
// // // // //   FaHome,
// // // // //   FaMoneyBillWave,
// // // // //   FaFilm,
// // // // //   FaHeartbeat,
// // // // //   FaPlane,
// // // // //   FaBook,
// // // // //   FaWifi,
// // // // //   FaGift,
// // // // // } from "react-icons/fa";

// // // // // // Map categories to icons
// // // // // const getIcon = (category, color) => {
// // // // //   const style = { color, fontSize: "1.5rem" };
// // // // //   switch (category) {
// // // // //     case "Food":
// // // // //       return <FaUtensils style={style} />;
// // // // //     case "Shopping":
// // // // //       return <FaShoppingCart style={style} />;
// // // // //     case "Transport":
// // // // //       return <FaCar style={style} />;
// // // // //     case "Rent":
// // // // //       return <FaHome style={style} />;
// // // // //     case "Entertainment":
// // // // //       return <FaFilm style={style} />;
// // // // //     case "Health":
// // // // //       return <FaHeartbeat style={style} />;
// // // // //     case "Travel":
// // // // //       return <FaPlane style={style} />;
// // // // //     case "Education":
// // // // //       return <FaBook style={style} />;
// // // // //     case "Bills":
// // // // //       return <FaWifi style={style} />;
// // // // //     case "Gift":
// // // // //       return <FaGift style={style} />;
// // // // //     default:
// // // // //       return <FaMoneyBillWave style={style} />;
// // // // //   }
// // // // // };

// // // // // // Color palette for text and icon
// // // // // const colors = [
// // // // //   "#F87171", // red-400
// // // // //   "#60A5FA", // blue-400
// // // // //   "#34D399", // green-400
// // // // //   "#FBBF24", // amber-400
// // // // //   "#A78BFA", // purple-400
// // // // //   "#F472B6", // pink-400
// // // // // ];

// // // // // export default function Transactions() {
// // // // //   const { transactions, role } = useStore();
// // // // //   const [search, setSearch] = useState("");
// // // // //   const [categoryFilter, setCategoryFilter] = useState("all");
// // // // //   const [typeFilter, setTypeFilter] = useState("all");
// // // // //   const [sort, setSort] = useState("latest");

// // // // //   // Filter transactions
// // // // //   let filtered = transactions.filter((t) => {
// // // // //     return (
// // // // //       t.category.toLowerCase().includes(search.toLowerCase()) &&
// // // // //       (categoryFilter === "all" || t.category === categoryFilter) &&
// // // // //       (typeFilter === "all" || t.type === typeFilter)
// // // // //     );
// // // // //   });

// // // // //   // Sort
// // // // //   filtered.sort((a, b) =>
// // // // //     sort === "latest"
// // // // //       ? new Date(b.date) - new Date(a.date)
// // // // //       : new Date(a.date) - new Date(b.date)
// // // // //   );

// // // // //   return (
// // // // //     <div className="min-h-screen bg-primary text-light">
// // // // //       <Navbar />

// // // // //       <div className="px-4 md:px-8 py-8 flex justify-center">
// // // // //         <div className="w-full max-w-[1400px]">
// // // // //           {/* Heading */}
// // // // //           <div className="flex items-center justify-between mb-6">
// // // // //             <h1 className="text-3xl md:text-4xl font-semibold text-light">
// // // // //               Transactions
// // // // //             </h1>
// // // // //           </div>

// // // // //           {/* Filters */}
          

// // // // //           {/* Transactions List */}
// // // // //           <div className="flex flex-col gap-4">
// // // // //             {filtered.length === 0 ? (
// // // // //               <div className="text-center text-light/60 py-10 text-lg">
// // // // //                 No transactions found
// // // // //               </div>
// // // // //             ) : (
// // // // //               filtered.map((t, idx) => {
// // // // //                 const color = colors[idx % colors.length];
// // // // //                 return (
// // // // //                   <div
// // // // //                     key={t.id}
// // // // //                     className="w-full bg-primary p-4 rounded-xl flex justify-between items-start border border-white/10"
// // // // //                   >
// // // // //                     <div className="flex gap-4 items-start">
// // // // //                       <div className="p-3 rounded-lg" style={{ color }}>
// // // // //                         {getIcon(t.category, color)}
// // // // //                       </div>
// // // // //                       <div className="flex flex-col gap-1">
// // // // //                         <p className="font-semibold text-lg" style={{ color }}>
// // // // //                           {t.category}
// // // // //                         </p>
// // // // //                         <p className="text-sm" style={{ color }}>
// // // // //                           {t.description}
// // // // //                         </p>
// // // // //                         <p className="text-xs text-light/60">{t.date}</p>
// // // // //                       </div>
// // // // //                     </div>
// // // // //                     <div className="text-right flex flex-col items-end gap-1">
// // // // //                       <p
// // // // //                         className="font-bold text-lg"
// // // // //                         style={{
// // // // //                           color: t.type === "income" ? "#34D399" : "#F87171",
// // // // //                         }}
// // // // //                       >
// // // // //                         ₹{t.amount}
// // // // //                       </p>
// // // // //                       <p className="text-xs text-light/60 capitalize">{t.type}</p>
// // // // //                     </div>
// // // // //                   </div>
// // // // //                 );
// // // // //               })
// // // // //             )}
// // // // //           </div>
// // // // //         </div>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // import { useState } from "react";
// // // // import { useStore } from "../store/useStore";
// // // // import Navbar from "../components/NavBar";
// // // // import {
// // // //   FaShoppingCart,
// // // //   FaUtensils,
// // // //   FaCar,
// // // //   FaHome,
// // // //   FaMoneyBillWave,
// // // //   FaFilm,
// // // //   FaHeartbeat,
// // // //   FaPlane,
// // // //   FaBook,
// // // //   FaWifi,
// // // //   FaGift,
// // // // } from "react-icons/fa";

// // // // // Map categories to icons
// // // // const getIcon = (category, color) => {
// // // //   const style = { color, fontSize: "1.75rem" }; // slightly bigger icon
// // // //   switch (category) {
// // // //     case "Food": return <FaUtensils style={style} />;
// // // //     case "Shopping": return <FaShoppingCart style={style} />;
// // // //     case "Transport": return <FaCar style={style} />;
// // // //     case "Rent": return <FaHome style={style} />;
// // // //     case "Entertainment": return <FaFilm style={style} />;
// // // //     case "Health": return <FaHeartbeat style={style} />;
// // // //     case "Travel": return <FaPlane style={style} />;
// // // //     case "Education": return <FaBook style={style} />;
// // // //     case "Bills": return <FaWifi style={style} />;
// // // //     case "Gift": return <FaGift style={style} />;
// // // //     default: return <FaMoneyBillWave style={style} />;
// // // //   }
// // // // };

// // // // // Color palette for text and icon
// // // // const colors = [
// // // //   "#F87171", "#60A5FA", "#34D399", "#FBBF24", "#A78BFA", "#F472B6"
// // // // ];

// // // // export default function Transactions() {
// // // //   const { transactions, role } = useStore();
// // // //   const [search, setSearch] = useState("");
// // // //   const [categoryFilter, setCategoryFilter] = useState("all");
// // // //   const [typeFilter, setTypeFilter] = useState("all");
// // // //   const [sort, setSort] = useState("latest");

// // // //   let filtered = transactions.filter((t) => {
// // // //     return (
// // // //       t.category.toLowerCase().includes(search.toLowerCase()) &&
// // // //       (categoryFilter === "all" || t.category === categoryFilter) &&
// // // //       (typeFilter === "all" || t.type === typeFilter)
// // // //     );
// // // //   });

// // // //   filtered.sort((a, b) =>
// // // //     sort === "latest" ? new Date(b.date) - new Date(a.date) : new Date(a.date) - new Date(b.date)
// // // //   );

// // // //   return (
// // // //     <div className="min-h-screen bg-primary text-light">
// // // //       <Navbar />

// // // //       <div className="px-4 md:px-8 py-8 flex justify-center">
// // // //         <div className="w-full max-w-[1400px]">
// // // //           {/* Heading */}
// // // //           <div className="flex items-center justify-between mb-6">
// // // //  <h1 className="text-4xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-500 to-green-400 bg-clip-text text-transparent">
// // // //   Transactions
// // // // </h1>          </div>

// // // //           <div className="bg-secondary p-6 rounded-2xl border border-white/10 mb-10">
// // // //             <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
// // // //               <input
// // // //                 placeholder="Search Transaction"
// // // //                 value={search}
// // // //                 onChange={(e) => setSearch(e.target.value)}
// // // //                 className="select-dark rounded-lg  bg-secondary text-sm md:text-base shadow px-6 py-2 hover:border-white/50 hover:bg-white/5"
// // // //               />

// // // //               <select
// // // //                 value={categoryFilter}
// // // //                 onChange={(e) => setCategoryFilter(e.target.value)}
// // // //                 className="select-dark rounded-lg  bg-secondary text-sm md:text-base shadow px-6 py-2 hover:border-white/50 hover:bg-white/5"
// // // //               >
// // // //                 <option value="all">All Categories</option>
// // // //                 {[...new Set(transactions.map((t) => t.category))].map(
// // // //                   (cat) => (
// // // //                     <option key={cat} value={cat}>
// // // //                       {cat}
// // // //                     </option>
// // // //                   )
// // // //                 )}
// // // //               </select>

// // // //               <select
// // // //                 value={sort}
// // // //                 onChange={(e) => setSort(e.target.value)}
// // // //                 className="select-dark rounded-lg  bg-secondary text-sm md:text-base shadow px-6 py-2 hover:border-white/50 hover:bg-white/5"
// // // //               >
// // // //                 <option value="latest">Latest</option>
// // // //                 <option value="oldest">Oldest</option>
// // // //               </select>

// // // //               <select
// // // //                 value={typeFilter}
// // // //                 onChange={(e) => setTypeFilter(e.target.value)}
// // // //                 className="select-dark rounded-lg  bg-secondary text-sm md:text-base shadow px-6 py-2 hover:border-white/50 hover:bg-white/5"
// // // //               >
// // // //                 <option value="all">All Types</option>
// // // //                 <option value="income">Income</option>
// // // //                 <option value="expense">Expense</option>
// // // //               </select>
// // // //             </div>
// // // //           </div>
// // // //           {/* Transactions List */}
// // // //           <div className="flex flex-col gap-4">
// // // //             {filtered.length === 0 ? (
// // // //               <div className="text-center text-light/60 py-10 text-lg">
// // // //                 No transactions found
// // // //               </div>
// // // //             ) : (
// // // //               filtered.map((t, idx) => {
// // // //                 const color = colors[idx % colors.length];
// // // //                 return (
// // // //                   <div
// // // //                     key={t.id}
// // // //                     className="w-full bg-primary p-4 rounded-xl flex justify-between items-start border border-white/10"
// // // //                   >
// // // //                     <div className="flex gap-4 items-start">
// // // //                       <div className="p-3 rounded-lg" style={{ color }}>
// // // //                         {getIcon(t.category, color)}
// // // //                       </div>
// // // //                       <div className="flex flex-col gap-1">
// // // //                         <p className="font-semibold text-2xl" style={{ color }}>{t.category}</p>
// // // //                         <p className="text-lg" style={{ color }}>{t.description}</p>
// // // //                         <p className="text-sm text-light/60">{t.date}</p>
// // // //                       </div>
// // // //                     </div>
// // // //                     <div className="flex flex-col items-end gap-2">
// // // //                       <p className="font-bold text-2xl" style={{ color: t.type === "income" ? "#34D399" : "#F87171" }}>
// // // //                         ₹{t.amount}
// // // //                       </p>
// // // //                       <span
// // // //                         className={`px-3 py-1 rounded-full text-xs font-semibold ${t.type === "income" ? "bg-green-600 text-white" : "bg-red-600 text-white"}`}
// // // //                       >
// // // //                         {t.type.toUpperCase()}
// // // //                       </span>
// // // //                     </div>
// // // //                   </div>
// // // //                 );
// // // //               })
// // // //             )}
// // // //           </div>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }

// // // import { useState } from "react";
// // // import { useStore } from "../store/useStore";
// // // import Navbar from "../components/NavBar";
// // // import TransactionModal from "../components/TransactionModal";
// // // import {
// // //   FaShoppingCart,
// // //   FaUtensils,
// // //   FaCar,
// // //   FaHome,
// // //   FaMoneyBillWave,
// // //   FaFilm,
// // //   FaHeartbeat,
// // //   FaPlane,
// // //   FaBook,
// // //   FaWifi,
// // //   FaGift,
// // //   FaEdit,
// // //   FaTrash,
// // //   FaPlus,
// // // } from "react-icons/fa";

// // // // Map categories to icons
// // // const getIcon = (category, color) => {
// // //   const style = { color, fontSize: "1.75rem" };
// // //   switch (category) {
// // //     case "Food": return <FaUtensils style={style} />;
// // //     case "Shopping": return <FaShoppingCart style={style} />;
// // //     case "Transport": return <FaCar style={style} />;
// // //     case "Rent": return <FaHome style={style} />;
// // //     case "Entertainment": return <FaFilm style={style} />;
// // //     case "Health": return <FaHeartbeat style={style} />;
// // //     case "Travel": return <FaPlane style={style} />;
// // //     case "Education": return <FaBook style={style} />;
// // //     case "Bills": return <FaWifi style={style} />;
// // //     case "Gift": return <FaGift style={style} />;
// // //     default: return <FaMoneyBillWave style={style} />;
// // //   }
// // // };

// // // const colors = [
// // //   "#F87171", "#60A5FA", "#34D399", "#FBBF24", "#A78BFA", "#F472B6"
// // // ];

// // // export default function Transactions() {
// // //   const { transactions, role, deleteTransaction } = useStore();

// // //   const [search, setSearch] = useState("");
// // //   const [categoryFilter, setCategoryFilter] = useState("all");
// // //   const [typeFilter, setTypeFilter] = useState("all");
// // //   const [sort, setSort] = useState("latest");

// // //   // ✅ Modal state
// // //   const [openModal, setOpenModal] = useState(false);
// // //   const [editData, setEditData] = useState(null);

// // //   let filtered = transactions.filter((t) => {
// // //     return (
// // //       t.category.toLowerCase().includes(search.toLowerCase()) &&
// // //       (categoryFilter === "all" || t.category === categoryFilter) &&
// // //       (typeFilter === "all" || t.type === typeFilter)
// // //     );
// // //   });

// // //   filtered.sort((a, b) =>
// // //     sort === "latest"
// // //       ? new Date(b.date) - new Date(a.date)
// // //       : new Date(a.date) - new Date(b.date)
// // //   );

// // //   return (
// // //     <div className="min-h-screen bg-primary text-light">
// // //       <Navbar />

// // //       <div className="px-4 md:px-8 py-8 flex justify-center">
// // //         <div className="w-full max-w-[1400px]">

// // //           {/* Heading */}
// // //           <div className="flex items-center justify-between mb-6">
// // //             <h1 className="text-4xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-500 to-green-400 bg-clip-text text-transparent">
// // //               Transactions
// // //             </h1>

// // //             {/* ✅ Admin Add Button */}
// // //             {role === "admin" && (
// // //               <button
// // //                 onClick={() => {
// // //                   setEditData(null);
// // //                   setOpenModal(true);
// // //                 }}
// // //                 className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-blue-500 px-4 py-2 rounded-lg text-white hover:opacity-90"
// // //               >
// // //                  Add Transactions
// // //               </button>
// // //             )}
// // //           </div>

// // //           {/* Filters */}
// // //           <div className="bg-secondary p-6 rounded-2xl border border-white/10 mb-10">
// // //             <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
// // //               <input
// // //                 placeholder="Search Transaction"
// // //                 value={search}
// // //                 onChange={(e) => setSearch(e.target.value)}
// // //                 className="select-dark rounded-lg bg-secondary px-6 py-2 hover:border-white/50 hover:bg-white/5"
// // //               />

// // //               <select
// // //                 value={categoryFilter}
// // //                 onChange={(e) => setCategoryFilter(e.target.value)}
// // //                 className="select-dark rounded-lg bg-secondary px-6 py-2"
// // //               >
// // //                 <option value="all">All Categories</option>
// // //                 {[...new Set(transactions.map((t) => t.category))].map((cat) => (
// // //                   <option key={cat} value={cat}>{cat}</option>
// // //                 ))}
// // //               </select>

// // //               <select
// // //                 value={sort}
// // //                 onChange={(e) => setSort(e.target.value)}
// // //                 className="select-dark rounded-lg bg-secondary px-6 py-2"
// // //               >
// // //                 <option value="latest">Latest</option>
// // //                 <option value="oldest">Oldest</option>
// // //               </select>

// // //               <select
// // //                 value={typeFilter}
// // //                 onChange={(e) => setTypeFilter(e.target.value)}
// // //                 className="select-dark rounded-lg bg-secondary px-6 py-2"
// // //               >
// // //                 <option value="all">All Types</option>
// // //                 <option value="income">Income</option>
// // //                 <option value="expense">Expense</option>
// // //               </select>
// // //             </div>
// // //           </div>

// // //           {/* Transactions List */}
// // //           <div className="flex flex-col gap-4">
// // //             {filtered.length === 0 ? (
// // //               <div className="text-center text-light/60 py-10 text-lg">
// // //                 No transactions found
// // //               </div>
// // //             ) : (
// // //               filtered.map((t, idx) => {
// // //                 const color = colors[idx % colors.length];

// // //                 return (
// // //                   <div
// // //                     key={t.id}
// // //                     className="w-full bg-primary p-4 rounded-xl flex justify-between items-start border border-white/10"
// // //                   >
// // //                     <div className="flex gap-4 items-start">
// // //                       <div className="p-3 rounded-lg">
// // //                         {getIcon(t.category, color)}
// // //                       </div>

// // //                       <div className="flex flex-col gap-1">
// // //                         <p className="font-semibold text-2xl" style={{ color }}>
// // //                           {t.category}
// // //                         </p>
// // //                         <p className="text-lg" style={{ color }}>
// // //                           {t.description}
// // //                         </p>
// // //                         <p className="text-sm text-light/60">{t.date}</p>
// // //                       </div>
// // //                     </div>

// // //                     <div className="flex flex-col items-end gap-2">
// // //                       <p
// // //                         className="font-bold text-2xl"
// // //                         style={{
// // //                           color:
// // //                             t.type === "income" ? "#34D399" : "#F87171",
// // //                         }}
// // //                       >
// // //                         {t.type === "income" ? "+" : "-"}₹{t.amount}
// // //                       </p>

// // //                       <span
// // //                         className={`px-3 py-1 rounded-full text-xs font-semibold ${
// // //                           t.type === "income"
// // //                             ? "bg-green-600 text-white"
// // //                             : "bg-red-600 text-white"
// // //                         }`}
// // //                       >
// // //                         {t.type.toUpperCase()}
// // //                       </span>

// // //                       {/* ✅ Admin Actions */}
// // //                       {role === "admin" && (
// // //                         <div className="flex gap-3 mt-2">
// // //                           <FaEdit
// // //                             onClick={() => {
// // //                               setEditData(t);
// // //                               setOpenModal(true);
// // //                             }}
// // //                             className="cursor-pointer text-blue-400 hover:scale-110"
// // //                           />
// // //                           <FaTrash
// // //                             onClick={() => deleteTransaction(t.id)}
// // //                             className="cursor-pointer text-red-400 hover:scale-110"
// // //                           />
// // //                         </div>
// // //                       )}
// // //                     </div>
// // //                   </div>
// // //                 );
// // //               })
// // //             )}
// // //           </div>
// // //         </div>
// // //       </div>

// // //       {/* ✅ Modal */}
// // //       <TransactionModal
// // //         isOpen={openModal}
// // //         onClose={() => setOpenModal(false)}
// // //         editData={editData}
// // //       />
// // //     </div>
// // //   );
// // // }

// // // exportcsv feature


// // import { useState } from "react";
// // import { useStore } from "../store/useStore";
// // import Navbar from "../components/NavBar";
// // import TransactionModal from "../components/TransactionModal";
// // import {
// //   FaShoppingCart,
// //   FaUtensils,
// //   FaCar,
// //   FaHome,
// //   FaMoneyBillWave,
// //   FaFilm,
// //   FaHeartbeat,
// //   FaPlane,
// //   FaBook,
// //   FaWifi,
// //   FaGift,
// //   FaEdit,
// //   FaTrash,
// //   FaPlus,
// //   FaFileCsv,
// // } from "react-icons/fa";

// // // Map categories to icons
// // const getIcon = (category, color) => {
// //   const style = { color, fontSize: "1.75rem" };
// //   switch (category) {
// //     case "Food": return <FaUtensils style={style} />;
// //     case "Shopping": return <FaShoppingCart style={style} />;
// //     case "Transport": return <FaCar style={style} />;
// //     case "Rent": return <FaHome style={style} />;
// //     case "Entertainment": return <FaFilm style={style} />;
// //     case "Health": return <FaHeartbeat style={style} />;
// //     case "Travel": return <FaPlane style={style} />;
// //     case "Education": return <FaBook style={style} />;
// //     case "Bills": return <FaWifi style={style} />;
// //     case "Gift": return <FaGift style={style} />;
// //     default: return <FaMoneyBillWave style={style} />;
// //   }
// // };

// // const colors = [
// //   "#F87171", "#60A5FA", "#34D399", "#FBBF24", "#A78BFA", "#F472B6"
// // ];

// // export default function Transactions() {
// //   const { transactions, role, deleteTransaction } = useStore();

// //   const [search, setSearch] = useState("");
// //   const [categoryFilter, setCategoryFilter] = useState("all");
// //   const [typeFilter, setTypeFilter] = useState("all");
// //   const [sort, setSort] = useState("latest");

// //   const [openModal, setOpenModal] = useState(false);
// //   const [editData, setEditData] = useState(null);

// //   // 🔥 FILTER LOGIC
// //   let filtered = transactions.filter((t) => {
// //     return (
// //       t.category.toLowerCase().includes(search.toLowerCase()) &&
// //       (categoryFilter === "all" || t.category === categoryFilter) &&
// //       (typeFilter === "all" || t.type === typeFilter)
// //     );
// //   });

// //   filtered.sort((a, b) =>
// //     sort === "latest"
// //       ? new Date(b.date) - new Date(a.date)
// //       : new Date(a.date) - new Date(b.date)
// //   );

// //   // 🔥 EXPORT CSV FUNCTION
// //   const exportToCSV = () => {
// //     if (filtered.length === 0) {
// //       alert("No data to export");
// //       return;
// //     }

// //     const headers = ["ID", "Type", "Category", "Amount", "Date", "Description"];

// //     const rows = filtered.map((t) => [
// //       t.id,
// //       t.type,
// //       t.category,
// //       t.amount,
// //       t.date,
// //       t.description,
// //     ]);

// //     const csvContent =
// //       "data:text/csv;charset=utf-8," +
// //       [headers, ...rows].map((row) => row.join(",")).join("\n");

// //     const link = document.createElement("a");
// //     link.href = encodeURI(csvContent);
// //     link.download = `transactions_${new Date().toISOString().slice(0, 10)}.csv`;

// //     document.body.appendChild(link);
// //     link.click();
// //     document.body.removeChild(link);
// //   };

// //   return (
// // <div className="min-h-screen 
// // bg-[hsl(var(--background))] text-[hsl(var(--foreground))] 
// // dark:bg-gradient-to-br dark:from-[hsl(var(--primary))] 
// // dark:via-[#08232E] dark:to-[hsl(var(--primary))] 
// // dark:text-[hsl(var(--foreground))]">    
 
// //  <Navbar />

// //       <div className="px-4 md:px-8 py-8 flex justify-center ">
// //         <div className="w-full max-w-[1400px]">

// //           {/* Heading */}
// //           <div className="flex items-center justify-between mb-6">
// //             <h1 className="text-4xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-500 to-green-400 bg-clip-text text-transparent">
// //               Transactions
// //             </h1>

// //             <div className="flex gap-3">
// //               {/* Admin Add */}
// //               {role === "admin" && (
// //                 <button
// //                   onClick={() => {
// //                     setEditData(null);
// //                     setOpenModal(true);
// //                   }}
// //                   className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-blue-500 px-4 py-2 rounded-lg text-white"
// //                 >
// //                   <FaPlus /> Add Transaction
// //                 </button>
// //               )}

// //               {/* Export CSV */}
// //               <button
// //                 onClick={exportToCSV}
// // className="flex items-center gap-2 bg-gradient-to-r from-green-700 via-emerald-700 to-teal-700 px-4 py-2 rounded-lg text-white hover:opacity-90 transition-all duration-300"              >
// //                 <FaFileCsv /> Export CSV
// //               </button>
// //             </div>
// //           </div>

// //           {/* Filters */}
// //           <div className="bg-secondary p-6 rounded-2xl border border-white/10 mb-10">
// //             <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
// //               <input
// //   placeholder="Search Transaction"
// //   value={search}
// //   onChange={(e) => setSearch(e.target.value)}
// //   className="select-dark rounded-lg bg-secondary px-6 py-2 
// //              placeholder-white placeholder:font-large"
// // />

// //               <select
// //                 value={categoryFilter}
// //                 onChange={(e) => setCategoryFilter(e.target.value)}
// //                 className="select-dark rounded-lg bg-secondary px-6 py-2"
// //               >
// //                 <option value="all">All Categories</option>
// //                 {[...new Set(transactions.map((t) => t.category))].map((cat) => (
// //                   <option key={cat}>{cat}</option>
// //                 ))}
// //               </select>

// //               <select
// //                 value={sort}
// //                 onChange={(e) => setSort(e.target.value)}
// //                 className="select-dark rounded-lg bg-secondary px-6 py-2"
// //               >
// //                 <option value="latest">Latest</option>
// //                 <option value="oldest">Oldest</option>
// //               </select>

// //               <select
// //                 value={typeFilter}
// //                 onChange={(e) => setTypeFilter(e.target.value)}
// //                 className="select-dark rounded-lg bg-secondary px-6 py-2"
// //               >
// //                 <option value="all">All Types</option>
// //                 <option value="income">Income</option>
// //                 <option value="expense">Expense</option>
// //               </select>
// //             </div>
// //           </div>

// //           {/* Transactions List */}
// //           <div className="flex flex-col gap-4">
// //             {filtered.length === 0 ? (
// //               <div className="text-center text-light/60 py-10 text-lg">
// //                 No transactions found
// //               </div>
// //             ) : (
// //               filtered.map((t, idx) => {
// //                 const color = colors[idx % colors.length];

// //                 return (
// //                   <div
// //                     key={t.id}
// //                     className="w-full bg-primary p-4 rounded-xl flex justify-between items-start border border-white/10"
// //                   >
// //                     <div className="flex gap-4 items-start">
// //                       <div className="p-3">
// //                         {getIcon(t.category, color)}
// //                       </div>

// //                       <div className="flex flex-col gap-1">
// //                         <p className="font-semibold text-2xl" style={{ color }}>
// //                           {t.category}
// //                         </p>
// //                         <p className="text-lg" style={{ color }}>
// //                           {t.description}
// //                         </p>
// //                         <p className="text-sm text-light/60">{t.date}</p>
// //                       </div>
// //                     </div>

// //                     <div className="flex flex-col items-end gap-2">
// //                       <p
// //                         className="font-bold text-2xl"
// //                         style={{
// //                           color:
// //                             t.type === "income" ? "#34D399" : "#F87171",
// //                         }}
// //                       >
// //                         {t.type === "income" ? "+" : "-"}₹{t.amount}
// //                       </p>

// //                       <span
// //                         className={`px-3 py-1 rounded-full text-xs font-semibold ${
// //                           t.type === "income"
// //                             ? "bg-green-600 text-white"
// //                             : "bg-red-600 text-white"
// //                         }`}
// //                       >
// //                         {t.type.toUpperCase()}
// //                       </span>

// //                       {/* Admin Actions */}
// //                       {role === "admin" && (
// //                         <div className="flex gap-3 mt-2">
// //                           <FaEdit
// //                             onClick={() => {
// //                               setEditData(t);
// //                               setOpenModal(true);
// //                             }}
// //                             className="cursor-pointer text-blue-400"
// //                           />
// //                           <FaTrash
// //                             onClick={() => {
// //                               if (window.confirm("Delete this transaction?")) {
// //                                 deleteTransaction(t.id);
// //                               }
// //                             }}
// //                             className="cursor-pointer text-red-400"
// //                           />
// //                         </div>
// //                       )}
// //                     </div>
// //                   </div>
// //                 );
// //               })
// //             )}
// //           </div>
// //         </div>
// //       </div>

// //       {/* Modal */}
// //       <TransactionModal
// //         isOpen={openModal}
// //         onClose={() => setOpenModal(false)}
// //         editData={editData}
// //       />
// //     </div>
// //   );
// // }

// import { useState } from "react";
// import { useStore } from "../store/useStore";
// import Navbar from "../components/NavBar";
// import TransactionModal from "../components/TransactionModal";
// import {
//   FaShoppingCart,
//   FaUtensils,
//   FaCar,
//   FaHome,
//   FaMoneyBillWave,
//   FaFilm,
//   FaHeartbeat,
//   FaPlane,
//   FaBook,
//   FaWifi,
//   FaGift,
//   FaEdit,
//   FaTrash,
//   FaPlus,
//   FaFileCsv,
// } from "react-icons/fa";

// // Map categories to icons
// const getIcon = (category, color) => {
//   const style = { color, fontSize: "1.75rem" };
//   switch (category) {
//     case "Food": return <FaUtensils style={style} />;
//     case "Shopping": return <FaShoppingCart style={style} />;
//     case "Transport": return <FaCar style={style} />;
//     case "Rent": return <FaHome style={style} />;
//     case "Entertainment": return <FaFilm style={style} />;
//     case "Health": return <FaHeartbeat style={style} />;
//     case "Travel": return <FaPlane style={style} />;
//     case "Education": return <FaBook style={style} />;
//     case "Bills": return <FaWifi style={style} />;
//     case "Gift": return <FaGift style={style} />;
//     default: return <FaMoneyBillWave style={style} />;
//   }
// };

// const colors = [
//   "#F87171",
//   "#60A5FA",
//   "#34D399",
//   "#FBBF24",
//   "#A78BFA",
//   "#F472B6",
// ];

// export default function Transactions() {
//   const { transactions, role, deleteTransaction } = useStore();

//   const [search, setSearch] = useState("");
//   const [categoryFilter, setCategoryFilter] = useState("all");
//   const [typeFilter, setTypeFilter] = useState("all");
//   const [sort, setSort] = useState("latest");

//   const [openModal, setOpenModal] = useState(false);
//   const [editData, setEditData] = useState(null);

//   // Filter
//   let filtered = transactions.filter((t) => {
//     return (
//       t.category.toLowerCase().includes(search.toLowerCase()) &&
//       (categoryFilter === "all" || t.category === categoryFilter) &&
//       (typeFilter === "all" || t.type === typeFilter)
//     );
//   });

//   filtered.sort((a, b) =>
//     sort === "latest"
//       ? new Date(b.date) - new Date(a.date)
//       : new Date(a.date) - new Date(b.date)
//   );

//   // Export CSV
//   const exportToCSV = () => {
//     if (filtered.length === 0) {
//       alert("No data to export");
//       return;
//     }

//     const headers = ["ID", "Type", "Category", "Amount", "Date", "Description"];

//     const rows = filtered.map((t) => [
//       t.id,
//       t.type,
//       t.category,
//       t.amount,
//       t.date,
//       t.description,
//     ]);

//     const csvContent =
//       "data:text/csv;charset=utf-8," +
//       [headers, ...rows].map((row) => row.join(",")).join("\n");

//     const link = document.createElement("a");
//     link.href = encodeURI(csvContent);
//     link.download = `transactions_${new Date().toISOString().slice(0, 10)}.csv`;

//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   return (
//     <div className="
// min-h-screen
// bg-gray-100 text-black
// dark:bg-gradient-to-br dark:from-[#0f172a] dark:via-[#0b2a3a] dark:to-[#063042]
// dark:text-white
// ">
//       <div className="relative z-10">
//         <Navbar />

//         <div className="px-4 md:px-8 py-8 flex justify-center">
//           <div className="w-full max-w-[1400px]">

//             {/* Heading */}
//             <div className="flex items-center justify-between mb-6">
//               <h1 className="text-4xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-500 to-green-400 bg-clip-text text-transparent">
//                 Transactions
//               </h1>

//               <div className="flex gap-3">
//                 {role === "admin" && (
//                   <button
//                     onClick={() => {
//                       setEditData(null);
//                       setOpenModal(true);
//                     }}
//                     className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-blue-500 px-4 py-2 rounded-lg text-white"
//                   >
//                     <FaPlus /> Add Transaction
//                   </button>
//                 )}

//                 <button
//                   onClick={exportToCSV}
//                   className="flex items-center gap-2 bg-gradient-to-r from-green-700 via-emerald-700 to-teal-700 px-4 py-2 rounded-lg text-white hover:opacity-90 transition-all duration-300"
//                 >
//                   <FaFileCsv /> Export CSV
//                 </button>
//               </div>
//             </div>

//             {/* Filters */}
//             <div className="bg-secondary p-6 rounded-2xl border border-white/10 mb-10">
//               <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//                 <input
//                   placeholder="Search Transaction"
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   className="select-dark rounded-lg bg-secondary px-6 py-2 
//                   placeholder-white  placeholder:opacity-100"
//                 />

//                 <select
//                   value={categoryFilter}
//                   onChange={(e) => setCategoryFilter(e.target.value)}
//                   className="select-dark rounded-lg bg-secondary px-6 py-2"
//                 >
//                   <option value="all">All Categories</option>
//                   {[...new Set(transactions.map((t) => t.category))].map((cat) => (
//                     <option key={cat}>{cat}</option>
//                   ))}
//                 </select>

//                 <select
//                   value={sort}
//                   onChange={(e) => setSort(e.target.value)}
//                   className="select-dark rounded-lg bg-secondary px-6 py-2"
//                 >
//                   <option value="latest">Latest</option>
//                   <option value="oldest">Oldest</option>
//                 </select>

//                 <select
//                   value={typeFilter}
//                   onChange={(e) => setTypeFilter(e.target.value)}
//                   className="select-dark rounded-lg bg-secondary px-6 py-2"
//                 >
//                   <option value="all">All Types</option>
//                   <option value="income">Income</option>
//                   <option value="expense">Expense</option>
//                 </select>
//               </div>
//             </div>

//             {/* Transactions */}
//             <div className="flex flex-col gap-4">
//               {filtered.length === 0 ? (
//                 <div className="text-center text-light/60 py-10 text-lg">
//                   No transactions found
//                 </div>
//               ) : (
//                 filtered.map((t, idx) => {
//                   const color = colors[idx % colors.length];

//                   return (
//                     <div
//                       key={t.id}
//                       className="w-full bg-primary p-4 rounded-xl flex justify-between items-start border border-white/10"
//                     >
//                       <div className="flex gap-4 items-start">
//                         <div className="p-3">
//                           {getIcon(t.category, color)}
//                         </div>

//                         <div className="flex flex-col gap-1">
//                           <p className="font-semibold text-2xl" style={{ color }}>
//                             {t.category}
//                           </p>
//                           <p className="text-lg" style={{ color }}>
//                             {t.description}
//                           </p>
//                           <p className="text-sm text-light/60">{t.date}</p>
//                         </div>
//                       </div>

//                       <div className="flex flex-col items-end gap-2">
//                         <p
//                           className="font-bold text-2xl"
//                           style={{
//                             color:
//                               t.type === "income" ? "#34D399" : "#F87171",
//                           }}
//                         >
//                           {t.type === "income" ? "+" : "-"}₹{t.amount}
//                         </p>

//                         <span
//                           className={`px-3 py-1 rounded-full text-xs font-semibold ${
//                             t.type === "income"
//                               ? "bg-green-600 text-white"
//                               : "bg-red-600 text-white"
//                           }`}
//                         >
//                           {t.type.toUpperCase()}
//                         </span>

//                         {role === "admin" && (
//                           <div className="flex gap-3 mt-2">
//                             <FaEdit
//                               onClick={() => {
//                                 setEditData(t);
//                                 setOpenModal(true);
//                               }}
//                               className="cursor-pointer text-blue-400"
//                             />
//                             <FaTrash
//                               onClick={() => {
//                                 if (window.confirm("Delete this transaction?")) {
//                                   deleteTransaction(t.id);
//                                 }
//                               }}
//                               className="cursor-pointer text-red-400"
//                             />
//                           </div>
//                         )}
//                       </div>
//                     </div>
//                   );
//                 })
//               )}
//             </div>

//           </div>
//         </div>
//       </div>

//       <TransactionModal
//         isOpen={openModal}
//         onClose={() => setOpenModal(false)}
//         editData={editData}
//       />
//     </div>
//   );
// }
import { useState, useEffect } from "react";
import { useStore } from "../store/useStore";
import Navbar from "../components/NavBar";
import TransactionModal from "../components/TransactionModal";
import {
  FaShoppingCart,
  FaUtensils,
  FaCar,
  FaHome,
  FaMoneyBillWave,
  FaFilm,
  FaHeartbeat,
  FaPlane,
  FaBook,
  FaWifi,
  FaGift,
  FaEdit,
  FaTrash,
  FaPlus,
  FaFileCsv,
} from "react-icons/fa";

// Map categories to icons
const getIcon = (category, color) => {
  const style = { color, fontSize: "1.75rem" };
  switch (category) {
    case "Food": return <FaUtensils style={style} />;
    case "Shopping": return <FaShoppingCart style={style} />;
    case "Transport": return <FaCar style={style} />;
    case "Rent": return <FaHome style={style} />;
    case "Entertainment": return <FaFilm style={style} />;
    case "Health": return <FaHeartbeat style={style} />;
    case "Travel": return <FaPlane style={style} />;
    case "Education": return <FaBook style={style} />;
    case "Bills": return <FaWifi style={style} />;
    case "Gift": return <FaGift style={style} />;
    default: return <FaMoneyBillWave style={style} />;
  }
};

const colors = [
  "#F87171",
  "#60A5FA",
  "#34D399",
  "#FBBF24",
  "#A78BFA",
  "#F472B6",
];

export default function Transactions() {
  const { transactions, role, deleteTransaction } = useStore();

  // ✅ Persisted Filters
  const [search, setSearch] = useState(
    localStorage.getItem("search") || ""
  );

  const [categoryFilter, setCategoryFilter] = useState(
    localStorage.getItem("categoryFilter") || "all"
  );

  const [typeFilter, setTypeFilter] = useState(
    localStorage.getItem("typeFilter") || "all"
  );

  const [sort, setSort] = useState(
    localStorage.getItem("sort") || "latest"
  );

  const [openModal, setOpenModal] = useState(false);
  const [editData, setEditData] = useState(null);

  // ✅ Save filters to localStorage
  useEffect(() => {
    localStorage.setItem("search", search);
  }, [search]);

  useEffect(() => {
    localStorage.setItem("categoryFilter", categoryFilter);
  }, [categoryFilter]);

  useEffect(() => {
    localStorage.setItem("typeFilter", typeFilter);
  }, [typeFilter]);

  useEffect(() => {
    localStorage.setItem("sort", sort);
  }, [sort]);

  // Filter logic
  let filtered = transactions.filter((t) => {
    return (
      t.category.toLowerCase().includes(search.toLowerCase()) &&
      (categoryFilter === "all" || t.category === categoryFilter) &&
      (typeFilter === "all" || t.type === typeFilter)
    );
  });

  filtered.sort((a, b) =>
    sort === "latest"
      ? new Date(b.date) - new Date(a.date)
      : new Date(a.date) - new Date(b.date)
  );

  // Export CSV
  const exportToCSV = () => {
    if (filtered.length === 0) {
      alert("No data to export");
      return;
    }

    const headers = ["ID", "Type", "Category", "Amount", "Date", "Description"];

    const rows = filtered.map((t) => [
      t.id,
      t.type,
      t.category,
      t.amount,
      t.date,
      t.description,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows].map((row) => row.join(",")).join("\n");

    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = `transactions_${new Date().toISOString().slice(0, 10)}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="
min-h-screen
bg-gray-100 text-black
dark:bg-gradient-to-br dark:from-[#0f172a] dark:via-[#0b2a3a] dark:to-[#063042]
dark:text-white
">
      <div className="relative z-10">
        <Navbar />

        <div className="px-4 md:px-8 py-8 flex justify-center">
          <div className="w-full max-w-[1400px]">

            {/* Heading */}
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-4xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-500 to-green-400 bg-clip-text text-transparent">
                Transactions
              </h1>

              <div className="flex gap-3">
                {role === "admin" && (
                  <button
                    onClick={() => {
                      setEditData(null);
                      setOpenModal(true);
                    }}
                    className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-blue-500 px-4 py-2 rounded-lg text-white"
                  >
                    <FaPlus /> Add Transaction
                  </button>
                )}

                <button
                  onClick={exportToCSV}
                  className="flex items-center gap-2 bg-gradient-to-r from-green-700 via-emerald-700 to-teal-700 px-4 py-2 rounded-lg text-white hover:opacity-90 transition-all duration-300"
                >
                  <FaFileCsv /> Export CSV
                </button>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-secondary p-6 rounded-2xl border border-white/10 mb-10">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <input
                  placeholder="Search Transaction"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="select-dark rounded-lg bg-secondary px-6 py-2 placeholder-white"
                />

                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="select-dark rounded-lg bg-secondary px-6 py-2"
                >
                  <option value="all">All Categories</option>
                  {[...new Set(transactions.map((t) => t.category))].map((cat) => (
                    <option key={cat}>{cat}</option>
                  ))}
                </select>

                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="select-dark rounded-lg bg-secondary px-6 py-2"
                >
                  <option value="latest">Latest</option>
                  <option value="oldest">Oldest</option>
                </select>

                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="select-dark rounded-lg bg-secondary px-6 py-2"
                >
                  <option value="all">All Types</option>
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>
              </div>
            </div>

            {/* Transactions */}
            <div className="flex flex-col gap-4">
              {filtered.length === 0 ? (
                <div className="text-center text-light/60 py-10 text-lg">
                  No transactions found
                </div>
              ) : (
                filtered.map((t, idx) => {
                  const color = colors[idx % colors.length];

                  return (
                    <div
                      key={t.id}
                      className="w-full bg-primary p-4 rounded-xl flex justify-between items-start border border-white/10"
                    >
                      <div className="flex gap-4 items-start">
                        <div className="p-3">
                          {getIcon(t.category, color)}
                        </div>

                        <div>
                          <p className="font-semibold text-2xl" style={{ color }}>
                            {t.category}
                          </p>
                          <p className="text-lg" style={{ color }}>
                            {t.description}
                          </p>
                          <p className="text-sm text-light/60">{t.date}</p>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <p
                          className="font-bold text-2xl"
                          style={{
                            color: t.type === "income" ? "#34D399" : "#F87171",
                          }}
                        >
                          {t.type === "income" ? "+" : "-"}₹{t.amount}
                        </p>

                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            t.type === "income"
                              ? "bg-green-600"
                              : "bg-red-600"
                          } text-white`}
                        >
                          {t.type.toUpperCase()}
                        </span>

                        {role === "admin" && (
                          <div className="flex gap-3 mt-2">
                            <FaEdit
                              onClick={() => {
                                setEditData(t);
                                setOpenModal(true);
                              }}
                              className="cursor-pointer text-blue-400"
                            />
                            <FaTrash
                              onClick={() => {
                                if (window.confirm("Delete this transaction?")) {
                                  deleteTransaction(t.id);
                                }
                              }}
                              className="cursor-pointer text-red-400"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

          </div>
        </div>
      </div>

      <TransactionModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        editData={editData}
      />
    </div>
  );
}