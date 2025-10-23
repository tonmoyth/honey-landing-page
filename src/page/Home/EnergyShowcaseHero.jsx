// Home.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import honeyImage from "../../assets/honey.png";
import beeImg1 from "../../assets/bee1.png";
import beeImg2 from "../../assets/bee2.png";
import flowerImage1 from "../../assets/flowe1.png";
import flowerImage2 from "../../assets/flowe2.png";
import backgroundImage from "../../assets/hero1.jpg"

/* -----------------------------------------------------------
   Small, SSR-safe breakpoint hook using matchMedia
----------------------------------------------------------- */
function useBreakpoint() {
  const get = () => {
    if (typeof window === "undefined" || !("matchMedia" in window)) {
      return "desktop"; // SSR / fallback
    }
    if (window.matchMedia("(min-width:1280px)").matches) return "xl";
    if (window.matchMedia("(min-width:1024px)").matches) return "desktop";
    if (window.matchMedia("(min-width:768px)").matches) return "tablet";
    return "mobile";
  };

  const [bp, setBp] = useState(get);

  useEffect(() => {
    const mq = [
      window.matchMedia("(min-width:1280px)"),
      window.matchMedia("(min-width:1024px)"),
      window.matchMedia("(min-width:768px)"),
    ];
    const onChange = () => setBp(get());
    mq.forEach((m) => m.addEventListener?.("change", onChange));
    return () => mq.forEach((m) => m.removeEventListener?.("change", onChange));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return bp; // "mobile" | "tablet" | "desktop" | "xl"
}

/* ---------- simple data ---------- */
const slides = [
  {
    key: "titan",
    bigWord: "Honey",
    tagline: "PURE NATURAL GOODNESS",
    description:
      "Feel the sweetness of nature with pure organic honey straight from the hive.",
    orderHref: "#orders",
    theme: {
      gradientFrom: "from-[#0C0C0C]/0",
      gradientTo: "to-[#0C0C0C]",
      ctaBg: "bg-gradient-to-tr from-[#F9320E] to-[#D37E00]",
      dot: "bg-orange-500",
    },
    background: {
      image:
        "https://www.sliderrevolution.com/wp-content/uploads/revslider/Zero-Point---Energy-Drink-Showcase-Template/rock2.png",
    },
    can: { image: honeyImage },
    fruits: [],
  },
];

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

export function EnergyShowcaseHero({
  initialIndex = 0,
  autoPlay = true,
  intervalMs = 5500,
}) {
  const bp = useBreakpoint(); // ← responsive key
  const [index, setIndex] = useState(clamp(initialIndex, 0, slides.length - 1));
  const timerRef = useRef(null);

  const go = (dir) => setIndex((i) => (i + dir + slides.length) % slides.length);

  useEffect(() => {
    if (!autoPlay) return;
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => go(1), intervalMs);
    return () => clearInterval(timerRef.current);
  }, [index, autoPlay, intervalMs]);

  const active = slides[index];

  useEffect(() => {
    [
      slides[(index + 1) % slides.length],
      slides[(index - 1 + slides.length) % slides.length],
    ].forEach((s) => {
      [s?.background?.image, s?.can?.image].forEach((src) => {
        if (!src) return;
        const img = new Image();
        img.src = src;
      });
    });
  }, [index]);

  /* -----------------------------------------------------------
     Responsive sizes (jar & bees) per breakpoint
  ----------------------------------------------------------- */
  const jarHeight = useMemo(() => {
    switch (bp) {
      case "mobile":
        return 340;
      case "tablet":
        return 480;
      case "desktop":
        return 560;
      default:
        return 600; // xl
    }
  }, [bp]);

  const beeSize = useMemo(() => {
    switch (bp) {
      case "mobile":
        return { a: 100, b: 90 };
      case "tablet":
        return { a: 120, b: 110 };
      case "desktop":
        return { a: 135, b: 120 };
      default:
        return { a: 140, b: 125 }; // xl
    }
  }, [bp]);

  /* -----------------------------------------------------------
     Responsive bee flight paths (relative to jar center)
  ----------------------------------------------------------- */
  const beeFlightA = useMemo(() => {
    if (bp === "mobile")
      return {
        x: [-160, -110, -60, -10, 24],
        y: [-110, -150, -100, -60, -30],
        rotate: [10, 24, 8, -6, 0],
        opacity: [0, 1, 1, 1, 1],
        transition: {
          duration: 6.2,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "reverse",
          delay: 0.2,
        },
      };
    if (bp === "tablet")
      return {
        x: [-220, -160, -100, -20, 36],
        y: [-130, -180, -110, -66, -32],
        rotate: [10, 24, 8, -6, 0],
        opacity: [0, 1, 1, 1, 1],
        transition: {
          duration: 6.2,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "reverse",
          delay: 0.2,
        },
      };
    if (bp === "desktop")
      return {
        x: [-300, -200, -120, -20, 40],
        y: [-140, -200, -120, -60, -28],
        rotate: [10, 24, 8, -6, 0],
        opacity: [0, 1, 1, 1, 1],
        transition: {
          duration: 6.2,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "reverse",
          delay: 0.2,
        },
      };
    // xl
    return {
      x: [-320, -220, -120, -20, 40],
      y: [-140, -200, -120, -60, -25],
      rotate: [10, 24, 8, -6, 0],
      opacity: [0, 1, 1, 1, 1],
      transition: {
        duration: 6.2,
        ease: "easeInOut",
        repeat: Infinity,
        repeatType: "reverse",
        delay: 0.2,
      },
    };
  }, [bp]);

  const beeFlightB = useMemo(() => {
    if (bp === "mobile")
      return {
        x: [150, 110, 70, 20, -8],
        y: [-88, -130, -90, -50, -26],
        rotate: [-12, -22, -8, 4, 0],
        opacity: [0, 1, 1, 1, 1],
        transition: {
          duration: 7.0,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "reverse",
          delay: 1.1,
        },
      };
    if (bp === "tablet")
      return {
        x: [200, 150, 90, 10, -16],
        y: [-86, -138, -92, -52, -30],
        rotate: [-12, -22, -8, 4, 0],
        opacity: [0, 1, 1, 1, 1],
        transition: {
          duration: 7.0,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "reverse",
          delay: 1.1,
        },
      };
    if (bp === "desktop")
      return {
        x: [240, 150, 90, 10, -20],
        y: [-84, -140, -90, -50, -30],
        rotate: [-12, -22, -8, 4, 0],
        opacity: [0, 1, 1, 1, 1],
        transition: {
          duration: 7.0,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "reverse",
          delay: 1.1,
        },
      };
    // xl
    return {
      x: [260, 180, 90, 10, -20],
      y: [-80, 130, -90, -50, -30],
      rotate: [-12, -22, -8, 4, 0],
      opacity: [0, 1, 1, 1, 1],
      transition: {
        duration: 7.0,
        ease: "easeInOut",
        repeat: Infinity,
        repeatType: "reverse",
        delay: 1.1,
      },
    };
  }, [bp]);

  /* -----------------------------------------------------------
     Flowers: responsive float AND positions
  ----------------------------------------------------------- */
  const flowerFloat = useMemo(
    () => ({
      y: bp === "mobile" ? [0, -6, 0] : [0, -12, 0],
      rotate: bp === "mobile" ? [0, 3, -3, 0] : [0, 6, -6, 0],
      transition: { duration: 5.5, ease: "easeInOut", repeat: Infinity },
    }),
    [bp]
  );

  const flowers = useMemo(() => {
    if (bp === "mobile")
      return [
        { src: flowerImage1, w: 90, h: 90, x: -120, y: -60, z: 10, delay: 0.2 }, // back-left
        { src: flowerImage2, w: 120, h: 120, x: 70, y: 80, z: 30, delay: 0.6 }, // front-right
      ];
    if (bp === "tablet")
      return [
        { src: flowerImage1, w: 110, h: 110, x: -170, y: -75, z: 10, delay: 0.2 },
        { src: flowerImage2, w: 145, h: 145, x: 120, y: 120, z: 30, delay: 0.6 },
      ];
    if (bp === "desktop")
      return [
        { src: flowerImage1, w: 120, h: 120, x: -200, y: -80, z: 10, delay: 0.2 },
        { src: flowerImage2, w: 160, h: 160, x: 90, y: 140, z: 30, delay: 0.6 },
      ];
    // xl
    return [
      { src: flowerImage1, w: 130, h: 130, x: -220, y: -80, z: 10, delay: 0.2 },
      { src: flowerImage2, w: 170, h: 170, x: 90, y: 150, z: 30, delay: 0.6 },
    ];
  }, [bp]);

  return (
    <section className="relative w-full overflow-visible">
      <style>{`
        @keyframes floatY { 0%,100%{ transform: translateY(0)} 50%{ transform: translateY(-20px)} }
        .fade-enter { opacity: 0; transform: translateY(20px) scale(1.02); }
        .fade-enter-active { opacity: 1; transform: translateY(0) scale(1); transition: all .7s cubic-bezier(.2,.8,.2,1); }
      `}</style>

      <div className="relative mx-auto w-full overflow-visible
                      h-[520px] sm:h-[600px] md:h-[680px] lg:h-[720px]"    style={{
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'top',
    backgroundRepeat: 'no-repeat',
  }}>
        {/* Background */}
        <div className="absolute inset-0 fade-enter fade-enter-active" />

        {/* Big word */}
        <h2
          className="pointer-events-none absolute left-4 md:left-20 top-1/3 select-none
                     text-[20vw] md:text-[12vw] uppercase tracking-tight text-white/5 drop-shadow-sm"
          style={{ fontFamily: "Zen Dots, system-ui, sans-serif" }}
        >
          {active.bigWord}
        </h2>

        {/* Center art */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="relative overflow-visible w-[320px] md:w-[380px] lg:w-[420px] h-[480px]">
            {/* Flowers behind */}
            {flowers
              .filter((f) => f.z < 20)
              .map((f, i) => (
                <motion.img
                  key={`flower-back-${i}`}
                  src={f.src}
                  alt=""
                  className="absolute pointer-events-none"
                  style={{
                    width: f.w,
                    height: f.h,
                    left: `calc(50% + ${f.x}px)`,
                    top: `calc(50% + ${f.y}px)`,
                    zIndex: f.z,
                  }}
                  animate={flowerFloat}
                  transition={{ ...flowerFloat.transition, delay: f.delay }}
                />
              ))}

            {/* Honey jar (responsive height) */}
            {/* <img
              src={active.can.image}
              alt="Honey Jar"
              className="absolute left-1/2 top-1/2 w-auto -translate-x-1/2 -translate-y-1/2 z-20 fade-enter fade-enter-active"
              style={{ height: `${jarHeight}px` }}
            /> */}

            {/* Bees */}
            <motion.img
              src={beeImg1}
              alt="bee-1"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none will-change-transform z-30"
              style={{ width: beeSize.a, height: beeSize.a }}
              initial={{ x: -320, y: -140, opacity: 0, rotate: 0 }}
              animate={beeFlightA}
            />
            <motion.img
              src={beeImg2}
              alt="bee-2"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none will-change-transform z-30"
              style={{ width: beeSize.b, height: beeSize.b }}
              initial={{ x: 260, y: -80, opacity: 0, rotate: 0 }}
              animate={beeFlightB}
            />

            {/* Flowers in front */}
            {flowers
              .filter((f) => f.z >= 20)
              .map((f, i) => (
                <motion.img
                  key={`flower-front-${i}`}
                  src={f.src}
                  alt=""
                  className="absolute pointer-events-none drop-shadow-md"
                  style={{
                    width: f.w,
                    height: f.h,
                    left: `calc(50% + ${f.x}px)`,
                    top: `calc(50% + ${f.y}px)`,
                    zIndex: f.z,
                  }}
                  animate={flowerFloat}
                  transition={{ ...flowerFloat.transition, delay: f.delay }}
                />
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Checkout (unchanged, trimmed) ---------------- */
export default function Home() {
  const [form, setForm] = useState({
    email: "",
    name: "",
    address: "",
    phone: "",
    payment: "cod",
  });

  const onChange = (e) => {
    const { name, value, type } = e.target;
    setForm((f) => ({ ...f, [name]: type === "radio" ? value : value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    console.log("Submitting order:", form);
  };

  return (
    <div className="bg-base-100">
      <EnergyShowcaseHero initialIndex={0} autoPlay intervalMs={5500} />

      <section id="orders" className="relative -mt-10 pb-16">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-extrabold tracking-tight mb-6">
            ৭ দিনের জন্য অফার — <span className="text-primary">১২০০/টাকা</span>
          </h2>

          <div className="grid gap-6 lg:grid-cols-3">
            <aside className="order-1 lg:order-2">
              <div className="card bg-base-200/60 backdrop-blur border border-base-300">
                <div className="card-body">
                  <h3 className="text-xl font-bold">Your order</h3>
                  <div className="divider my-3" />
                  <div className="flex items-center gap-3">
                    <div className="mask mask-squircle bg-base-300/60 h-16 w-16 grid place-content-center">
                      <span className="text-xs opacity-70">Image</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">হালুয়ায় মহব্বত</p>
                      <p className="text-sm opacity-70">Qty × 1</p>
                    </div>
                    <div className="font-bold">1,200.00৳</div>
                  </div>
                </div>
              </div>
            </aside>

            <form
              onSubmit={onSubmit}
              className="order-2 lg:order-1 lg:col-span-2 card bg-base-200/60 backdrop-blur border border-base-300"
              noValidate
            >
              <div className="card-body">
                <h3 className="text-2xl font-extrabold">সঠিক তথ্য দিয়ে অর্ডার করুন</h3>
                <div className="divider my-3" />
                <div className="grid md:grid-cols-2 gap-5">
                  <div className="form-control md:col-span-2">
                    <label htmlFor="name" className="label">
                      <span className="label-text">নাম *</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={onChange}
                      className="input input-bordered"
                      placeholder="আপনার নাম লিখুন"
                      required
                    />
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    type="submit"
                    className="btn bg-[var(--primary)] w-full sm:w-auto gap-2"
                  >
                    Place Order&nbsp;&nbsp;1,200.00৳
                  </button>
                </div>
              </div>
            </form>
          </div>

          <div className="mt-8">
            <div className="alert alert-info">
              <h4 className="font-bold">যে কোনো প্রয়োজনে কল করুন: 01832149539</h4>
              <p className="text-sm opacity-80">
                ফ্রি হোম ডেলিভারি, ফ্রি হেলথ টিপস, হাতে পেয়ে পেমেন্ট।
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
