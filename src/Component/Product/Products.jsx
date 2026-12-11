import {  useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { AllProduct } from "../../data2/data";
import Cards from "./Card/Cards";
import "./product.scss";
import { useNavigate } from "react-router-dom";

export default function Products() {
  const globalSearch = useSelector((state) => state.share.searchInput);

  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const navigate=useNavigate()
  const filteredProducts = useMemo(() => {
    const term = (search || globalSearch || "").trim().toLowerCase();
    const min = minPrice === "" ? 0 : Number(minPrice);
    const max = maxPrice === "" ? Infinity : Number(maxPrice);

    const result = AllProduct.filter((item) => {
      if (!item.name) return false;

      const matchesName = item.name.toLowerCase().includes(term);
      const price = Number(item.price);
      const matchesPrice = price >= min && price <= max;

      return matchesName && matchesPrice;
    });

    // copy first: sort() mutates, and filter() result is already a new array
    if (sortBy === "cheap") result.sort((a, b) => Number(a.price) - Number(b.price));
    if (sortBy === "expensive") result.sort((a, b) => Number(b.price) - Number(a.price));
    if (sortBy === "name") result.sort((a, b) => a.name.localeCompare(b.name, "fa"));

    return result;
  }, [search, globalSearch, minPrice, maxPrice, sortBy]);

  const resetFilters = () => {
    setSearch("");
    setMinPrice("");
    setMaxPrice("");
    setSortBy("default");
    navigate('/')
  };

  return (
    <div className="products">
      <h1 className="products-header">لیست محصولات</h1>

      <div className="products-filters">
        <input
          type="text"
          placeholder="جستجوی محصول..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <input
          type="number"
          placeholder="حداقل قیمت"
          min="0"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />

        <input
          type="number"
          placeholder="حداکثر قیمت"
          min="0"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="default">مرتب‌سازی پیش‌فرض</option>
          <option value="cheap">ارزان‌ترین</option>
          <option value="expensive">گران‌ترین</option>
          <option value="name">بر اساس نام</option>
        </select>

        <button onClick={resetFilters}>پاک کردن فیلترها</button>
      </div>

      <p className="products-count">{filteredProducts.length} محصول یافت شد</p>

      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <Cards
              key={product.id}
              id={product.id}
              image={product.image}
              name={product.name}
              price={product.price}
            />
          ))
        ) : (
          <p className="products-empty">محصولی پیدا نشد.</p>
        )}
      </div>
    </div>
  );
}