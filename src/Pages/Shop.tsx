import { useMemo, useState } from "react";
import { FiSearch, FiX } from "react-icons/fi";
import { TbCurrencyNaira } from "react-icons/tb";
import { products } from "../data/products";
import ProductCard from "./ProductCard";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import ShopToolbar from "./ShopToolbar";
import PageHero from "../components/PageHero";
import assets from "../assets/assets";

const ITEMS_PER_PAGE = 6;

const Shop = () => {
  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("");
  const [length, setLength] = useState("");
  const [color, setColor] = useState("");

  const [price, setPrice] = useState(3000);

  const [sort, setSort] = useState("featured");

  const [page, setPage] = useState(1);

  const [mobileFilters, setMobileFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query) ||
          product.color.toLowerCase().includes(query),
      );
    }

    if (category) {
      result = result.filter((product) => product.category === category);
    }

    if (length) {
      result = result.filter((product) => product.length === length);
    }

    if (color) {
      result = result.filter((product) => product.color === color);
    }

    result = result.filter((product) => product.price <= price);

    switch (sort) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;

      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;

      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;

      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;

      default:
        result.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return result;
  }, [search, category, length, color, price, sort]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);

  const startIndex = (page - 1) * ITEMS_PER_PAGE;

  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  const resetFilters = () => {
    setSearch("");
    setCategory("");
    setLength("");
    setColor("");
    setPrice(3000);
    setSort("featured");
    setPage(1);
  };

  return (
    <>
      <PageHero
        eyebrow="Curated Collection"
        title="The art of"
        highlight="beautiful hair."
        description="Discover our curated collection of premium wigs, hair units, and signature styles designed for effortless elegance and timeless beauty."
        image={assets.woman}
        imageAlt="Pheeky Hair Place hair collection"
      >
        <div className="relative w-full max-w-sm">
          <FiSearch
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-accent"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search our collection..."
            className="h-12 w-full rounded-full border border-primary/40 bg-white/90 pl-10 pr-10 text-xs outline-none transition focus:border-accent"
          />

          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-dark/60 btn"
            >
              <FiX size={13} />
            </button>
          )}
        </div>
      </PageHero>

      <main className="min-h-screen bg-light-pink text-dark">
        <section className="mx-auto max-w-7xl px-6 pb-20 md:px-10 lg:px-14">
          <div className="min-w-0">
            <ShopToolbar
              count={filteredProducts.length}
              sort={sort}
              setSort={(value) => {
                setSort(value);
                setPage(1);
              }}
              openFilters={() => setMobileFilters(true)}
            />

            {currentProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {currentProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <EmptyState resetFilters={resetFilters} />
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-16 flex items-center justify-center gap-2">
                <button
                  disabled={page === 1}
                  onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                  className="h-6 px-2 text-xs disabled:opacity-30"
                >
                  <IoIosArrowBack />
                </button>

                {Array.from(
                  { length: totalPages },
                  (_, index) => index + 1,
                ).map((number) => (
                  <button
                    key={number}
                    onClick={() => setPage(number)}
                    className={` h-8 w-8 text-xs ${
                      page === number
                        ? "bg-primary text-light rounded-full"
                        : "text-dark"
                    }`}
                  >
                    {number}
                  </button>
                ))}

                <button
                  disabled={page === totalPages}
                  onClick={() =>
                    setPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  className="h-6 px-2 text-xs disabled:opacity-30 "
                >
                  <IoIosArrowForward />
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Mobile Filters */}
        {mobileFilters && (
          <MobileFilterPanel
            category={category}
            setCategory={setCategory}
            length={length}
            setLength={setLength}
            color={color}
            setColor={setColor}
            price={price}
            setPrice={setPrice}
            resetFilters={resetFilters}
            close={() => setMobileFilters(false)}
          />
        )}
      </main>
    </>
  );
};

export default Shop;

const EmptyState = ({ resetFilters }: { resetFilters: () => void }) => {
  return (
    <div className="flex min-h-87.5 flex-col items-center justify-center text-center">
      <p className="text-3xl">Nothing found</p>

      <button
        onClick={resetFilters}
        className="mt-6 border border-deep-rose rounded-md px-6 py-3 text-[10px] uppercase tracking-[0.2em] transition hover:bg-primary hover:text-white btn"
      >
        Clear Filters
      </button>
    </div>
  );
};

interface MobileFilterPanelProps {
  category: string;
  setCategory: (value: string) => void;

  length: string;
  setLength: (value: string) => void;

  color: string;
  setColor: (value: string) => void;

  price: number;
  setPrice: (value: number) => void;

  resetFilters: () => void;
  close: () => void;
}

