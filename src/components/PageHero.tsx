import type { ReactNode } from "react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  image: string;
  imageAlt: string;
  children?: ReactNode;
}

const PageHero = ({
  eyebrow,
  title,
  highlight,
  description,
  image,
  imageAlt,
  children,
}: PageHeroProps) => (
  <section className="relative min-h-[680px] overflow-hidden bg-light-pink pt-[70px]">
    <div className="absolute right-0 top-0 h-full w-[58%] rounded-l-[45%] bg-secondary" />
    <div className="absolute -right-20 top-20 h-[450px] w-[450px] rounded-full bg-primary/20 blur-3xl" />

    <div className="absolute inset-y-0 right-0 hidden w-[58%] md:block">
      <img
        src={image}
        alt={imageAlt}
        className="h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-linear-to-r from-light-pink via-light-pink/40 to-transparent" />
    </div>

    <div className="relative z-10 mx-auto flex min-h-[610px] max-w-7xl items-center px-6 py-20 lg:px-10">
      <div className="max-w-xl">
        <div className="mb-6 inline-flex items-center rounded-full bg-primary/25 px-5 py-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent sm:text-xs">
            {eyebrow}
          </span>
        </div>

        <h1 className="font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-dark sm:text-6xl lg:text-[76px]">
          {title}
          <br />
          <span className="font-normal italic text-accent">{highlight}</span>
        </h1>

        <p className="mt-6 max-w-md text-sm leading-7 text-dark/75 sm:text-base">
          {description}
        </p>

        {children && (
          <div className="mt-8 flex flex-wrap items-center gap-4">
            {children}
          </div>
        )}
      </div>
    </div>

    <div className="relative mt-4 h-[380px] w-full md:hidden">
      <img
        src={image}
        alt={imageAlt}
        className="h-full w-full object-cover object-top"
      />
    </div>
  </section>
);

export default PageHero;
