
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductBySlug } from "../services/api";
import { formatePrice } from "../utils/formatePrice";

function ProductDetail() {
  const { slug } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProduct() {
      try {
        setLoading(true);
        setError("");

        const data = await getProductBySlug(slug);
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [slug]);

  if (loading) {
    return <p>Loading product details...</p>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  if (!product) {
    return <p>Product not found.</p>;
  }

  return (
    <div className="product-detail">
      <Link to="/">← Back to Products</Link>

      <div className="detail-content">
        <img
          src={product.primaryMedia?.mediaUrl}
          alt={product.name}
        />

        <div className="detail-info">
          <p>{product.brand}</p>

          <h2>{product.name}</h2>

          <p>{product.shortDescription}</p>

          <h3>{formatePrice(product.price)}</h3>

          {product.description && (
            <p>{product.description}</p>
          )}

          {product.sku && <p>SKU: {product.sku}</p>}
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
