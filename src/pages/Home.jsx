
import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { getProducts, searchProducts } from "../services/api";
import { formatePrice } from "../utils/formatePrice";

function Home() {
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [loadMoreError, setLoadMoreError] = useState("");
  const [hasMore, setHasMore] = useState(true);

  const [searchQuery, setSearchQuery] = useState("");
  const [searchMode, setSearchMode] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState("");

  // Read search query from URL
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get("q") || "";

  // Load catalogue or search results
  useEffect(() => {
    async function loadData() {
      try {
        if (urlQuery) {
          setSearchMode(true);
          setSearchQuery(urlQuery);
          setSearchLoading(true);
          setSearchError("");

          const data = await searchProducts(urlQuery);
          setProducts(data);
        } else {
          setSearchMode(false);
          setSearchQuery("");
          setLoading(true);
          setError("");

          const data = await getProducts(1, 10);

          setProducts(data);
          setPage(1);
          setHasMore(data.length === 10);
        }
      } catch (err) {
        if (urlQuery) {
          setProducts([]);
          setSearchError(err.message);
        } else {
          setError(err.message);
        }
      } finally {
        setLoading(false);
        setSearchLoading(false);
      }
    }

    loadData();
  }, [urlQuery]);

  // Search products
  function handleSearch(event) {
    event.preventDefault();

    const query = searchQuery.trim();

    if (!query) {
      setSearchError("Please enter a product name.");
      return;
    }

    setSearchError("");
    setSearchParams({ q: query });
  }

  // Clear search
  function handleClearSearch() {
    setSearchQuery("");
    setSearchError("");
    setSearchParams({});
  }

  // Load more products
  async function handleLoadMore() {
    const nextPage = page + 1;

    try {
      setLoadingMore(true);
      setLoadMoreError("");

      const data = await getProducts(nextPage, 10);

      setProducts((previousProducts) => [
        ...previousProducts,
        ...data,
      ]);

      setPage(nextPage);

      if (data.length < 10) {
        setHasMore(false);
      }
    } catch (err) {
      setLoadMoreError(err.message);
    } finally {
      setLoadingMore(false);
    }
  }

  if (loading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  return (
    <div className="home">
      <h2>Our Products</h2>

      {/* Search Form */}
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
        />

        <button type="submit" disabled={searchLoading}>
          {searchLoading ? "Searching..." : "Search"}
        </button>

        {searchMode && (
          <button type="button" onClick={handleClearSearch}>
            Clear
          </button>
        )}
      </form>

      {searchError && (
        <p className="error">{searchError}</p>
      )}

      {searchLoading && <p>Searching products...</p>}

      {!searchLoading && products.length === 0 && (
        <p>
          {searchMode
            ? "No matching products found."
            : "No products found."}
        </p>
      )}

      {/* Product Grid */}
      {!searchLoading && products.length > 0 && (
        <div className="product-grid">
          {products.map((product) => (
            <Link
              to={`/product/${product.slug}`}
              className="product-card"
              key={product._id}
              style={{
                textDecoration: "none",
                color: "inherit",
              }}
            >
              <img
                src={product.primaryMedia?.mediaUrl}
                alt={product.name}
              />

              <div className="product-info">
                <p className="brand">{product.brand}</p>

                <h3>{product.name}</h3>

                <p className="description">
                  {product.shortDescription}
                </p>

                <p className="price">
                  {formatePrice(product.price)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Load More - Catalogue only */}
      {!searchMode && products.length > 0 && (
        <>
          {loadMoreError && (
            <p className="error">{loadMoreError}</p>
          )}

          {hasMore && (
            <button
              onClick={handleLoadMore}
              disabled={loadingMore}
            >
              {loadingMore ? "Loading..." : "Load More"}
            </button>
          )}

          {!hasMore && (
            <p>No more products available.</p>
          )}
        </>
      )}
    </div>
  );
}

export default Home;
