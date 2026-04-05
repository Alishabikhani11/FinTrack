// // // import {
// // //   LineChart,
// // //   Line,
// // //   XAxis,
// // //   YAxis,
// // //   Tooltip,
// // //   ResponsiveContainer,
// // // } from "recharts";
// // // import { useStore } from "../../store/useStore";

// // // const LineChartComponent = () => {
// // //   const { transactions } = useStore();

// // //   // Prepare data
// // //   const data = transactions.map((t) => ({
// // //     date: t.date,
// // //     amount: t.amount,
// // //   }));

// // //   return (
// // //     <div className="w-full h-[300px]">
// // //       <ResponsiveContainer>
// // //         <LineChart data={data}>
          
// // //           <XAxis dataKey="date" stroke="#9CA3AF" />
// // //           <YAxis stroke="#9CA3AF" />

// // //           <Tooltip
// // //             contentStyle={{
// // //               backgroundColor: "#0F2A36",
// // //               border: "none",
// // //               borderRadius: "10px",
// // //             }}
// // //           />

// // //           <Line
// // //             type="monotone"
// // //             dataKey="amount"
// // //             stroke="#00D1B2"
// // //             strokeWidth={3}
// // //             dot={{ r: 4 }}
// // //             activeDot={{ r: 6 }}
// // //           />
// // //         </LineChart>
// // //       </ResponsiveContainer>
// // //     </div>
// // //   );
// // // };

// // // export default LineChartComponent;
// // import {
// //   LineChart,
// //   Line,
// //   XAxis,
// //   YAxis,
// //   Tooltip,
// //   ResponsiveContainer,
// // } from "recharts";
// // import { useStore } from "../../store/useStore";

// // const LineChartComponent = () => {
// //   const { transactions } = useStore();

// //   // ✅ SORT BY DATE
// //   const sorted = [...transactions].sort(
// //     (a, b) => new Date(a.date) - new Date(b.date)
// //   );

// //   // ✅ CALCULATE RUNNING BALANCE
// //   let balance = 0;

// //   const data = sorted.map((t) => {
// //     if (t.type === "income") {
// //       balance += t.amount;
// //     } else {
// //       balance -= t.amount;
// //     }

// //     return {
// //       date: t.date,
// //       balance,
// //     };
// //   });

// //   return (
// //     <div className="w-full h-[320px]">
// //       <ResponsiveContainer>
// //         <LineChart data={data}>

// //           <XAxis
// //             dataKey="date"
// //             stroke="#94A3B8"
// //             tick={{ fontSize: 12 }}
// //           />

// //           <YAxis stroke="#94A3B8" />

// //           <Tooltip
// //             contentStyle={{
// //               backgroundColor: "#1e293b",
// //               border: "none",
// //               borderRadius: "10px",
// //               color: "#fff",
// //             }}
// //             formatter={(value) => `₹ ${value}`}
// //           />

// //           <Line
// //             type="monotone"
// //             dataKey="balance"
// //             stroke="#278d28" // 🔥 better color
// //             strokeWidth={3}
// //             dot={{ r: 3 }}
// //             activeDot={{ r: 6 }}
// //           />
// //         </LineChart>
// //       </ResponsiveContainer>
// //     </div>
// //   );
// // };

// // export default LineChartComponent;
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";
// import { useStore } from "../../store/useStore";

// const LineChartComponent = () => {
//   const { transactions } = useStore();

//   // ✅ SORT BY DATE
//   const sorted = [...transactions].sort(
//     (a, b) => new Date(a.date) - new Date(b.date)
//   );

//   // ✅ GROUP BY MONTH + CALCULATE BALANCE
//   const monthlyData = {};

//   sorted.forEach((t) => {
//     const month = new Date(t.date).toLocaleString("en-IN", {
//       month: "short",
//     });

//     if (!monthlyData[month]) {
//       monthlyData[month] = 0;
//     }

