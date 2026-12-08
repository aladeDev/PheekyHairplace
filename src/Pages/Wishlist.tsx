import { FiShoppingBag } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import assets from "../assets/assets";
import PageHero from "../components/PageHero";
import { Link } from "react-router-dom";

const Wishlist = () => {
  const { addToCart } = useCart();
  const { wishlist, removeFromWishlist } = useWishlist();

  return (
    <>
      <PageHero
        eyebrow="Your Favorites"
        title="Saved for"
        highlight="your next look."
        description="Keep the styles you love close and come back whenever you are ready to make them yours."
        image={assets.woman}
        imageAlt="Pheeky Hair Place hair collection"
      >
        <Link
          to="/shop"
          className="inline-flex items-center gap-3 rounded-md bg-accent px-8 py-4 text-[11px] font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:-translate-y-1 hover:bg-hover"
        >
          Explore the shop
        </Link>
      </PageHero>
      <section className="min-h-screen bg-light-pink px-6 py-14">
        <div className="mx-auto max-w-7xl lg:px-10">
          {/* Header */}
          <div className="mb-10">
            <h1 className="text-4xl font-semibold text-accent">Wishlist</h1>
            <p className="mt-2 text-gray-500">
              {wishlist.length} {wishlist.length === 1 ? "item" : "items"} saved
            </p>
          </div>

          {wishlist.length === 0 ? (
            <div className="shop-card text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary">
                <FiShoppingBag className="text-2xl text-white" />
              </div>

              <h2 className="mt-5 text-xl lg:text-2xl md:text-2xl font-medium text-gray-900">
                Your wishlist is empty
              </h2>

              <p className="mt-3 text-black text-xl lg:text-2xl">
                Save products you love to find them here.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-10">
              {wishlist.map((product) => (
                <article
                  key={product.id}
                  className="shop-card group flex flex-col overflow-hidden border border-primary/20 transition hover:border-primary sm:flex-row sm:items-center"
                >
                  <div className="flex h-50 w-full shrink-0 items-center justify-center bg-white sm:h-48 sm:w-48 lg:w-52">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:min-h-[180px] sm:py-6">
                    <div>
                      <h2 className="text-xl font-medium leading-snug text-gray-900">
                        {product.name}
                      </h2>

                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <span className="text-xl font-semibold text-gray-900">
                          ₦{product.price.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 flex gap-3 sm:hidden">
                      <button
                        onClick={() => removeFromWishlist(product.id)}
                        className="flex-1 rounded-lg border border-gray-300 px-4 py-3 text-sm font-semibold text-black transition hover:border-red-400 hover:text-red-500 btn"
                      >
                        Remove
                      </button>

                      <button
                        onClick={() => addToCart(product)}
                        className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-accent btn"
                      >
                        <FiShoppingBag />
                        Add to Cart
                      </button>
                    </div>
                  </div>

                  {/* Desktop Actions */}
                  <div className="hidden items-center gap-6 px-6 sm:flex">
                    <button
                      onClick={() => removeFromWishlist(product.id)}
                      className="rounded-lg px-4 py-2 text-base font-medium text-accent transition hover:border hover:text-red-500 btn"
                    >
                      Remove
                    </button>

                    <button
                      onClick={() => addToCart(product)}
                      className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-base font-semibold text-white shadow-md transition duration-300 hover:bg-accent hover:shadow-lg btn"
                    >
                      <FiShoppingBag />
                      Add to Cart
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Wishlist;
