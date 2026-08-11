function Filter({ category, setCategory }) {
  const categories = [
    "All",
    "Main Course",
    "Fast Food",
    "Snacks",
    "Italian",
    "Chinese",
    "Dessert",
    "Drinks",
  ];

  return (
    <div className="filter-container">
      <label htmlFor="category">
        Filter by Category:
      </label>

      <select
        id="category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        {categories.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Filter;