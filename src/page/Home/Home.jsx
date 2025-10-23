import React, { useState } from "react";
import { EnergyShowcaseHero } from "./EnergyShowcaseHero";

/**
 * Nutureal Pure Honey – Checkout (React + Tailwind + daisyUI)
 * - Full-width hero area (replace EnergyShowcaseHero with your own slider if needed)
 * - Clean Bengali copy applied for pure honey product
 * - Responsive layout, sticky order summary, mobile bottom CTA
 */

const IMAGES = [
  "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1545665277-5937489579d9?q=80&w=1200&auto=format&fit=crop",
];

export default function Home({ accent = "#064E3B" }) {
  const [form, setForm] = useState({
    email: "",
    name: "",
    address: "",
    phone: "",
    payment: "cod",
  });

  // ✅ Replaced with honey-focused benefits/content
  const items = [
    "রোগপ্রতিরোধ ক্ষমতা স্বাভাবিকভাবে বৃদ্ধি করে",
    "দ্রুত প্রাকৃতিক এনার্জি দেয় ও ক্লান্তি কমায়",
    "গলা ব্যথা, কাশি ও সর্দি-জ্বরে আরাম দেয়",
    "অ্যান্টিঅক্সিডেন্টে সমৃদ্ধ – ত্বক ও চুলের উজ্জ্বলতা বৃদ্ধি করে",
    "হালকা হজমে সহায়তা করে এবং গ্যাস/অম্বল কমাতে সাহায্য করে",
    "গরম লেবু পানি/দুধ/চা কিংবা সালাদের সঙ্গে ব্যবহার করা যায়",
    "১০০% খাঁটি – কোনো চিনি/কেমিক্যাল/কৃত্রিম ফ্লেভার নয়",
    "প্রতিটি ব্যাচ গুণগত মান পরীক্ষিত ও সরাসরি মৌচাষিদের কাছ থেকে সংগ্রহ",
  ];

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    // TODO: hook up to your API/backend
    alert("অর্ডার সাবমিট হয়েছে (ডেমো)। আপনার ব্যাকএন্ড সংযুক্ত করুন।");
  };

  return (
    <div className="bg-base-100 text-base-content scroll-smooth">
      {/* ====== FULL-WIDTH HERO / SLIDER ====== */}
      <section className="relative">
        {/* Optional: You can render a custom hero/slider here */}
        <div className="min-h-[70vh]">
          <EnergyShowcaseHero />
        </div>

        {/* Overlay headline */}
        <div className="absolute inset-0 bg-gradient-to-t from-base-100/0 via-base-100/10 to-transparent" />
        <div className="absolute lg:mt-0 lg:left-0 lg:right-0 lg:-bottom-22 mx-auto max-w-7xl px-4 sm:px-6 pb-10">
          <div className="backdrop-blur-xl bg-base-100/60 border border-base-300/40 shadow-xl rounded-2xl p-5 md:p-6">
            <h1 className="text-2xl md:text-3xl font-black leading-tight">
              প্রকৃতির খাঁটি মিষ্টি শক্তি — <span className="text-[var(--primary)]">Nutureal Pure Honey</span>
            </h1>
           

            <div className="mt-4 flex items-center gap-3">
              <a href="#orders" className="btn border-none bg-[var(--primary)] text-white">
                অর্ডার করতে চাই
              </a>
              <a href="#benefits" className="btn hover:bg-[var(--primary)] border-none hover:text-white">
                উপকারিতা দেখুন
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ====== BENEFITS GRID ====== */}
      <section id="benefits" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="bg-[var(--primary)] p-5 rounded-md text-white mt-33 lg:mt-0">
          <p className="font-bold text-[20px] md:text-2xl">Nutureal Pure Honey – প্রধান উপকারিতাঃ</p>
        </div>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <ul className={`space-y-3 sm:space-y-4 leading-[1.9] text-base sm:text-lg text-base-content`}>
            {items.map((t, idx) => (
              <li key={idx} className="flex gap-2 sm:gap-3">
                <span
                  className="mt-1 inline-flex h-5 w-5 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded-full"
                  style={{
                    backgroundColor: `${accent}22`,
                    color: accent,
                    boxShadow: `0 0 0 1px ${accent}55 inset`,
                  }}
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 sm:h-4 sm:w-4 " fill="currentColor">
                    <path d="M16.707 5.293a1 1 0 0 1 0 1.414l-7.25 7.25a1 1 0 0 1-1.414 0L3.293 9.207a1 1 0 1 1 1.414-1.414l3.04 3.04 6.543-6.54a1 1 0 0 1 1.417 0Z" />
                  </svg>
                </span>
                <span className="font-medium">{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-[var(--primary)] p-5 rounded-md text-white mt-5">
          <p className="font-bold text-[20px] md:text-2xl">৭ দিনের জন্য অফার মূল্য — ১২০০ ৳</p>
        </div>
        <div className="mt-4 flex justify-center">
          <a href="#orders" className="btn bg-[var(--primary)] text-white">
            এখনই অর্ডার করুন
          </a>
        </div>
      </section>

      {/* ====== CHECKOUT + ORDER SUMMARY ====== */}
      <section id="orders" className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 md:pb-28">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* FORM */}
          <form onSubmit={onSubmit} className="lg:col-span-2 card border border-base-300 bg-base-200/60 backdrop-blur-xl" noValidate>
            <div className="card-body">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <h3 className="text-2xl font-extrabold">সঠিক তথ্য দিয়ে অর্ডার করুন</h3>
                <div className="badge bg-[var(--primary)] text-white badge-lg">অফার: ১২০০৳</div>
              </div>
              <div className="divider my-3" />

              {/* Customer info */}
              <div className="grid md:grid-cols-2 gap-5">
                {/* Email */}
                <div className="form-control md:col-span-2">
                  <label htmlFor="email" className="label">
                    <span className="label-text">Email Address *</span>
                  </label>
                  <label className="input input-bordered flex items-center gap-2 focus-within:ring-2 focus-within:ring-primary/40 transition">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 opacity-70" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M1.5 6.75A2.25 2.25 0 0 1 3.75 4.5h16.5a2.25 2.25 0 0 1 2.25 2.25v10.5A2.25 2.25 0 0 1 20.25 19.5H3.75A2.25 2.25 0 0 1 1.5 17.25V6.75Zm2.29-.75 7.09 5.018a.75.75 0 0 0 .86 0L18.83 6h-15.04Z" />
                    </svg>
                    <input id="email" name="email" type="email" value={form.email} onChange={onChange} className="grow" placeholder="you@example.com" required autoComplete="email" />
                  </label>
                  <p className="mt-1 text-xs opacity-70">ইনভয়েস ও অর্ডার আপডেট এই ইমেইলেই যাবে।</p>
                </div>

                {/* Name */}
                <div className="form-control md:col-span-2">
                  <label htmlFor="name" className="label">
                    <span className="label-text">নাম *</span>
                  </label>
                  <label className="input input-bordered flex items-center gap-2 focus-within:ring-2 focus-within:ring-primary/40 transition">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 opacity-70" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.25a7.5 7.5 0 1 1 15 0v.75h-15v-.75Z" />
                    </svg>
                    <input id="name" name="name" type="text" value={form.name} onChange={onChange} className="grow" placeholder="আপনার নাম লিখুন *" required autoComplete="given-name" />
                  </label>
                </div>

                {/* Address */}
                <div className="form-control md:col-span-2">
                  <label htmlFor="address" className="label">
                    <span className="label-text">ঠিকানা *</span>
                  </label>
                  <label className="input input-bordered flex items-center gap-2 focus-within:ring-2 focus-within:ring-primary/40 transition">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 opacity-70" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.25c-4.28 0-7.75 3.37-7.75 7.52 0 5.38 6.38 10.76 7.05 11.29.42.33 1 .33 1.42 0 .67-.53 7.05-5.91 7.05-11.29 0-4.15-3.47-7.52-7.75-7.52Zm0 10.03a2.51 2.51 0 1 1 0-5.02 2.51 2.51 0 0 1 0 5.02Z" />
                    </svg>
                    <input id="address" name="address" type="text" value={form.address} onChange={onChange} className="grow" placeholder="বাড়ি/রোড/থানা/জেলা *" required autoComplete="street-address" />
                  </label>
                  <p className="mt-1 text-xs opacity-70">ডেলিভারি সহজ করতে পূর্ণ ঠিকানা লিখুন।</p>
                </div>

                {/* Phone */}
                <div className="form-control md:col-span-2">
                  <label htmlFor="phone" className="label">
                    <span className="label-text">ফোন *</span>
                  </label>
                  <label className="input input-bordered flex items-center gap-2 focus-within:ring-2 focus-within:ring-primary/40 transition">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 opacity-70" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1.5 1.5 0 0 1 1.54-.36c1.68.56 3.5.86 5.05 1.06.83.11 1.5.82 1.5 1.66V21a1.5 1.5 0 0 1-1.5 1.5C10.52 22.5 1.5 13.48 1.5 3A1.5 1.5 0 0 1 3 1.5h2.66c.84 0 1.55.67 1.66 1.5.2 1.55.5 3.37 1.06 5.05.15.51.02 1.06-.36 1.54l-2.2 2.2Z" />
                    </svg>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={onChange}
                      className="grow"
                      placeholder="01XXXXXXXXX *"
                      required
                      autoComplete="tel"
                      pattern="^(?:\+?88)?01[3-9]\d{8}$"
                      title="বাংলাদেশি মোবাইল নম্বর লিখুন (যেমন: 01XXXXXXXXX বা +8801XXXXXXXXX)"
                    />
                  </label>
                  <p className="mt-1 text-xs opacity-70">ডেলিভারি কনফার্মে এই নম্বরে যোগাযোগ করা হবে।</p>
                </div>

                {/* Quantity */}
<div className="form-control">
  <label htmlFor="quantity" className="label">
    <span className="label-text">পরিমাণ *</span>
  </label>

  <label className="input input-bordered flex items-center gap-2 focus-within:ring-2 focus-within:ring-primary/40 transition">
    {/* icon */}
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 opacity-70" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 3h18v2H3V3zm1 5h16a1 1 0 0 1 .98 1.2l-1.5 9A2 2 0 0 1 17.5 20h-11a2 2 0 0 1-1.98-1.8l-1.5-9A1 1 0 0 1 4 8zm6 9a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm6 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
    </svg>

    <input
      id="quantity"
      name="quantity"
      type="number"
      min="1"
      max="99"
      step="1"
      value={form.quantity}
      onChange={onChange}
      className="grow"
      placeholder="পরিমাণ (যেমন: 1, 2, 3)"
      inputMode="numeric"
      required
      aria-label="পরিমাণ"
    />
  </label>

  <p className="mt-1 text-xs opacity-70">পণ্য কতটি চান তা লিখুন (ন্যূনতম ১)।</p>
</div>
       
              </div>

              {/* Payment */}
              <div className="mt-6">
                <h4 className="text-lg font-semibold mb-3">পেমেন্ট পদ্ধতি</h4>

                <div className="grid sm:grid-cols-2 gap-4">
                  {/* COD card (selected) */}
                  <label className={`card cursor-pointer border border-base-300 hover:shadow-lg transition ${form.payment === "cod" ? "ring-2 " : ""}`}>
                    <div className="card-body flex-row items-center gap-4">
                      <input type="radio" name="payment" value="cod" checked={form.payment === "cod"} onChange={onChange} className="radio checked:radio-[var(--primary)]" />
                      <div className="flex-1">
                        <p className="font-semibold">ক্যাশ অন ডেলিভারি</p>
                        <p className="text-sm opacity-70">পণ্য হাতে পেয়ে মূল্য পরিশোধ করুন</p>
                      </div>
                      <span className="font-bold text-gray-600">Recommended</span>
                    </div>
                  </label>

                  {/* (Optional) Online card – keep disabled for now */}
                  <div className="card border border-dashed border-base-300 opacity-60">
                    <div className="card-body flex-row items-center gap-4">
                      <input type="radio" className="radio" disabled />
                      <div className="flex-1">
                        <p className="font-semibold">Online payment (coming soon)</p>
                        <p className="text-sm opacity-70">bKash/Nagad/Card</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit */}
              <div className="pt-6">
                <button type="submit" className="btn bg-[var(--primary)] text-white w-full sm:w-auto gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v2.25H5.25A2.25 2.25 0 0 0 3 11.25v7.5A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75v-7.5A2.25 2.25 0 0 0 18.75 9h-1.5V6.75A5.25 5.25 0 0 0 12 1.5Zm-3.75 5.25A3.75 3.75 0 1 1 12 10.5 3.75 3.75 0 0 1 8.25 6.75Z" />
                  </svg>
                  Place Order\1,200.00৳
                </button>
                <p className="mt-2 text-xs opacity-70">
                  অর্ডার দিয়ে আপনি আমাদের <span className="underline">Terms</span> ও <span className="underline">Privacy</span> মেনে নিচ্ছেন।
                </p>
              </div>
            </div>
          </form>

          {/* STICKY SUMMARY */}
          <aside className="lg:col-span-1">
            <div className="lg:sticky lg:top-6">
              <div className="card bg-base-200/60 backdrop-blur border border-base-300">
                <div className="card-body">
                  <h3 className="text-xl font-bold">Your order</h3>
                  <div className="divider my-2" />
                  <div className="flex items-center gap-3">
                    <img src={IMAGES[0]} alt="Product" className="w-16 h-16 rounded-md object-cover" />
                    <div className="flex-1">
                      <p className="font-medium">Nutureal Pure Honey</p>
                      <p className="text-sm opacity-70">Quantity × 1</p>
                    </div>
                    <div className="font-semibold">1,200.00৳</div>
                  </div>
                  <div className="divider my-2" />
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>1,200.00৳</span>
                  </div>
                  <div className="flex justify-between font-semibold mt-1">
                    <span>Total</span>
                    <span>1,200.00৳</span>
                  </div>

                  <div className="mt-4">
                    <a href="tel:01832149539" className="btn btn-outline w-full">
                      ☎️ কল করুন: 01832149539
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-4 bg-[var(--secondary)] p-5 rounded-md">
                <span className="font-medium">ফ্রি হোম ডেলিভারি • পণ্য হাতে পেয়ে যাচাই করে পেমেন্ট • ফ্রি হেলথ টিপস</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ====== HOW TO USE ====== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-28">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="card bg-base-200/60 backdrop-blur border border-base-300">
            <div className="card-body">
              <h2 className="text-2xl font-bold">ব্যবহারের নিয়ম</h2>
              <ul className="mt-3 space-y-3">
                <li className="flex gap-3">
                  <span className="inline-flex h-8 w-12  lg:h-13 lg:w-13 items-center justify-center rounded-full bg-[var(--primary)] text-primary-content text-xl font-bold">1</span>
                  <p>প্রতিদিন সকালে খালি পেটে গরম পানি/লেবু পানির সাথে ১ চামচ মধু নিন।</p>
                </li>
                <li className="flex gap-3">
                  <span className="inline-flex h-8 w-12 lg:h-13 lg:w-14 items-center justify-center rounded-full bg-[var(--primary)] text-primary-content text-xl font-bold">2</span>
                  <p>চাইলে দুধ/চা/সালাদ/টোস্টের সাথে ব্যবহার করুন। শিশুদের জন্য পরিমাণ অর্ধেক রাখুন।</p>
                </li>
              </ul>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-primary/10 to-accent/10 border border-base-300">
            <div className="card-body">
              <h2 className="text-2xl font-bold">সহায়তা দরকার?</h2>
              <p className="opacity-80">
                যে কোনো প্রয়োজনে কল করুন: <a href="tel:01832149539" className="link link-hover font-semibold">01832149539</a>
              </p>
              <div className="mt-4">
                <a href="#orders" className="btn bg-[var(--primary)] text-white">এখনই অর্ডার করুন</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====== MOBILE BOTTOM CTA ====== */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-50">
        <div className="mx-3 mb-3 rounded-2xl bg-base-200/90 backdrop-blur border border-base-300 shadow-2xl p-3 flex items-center justify-between">
          <div>
            <p className="text-xs opacity-70 leading-none">অফার মূল্য</p>
            <p className="text-lg font-black">১২০০ ৳</p>
          </div>
          <a href="#orders" className="btn bg-[var(--primary)] text-white btn-sm">অর্ডার করুন</a>
        </div>
      </div>

      {/* ====== WHATSAPP FLOATING BUTTON ====== */}
<a
href="https://wa.me/8801832149539?text=হ্যালো! আমি Nutureal Pure Honey সম্পর্কে জানতে চাই।"
target="_blank"
rel="noopener noreferrer"
className="fixed bottom-24 right-5 bg-[var(--primary)] text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all z-50 flex items-center justify-center"
title="WhatsApp Chat"
>
<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6">
<path d="M12.04 2.003A9.958 9.958 0 0 0 2 12.054a9.927 9.927 0 0 0 1.472 5.157l-1.56 4.775 4.924-1.548a9.967 9.967 0 0 0 5.207 1.525h.004A9.958 9.958 0 1 0 12.04 2Zm0 18.255a8.26 8.26 0 0 1-4.204-1.152l-.302-.179-2.92.918.954-2.879-.198-.296a8.257 8.257 0 1 1 14.592-4.717 8.263 8.263 0 0 1-8.248 8.305Zm4.718-6.19c-.258-.128-1.527-.753-1.763-.839-.237-.087-.41-.128-.584.129s-.672.838-.824 1.01-.303.194-.56.065a6.746 6.746 0 0 1-1.988-1.225 7.377 7.377 0 0 1-1.365-1.682c-.143-.247-.015-.38.107-.506.11-.11.247-.285.37-.427.123-.143.164-.247.247-.412.082-.164.041-.31-.02-.43-.06-.128-.584-1.4-.8-1.92-.21-.503-.424-.434-.584-.443l-.498-.01a.958.958 0 0 0-.694.325 2.937 2.937 0 0 0-.918 2.174c0 1.285.939 2.528 1.07 2.705.132.177 1.847 2.819 4.48 3.948.627.27 1.116.432 1.497.554.63.2 1.204.172 1.658.105.506-.075 1.527-.624 1.742-1.228.215-.605.215-1.123.15-1.228-.064-.105-.237-.168-.495-.296Z" />
</svg>
</a>
    </div>
  );
}
