import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Leaf, BadgeCheck, Sparkles } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import ProductCard from "../shop/ProductCard";
import ProductSkeletonGrid from "../shop/ProductSkeleton";
import { useProducts } from "../../context/ProductsContext";
import { getAsset } from "../../utils/getAsset";
import { getWhatsAppLink } from "../../data/siteConfig";

const perks = [
  { icon: BadgeCheck, label: "Premium Quality" },
  { icon: Sparkles, label: "Carefully Selected" },
  { icon: MessageCircle, label: "Easy WhatsApp Order" },
];

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function DryFruitsHighlight() {
  const banner = getAsset("dryfruits-banner");
  const { featured, status } = useProducts();

  // Products load ho rahe hon ya mil gaye hon to section dikhao, error/empty pe chhupao
  const showProducts = status === "loading" || featured.length > 0;

  return (
    <section className="relative overflow-hidden bg-cream py-20 lg:py-28">
      <div className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-olive/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-20 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        {/* Brand banner */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative grid overflow-hidden rounded-[2rem] bg-gradient-to-br from-olive via-[#2e4a22] to-navy-dark shadow-2xl shadow-navy/20 lg:grid-cols-2"
        >
          <div className="relative z-10 flex flex-col justify-center p-8 sm:p-12 lg:p-14">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              <Leaf size={14} /> Our Brand
            </span>

            <h2 className="mt-5 font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
              Valley <span className="text-gold">Dry Fruits</span>
            </h2>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg">
              Premium quality dry fruits for your family and gifting. Add your
              favourites to the cart and place your order easily on WhatsApp.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {perks.map((perk) => {
                const Icon = perk.icon;
                return (
                  <span
                    key={perk.label}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-sm"
                  >
                    <Icon size={16} className="text-gold-light" />
                    {perk.label}
                  </span>
                );
              })}
            </div>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/shop"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-light px-8 py-3.5 font-semibold text-navy shadow-xl shadow-gold/25 transition-all hover:shadow-gold/50"
              >
                Shop All Dry Fruits
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
              <a
                href={getWhatsAppLink("Hello Velnorix, I want to order dry fruits.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-8 py-3.5 font-semibold text-white transition-all hover:border-gold hover:bg-white/10"
              >
                <MessageCircle size={18} className="text-gold" />
                Order on WhatsApp
              </a>
            </div>
          </div>

          <div className="relative min-h-[260px] lg:min-h-[460px]">
            {banner ? (
              <img
                src={banner}
                alt="Valley Dry Fruits assortment"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <Leaf size={80} className="text-white/10" />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#2e4a22]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#2e4a22] lg:via-[#2e4a22]/10 lg:to-transparent" />
          </div>
        </motion.div>

        {/* Featured products */}
        {showProducts && (
          <div className="mt-20 lg:mt-24">
            <SectionHeading
              eyebrow="Featured Products"
              title="Fresh Picks from"
              highlight="Valley Dry Fruits"
              text="A taste of our most loved dry fruits. Add to cart or order directly on WhatsApp."
            />

            {status === "loading" ? (
              <div className="mt-14">
                <ProductSkeletonGrid count={4} />
              </div>
            ) : (
              <motion.div
                variants={gridVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
              >
                {featured.map((product) => (
                  <ProductCard
                    key={product._id}
                    product={product}
                    variants={cardVariants}
                  />
                ))}
              </motion.div>
            )}

            <div className="mt-12 text-center">
              <Link
                to="/shop"
                className="group inline-flex items-center gap-2 rounded-full border-2 border-navy/15 px-8 py-3.5 font-semibold text-navy transition-all hover:border-gold hover:text-gold-dark"
              >
                View All Products
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}