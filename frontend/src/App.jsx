import { useEffect, useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseTable from "./components/ExpenseTable";
import FilterBar from "./components/FilterBar";
import { API } from "./api";

export default function App() {
  const [expenses, setExpenses] =
    useState([]);
  const [category, setCategory] =
    useState("");
  const [sort, setSort] = useState("");

  const fetchExpenses = async () => {
    try {
      const res = await API.get(
        `/expenses?category=${category}&sort=${sort}`
      );

      // ✅ Important Fix
      setExpenses(res.data.expenses || []);

    } catch (err) {
      console.error(
        "Error fetching expenses:",
        err
      );
      setExpenses([]);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, [category, sort]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">

      <div className="max-w-4xl mx-auto space-y-6">

        <h1 className="text-3xl font-bold text-center">
          💰 Expense Tracker
        </h1>

        <ExpenseForm refresh={fetchExpenses} />

        <FilterBar
          category={category}
          setCategory={setCategory}
          sort={sort}
          setSort={setSort}
        />

        <ExpenseTable data={expenses} />

      </div>
    </div>
  );
}
