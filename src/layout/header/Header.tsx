import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useDisclosure } from "@/hooks/useDisclosure";
import { Image } from "@/components/image";
import { ChevronDown, Menu, MessageCircleMore, Phone, X } from "@/icons";
import { HEADER_ITEMS } from "@/constants/navigation";
import { homePageBanners } from "@/constants/homePageBanners";
import { inertProps } from "@/utils/inertProps";
import { PackagesMegaMenu, PackagesMobileLinks } from "./PackagesMegaMenu";
import {
  PropertiesMegaMenu,
  PropertiesMobileLinks,
} from "./PropertiesMegaMenu";
import { ServicesMegaMenu, ServicesMobileLinks } from "./ServicesMegaMenu";
import { SERVICE_PAGES } from "@/constants/services";
import {
  CONTACT_PHONE,
  CONTACT_PHONE_LABEL,
} from "@/pages/public/services/contact";

const WHATSAPP_URL = "https://wa.me/355696900916";
const MEGA_MENU_CLOSE_DELAY = 150;

type HeaderItem = (typeof HEADER_ITEMS)[number];
type MegaMenuKey = NonNullable<HeaderItem["megaMenu"]>;

const MEGA_MENU_IDS: Record<MegaMenuKey, string> = {
  packages: "packages-mega-menu",
  properties: "properties-mega-menu",
  services: "services-mega-menu",
};

