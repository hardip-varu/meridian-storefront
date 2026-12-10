import ProductCard from "@/components/ProductCard";
import { getProducts, CATEGORIES } from "@/lib/products";

export default function HomePage({ searchParams }) {
  const search = searchParams?.search || "";
  const category = searchParams?.category || "";
  const sort = searchParams?.sort || "";
  const results = getProducts({ search, category });
  if (sort === "price-asc") results.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") results.sort((a, b) => b.price - a.price);

  // Count how many products sit in each category, so the filter dropdown can
  // show the size of each option before the shopper commits to it.
  const allProducts = getProducts();
  const countFor = (value) =>
    allProducts.filter((p) => p.category === value).length;

  return (
    <>
      <section className="hero" data-testid="hero">
        <div className="container">
          <h1>Fresh coffee, roasted to order.</h1>
          <p>
            Small batch single origins and blends, roasted to order and shipped
            within 48 hours.
          </p>
        </div>
      </section>

      <div className="container">
        <form className="filters" method="get" data-testid="filter-form">
          <div className="field">
            <label htmlFor="search">Find products</label>
            <input
              id="search"
              name="search"
              type="text"
              placeholder="Search by coffee or origin"
              defaultValue={search}
              data-testid="search-input"
            />
          </div>
          <div className="field">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              defaultValue={category}
              data-testid="category-select"
            >
              <option value="">All categories ({allProducts.length})</option>
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label} ({countFor(c.value)})
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="sort">Sort by</label>
            <select id="sort" name="sort" defaultValue={sort} data-testid="sort-select">
              <option value="">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </div>
          <button className="btn" type="submit" data-testid="apply-filters">
            Find
          </button>
          <a className="btn secondary" href="/" data-testid="clear-filters">
            Clear filters
          </a>
        </form>

        <p className="muted" data-testid="result-count">
          {results.length} product{results.length === 1 ? "" : "s"}
          {search ? ` matching "${search}"` : ""}
        </p>

        {results.length === 0 ? (
          <div className="empty" data-testid="no-results">
            No products match your search. Try a different term or reset the
            filters.
          </div>
        ) : (
          <div className="grid" data-testid="product-grid">
            {results.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
