// // import Navbar from "../components/NavBar";

// // import { useStore } from "../store/useStore";
// // import { calculateSummary } from "../utils/helpers";
// // import SummaryCard from "../components/cards/SummaryCard";
// // import LineChartComponent from "../components/charts/LineChartComponent";
// // import PieChartComponent from "../components/charts/PieChartComponent";
// // import BarChartComponent from "../components/charts/BarChartComponent";
// // import AreaChartComponent from "../components/charts/AreaChartComponent";
// // import {
// //   FaWallet,
// //   FaArrowUp,
// //   FaArrowDown,
// //   FaPiggyBank,
// // } from "react-icons/fa";

// // import { motion } from "framer-motion";

// // const Dashboard = () => {
// //   const { transactions } = useStore();

// //   const { income, expenses, balance } =
// //     calculateSummary(transactions);

// //   return (
// //     <div className="min-h-screen 
// // bg-white text-black 
// // dark:bg-gradient-to-br dark:from-primary dark:via-[#08232E] dark:to-primary 
// // dark:text-light">      {/* 🔥 Animated Background */}


// //       <div className="relative z-10">
// //         <Navbar />

// //         <div className="p-8">

// //           {/* Page Entry Animation */}
// //           <motion.div
// //             initial={{ opacity: 0, y: 40 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.8 }}
// //           >

// //             {/* Heading */}
// //             <h1 className="text-4xl md:text-5xl font-bold mb-2">
// //               Welcome Back, Alisha
// //             </h1>

// //             <p className="text-light/60 mb-10 text-lg">
// //               Take Control of Your Finances
// //             </p>

// //             {/* Cards Animation */}
// //             <motion.div
// //               initial={{ opacity: 0, y: 30 }}
// //               animate={{ opacity: 1, y: 0 }}
// //               transition={{ delay: 0.2 }}
// //               className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
// //             >

// //               <SummaryCard
// //                 title="Total Balance"
// //                 amount={balance}
// //                 icon={<FaWallet />}
// //                 color="text-blue-400"
// //               />

// //               <SummaryCard
// //                 title="Total Income"
// //                 amount={income}
// //                 icon={<FaArrowUp />}
// //                 color="text-green-400"
// //               />

// //               <SummaryCard
// //                 title="Total Expenses"
// //                 amount={expenses}
// //                 icon={<FaArrowDown />}
// //                 color="text-red-400"
// //               />

// //               <SummaryCard
// //                 title="Net Savings"
// //                 amount={balance}
// //                 icon={<FaPiggyBank />}
// //                 color="text-emerald-400"
// //               />

// //             </motion.div>

// //             {/* Charts Section */}
// //             <motion.div
// //               initial={{ opacity: 0, y: 30 }}
// //               animate={{ opacity: 1, y: 0 }}
// //               transition={{ delay: 0.4 }}
// //               className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-12"
// //             >

// //               <div className="bg-secondary border border-white/10 p-6 rounded-2xl">
// //                 <h2 className="text-xl font-semibold mb-4">
// //                   Financial Trend
// //                 </h2>

// //                 <LineChartComponent />
// //               </div>

// //               <div className="bg-secondary border border-white/10 p-6 rounded-2xl">
// //                 <h2 className="text-xl font-semibold mb-4">
// //                   Expenses by Category
// //                 </h2>

// //                 {/* ✅ GIVE HEIGHT HERE */}
// //                 <div className="w-full h-[400px]">
// // <PieChartComponent data={yourChartData} />                </div>
// //               </div>

// //               <div className="bg-secondary border border-white/10 p-6 rounded-2xl">
// //                 <h2 className="text-xl font-semibold mb-4">
// //                   Balance Growth
// //                 </h2>
// //                 <AreaChartComponent />
// //               </div>

// //               <div className="bg-secondary border border-white/10 p-6 rounded-2xl">
// //                 <h2 className="text-xl font-semibold mb-4">
// //                   Income vs Expenses
// //                 </h2>
// //                 <BarChartComponent />
// //               </div>





// //             </motion.div>

// //           </motion.div>

// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Dashboard;
// import Navbar from "../components/NavBar";

// import { useStore } from "../store/useStore";
// import { calculateSummary } from "../utils/helpers";
// import SummaryCard from "../components/cards/SummaryCard";
// import LineChartComponent from "../components/charts/LineChartComponent";
// import PieChartComponent from "../components/charts/PieChartComponent";
// import BarChartComponent from "../components/charts/BarChartComponent";
// import AreaChartComponent from "../components/charts/AreaChartComponent";

// import {
//   FaWallet,
//   FaArrowUp,
//   FaArrowDown,
//   FaPiggyBank,
// } from "react-icons/fa";

// import { motion } from "framer-motion";

// const Dashboard = () => {
//   const { transactions } = useStore();

//   const { income, expenses, balance } =
//     calculateSummary(transactions);

//   // ✅ CREATE PIE CHART DATA (FIXED)
//   const expenseTransactions = transactions.filter(
//     (t) => t.type === "expense"
//   );

//   const categoryMap = {};

//   expenseTransactions.forEach((t) => {
//     const category = t.category;

//     if (!categoryMap[category]) {
//       categoryMap[category] = 0;
//     }

//     categoryMap[category] += t.amount;
//   });

//   const chartData = Object.keys(categoryMap).map((key) => ({
//     name: key,
//     value: categoryMap[key],
//   }));

