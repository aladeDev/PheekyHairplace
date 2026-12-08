import assets from "../assets/assets";
import { PiStarFourBold } from "react-icons/pi";
import { PiHairDryer } from "react-icons/pi";
import { FiCheckCircle } from "react-icons/fi";
import { useEffect, useRef, useState, type UIEvent } from "react";
import { IoIosArrowRoundForward } from "react-icons/io";
import { GiOppositeHearts } from "react-icons/gi";
import { FiHeart } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { products } from "../data/products";
import { useWishlist } from "../context/WishlistContext";
import { useTransformations } from "../data/services";
import { FaQuoteLeft } from "react-icons/fa";


type TransformationTileProps = {
  before: string;
  after: string;
  className?: string;
};

const TransformationTile = ({
  before,
  after,
  className = "",
}: TransformationTileProps) => {
  const tileRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [showAfter, setShowAfter] = useState(false);

  useEffect(() => {
    const tile = tileRef.current;
    if (!tile) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) {
          setShowAfter(false);
        }
      },
      { threshold: 0.55 },
    );
    observer.observe(tile);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const timeout = window.setTimeout(() => setShowAfter(true), 2000);
    return () => window.clearTimeout(timeout);
  }, [isVisible]);

  return (
    <div
      ref={tileRef}
      className={`group relative overflow-hidden rounded-xl transition-all duration-700 ease-out ${
        isVisible
          ? "translate-y-0 scale-100 opacity-100"
          : "translate-y-8 scale-[0.98] opacity-0"
      } ${className}`}
    >
      <img
        src={before}
        alt="Before transformation"
        className={`absolute inset-0 h-full w-full object-cover grayscale brightness-75 transition-opacity duration-700 ${
          showAfter ? "opacity-0" : "opacity-100 group-hover:opacity-0"
        }`}
      />
      <img
        src={after}
        alt="After transformation"
        className={`h-full w-full object-cover transition-opacity duration-700 ${
          showAfter ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
      />
      <span
        className={`pointer-events-none absolute bottom-4 left-4 bg-black/65 px-3 py-1 text-xs font-semibold uppercase tracking-[2px] text-white transition-opacity duration-300 ${
          showAfter ? "opacity-0" : "opacity-100 group-hover:opacity-0"
        }`}
      >
        Before
      </span>
      <span
        className={`pointer-events-none absolute bottom-4 left-4 bg-primary/90 px-3 py-1 text-xs font-semibold uppercase tracking-[2px] text-white transition-opacity duration-300 ${
          showAfter ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
      >
        After
      </span>
    </div>
  );
};

const Home = () => {
  const wigs = [
    {
      id: 1,
      image: assets.wig1,
      name: "Elegant Blonde Wave",
      type: "100% Human Hair",
      price: "248.00",
    },
    {
      id: 2,
      image: assets.wig2,
      name: "Silky Straight",
      type: "European Lace Wig",
      price: "390.00",
    },
    {
      id: 3,
      image: assets.wig3,
      name: "Ruby Waves",
      type: "Luxury Lace Front",
      price: "520.00",
    },
  ];

  const navigate = useNavigate();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const transformations = useTransformations();

  const services = [
    {
      title: "Precision Custom Cuts",
      text:
        "Tailored styling that complements your face shape and hair texture.",
    },
    {
      title: "Dimensional Balayage",
      text: "Colour blending designed to catch the light in every movement.",
    },
    {
      title: "Wig Customisation",
      text:
        "Personalised lace plucking, bleaching and fitting for natural results.",
    },
  ];

  const fallbackGallery = [
    {
      id: 1,
      image: assets.wig1,
      after: assets.woman,
      className: "row-span-2",
    },
    {
      id: 2,
      image: assets.wig2,
      after: assets.woam,
      className: "row-span-1",
    },
    {
      id: 3,
      image: assets.wig3,
      after: assets.woman,
      className: "row-span-1",
    },
    {
      id: 4,
      image: assets.woam,
      after: assets.wig1,
      className: "row-span-2",
    },
    {
      id: 5,
      image: assets.woman,
      after: assets.wig2,
      className: "row-span-1",
    },
  ];
  const gallery = fallbackGallery.map((fallback, index) => {
    const transformation = transformations[index];
    const hasCompletePair =
      Boolean(transformation?.beforeImage) &&
      Boolean(transformation?.afterImage);
    return {
      ...fallback,
      image: hasCompletePair ? transformation.beforeImage : fallback.image,
      after: hasCompletePair ? transformation.afterImage : fallback.after,
    };
  });

  const testimonials = [
    {
      text:
        "“I was hesitant about investing in a bespoke piece online, but the lace melt is so utterly invisible my own dermatologist couldn't tell where it started. It has transformed my morning routine.”",
      name: "ALADE M.",
      location: "LAGOS, NIGERIA",
      image: assets.woman,
    },
    {
      text:
        "“The raw hair quality is unlike anything from commercial boutiques. It behaves identically to my natural hair, responds beautifully to low heat, and smells like pure clean salon care.”",
      name: "VICTORIA K.",
      location: "OGUN, USA",
      image: assets.woam,
    },
    {
      text:
        "“The team took time to understand the look I wanted, and the finished style feels comfortable, natural, and easy to wear.”",
      name: "CLIENT 03",
      location: "LAGOS, NIGERIA",
      image: assets.woman,
    },
    {
      text:
        "“From booking to the final styling, the experience was smooth and personal. I love how confidently my new look makes me feel.”",
      name: "CLIENT 04",
      location: "OGUN, NIGERIA",
      image: assets.woam,
    },
  ];
  const journalPosts = [
    {
      category: "RITUAL",
      readTime: "5 MIN READ",
      title: "The Art of Effortless Hair",
      description:
        "Why the world's most stylish women are moving away from daily heat tools toward precision-constructed atelier units.",
      image: assets.wig1,
    },
    {
      category: "GUIDE",
      readTime: "7 MIN READ",
      title: "How to Choose Your Perfect Wig",
      description:
        "From skin undertone harmonization to density balancing: our master coiffuers demystify finding your ideal blueprint.",
      image: assets.wig2,
    },
    {
      category: "ARCHITECTURE",
      readTime: "4 MIN READ",
      title: "Closure vs. Frontal: Finding Your Fit",
      description:
        "A technical guide to understanding structural ear-to-ear lace coverage versus compact low-maintenance daily wear.",
      image: assets.wig3,
    },
  ];
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const testimonialCarouselRef = useRef<HTMLDivElement>(null);

  const handleTestimonialScroll = (event: UIEvent<HTMLDivElement>) => {
    const carousel = event.currentTarget;
    const carouselLeft = carousel.getBoundingClientRect().left;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    Array.from(carousel.children).forEach((card, index) => {
      const distance = Math.abs(card.getBoundingClientRect().left - carouselLeft);
      if (distance < closestDistance) {
        closestIndex = index;
        closestDistance = distance;
      }
    });

    setActiveTestimonial(closestIndex);
  };

  const scrollToTestimonial = (index: number) => {
    const carousel = testimonialCarouselRef.current;
    const card = carousel?.children.item(index);
    if (!carousel || !(card instanceof HTMLElement)) return;

    const left =
      card.getBoundingClientRect().left -
      carousel.getBoundingClientRect().left +
      carousel.scrollLeft;
    carousel.scrollTo({ left, behavior: "smooth" });
  };

  return (
    <>
      <section className="relative min-h-[500px] overflow-hidden bg-light-pink">
        <div className="absolute right-0 top-0 h-full w-[58%] rounded-l-[45%] bg-[#F5DDE3]" />
        <div className="absolute -right-20 top-20 h-[450px] w-[450px] rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute inset-y-0 right-0 hidden w-[58%] lg:block">
          <img
            src={assets.woman}
            alt="Pheeky Hair Place Model"
            className="h-full w-full object-cover object-center hidden lg:block"
          />
          <div className="absolute inset-0 bg-linear-to-r from-[#FFF0F3] via-[#FFF0F3]/40 to-transparent" />
        </div>
        <div className="relative z-10 mx-auto flex min-h-[680px] max-w-7xl items-center px-6 py-30 lg:px-10">
          <div className="max-w-xl">
            <h1 className="font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-dark sm:text-6xl lg:text-[76px]">
              Beautiful Hair.
              <br />
              <span className="italic font-normal text-accent">
                Beautifully You.
              </span>
            </h1>

            <p className="mt-6 max-w-sm text-sm italic leading-7 text-dark/90 lg:text-base">
              At PHEEKY HAIR PLACE, we bring together premium human hair wigs
              and exceptional hairstyling to create effortlessly beautiful looks
              designed around you.
            </p>

            <div className="mt-8 flex  gap-4 justify-center items-center lg:justify-start">
              <button className="group btn inline-flex items-center cursor-pointer gap-3 rounded-md bg-accent px-8 py-4 text-[11px] font-semibold uppercase tracking-wider text-white shadow-lg shadow-accent/20 transition-all duration-300 hover:bg-hover">
                Shop Wigs
              </button>

              <button className="inline-flex items-center gap-3 cursor-pointer  rounded-md border border-accent px-8 py-4 text-[11px] font-semibold uppercase tracking-wider text-dark transition-all duration-300 hover:bg-deep-rose hover:text-white btn">
                Book a Session
              </button>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-3 border-t border-accent/20 pt-8 lg:grid-cols-3">
              <div className="flex items-start gap-2">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary bg-primary/15 text-accent">
                  <PiStarFourBold size={19} />
                </div>

                <div>
                  <h3 className="text-[10px] font-bold uppercase tracking-wider text-dark sm:text-xs">
                    Premium Hair
                  </h3>
                  <p className="mt-1 text-[13px] lg:text-[11px] leading-5 text-dark/70">
                    Quality Human Hair Wigs
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary bg-primary/15 text-accent">
                  <PiHairDryer size={19} />
                </div>

                <div>
                  <h3 className="text-[10px] font-bold uppercase tracking-wider text-dark sm:text-xs">
                    Expert Styling
                  </h3>
                  <p className="mt-1 text-[13px] lg:text-[11px] leading-5 text-dark/70">
                    Looks Crafted Just For You
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary bg-primary/15 text-accent">
                  <GiOppositeHearts size={19} />
                </div>

                <div>
                  <h3 className="text-[10px] font-bold uppercase tracking-wider text-dark sm:text-xs">
                    Personal Care
                  </h3>
                  <p className="mt-1 text-[13px] lg:text-[11px] leading-5 text-dark/70">
                    A Luxury Experience For You
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative  w-full md:hidden">
          <img
            src={assets.woman}
            alt="Pheeky Hair Place Model"
            className="h-full w-full object-cover hidden object-top"
          />
        </div>
      </section>

      <section className="bg-secondary px-6 py-16 md:px-8 md:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-360">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="mt-2 font-serif text-2xl text-center  leading-none md:text-4xl lg:text-5xl  italic font-light text-accent">
                LUXURY HAIR COLLECTION
              </h2>

              <p className="mt-3 max-w-md text-center lg:text-start text-sm text-dark">
                Discover our latest wigs and signature styles, carefully
                selected to elevate your look and make every moment feel
                effortlessly beautiful
              </p>
            </div>

            <button
              onClick={() => navigate("/wigcollections")}
              className="group inline-flex items-center gap-2 self-start pb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-dark transition-colors hover:text-primary md:self-auto btn"
            >
              <span>View all new arrivals</span>
              <IoIosArrowRoundForward className="text-lg transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          <div className="mt-10 flex gap-5 overflow-x-auto overscroll-x-contain pb-3 scroll-smooth scrollbar-none md:mt-12 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible">
            {wigs.map((wig) => (
              <div
                key={wig.id}
                className="shop-card group relative min-w-[82%]  md:min-w-[40%] lg:min-w-0"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={wig.image}
                    alt={wig.name}
                    className="h-90 w-full object-cover  rounded lg:h-100"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const product = products.find(
                        (item) => item.id === wig.id,
                      );
                      if (product) toggleWishlist(product);
                    }}
                    aria-label={`Add ${wig.name} to wishlist`}
                    className={`btn absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 transition-colors hover:bg-primary hover:text-white ${
                      isInWishlist(wig.id) ? "text-primary" : "text-dark/70"
                    }`}
                  >
                    <FiHeart className="text-sm" />
                  </button>
                  <span className="absolute bottom-2 left-2 rounded bg-white px-2 py-1 text-[8px] font-semibold uppercase tracking-[0.08em] text-dark">
                    {wig.type === "100% Human Hair"
                      ? '24" · Bone Straight'
                      : '22" · Loose Wave'}
                  </span>
                </div>

                <div className="px-2.5 pb-3 pt-3">
                  <p className="text-[8px] font-semibold uppercase tracking-[0.12em] text-accent">
                    Virgin hair collection
                  </p>
                  <h3 className="mt-1 font-serif text-lg leading-tight text-dark">
                    {wig.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-light-pink px-6 py-20 md:px-10 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <div className="mb-6 text-center lg:text-start">
              <span className=" lg:text-2xl text-[18px]  text-center italic font-medium uppercase tracking-[0.3em] text-accent">
                The Pheeky Experience
              </span>
            </div>

            <h2 className="max-w-xl italic text-4xl leading-[1.1] text-dark lg:text-6xl lg:block hidden">
              Your Hair.
              <br />
              <span className="italic font-light text-accent">
                Your Transformation.
              </span>
            </h2>

            <p className="mt-4 max-w-lg text-sm text-center lg:text-start leading-6 text-dark md:text-base">
              Experience personalized hair care and styling designed to bring
              out your beauty, confidence, and signature style.
            </p>

            <div className="mt-10 space-y-6 md:mt-12">
              {services.map((item) => (
                <div
                  key={item.title}
                  className="group flex items-start gap-4 border-b border-primary/20 pb-6"
                >
                  <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary/40">
                    <FiCheckCircle className="text-sm text-accent" />
                  </div>

                  <div>
                    <h4 className="font-serif text-xl text-dark md:text-2xl">
                      {item.title}
                    </h4>

                    <p className="mt-1 max-w-md text-sm leading-5 text-dark md:text-[15px]">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:pl-8">
            <div className="relative overflow-hidden rounded-xs">
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1200"
                alt="Pheeky Hair Place salon experience"
                className="h-112.5 w-full object-cover lg:h-137.5 rounded"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary px-6 py-20 md:px-10 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="font-serif italic text-3xl leading-none text-accent md:text-5xl lg:text-6xl">
              BEAUTY IN THE DETAILS
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-5 text-dark lg:text-[16px]">
              The four hallmarks that make every Pheeky Hair Place experience
              beautifully different.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="shop-card ">
              <span className="text-[15px] text-primary">I</span>

              <h3 className="mt-5 font-serif italic text-[24px] uppercase text-black">
                Quality
              </h3>

              <p className="mt-2 text-[14px] lg:text-[12px] leading-5 text-dark">
                Premium human hair carefully selected for softness, natural
                movement, and lasting beauty.
              </p>
            </div>

            <div className="shop-card">
              <span className="text-[15px] text-primary">II</span>

              <h3 className="mt-5 font-serif italic text-[24px] uppercase text-dark">
                Craft
              </h3>

              <p className="mt-2text-[14px] lg:text-[12px] leading-5 text-dark">
                Expertly customized wigs and styling created with precision,
                attention to detail, and artistry.
              </p>
            </div>

            <div className="shop-card">
              <span className="text-[15px] text-primary">III</span>

              <h3 className="mt-5 font-serif italic text-[24px] uppercase text-dark">
                Confidence
              </h3>

              <p className="mt-2 text-[14px] lg:text-[12px] leading-5 text-dark">
                Every look is designed to complement your beauty and leave you
                feeling confident, elegant, and completely yourself.
              </p>
            </div>

            {/* Card 4 */}
            <div className="shop-card">
              <span className="text-[15px] text-primary">IV</span>

              <h3 className="mt-5 font-serif italic text-[24px] uppercase text-dark">
                Experience
              </h3>

              <p className="mt-2 text-[14px] lg:text-[12px] leading-5 text-dark">
                From your first consultation to your final look, enjoy a
                personalized experience created with care.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-light-pink py-20 px-6 lg:px-12 md:px-8 ">
        <div className="mx-auto">
          <div className="text-center mb-14">
            <p className="uppercase tracking-[5px] text-accent lg:text-4xl text-2xl italic font-semibold">
              Transformations
            </p>
          </div>

          <div className="hidden auto-rows-55 grid-cols-2 gap-4 lg:grid">
            {gallery.map((item, index) => (
              <TransformationTile
                key={item.id}
                before={item.image}
                after={item.after}
                className={index % 5 === 0 ? "row-span-2" : ""}
              />
            ))}
          </div>

          {/* Tablet */}
          <div className="hidden md:grid lg:hidden grid-cols-2 gap-5">
            {gallery.map((item) => (
              <TransformationTile
                key={item.id}
                before={item.image}
                after={item.after}
                className="h-87.5 rounded-3xl"
              />
            ))}
          </div>

          {/* Mobile */}
          <div className="grid md:hidden gap-5">
            {gallery.map((item) => (
              <TransformationTile
                key={item.id}
                before={item.image}
                after={item.after}
                className="h-80 rounded-3xl"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary px-6 py-16 md:px-10 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-350">
          <div className="mb-10 flex  lg:items-end justify-between md:mb-14">
            <div>
              <h2 className="font-serif italic text-center text-3xl font-normal uppercase tracking-[-0.03em] text-accent  md:text-5xl lg:text-[52px]">
                From the Journal
              </h2>
            </div>

            <a
              href="#journal"
              className="hidden border-b border-primary/40 pb-1 text-[8px] font-medium uppercase tracking-[0.12em] text-dark transition-opacity hover:opacity-60 sm:block"
            >
              Read All Entries
            </a>
          </div>

          <div className="grid gap-8 md:grid-cols-3 md:gap-5 lg:gap-6">
            {journalPosts.map((post, index) => (
              <article
                key={index}
                className="bg-white p-2 rounded group cursor-pointer"
              >
                <div className="mb-3 aspect-[1.65/1] overflow-hidden bg-secondary">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="mb-2 flex items-center gap-1 text-[12px] font-medium uppercase tracking-[0.08em] text-dark">
                  <span>{post.category}</span>
                  <span>·</span>
                  <span>{post.readTime}</span>
                </div>

                {/* Title */}
                <h3 className="max-w-90 font-serif text-[18px] leading-[1.15] text-dark transition-opacity duration-300 group-hover:opacity-60 md:text-[17px] lg:text-[18px]">
                  {post.title}
                </h3>

                {/* Description */}
                <p className="mt-2 max-w-97.5 text-[12px] leading-[1.65] text-dark md:text-[8px] lg:text-[9px]">
                  {post.description}
                </p>
              </article>
            ))}
          </div>

          {/* Mobile link */}
          <div className="mt-10 sm:hidden">
            <a
              href="#journal"
              className="border-b border-primary/40 pb-1 text-[9px] uppercase tracking-[0.12em] text-dark"
            >
              Read All Entries
            </a>
          </div>
        </div>
      </section>

     
      <section className="bg-light-pink px-4 py-12 sm:px-6 sm:py-14 md:px-8 md:py-16 lg:px-12">
  <div className="mx-auto max-w-7xl">



    <div
      ref={testimonialCarouselRef}
      onScroll={handleTestimonialScroll}
      className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-5 sm:gap-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {testimonials.map((testimonial, index) => (
        <article
          key={index}
          className="relative min-h-[230px] w-full min-w-full shrink-0 snap-start rounded-2xl bg-[#f8f7fc] p-5 pb-20 shadow-sm sm:min-h-[240px] sm:p-6 sm:pb-20 md:w-[calc(50%-10px)] md:min-w-[calc(50%-10px)] lg:min-h-[250px] lg:p-7 lg:pb-20"
        >
          <span className="mb-3 block font-serif text-4xl leading-none text-gray-200 sm:text-5xl">
            <FaQuoteLeft />
          </span>

          <p className="break-words font-sans text-sm leading-relaxed text-black lg:text-sm md:text-[14px]">
            {testimonial.text}
          </p>

      
          <div className="absolute bottom-0 left-0 flex max-w-[90%] items-center gap-2 rounded-tr-2xl bg-[#e9e9ed] py-2 pr-4 sm:gap-3 sm:pr-6">
            <img
              src={testimonial.image}
              alt={testimonial.name}
              className="h-10 w-10 shrink-0 rounded-full border-2 border-white object-cover sm:h-11 sm:w-11"
            />

            <div className="min-w-0">
              <h3 className="truncate text-xs font-bold text-dark sm:text-sm">
                {testimonial.name}
              </h3>
              <p className="truncate text-[15px] text-gray-500 sm:text-xs">
                {testimonial.location}
              </p>
            </div>
          </div>
        </article>
      ))}
    </div>


    <div className="mt-6 flex justify-center gap-2 sm:mt-8">
      {testimonials.map((testimonial, index) => (
        <button
          key={testimonial.name}
          type="button"
          onClick={() => scrollToTestimonial(index)}
          aria-label={`Go to testimonial ${index + 1}`}
          aria-pressed={activeTestimonial === index}
          className={`btn h-2.5 w-2.5 shrink-0 rounded-full transition-colors ${
            activeTestimonial === index
              ? "bg-deep-rose"
              : "bg-gray-400/50 hover:bg-gray-500"
          }`}
        />
      ))}
    </div>

  </div>
      </section>

    </>
  );
};

export default Home;
