// // // import { create } from "zustand";
// // // import { transactionsData } from "../data/mockData";

// // // export const useStore = create((set) => ({
// // //   transactions: transactionsData,

// // //   role: "viewer",

// // //   setRole: (role) => set({ role }),

// // //   // ✅ ADD THIS
// // //   setTransactions: (updater) =>
// // //     set((state) => ({
// // //       transactions:
// // //         typeof updater === "function"
// // //           ? updater(state.transactions)
// // //           : updater,
// // //     })),
// // // }));

// // import { create } from "zustand";
// // import { transactionsData } from "../data/mockData";

// // export const useStore = create((set) => ({
// //   transactions: transactionsData,

// //   role: "viewer",

// //   setRole: (role) => set({ role }),

// //   // ✅ KEEP (optional but fine)
// //   setTransactions: (updater) =>
// //     set((state) => ({
// //       transactions:
// //         typeof updater === "function"
// //           ? updater(state.transactions)
// //           : updater,
// //     })),

// //   // ✅ ADD TRANSACTION
// //   addTransaction: (newTx) =>
// //     set((state) => ({
// //       transactions: [newTx, ...state.transactions],
// //     })),

// //   // ✅ DELETE TRANSACTION
// //   deleteTransaction: (id) =>
// //     set((state) => ({
// //       transactions: state.transactions.filter((t) => t.id !== id),
// //     })),

// //   // ✅ EDIT TRANSACTION
// //   editTransaction: (updatedTx) =>
// //     set((state) => ({
// //       transactions: state.transactions.map((t) =>
// //         t.id === updatedTx.id ? updatedTx : t
// //       ),
// //     })),
// // }));
// import { create } from "zustand";
// import { transactionsData } from "../data/mockData";

// // 🔹 Load from localStorage or fallback to mock data
// const loadTransactions = () => {
//   const data = localStorage.getItem("transactions");
//   return data ? JSON.parse(data) : transactionsData;
// };

// export const useStore = create((set) => ({
//   transactions: loadTransactions(),

//   role: "viewer",

//   setRole: (role) => set({ role }),

//   // ✅ SET TRANSACTIONS (with persistence)
//   setTransactions: (updater) =>
//     set((state) => {
//       const updated =
//         typeof updater === "function"
//           ? updater(state.transactions)
//           : updater;

//       localStorage.setItem("transactions", JSON.stringify(updated));
//       return { transactions: updated };
//     }),

//   // ✅ ADD TRANSACTION
//   addTransaction: (newTx) =>
//     set((state) => {
//       const updated = [newTx, ...state.transactions];
//       localStorage.setItem("transactions", JSON.stringify(updated));
//       return { transactions: updated };
//     }),

//   // ✅ DELETE TRANSACTION
//   deleteTransaction: (id) =>
//     set((state) => {
//       const updated = state.transactions.filter((t) => t.id !== id);
//       localStorage.setItem("transactions", JSON.stringify(updated));
//       return { transactions: updated };
//     }),

//   // ✅ EDIT TRANSACTION
//   editTransaction: (updatedTx) =>
//     set((state) => {
//       const updated = state.transactions.map((t) =>
//         t.id === updatedTx.id ? updatedTx : t
//       );
//       localStorage.setItem("transactions", JSON.stringify(updated));
//       return { transactions: updated };
//     }),
// }));

import { create } from "zustand";
import axios from "axios";

const API = "http://localhost:3000/transactions";

export const useStore = create((set) => ({
  transactions: [],
  role: "viewer",

  setRole: (role) => set({ role }),

  // ✅ FETCH FROM API
  fetchTransactions: async () => {
    const res = await axios.get(API);
    set({ transactions: res.data });
  },

  // ✅ ADD
  addTransaction: async (newTx) => {
    const res = await axios.post(API, newTx);
    set((state) => ({
      transactions: [res.data, ...state.transactions],
    }));
  },

  // ✅ DELETE
  deleteTransaction: async (id) => {
    await axios.delete(`${API}/${id}`);
    set((state) => ({
      transactions: state.transactions.filter((t) => t.id !== id),
    }));
  },

  // ✅ EDIT
  editTransaction: async (updatedTx) => {
    const res = await axios.put(`${API}/${updatedTx.id}`, updatedTx);
    set((state) => ({
      transactions: state.transactions.map((t) =>
        t.id === updatedTx.id ? res.data : t
      ),
    }));
  },
}));