//     if (t.type === "income") {
//       monthlyData[month] += t.amount;
//     } else {
//       monthlyData[month] -= t.amount;
//     }
//   });

//   // convert object → array
//   const data = Object.keys(monthlyData).map((month) => ({
//     month,
//     balance: monthlyData[month],
//   }));

//   return (
//     <div className="w-full h-[360px] flex flex-col justify-center">
      
//       {/* Chart wrapper to push it down */}
//       <div className="w-full h-[85%] mt-4">
//         <ResponsiveContainer>
//           <LineChart data={data} margin={{ top: 20, right: 20, left: 20, bottom: 20 }}>

//             {/* X Axis → Months */}
//             <XAxis
//               dataKey="month"
//               label={{
//                 value: "Months",
//                 position: "insideBottom",
//                 offset: -10,
//               }}
//               stroke="#94A3B8"
//               tick={{ fontSize: 12 }}
//             />

//             {/* Y Axis → Income */}
//             <YAxis
//               stroke="#94A3B8"
//               label={{
//                 value: "Income (₹)",
//                 angle: -90,
//                 position: "insideLeft",
//               }}
//             />

//             <Tooltip
//               contentStyle={{
//                 backgroundColor: "#1e293b",
//                 border: "none",
//                 borderRadius: "10px",
//                 color: "#fff",
//               }}
//               formatter={(value) => `₹ ${value}`}
//             />

//             <Line
//               type="monotone"
//               dataKey="balance"
//               stroke="#3B82F6"
//               strokeWidth={3}
//               dot={{ r: 3 }}
//               activeDot={{ r: 6 }}
//             />
//           </LineChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   );
// };


// export default LineChartComponent;


import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useStore } from "../../store/useStore";

const LineChartComponent = () => {
  const { transactions } = useStore();

  // ✅ SORT BY DATE
  const sorted = [...transactions].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  // ✅ GROUP BY MONTH (income + expense separately)
  const monthlyData = {};

  sorted.forEach((t) => {
    const month = new Date(t.date).toLocaleString("en-IN", {
      month: "short",
    });

    if (!monthlyData[month]) {
      monthlyData[month] = {
        month,
        income: 0,
        expense: 0,
      };
    }

    if (t.type === "income") {
      monthlyData[month].income += t.amount;
    } else {
      monthlyData[month].expense += t.amount;
    }
  });

  const data = Object.values(monthlyData);

  return (
    <div className="w-full h-[360px] flex flex-col justify-center">
      
      <div className="w-full h-[85%] mt-6">
        <ResponsiveContainer>
          <LineChart
            data={data}
            margin={{ top: 30, right: 20, left: 40, bottom: 20 }} // 👈 LEFT SPACE FIX
          >
            {/* X Axis */}
            <XAxis
              dataKey="month"
              label={{
                value: "Months",
                position: "insideBottom",
                offset: -10,
              }}
              stroke="#94A3B8"
              tick={{ fontSize: 12 }}
            />

            {/* Y Axis */}
            <YAxis
              stroke="#94A3B8"
              tickFormatter={(value) => `₹${value}`}
              label={{
                value: "Amount (₹)",
                angle: -90,
                position: "insideLeft",
                offset: -25, // 👈 PUSH LEFT (fix overlap)
              }}
            />

            {/* Tooltip */}
            <Tooltip
              contentStyle={{
                backgroundColor: "#1e293b",
                border: "none",
                borderRadius: "10px",
                color: "#fff",
              }}
              formatter={(value, name) => [`₹ ${value}`, name]}
            />

            {/* 💰 Income Line */}
            <Line
              type="monotone"
              dataKey="income"
              stroke="#22C55E" // green
              strokeWidth={3}
              dot={{ r: 3 }}
            />

            {/* 💸 Expense Line */}
            <Line
              type="monotone"
              dataKey="expense"
              stroke="#EF4444" // red
              strokeWidth={3}
              dot={{ r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default LineChartComponent;