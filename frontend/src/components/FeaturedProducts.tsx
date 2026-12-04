import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { useFeaturedProducts } from "@/hooks/useProducts";
import ProductDetailModal from "@/components/ProductDetailModal";
import { Product } from "@/types/Product";

const FeaturedProducts = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { products: featured } = useFeaturedProducts();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [startX, setStartX] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // ================= AUTO SLIDE =================
  useEffect(() => {
    if (featured.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === featured.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, [featured.length]);

  // ================= TOUCH HANDLERS =================
  const handleTouchStart = (e: React.TouchEvent) => {
    setStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const endX = e.changedTouches[0].clientX;
    const diff = startX - endX;

    if (diff > 50) {
      // Swipe Left
      setCurrentIndex((prev) => (prev === featured.length - 1 ? 0 : prev + 1));
    } else if (diff < -50) {
      // Swipe Right
      setCurrentIndex((prev) => (prev === 0 ? featured.length - 1 : prev - 1));
    }
  };

  const handleBuyNow = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    navigate("/checkout", {
      state: {
        buyNowItem: { ...product, quantity: 1 },
      },
    });
  };

  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <section className="section-padding bg-background">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Handpicked For You
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-primary md:text-4xl">
            Featured Products
          </h2>
        </div>

        {/* ================= MOBILE SLIDER ================= */}
        <div
          className="relative overflow-hidden md:hidden"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`,
            }}
          >
            {featured.map((product) => (
              <div key={product.id} className="w-full flex-shrink-0 px-4">
                <div
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition hover:shadow-xl cursor-pointer"
                  onClick={() => setSelectedProduct(product)}
                >
                  {product.badge && (
                    <span className="absolute left-4 top-4 z-10 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground shadow">
                      {product.badge}
                    </span>
                  )}

                  <div className="flex h-56 items-center justify-center bg-muted p-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-auto object-contain transition duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-6">
                    <h3 className="mb-2 text-lg font-semibold">
                      {product.name}
                    </h3>

                    <p className="mb-4 text-sm text-muted-foreground">
                      {product.description}
                    </p>

                    <div className="mb-5 text-xl font-bold text-primary">
                      ₹{product.price}
                      {product.originalPrice &&
                        product.originalPrice > product.price && (
                          <span className="ml-2 text-sm font-normal text-muted-foreground line-through">
                            ₹{product.originalPrice}
                          </span>
                        )}
                    </div>

                    <div className="flex gap-3">
                      <Button
                        className="w-1/2"
                        onClick={(e) => handleBuyNow(e, product)}
                      >
                        Buy Now
                      </Button>

                      <Button
                        variant="outline"
                        className="w-1/2"
                        onClick={(e) => handleAddToCart(e, product)}
                      >
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= DESKTOP GRID ================= */}
        <div className="hidden md:grid grid-cols-3 gap-8">
          {featured.map((product) => (
            <div
              key={product.id}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition hover:shadow-xl cursor-pointer"
              onClick={() => setSelectedProduct(product)}
            >
              {product.badge && (
                <span className="absolute left-4 top-4 z-10 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground shadow">
                  {product.badge}
                </span>
              )}

              <div className="flex h-56 items-center justify-center bg-muted p-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-auto object-contain transition duration-300 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <h3 className="mb-2 text-lg font-semibold">{product.name}</h3>

                <p className="mb-4 text-sm text-muted-foreground">
                  {product.description}
                </p>

                <div className="mb-5 text-xl font-bold text-primary">
                  ₹{product.price}
                  {product.originalPrice &&
                    product.originalPrice > product.price && (
                      <span className="ml-2 text-sm font-normal text-muted-foreground line-through">
                        ₹{product.originalPrice}
                      </span>
                    )}
                </div>

                <div className="flex gap-3">
                  <Button
                    className="w-1/2"
                    onClick={(e) => handleBuyNow(e, product)}
                  >
                    Buy Now
                  </Button>

                  <Button
                    variant="outline"
                    className="w-1/2"
                    onClick={(e) => handleAddToCart(e, product)}
                  >
                    Add to Cart
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProductDetailModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
};

export default FeaturedProducts;
