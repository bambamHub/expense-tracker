export default function FilterBar({
  category,
  setCategory,
  sort,
  setSort
}) {
  return (
    <div className="bg-white/80 backdrop-blur-lg p-4 rounded-3xl shadow-xl border border-gray-100 flex flex-col md:flex-row gap-4">

      {/* Category Filter */}
      <input
        placeholder="🔎 Filter by category..."
        className="
          flex-1 p-3 rounded-xl border
          focus:ring-2 focus:ring-indigo-400
          outline-none
        "
        value={category}
        onChange={(e) =>
          setCategory(e.target.value)
        }
      />

      {/* Sort */}
      <select
        className="
          p-3 rounded-xl border
          focus:ring-2 focus:ring-indigo-400
          outline-none
        "
        value={sort}
        onChange={(e) =>
          setSort(e.target.value)
        }
      >
        <option value="">Sort by</option>
        <option value="date_desc">
          🆕 Newest First
        </option>
      </select>

    </div>
  );
}