const MobileFilterPanel = ({
  category,
  setCategory,
  length,
  setLength,
  color,
  setColor,
  price,
  setPrice,
  resetFilters,
  close,
}: MobileFilterPanelProps) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark/45 p-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="shop-filter-title"
        className="shop-filter-panel max-h-[min(90vh,760px)] w-full max-w-xl overflow-y-auto rounded-3xl border border-white/80 bg-white p-6 shadow-2xl md:p-8"
      >
        <div className="mb-7 flex items-center justify-between border-b border-primary/20 pb-5">
          <div>
            <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.25em] text-deep-rose">
              Refine your selection
            </p>
            <h2
              id="shop-filter-title"
              className="font-serif text-3xl italic text-dark"
            >
              Filters
            </h2>
          </div>

          <button
            onClick={close}
            aria-label="Close filters"
            className="filter-close flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 text-dark transition hover:bg-dark hover:text-white btn"
          >
            <FiX size={20} />
          </button>
        </div>

        <ShopFiltersMobileContent
          category={category}
          setCategory={setCategory}
          length={length}
          setLength={setLength}
          color={color}
          setColor={setColor}
          price={price}
          setPrice={setPrice}
        />

        <div className="mt-8 flex gap-3 border-t border-primary/20 pt-6">
          <button
            onClick={resetFilters}
            className="filter-action-reset flex-1 rounded-full border border-primary/35 py-3 text-[10px] uppercase tracking-[0.2em] text-dark transition hover:border-deep-rose btn"
          >
            Reset
          </button>

          <button
            onClick={close}
            className="filter-action-apply flex-1 rounded-full py-3 text-[10px] uppercase tracking-[0.2em] text-white transition btn"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};

/* Mobile filter content */

const ShopFiltersMobileContent = ({
  category,
  setCategory,
  length,
  setLength,
  color,
  setColor,
  price,
  setPrice,
}: Omit<MobileFilterPanelProps, "resetFilters" | "close">) => {
  const categories = [
    "Bone Straight",
    "Body Wave",
    "Deep Wave",
    "Curly",
    "Bob",
    "Pixie",
  ];

  const lengths = ["10", "12", "14", "16", "18", "20", "22", "24", "26", "28"];

  const colors = [
    { name: "Black", value: "Black", className: "bg-black" },
    { name: "Brown", value: "Brown", className: "bg-[#6B4937]" },
    { name: "Honey", value: "Honey", className: "bg-[#C9973E]" },
    { name: "Blonde", value: "Blonde", className: "bg-[#E3D5B8]" },
    { name: "Ash", value: "Ash", className: "bg-[#B8B5AF]" },
  ];

  return (
    <div>
      <h3 className="mb-4 text-[9px] font-semibold uppercase tracking-[0.25em] text-primary">
        Categories
      </h3>

      <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => setCategory(category === item ? "" : item)}
            aria-pressed={category === item}
            className={`filter-option btn rounded-xl border px-3 py-3 text-left text-xs transition ${
              category === item
                ? "border-primary bg-primary text-white"
                : "border-[#E0D9D4] bg-white text-dark hover:border-deep-rose"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <h3 className="mb-4 mt-8 text-[9px] font-semibold uppercase tracking-[0.25em] text-primary">
        Length
      </h3>

      <div className="grid grid-cols-5 gap-2">
        {lengths.map((item) => (
          <button
            key={item}
            onClick={() => setLength(length === item ? "" : item)}
            aria-pressed={length === item}
            className={`filter-option btn rounded-lg border py-2 text-xs transition ${
              length === item
                ? "border-primary bg-primary text-white"
                : "border-[#E0D9D4] bg-white text-dark hover:border-primary"
            }`}
          >
            {item}"
          </button>
        ))}
      </div>

      <h3 className="mb-4 mt-8 text-[9px] font-semibold uppercase tracking-[0.25em] text-primary">
        Price
      </h3>

      <input
        type="range"
        min="500"
        max="3000"
        step="50"
        value={price}
        onChange={(e) => setPrice(Number(e.target.value))}
        className="w-full accent-primary"
      />

      <div className="mt-2 flex items-center justify-between text-xs text-[#7C6D65]">
        <span>500</span>
        <span className="flex items-center font-semibold text-dark">
          Up to <TbCurrencyNaira />
          {price.toLocaleString()}
        </span>
      </div>

      <h3 className="mb-4 mt-8 text-[9px] font-semibold uppercase tracking-[0.25em] text-primary">
        Color
      </h3>

      <div className="flex gap-3">
        {colors.map((item) => (
          <button
            key={item.value}
            onClick={() => setColor(color === item.value ? "" : item.value)}
            aria-label={`${item.name} hair color`}
            aria-pressed={color === item.value}
            className={`filter-color  h-10 w-10 rounded-full border p-1 transition ${
              color === item.value ? "border-primary" : "border-transparent"
            }`}
          >
            <span
              className={`block h-full w-full rounded-full ${item.className}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
};
