import { ProductCard } from "./ProductCard";

export function ProductGrid({ products, eagerCount = 4 }) {
  return (
    <div className="product-grid">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} eager={index < eagerCount} />
      ))}
    </div>
  );
}
