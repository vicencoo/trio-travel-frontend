import { ChevronLeft, ChevronRight } from "@/icons";
import { Image } from "../image";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, TouchEvent } from "react";
import type { PackageImage, PropertyImage } from "@/types/types";

interface ViewImagesProps {
  images: (string | File | PropertyImage | PackageImage)[];
  initialIndex?: number;
  onImageClick?: (index: number) => void;
  title?: string;
}

export const ViewImages = ({
  images,
  initialIndex = 0,
  onImageClick,
  title,
}: ViewImagesProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(initialIndex);

  // Touch swipe state (mobile/tablet). `other` is the neighbour image shown
  // beside the current one while dragging / animating.
  const [swipe, setSwipe] = useState<{
    dx: number;
    other: number | null;
    otherOffset: number;
    animating: boolean;
  } | null>(null);
  // After a swipe, skip the fade transition so off-screen images don't animate back.
  const [instant, setInstant] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchRef = useRef<{
    x: number;
    y: number;
    t: number;
    axis: "x" | "y" | null;
  } | null>(null);
  const settleTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(settleTimer.current), []);

  // Keep the selected thumbnail visible in the horizontal strip (mobile).
  const thumbsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const strip = thumbsRef.current;
    const thumb = strip?.children[currentImageIndex] as HTMLElement | undefined;
    if (!strip || !thumb || strip.scrollWidth <= strip.clientWidth) return;
    const left =
      thumb.offsetLeft - strip.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2;
    strip.scrollTo({ left, behavior: "smooth" });
  }, [currentImageIndex]);

  const wrap = (i: number) => (i + images.length) % images.length;

  const prev = () => {
    setInstant(false);
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const next = () => {
    setInstant(false);
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const SWIPE_MS = 300;

  const onTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (images.length < 2 || e.touches.length !== 1) return;
    if (swipe?.animating) {
      clearTimeout(settleTimer.current);
      setSwipe(null);
    }
    const t = e.touches[0];
    touchRef.current = { x: t.clientX, y: t.clientY, t: Date.now(), axis: null };
  };

  const onTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    const start = touchRef.current;
    if (!start) return;
    const t = e.touches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (!start.axis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      start.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    }
    if (start.axis !== "x") return;
    setInstant(true);
    setSwipe({
      dx,
      other: wrap(currentImageIndex + (dx < 0 ? 1 : -1)),
      otherOffset: dx < 0 ? 1 : -1,
      animating: false,
    });
  };

  const onTouchEnd = () => {
    const start = touchRef.current;
    touchRef.current = null;
    if (!start || start.axis !== "x" || !swipe) return;
    const width = containerRef.current?.offsetWidth ?? window.innerWidth;
    const velocity = Math.abs(swipe.dx) / Math.max(1, Date.now() - start.t);
    const commit = Math.abs(swipe.dx) > width * 0.2 || velocity > 0.4;

    if (commit && swipe.other !== null) {
      const from = currentImageIndex;
      setCurrentImageIndex(swipe.other);
      setSwipe({ dx: 0, other: from, otherOffset: -swipe.otherOffset, animating: true });
    } else {
      setSwipe({ ...swipe, dx: 0, animating: true });
    }
    clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(() => setSwipe(null), SWIPE_MS);
  };

  const swipeStyle = (index: number): CSSProperties | undefined => {
    if (!swipe) return instant ? { transition: "none" } : undefined;
    const transition = swipe.animating
      ? `transform ${SWIPE_MS}ms ease-out`
      : "none";
    if (index === currentImageIndex)
      return { transform: `translateX(${swipe.dx}px)`, opacity: 1, transition };
    if (index === swipe.other)
      return {
        transform: `translateX(calc(${swipe.otherOffset * 100}% + ${swipe.dx}px))`,
        opacity: 1,
        transition,
      };
    return { transition: "none" };
  };

  const altFor = (index: number) =>
    title ? `${title} – foto ${index + 1}` : `Imazhi ${index + 1}`;

  const getImageSrc = (
    src: string | File | PackageImage | PropertyImage,
  ): string | File => {
    if (typeof src === "string" || src instanceof File) return src;
    if ("image" in src) return src.image;
    if ("property_image" in src) return src.property_image;
    return "";
  };

  return (
    <div className="flex flex-col w-full justify-center items-center gap-2">
      {/* Main Image */}
      <div
        ref={containerRef}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onTouchCancel={onTouchEnd}
        style={{ touchAction: "pan-y" }}
        className="relative md:w-5/6 w-full md:h-[75vh] h-[55vh] bg-slate-900 overflow-hidden group rounded-lg border border-gray-500"
      >
        {images.map((src, index) => (
          <div
            key={index}
            style={swipeStyle(index)}
            className={`absolute inset-0 transition-all duration-1000 ${
              index === currentImageIndex
                ? "opacity-100 scale-100"
                : "opacity-0 scale-110"
            }`}
          >
            <Image
              src={getImageSrc(src)}
              alt={altFor(index)}
              loading={index === 0 ? "eager" : "lazy"}
              priority={index === 0 ? "high" : "auto"}
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        ))}

        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/10" />

        {/* Navigation Buttons */}
        <button
          className="bg-white rounded-full absolute left-2 top-1/2 -translate-y-1/2 p-1 hover:scale-110 transition-all duration-300 will-change-transform"
          aria-label="Imazhi i mëparshëm"
          onClick={prev}
        >
          <ChevronLeft fontSize="large" />
        </button>
        <button
          className="bg-white rounded-full absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:scale-110 transition-all duration-300 will-change-transform"
          aria-label="Imazhi tjetër"
          onClick={next}
        >
          <ChevronRight fontSize="large" />
        </button>

        {/* Image Counter */}
        <span className="absolute right-2 top-2 bg-black/40 backdrop-blur-sm border border-white/20 px-3 py-1.5 rounded-full flex items-center justify-center text-white text-sm font-semibold shadow-md">
          {currentImageIndex + 1} / {images.length}
        </span>
      </div>

      {/* Thumbnails */}
      <div
        ref={thumbsRef}
        className="flex w-full md:grid md:grid-cols-7 xl:grid-cols-9 gap-3 overflow-x-auto md:overflow-visible hide-scrollbar snap-x snap-mandatory"
      >
        {images.map((src, index) => (
          <Image
            key={index}
            alt={altFor(index)}
            src={getImageSrc(src)}
            loading="lazy"
            priority="auto"
            className={`object-cover w-32 h-20 flex-shrink-0 transition-all duration-500 will-change-transform rounded-xl cursor-pointer
              ${index === currentImageIndex ? "border-2 border-blue-500" : "border-2 border-gray-500"}
              hover:border-blue-300`}
            onClick={() => {
              setInstant(false);
              setCurrentImageIndex(index);
              onImageClick?.(index);
            }}
          />
        ))}
      </div>
    </div>
  );
};