export const Header = () => {
  const { pathname, search } = useLocation();
  const { ref: wrapperRef, isOpen, toggle, close } = useDisclosure();
  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<MegaMenuKey | null>(null);
  // The services list is long, so on mobile it starts collapsed every time
  // the menu is opened
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Opening one menu replaces the other straight away
  const openMega = useCallback((key: MegaMenuKey) => {
    clearTimeout(closeTimer.current);
    setOpenMenu(key);
  }, []);

  // Small delay so the menu survives the gap between the trigger and panel
  const scheduleCloseMega = useCallback(() => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(
      () => setOpenMenu(null),
      MEGA_MENU_CLOSE_DELAY,
    );
  }, []);

  const closeMega = useCallback(() => {
    clearTimeout(closeTimer.current);
    setOpenMenu(null);
  }, []);

  const openPackages = useCallback(() => openMega("packages"), [openMega]);
  const openProperties = useCallback(() => openMega("properties"), [openMega]);
  const openServices = useCallback(() => openMega("services"), [openMega]);

  const megaMenuOpeners: Record<MegaMenuKey, () => void> = {
    packages: openPackages,
    properties: openProperties,
    services: openServices,
  };

  useEffect(() => {
    if (!openMenu) return;
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && closeMega();
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openMenu, closeMega]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The mobile menu covers the page, so the page behind it must not scroll
  useEffect(() => {
    if (!isOpen) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [isOpen]);

  // Close the mobile menu after navigating (also between /pronat filters,
  // which only change the query string)
  useEffect(() => {
    close();
  }, [pathname, search, close]);

  // Also marks the section as active on its detail pages (e.g. /pronat/:slug)
  const isActive = (path: string) =>
    pathname === path || (path !== "/" && pathname.startsWith(`${path}/`));

  // The packages item is also active on the seasonal package pages, and the
  // services item on every service page
  const isItemActive = (item: HeaderItem) =>
    isActive(item.path) ||
    (item.megaMenu === "packages" &&
      homePageBanners.some((banner) => pathname === banner.buttonUrl)) ||
    (item.megaMenu === "services" &&
      SERVICE_PAGES.some((service) => pathname === service.path));

  return (
    <header
      ref={wrapperRef}
      className={`sticky top-0 z-[9999] w-full transition-[background-color,box-shadow,border-color] duration-300 ${
        isScrolled || isOpen || openMenu
          ? "border-b border-ink/[0.07] bg-ivory/90 shadow-[0_10px_30px_-18px_rgba(23,19,15,0.35)] backdrop-blur-xl"
          : "border-b border-transparent bg-ivory"
      }`}
    >
      <div className="container flex h-[68px] items-center justify-between gap-6 md:h-[76px]">
        <Link
          to="/"
          aria-label="Trio Travel homepage"
          className="shrink-0 transition-opacity duration-200 hover:opacity-80"
        >
          <Image
            img="/images/TrioTravel.webp"
            alt="Trio Travel Agency Logo"
            loading="eager"
            className="h-[22px] w-[110px] min-w-[110px] object-cover md:h-[24px] md:w-[120px] md:min-w-[120px]"
          />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Navigimi kryesor"
          className="hidden md:flex items-center gap-0.5 lg:gap-1"
        >
          {HEADER_ITEMS.map((item) => {
            const active = isItemActive(item);
            const isMenuOpen = !!item.megaMenu && openMenu === item.megaMenu;
            const highlighted = active || isMenuOpen;
            const openThisMenu = item.megaMenu
              ? megaMenuOpeners[item.megaMenu]
              : undefined;
            return (
              <Link
                key={item.id}
                to={item.path}
                aria-current={active ? "page" : undefined}
                {...(item.megaMenu && {
                  "aria-haspopup": true,
                  "aria-expanded": isMenuOpen,
                  "aria-controls": MEGA_MENU_IDS[item.megaMenu],
                  onMouseEnter: openThisMenu,
                  onMouseLeave: scheduleCloseMega,
                  onFocus: openThisMenu,
                  onBlur: scheduleCloseMega,
                  onClick: closeMega,
                })}
                className={`group relative flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-[13.5px] font-semibold first-letter:uppercase select-none transition-colors duration-200 lg:px-3 ${
                  highlighted ? "text-ink" : "text-ink-600 hover:text-ink"
                }`}
              >
                <span className="first-letter:uppercase">{item.name}</span>
                {item.megaMenu && (
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-300 ${
                      isMenuOpen ? "rotate-180 text-brand" : "text-ink-400"
                    }`}
                  />
                )}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3 -bottom-0.5 h-[2px] origin-left rounded-full bg-brand transition-transform duration-300 ease-out ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${CONTACT_PHONE}`}
            className="hidden xxl:inline-flex items-center gap-2 px-2 text-sm font-semibold text-ink-700 transition-colors hover:text-brand"
          >
            <Phone size={15} className="text-brand" />
            {CONTACT_PHONE_LABEL}
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm hidden xl:inline-flex"
          >
            <MessageCircleMore size={16} />
            Na Kontaktoni
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => {
              if (!isOpen) setMobileServicesOpen(false);
              toggle();
            }}
            aria-label={isOpen ? "Mbyll menunë" : "Hap menunë"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className={`md:hidden flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-200 ${
              isOpen
                ? "bg-ink text-white"
                : "bg-white text-ink ring-1 ring-ink/10 hover:bg-sand"
            }`}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <PropertiesMegaMenu
        isOpen={openMenu === "properties"}
        whatsappUrl={WHATSAPP_URL}
        onMouseEnter={openProperties}
        onMouseLeave={scheduleCloseMega}
        onNavigate={closeMega}
      />

      <PackagesMegaMenu
        isOpen={openMenu === "packages"}
        whatsappUrl={WHATSAPP_URL}
        onMouseEnter={openPackages}
        onMouseLeave={scheduleCloseMega}
        onNavigate={closeMega}
      />

      <ServicesMegaMenu
        isOpen={openMenu === "services"}
        whatsappUrl={WHATSAPP_URL}
        onMouseEnter={openServices}
        onMouseLeave={scheduleCloseMega}
        onNavigate={closeMega}
      />

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`md:hidden absolute inset-x-0 top-full h-[calc(100dvh-68px)] overflow-y-auto overscroll-contain bg-ivory transition-[opacity,transform] duration-300 ease-out ${
          isOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
        {...inertProps(!isOpen)}
      >
        <nav
          aria-label="Navigimi kryesor"
          className="container flex min-h-full flex-col gap-1 pb-8 pt-3"
        >
          {HEADER_ITEMS.map((item) => {
            const active = isItemActive(item);
            return (
              <div
                key={item.id}
                className="flex flex-col gap-1 border-b border-ink/[0.07] py-1"
              >
                <div className="flex items-center gap-1">
                  <Link
                    to={item.path}
                    aria-current={active ? "page" : undefined}
                    className={`flex flex-1 items-center justify-between py-3 font-display text-[1.6rem] leading-tight transition-colors duration-200 ${
                      active ? "text-brand" : "text-ink hover:text-brand"
                    }`}
                  >
                    <span className="first-letter:uppercase">{item.name}</span>
                    {active && (
                      <span className="h-2 w-2 rounded-full bg-brand" />
                    )}
                  </Link>
                  {item.megaMenu === "services" && (
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((open) => !open)}
                      aria-label={
                        mobileServicesOpen
                          ? "Mbyll listën e shërbimeve"
                          : "Hap listën e shërbimeve"
                      }
                      aria-expanded={mobileServicesOpen}
                      aria-controls="mobile-services-links"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-ink ring-1 ring-ink/10 transition-colors duration-200 hover:bg-sand"
                    >
                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-300 ${
                          mobileServicesOpen ? "rotate-180 text-brand" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>
                {item.megaMenu === "properties" && <PropertiesMobileLinks />}
                {item.megaMenu === "packages" && <PackagesMobileLinks />}
                {item.megaMenu === "services" && (
                  <div
                    id="mobile-services-links"
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      mobileServicesOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                    {...inertProps(!mobileServicesOpen)}
                  >
                    <div className="overflow-hidden">
                      <ServicesMobileLinks />
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <MessageCircleMore size={18} />
              Na Kontaktoni në WhatsApp
            </a>
            <a href={`tel:${CONTACT_PHONE}`} className="btn btn-outline">
              <Phone size={17} />
              {CONTACT_PHONE_LABEL}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};
