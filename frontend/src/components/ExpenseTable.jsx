export default function ExpenseTable({ data = [] }) {
  const total = data.reduce(
    (sum, e) => sum + Number(e.amount || 0),
    0
  );

  return (
    <div className="bg-white/80 backdrop-blur-lg p-6 rounded-3xl shadow-xl border border-gray-100">

      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        📊 Expenses
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full rounded-xl overflow-hidden">

          <thead>
            <tr className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
              <th className="p-3 text-left">Amount</th>
              <th className="text-left">Category</th>
              <th className="text-left">Description</th>
              <th className="text-left">Date</th>
            </tr>
          </thead>

          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center py-6 text-gray-500">
                  No expenses found
                </td>
              </tr>
            ) : (
              data.map((e) => (
                <tr
                  key={e._id}
                  className="border-b hover:bg-indigo-50 transition"
                >
                  <td className="p-3 font-semibold text-indigo-600">
                    ₹{e.amount}
                  </td>
                  <td>{e.category}</td>
                  <td>{e.description}</td>
                  <td>
                    {new Date(e.date).toLocaleDateString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>

        </table>
      </div>

      {/* Total */}
      <div className="text-right mt-6">
        <span className="text-lg font-semibold text-gray-700">
          Total:
        </span>
        <span className="ml-2 text-2xl font-bold text-indigo-600">
          ₹{total}
        </span>
      </div>

    </div>
  );
}
