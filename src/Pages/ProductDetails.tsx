import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiHeart, FiShoppingBag } from "react-icons/fi";
import { TbCurrencyNaira } from "react-icons/tb";
import { products } from "../data/products";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { BiPlus } from "react-icons/bi";
import { FaMinus } from "react-icons/fa6";
import ProductRating from "./ProductRating";
import assets from "../assets/assets";
import PageHero from "../components/PageHero";

const ProductDetails = () => {
  const { id } = useParams();

  const product = products.find((item) => item.id === Number(id));
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [quantity, setQuantity] = useState(1);
  const liked = product ? isInWishlist(product.id) : false;
  const [currentRating, setCurrentRating] = useState(product?.rating ?? 0);
  const [currentReviews, setCurrentReviews] = useState(product?.reviews ?? 0);
  const [hasRated, setHasRated] = useState(false);

  const handleRate = (value: number) => {
    const totalScore = currentRating * currentReviews;
    const updatedReviews = currentReviews + 1;
    const updatedRating = Number(
      ((totalScore + value) / updatedReviews).toFixed(1),
    );

    setCurrentRating(updatedRating);
    setCurrentReviews(updatedReviews);
    setHasRated(true);
  };

  if (!product) {
    return (
      <>
        <PageHero
          eyebrow="Curated Collection"
          title="Find your"
          highlight="signature style."
          description="Browse our luxury hair collection and discover a look that feels like you."
          image={assets.woman}
          imageAlt="Pheeky Hair Place hair collection"
        />
        <main className="flex min-h-[50vh] items-center justify-center bg-light-pink">
          <div className="shop-card text-center">
            <h1 className="text-4xl">Product Not Found</h1>

            <Link
              to="/shop"
              className="mt-5 inline-block border border-dark px-6 py-3 text-xs"
            >
              Back to Shop
            </Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow={product.category}
        title="Your next"
        highlight="signature style."
        description={product.description}
        image={product.image || assets.woman}
        imageAlt={product.name}
      />
      <main className="min-h-screen bg-light-pink">
      <div className="mx-auto max-w-7xl px-6 py-10 md:px-10 lg:px-14">
        <Link to="/shop" className="mb-8 flex items-center gap-2 text-xs dark">
          <FiArrowLeft size={14} />
          Back to collection
        </Link>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Image */}
          <div className="shop-card aspect-4/5 overflow-hidden bg-light">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full  object-cover rounded-xl"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center">
            <p className="text-[9px] uppercase tracking-[0.3em] text-primary">
              {product.category}
            </p>

            <h1 className="mt-3 text-5xl">{product.name}</h1>

            <p className="mt-4 text-xl flex  items-center ">
              <TbCurrencyNaira />
              {product.price.toLocaleString()}
            </p>

            <div className="mt-4 flex items-center gap-2 text-xs">
              <span className="text-dark">
                {currentRating} · {currentReviews} reviews
              </span>
            </div>

            <ProductRating
              productId={product.id}
              rating={currentRating}
              reviews={currentReviews}
              onRate={handleRate}
            />

            {hasRated && (
              <p className="mt-2 text-xs text-dark/60">
                Thank you for rating! The rating and review count have been
                updated.
              </p>
            )}

            <p className="mt-7 max-w-lg text-sm leading-7 text-dark">
              {product.description}
            </p>

            {/* Info */}
            <div className="mt-8 grid grid-cols-2 border-y border-gray py-5">
              <div>
                <span className="text-[9px] uppercase tracking-[0.2em] text-dark">
                  Length
                </span>

                <p className="mt-2 text-sm">{product.length}"</p>
              </div>

              <div>
                <span className="text-[9px] uppercase tracking-[0.2em] text-dark">
                  Color
                </span>

                <p className="mt-2 text-sm">{product.color}</p>
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-8 flex items-center gap-4">
              <div className="flex h-12 items-center border border-gray">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 hover:bg-primary h-full border border-light shadow hover:text-light hover:font-bold text-center flex justify-center items-center btn"
                >
                  <FaMinus />
                </button>

                <span className="w-8 text-center text-sm font-bold">
                  {quantity}
                </span>

                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 hover:bg-primary h-full border border-light shadow hover:text-light hover:font-bold text-center flex justify-center items-center btn"
                >
                  <BiPlus />
                </button>
              </div>

              <button
                type="button"
                onClick={() => product && toggleWishlist(product)}
                aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
                className={`btn flex h-12 w-12 items-center justify-center border shadow transition ${
                  liked
                    ? "border-primary bg-primary text-light"
                    : "border-light bg-white text-dark hover:bg-primary hover:text-light"
                }`}
              >
                <FiHeart
                  size={17}
                  className={liked ? "fill-current text-light" : "text-current"}
                />
              </button>
            </div>

            {/* Add to cart */}
            <button
              onClick={() =>
                addToCart({
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  image: product.image,
                  category: product.category,
                  description: product.description,
                  quantity,
                })
              }
              className="mt-10 inline-flex items-center text-center justify-center gap-3 bg-primary hover:bg-secondary transition-all duration-300 text-white px-8 py-3 rounded-md font-medium shadow-lg btn"
            >
              <FiShoppingBag size={16} />
              Add to Bag
            </button>
          </div>
        </div>
      </div>
      </main>
    </>
  );
};

export default ProductDetails;
