"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/hook/useLanguage";
import "./style.css";

/**
 * Facebook Video/Reel Embed
 * - ส่ง width/height ให้ Facebook Plugin ตรงกับขนาดกรอบจริง เพื่อไม่ให้เกิดพื้นที่สีดำด้านล่าง
 * - Reel / Story = แนวตั้ง (9:16), วิดีโอทั่วไป = แนวนอน (16:9)
 */
const FacebookEmbed = ({ url }) => {
  const wrapRef = useRef(null);
  const [width, setWidth] = useState(320);

  const isVertical = /\/reels?\/|\/stories\//i.test(url);
  const ratio = isVertical ? 16 / 9 : 9 / 16; // height / width

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => {
      const w = Math.round(el.getBoundingClientRect().width);
      if (w > 0) setWidth(w);
    };
    update();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Facebook plugin รองรับความกว้าง 200 - 734px
  const w = Math.max(200, Math.min(734, width));
  const h = Math.round(w * ratio);

  const src = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
    url,
  )}&width=${w}&height=${h}&show_text=false&autoplay=true&mute=true&t=0`;

  return (
    <div
      ref={wrapRef}
      className={`w-full overflow-hidden rounded-2xl shadow-lg relative bg-black ${
        isVertical ? "max-w-70 sm:max-w-[320px]" : "max-w-full sm:max-w-[420px]"
      }`}
      style={{ aspectRatio: isVertical ? "9 / 16" : "16 / 9" }}
    >
      <iframe
        key={`${w}x${h}`}
        src={src}
        title="Facebook Video Player"
        width={w}
        height={h}
        className="absolute inset-0 w-full h-full border-0"
        style={{ border: "none", overflow: "hidden" }}
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        allowFullScreen
        scrolling="no"
      />
    </div>
  );
};

const DynamicBlogContent = ({ dict = {}, lang = "th", blogData = {} }) => {
  const { langPath } = useLanguage();

  const categories = {
    tutorials: {
      label: dict?.category_tutorials || "Tutorials",
      color: "from-[#93d99a]/10 via-[#93d99a]/5 to-white",
      tag: "bg-[#93d99a]/20 text-[#2e6834]",
      introCardBg: "from-[#93d99a] to-[#b8f0be]",
      ctaBg: "from-[#7bc882] to-[#a3e5ab]",
      icon: "🧩",
      // เพิ่มสีเฉพาะหมวดหมู่สำหรับ highlightBox และ mediaLayout
      highlightBoxBg: "bg-[#93d99a]/15 border-[#93d99a]/30",
      mediaLayoutBg: "bg-linear-to-br from-[#93d99a]/20 to-[#b8f0be]/30",
    },
    parents: {
      label: dict?.category_parents || "Parents Guide",
      color: "from-[#d993c0]/10 via-[#d993c0]/5 to-white",
      tag: "bg-[#d993c0]/20 text-[#6d2f57]",
      introCardBg: "from-[#d993c0] to-[#f0b8e4]",
      ctaBg: "from-[#c57bb1] to-[#e89fdc]",
      icon: "👨‍👩‍👧",
      highlightBoxBg: "bg-[#d993c0]/15 border-[#d993c0]/30",
      mediaLayoutBg: "bg-linear-to-br from-[#d993c0]/20 to-[#f0b8e4]/30",
    },
    "technology-trends": {
      label: dict?.category_technology_trends || "Technology Trends",
      color: "from-[#718fdd]/10 via-[#718fdd]/5 to-white",
      tag: "bg-[#718fdd]/20 text-[#2c3e80]",
      introCardBg: "from-[#718fdd] to-[#7e8ff1]",
      ctaBg: "from-[#5d7bc8] to-[#6a7be0]",
      icon: "🤖",
      highlightBoxBg: "bg-[#718fdd]/15 border-[#718fdd]/30",
      mediaLayoutBg: "bg-linear-to-br from-[#718fdd]/20 to-[#7e8ff1]/30",
    },
    guide: {
      label: dict?.category_guide || "Guide",
      color: "from-[#e09371]/10 via-[#e09371]/5 to-white",
      tag: "bg-[#e09371]/20 text-[#712d11]",
      introCardBg: "from-[#e09371] to-[#f1b89e]",
      ctaBg: "from-[#ca7a57] to-[#e4a185]",
      icon: "🎓",
      highlightBoxBg: "bg-[#e09371]/15 border-[#e09371]/30",
      mediaLayoutBg: "bg-linear-to-br from-[#e09371]/20 to-[#f1b89e]/30",
    },
    reward: {
      label: dict?.category_reward || "Reward",
      color: "from-[#e2b85a]/10 via-[#e2b85a]/5 to-white",
      tag: "bg-[#e2b85a]/20 text-[#694f11]",
      introCardBg: "from-[#e2b85a] to-[#f5d98b]",
      ctaBg: "from-[#cd9f3f] to-[#e7c76e]",
      icon: "🏆",
      highlightBoxBg: "bg-[#e2b85a]/15 border-[#e2b85a]/30",
      mediaLayoutBg: "bg-linear-to-br from-[#e2b85a]/20 to-[#f5d98b]/30",
    },
  };

  // 1. แปลง Category Key ให้อยู่ใน รูปแบบ Standard (รองรับทั้ง categoryType และ category_type)
  const rawCategory =
    blogData?.categoryType ||
    blogData?.category_type ||
    blogData?.category ||
    "";

  // Clean String (แปลงเป็นตัวพิมพ์เล็ก และตัด 's' ต่อท้ายถ้ามี เช่น guides -> guide)
  const normalizedCategory = rawCategory
    .toString()
    .toLowerCase()
    .trim()
    .replace(/s$/, "");

  // Safe Fallback สำหรับ Theme
  const currentTheme =
    categories[normalizedCategory] ||
    categories[rawCategory] ||
    categories["technology-trends"];

  const currentLang = lang === "en" ? "en" : "th";

  // Safe Fallback Content สำหรับพรีวิว real-time
  const localizedContent =
    blogData?.[currentLang] || blogData?.["th"] || blogData?.["en"] || {};

  const stepsData = Array.isArray(blogData?.steps) ? blogData.steps : [];

  const getEmbedUrl = (step) => {
    try {
      const url =
        step?.videoUrl || blogData?.videoUrl || blogData?.video_url || "";
      const videoId = step?.videoId || blogData?.videoId || "";
      const platform = (
        step?.platform ||
        blogData?.platform ||
        ""
      ).toLowerCase();

      if (!url && !videoId) return null;

      // 1. YouTube
      if (
        platform === "youtube" ||
        url.includes("youtube.com") ||
        url.includes("youtu.be")
      ) {
        let id = videoId;
        if (!id && url) {
          if (url.includes("shorts/")) {
            id = url.split("shorts/")[1]?.split("?")[0];
          } else if (url.includes("watch?v=")) {
            id = url.split("watch?v=")[1]?.split("&")[0];
          } else if (url.includes("youtu.be/")) {
            id = url.split("youtu.be/")[1]?.split("?")[0];
          }
        }
        return id
          ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=1`
          : null;
      }

      // 2. TikTok
      if (platform === "tiktok" || url.includes("tiktok.com")) {
        let id = videoId;
        if (!id && url) {
          const match = url.match(/\/video\/(\d+)/);
          if (match) id = match[1];
        }
        return id ? `https://www.tiktok.com/embed/v2/${id}` : null;
      }

      // 3. Instagram
      if (platform === "instagram" || url.includes("instagram.com")) {
        if (url) {
          const cleanUrl = url.split("?")[0].replace(/\/$/, "");
          return `${cleanUrl}/embed`;
        }
      }

      return url || null;
    } catch {
      return null;
    }
  };

  /**
   * ฟังก์ชันสำหรับ Render Media
   */
  const renderMediaContent = (step) => {
    const mediaType =
      step?.mediaType || blogData?.mediaType || blogData?.media_type || "image";
    const imageUrl =
      step?.imageUrl || blogData?.imageUrl || blogData?.image_url;

    // กรณีเป็นรูปภาพ
    if (mediaType === "image" || !mediaType) {
      return (
        <div className="w-full max-w-70 sm:max-w-[320px] aspect-9/16 overflow-hidden rounded-2xl shadow-lg relative bg-gray-100 border flex items-center justify-center">
          <Image
            src={imageUrl || "/images/fallback.webp"}
            alt="Blog media illustration"
            fill
            sizes="(max-width: 320px) 100vw, 320px"
            className="object-cover"
            unoptimized={
              imageUrl?.startsWith("blob:") || imageUrl?.startsWith("data:")
            } // รองรับการ Preview รูปภาพแบบ Instant Upload
          />
        </div>
      );
    }

    // กรณีเป็นวิดีโอ (YouTube, TikTok, Facebook, IG)
    if (mediaType === "video") {
      const rawUrl =
        step?.videoUrl || blogData?.videoUrl || blogData?.video_url || "";
      const rawPlatform = (
        step?.platform ||
        blogData?.platform ||
        ""
      ).toLowerCase();

      // Facebook: ใช้ component แยก เพื่อคุมขนาดให้พอดีกับวิดีโอ
      if (
        rawUrl &&
        (rawPlatform === "facebook" ||
          rawUrl.includes("facebook.com") ||
          rawUrl.includes("fb.watch"))
      ) {
        return <FacebookEmbed url={rawUrl} />;
      }

      const embedUrl = getEmbedUrl(step);

      if (!embedUrl) {
        return (
          <div className="w-full max-w-70 sm:max-w-[320px] aspect-9/16 overflow-hidden rounded-2xl shadow-lg relative bg-gray-800 flex items-center justify-center text-white/70 text-xs text-center p-4">
            กรุณาใส่ลิงก์วิดีโอที่ถูกต้องเพื่อดูตัวอย่าง
          </div>
        );
      }

      return (
        <div className="w-full max-w-70 sm:max-w-[320px] aspect-9/16 overflow-hidden rounded-2xl shadow-lg relative bg-black">
          <iframe
            src={embedUrl}
            title="Social Media Video Player"
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            scrolling="no"
          />
        </div>
      );
    }

    return null;
  };

  return (
    <div
      className={`font-comfortaa trends-thai min-h-screen bg-linear-to-b ${currentTheme.color} overflow-x-hidden`}
    >
      {/* HERO */}
      <section className="mt-8 relative px-4 pt-16 pb-8 sm:px-6 md:px-10 lg:px-20">
        <div className="mx-auto max-w-6xl text-center">
          <div
            className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold shadow-xs ${currentTheme.tag}`}
          >
            <span>{currentTheme.icon}</span>
            <span className="wrap-break-word">{currentTheme.label}</span>
          </div>
          <h1
            className={`mx-auto mt-6 max-w-4xl text-2xl font-bold leading-tight text-[#042451] sm:text-4xl md:text-5xl wrap-break-word whitespace-pre-line ${
              lang === "th" ? "looped-text" : ""
            }`}
          >
            {localizedContent?.introTitle || "ชื่อหัวข้อบทความ (Preview)"}
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-gray-600 sm:text-lg md:text-xl wrap-break-word whitespace-pre-line">
            {localizedContent?.introDesc1}
            {localizedContent?.introDesc2}
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="px-4 pb-20 sm:px-6 md:px-10 lg:px-20">
        <div className="mx-auto max-w-6xl space-y-10">
          {/* INTRO CARD */}
          <div className="rounded-3xl bg-white p-4 shadow-[0_15px_50px_rgba(0,0,0,0.05)] sm:p-8 lg:p-12 overflow-hidden">
            <div className="grid items-start gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7 w-full min-w-0">
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {(localizedContent?.introTags || []).map((tagText, idx) => {
                    return (
                      <span
                        key={idx}
                        className={`rounded-full px-3.5 py-1.5 font-semibold wrap-break-word whitespace-pre-line max-w-full ${
                          idx === 0
                            ? "text-lg sm:text-xl"
                            : "text-xs sm:text-sm"
                        }`}
                      >
                        {tagText}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div
                className={`lg:col-span-5 w-full min-w-0 rounded-2xl bg-linear-to-br ${currentTheme.introCardBg} p-4 sm:p-6 shadow-lg`}
              >
                <div className="space-y-3">
                  <div className="rounded-xl bg-white/90 p-3 sm:p-3.5 text-center shadow-xs">
                    <p
                      className={`text-sm sm:text-base font-bold text-[#042451] wrap-break-word ${
                        lang === "th" ? "looped-text" : ""
                      }`}
                    >
                      {localizedContent?.introChecklistTitle || "Checklist"}
                    </p>
                  </div>
                  {(localizedContent?.introChecklist || []).map(
                    (itemText, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-white/80 p-3 sm:p-3.5 shadow-xs transition-all hover:bg-white wrap-break-word"
                      >
                        <p
                          className={`text-xs sm:text-sm font-medium text-[#042451] flex items-start gap-2 ${
                            lang === "th" ? "looped-text" : ""
                          }`}
                        >
                          <span className="shrink-0">✅</span>
                          <span className="wrap-break-word whitespace-pre-line w-full">
                            {itemText}
                          </span>
                        </p>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* DYNAMIC STEPS ENGINE */}
          <div className="grid gap-6 lg:grid-cols-2">
            {stepsData.map((step, index) => {
              const isFullWidth = step?.isFullWidth;
              const stepLang =
                step?.[currentLang] || step?.["th"] || step?.["en"] || {};
              const stepTitle = stepLang?.title || "";
              const stepDesc = stepLang?.desc || "";
              const stepContentText = stepLang?.content || "";

              return (
                <div
                  key={index}
                  className={`rounded-3xl p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8 flex flex-col justify-between overflow-hidden min-w-0 w-full ${
                    isFullWidth ? "lg:col-span-2" : ""
                  } ${
                    step?.type === "media-layout"
                      ? currentTheme.mediaLayoutBg
                      : "bg-white"
                  }
                  ${
                    step?.type === "highlight-boxes"
                      ? currentTheme.mediaLayoutBg
                      : "bg-white"
                  }`}
                >
                  {/* layout 1: sub-points */}
                  {step?.type === "sub-points" && (
                    <div className="w-full min-w-0">
                      <h3
                        className={`mt-4 text-lg sm:text-xl font-bold text-[#042451] wrap-break-word whitespace-pre-line ${
                          lang === "th" ? "looped-text" : ""
                        }`}
                      >
                        {stepTitle}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-gray-600 wrap-break-word whitespace-pre-line">
                        {stepContentText}
                      </p>

                      {Array.isArray(step?.subPoints) && (
                        <div className="mt-4 p-4 rounded-2xl bg-gray-50/70 space-y-2 text-sm sm:text-base text-gray-700 border border-gray-100 wrap-break-word w-full overflow-hidden">
                          <p className="font-semibold text-[#042451] wrap-break-word whitespace-pre-line">
                            {stepLang?.subPointsTitle ?? step?.subPointsTitle}
                          </p>
                          {step.subPoints.map((pt, pIdx) => {
                            const ptLang =
                              pt?.[currentLang] || pt?.["th"] || pt;
                            return (
                              <p
                                key={pIdx}
                                className={`pl-3 border-l-2 wrap-break-word whitespace-pre-line ${
                                  pt?.borderColor || "border-blue-400"
                                }`}
                              >
                                {(ptLang?.label || pt?.label) && (
                                  <b className="wrap-break-word">
                                    {ptLang?.label || pt?.label}
                                  </b>
                                )}{" "}
                                <span className="wrap-break-word">
                                  {ptLang?.text || pt?.text}
                                </span>
                              </p>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}

                  {/* layout 2: highlight boxes */}
                  {step?.type === "highlight-boxes" && (
                    <div className="w-full min-w-0">
                      <h3
                        className={`mt-4 text-lg sm:text-xl font-bold text-[#042451] wrap-break-word whitespace-pre-line ${
                          lang === "th" ? "looped-text" : ""
                        }`}
                      >
                        {stepTitle}
                      </h3>
                      <div className="mt-3 space-y-3 text-xs sm:text-sm leading-relaxed text-gray-600">
                        <p className="font-medium text-gray-800 wrap-break-word whitespace-pre-line">
                          {stepContentText}
                        </p>

                        {Array.isArray(step?.boxes) && (
                          <div className="grid gap-2.5 mt-2 w-full">
                            {step.boxes.map((box, bIdx) => {
                              const boxLang =
                                box?.[currentLang] || box?.["th"] || box;
                              return (
                                <div
                                  key={bIdx}
                                  className={`p-4 rounded-2xl border wrap-break-word whitespace-pre-line w-full overflow-hidden ${
                                    box?.bgClass || currentTheme.highlightBoxBg
                                  }`}
                                >
                                  📌{" "}
                                  <span className="font-bold text-[#042451] wrap-break-word">
                                    {boxLang?.title || box?.title}
                                  </span>{" "}
                                  <span className="wrap-break-word">
                                    {boxLang?.text || box?.text}
                                  </span>{" "}
                                  {(boxLang?.bold || box?.bold) && (
                                    <b className="wrap-break-word">
                                      {boxLang?.bold || box?.bold}
                                    </b>
                                  )}{" "}
                                  <span className="wrap-break-word">
                                    {boxLang?.suffix || box?.suffix}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* layout 3: media-layout */}
                  {step?.type === "media-layout" && (
                    <div className="grid items-start lg:items-center gap-6 lg:grid-cols-12 w-full min-w-0">
                      <div className="lg:col-span-7 w-full min-w-0">
                        <h3
                          className={`mt-4 text-xl font-bold text-[#042451] sm:text-2xl wrap-break-word whitespace-pre-line ${
                            lang === "th" ? "looped-text" : ""
                          }`}
                        >
                          {stepTitle || stepLang?.mediaTitle1}
                        </h3>

                        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#183153] wrap-break-word whitespace-pre-line">
                          {stepLang?.text2}
                        </p>
                      </div>

                      <div className="lg:col-span-5 flex flex-col items-center justify-center gap-4 rounded-2xl bg-white p-4 shadow-sm w-full min-w-0">
                        {stepLang?.mediaTitle2 && (
                          <p
                            className={`text-xl font-bold text-center text-[#042451] wrap-break-word whitespace-pre-line ${
                              lang === "th" ? "looped-text" : ""
                            }`}
                          >
                            {stepLang.mediaTitle2}
                          </p>
                        )}

                        {renderMediaContent(step)}
                      </div>
                    </div>
                  )}

                  {/* layout 4: columns-3 */}
                  {step?.type === "columns-3" && (
                    <div className="w-full min-w-0">
                      <h3
                        className={`mt-4 text-lg sm:text-xl font-bold text-[#042451] wrap-break-word whitespace-pre-line ${
                          lang === "th" ? "looped-text" : ""
                        }`}
                      >
                        {stepTitle}
                      </h3>
                      <p className="mt-2 text-sm text-gray-500 wrap-break-word whitespace-pre-line">
                        {stepDesc}
                      </p>

                      {Array.isArray(step?.columns) && (
                        <div className="grid gap-4 mt-5 grid-cols-1 sm:grid-cols-3 w-full">
                          {step.columns.map((col, cIdx) => {
                            const colLang =
                              col?.[currentLang] || col?.["th"] || col;
                            return (
                              <div
                                key={cIdx}
                                className={`p-4 sm:p-5 rounded-2xl border transition-all wrap-break-word ${
                                  col?.bgClass ||
                                  "bg-gray-50/50 border-gray-100"
                                }`}
                              >
                                <p className="font-bold text-center text-sm sm:text-base mb-2 wrap-break-word whitespace-pre-line">
                                  {colLang?.title || col?.title}
                                </p>
                                <p className="text-center text-xs sm:text-sm opacity-90 leading-relaxed wrap-break-word whitespace-pre-line">
                                  {colLang?.desc || col?.desc}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* FAQ */}
          {Array.isArray(blogData?.faqs) &&
            blogData.faqs.filter((item) => {
              const faqData = item?.[lang] || item?.th;
              return faqData?.q && faqData.q.trim() !== "";
            }).length > 0 && (
              <div className="rounded-3xl bg-white p-5 shadow-[0_10px_40px_rgba(0,0,0,0.04)] sm:p-8 md:p-10 overflow-hidden">
                <h3
                  className={`text-xl font-bold text-[#042451] sm:text-2xl wrap-break-word ${
                    lang === "th" ? "looped-text" : ""
                  }`}
                >
                  {blogData?.faqSectionTitle ||
                    (lang === "th" ? "คำถามที่พบบ่อย" : "FAQs")}
                </h3>
                <div className="mt-6 space-y-4">
                  {blogData.faqs
                    .map((item) => item?.[lang] || item?.th) // ดึงข้อมูลตามภาษา (หรือ fallback ใช้ th)
                    .filter((faq) => faq?.q && faq.q.trim() !== "") // แสดงเฉพาะที่มีคำถาม
                    .map((faq, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-gray-100 bg-[#fafcff] p-4 sm:p-5 wrap-break-word"
                      >
                        <p className="text-sm sm:text-base font-bold text-[#042451] wrap-break-word whitespace-pre-line">
                          {faq?.q}
                        </p>
                        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-gray-600 wrap-break-word whitespace-pre-line">
                          {faq?.a}
                        </p>
                      </div>
                    ))}
                </div>
              </div>
            )}

          {/* CTA */}
          <div
            className={`rounded-3xl bg-linear-to-b ${currentTheme.ctaBg} p-5 text-center text-white sm:p-10 lg:p-14 shadow-xl overflow-hidden`}
          >
            <h2
              className={`text-xl font-bold sm:text-3xl lg:text-4xl wrap-break-word ${
                lang === "th" ? "looped-text" : ""
              }`}
            >
              {localizedContent?.ctaTitle}
            </h2>
            <div className="mx-auto mt-4 max-w-3xl space-y-3 text-xs sm:text-base text-gray-100 leading-relaxed wrap-break-word whitespace-pre-line">
              <p>{localizedContent?.ctaText3}</p>
            </div>
            <div className="mt-8 flex justify-center px-2">
              <Link
                href={langPath(blogData?.ctaLink || "/contactUs")}
                className="w-full max-w-md rounded-full bg-[#F7C94B] px-6 py-3.5 text-center text-sm sm:text-lg font-bold text-[#042451] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ffd86f] wrap-break-word"
              >
                {localizedContent?.ctaButtonText || "ติดต่อเรา"}
              </Link>
            </div>
            {localizedContent?.ctaFooterText && (
              <p
                className={`mt-6 text-sm sm:text-lg font-semibold text-[#042451] wrap-break-word whitespace-pre-line ${
                  lang === "th" ? "looped-text" : ""
                }`}
              >
                {localizedContent?.ctaFooterText}
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default DynamicBlogContent;
