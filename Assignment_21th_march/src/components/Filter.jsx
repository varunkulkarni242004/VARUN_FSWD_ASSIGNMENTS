export default function Filter({ setCategory, setPrice }) {
  return (
    <div className="filter">
      <select onChange={(e) => setCategory(e.target.value)}>
        <option value="">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Fashion">Fashion</option>
        <option value="Accessories">Accessories</option>
      </select>

      <select onChange={(e) => setPrice(e.target.value)}>
        <option value="">All Prices</option>
        <option value="low">Below 2000</option>
        <option value="mid">2000 - 10000</option>
        <option value="high">Above 10000</option>
      </select>
    </div>
  )
}