//   return (
//  <div className="
// min-h-screen
// bg-gray-100 text-black
// dark:bg-gradient-to-br dark:from-[#0f172a] dark:via-[#0b2a3a] dark:to-[#063042]
// dark:text-white
// ">
//       <div className="relative z-10">
//         <Navbar />

//         <div className="p-8">

//           {/* Page Animation */}
//           <motion.div
//             initial={{ opacity: 0, y: 40 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//           >

//             {/* Heading */}
//             <h1 className="text-4xl md:text-5xl font-bold mb-2">
//               Welcome Back, Alisha
//             </h1>

//             <p className="text-light/60 mb-10 text-lg">
//               Take Control of Your Finances
//             </p>

//             {/* Summary Cards */}
//             <motion.div
//               initial={{ opacity: 0, y: 30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.2 }}
//               className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
//             >

//              <SummaryCard
//   title="TOTAL BALANCE"
//   amount={balance}
//   icon={<FaWallet />}
//   gradient="from-purple-500 to-pink-500"       // <-- uses your primary color
// />

// <SummaryCard
//   title="TOTAL INCOME"
//   amount={income}
//   icon={<FaArrowUp />}
//   gradient="from-green-400 to-emerald-500"     // <-- secondary color
// />

// <SummaryCard
//   title="TOTAL EXPENSES"
//   amount={expenses}
//   icon={<FaArrowDown />}
//  gradient="from-red-500 to-pink-500"
// //  gradient="from-rose-500 to-red-600"  // destructive color
// />

// <SummaryCard
//   title="NET SAVINGS"
//   amount={balance}
//   icon={<FaPiggyBank />}
//   // gradient="from-amber-400 to-orange-500"
//    gradient="from-yellow-400 to-amber-500"     // accent color
// />

//             </motion.div>

//             {/* Charts */}
//             <motion.div
//               initial={{ opacity: 0, y: 30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.4 }}
//               className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-12"
//             >

//               {/* Line */}
//               <div className="bg-secondary border border-white/10 p-6 rounded-2xl">
//                 <h2 className="text-2xl font-semibold mb-4">
//                   Financial Trend
//                 </h2>
//                 <LineChartComponent />
//               </div>

//               {/* Pie */}
//               <div className="bg-secondary border border-white/10 p-6 rounded-2xl">
//                 <h2 className="text-2xl font-semibold mb-4">
//                   Expenses by Category
//                 </h2>

//                 {/* ✅ FIXED HEIGHT + DATA */}
//                 <div className="w-full h-[400px]">
//                   <PieChartComponent data={chartData} />
//                 </div>
//               </div>

              

              

//             </motion.div>

//           </motion.div>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;
import Navbar from "../components/NavBar";

import { useStore } from "../store/useStore";
import { calculateSummary } from "../utils/helpers";
import SummaryCard from "../components/cards/SummaryCard";
import LineChartComponent from "../components/charts/LineChartComponent";
import PieChartComponent from "../components/charts/PieChartComponent";

import {
  FaWallet,
  FaArrowUp,
  FaArrowDown,
  FaPiggyBank,
} from "react-icons/fa";

import { motion } from "framer-motion";

const Dashboard = () => {
  const { transactions } = useStore();
  const { income, expenses, balance } = calculateSummary(transactions);

  // PIE CHART DATA
  const expenseTransactions = transactions.filter((t) => t.type === "expense");
  const categoryMap = {};
  expenseTransactions.forEach((t) => {
    categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
  });
  const chartData = Object.keys(categoryMap).map((key) => ({
    name: key,
    value: categoryMap[key],
  }));

  return (
    <div className="
      min-h-screen
      bg-gray-100 text-black
      dark:bg-gradient-to-br dark:from-[#0f172a] dark:via-[#0b2a3a] dark:to-[#063042]
      dark:text-white
    ">
      <div className="relative z-10">
        <Navbar />

        <div className="p-4 sm:p-6 lg:p-8">

          {/* Page Animation */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >

            {/* Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">
              Welcome Back, Alisha
            </h1>
            <p className="text-light/60 mb-6 sm:mb-10 text-base sm:text-lg">
              Take Control of Your Finances
            </p>

            {/* Summary Cards */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
            >
              <SummaryCard
                title="TOTAL BALANCE"
                amount={balance}
                icon={<FaWallet />}
                gradient="from-purple-500 to-pink-500"
              />
              <SummaryCard
                title="TOTAL INCOME"
                amount={income}
                icon={<FaArrowUp />}
                gradient="from-green-400 to-emerald-500"
              />
              <SummaryCard
                title="TOTAL EXPENSES"
                amount={expenses}
                icon={<FaArrowDown />}
                gradient="from-red-500 to-pink-500"
              />
              <SummaryCard
                title="NET SAVINGS"
                amount={balance}
                icon={<FaPiggyBank />}
                gradient="from-yellow-400 to-amber-500"
              />
            </motion.div>

            {/* Charts */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8 sm:mt-12"
            >
              {/* Line Chart */}
              <div className="bg-secondary border border-white/10 p-4 sm:p-6 rounded-2xl">
                <h2 className="text-xl sm:text-2xl font-semibold mb-4">
                  Financial Trend
                </h2>
                <div className="w-full h-64 sm:h-72 md:h-80">
                  <LineChartComponent />
                </div>
              </div>

              {/* Pie Chart */}
              <div className="bg-secondary border border-white/10 p-4 sm:p-6 rounded-2xl">
                <h2 className="text-xl sm:text-2xl font-semibold mb-4">
                  Expenses by Category
                </h2>
                <div className="w-full h-64 sm:h-72 md:h-80">
                  <PieChartComponent data={chartData} />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
