import { useState } from "react";
import { API } from "../api";

export default function ExpenseForm({ refresh }) {
  const [form, setForm] = useState({
    amount: "",
    category: "",
    description: "",
    date: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/expenses", form);

    setForm({
      amount: "",
      category: "",
      description: "",
      date: ""
    });

    refresh();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white/80 backdrop-blur-lg p-6 rounded-3xl shadow-xl border border-gray-100 space-y-4"
    >
      <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
        💸 Add Expense
      </h2>

      {/* Amount */}
      <input
        type="number"
        placeholder="Amount"
        required
        className="w-full p-3 rounded-xl border focus:ring-2 focus:ring-indigo-400 outline-none"
        value={form.amount}
        onChange={(e) =>
          setForm({ ...form, amount: e.target.value })
        }
      />

      {/* Category */}
      <input
        placeholder="Category"
        required
        className="w-full p-3 rounded-xl border focus:ring-2 focus:ring-indigo-400 outline-none"
        value={form.category}
        onChange={(e) =>
          setForm({ ...form, category: e.target.value })
        }
      />

      {/* Description */}
      <input
        placeholder="Description"
        className="w-full p-3 rounded-xl border focus:ring-2 focus:ring-indigo-400 outline-none"
        value={form.description}
        onChange={(e) =>
          setForm({ ...form, description: e.target.value })
        }
      />

      {/* Date */}
      <input
        type="date"
        required
        className="w-full p-3 rounded-xl border focus:ring-2 focus:ring-indigo-400 outline-none"
        value={form.date}
        onChange={(e) =>
          setForm({ ...form, date: e.target.value })
        }
      />

      {/* Button */}
      <button
        className="
        w-full py-3 rounded-xl
        bg-gradient-to-r from-indigo-500 to-purple-500
        text-white font-semibold
        hover:scale-[1.02] transition
        shadow-md
      "
      >
        ➕ Add Expense
      </button>
    </form>
  );
}
