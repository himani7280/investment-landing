"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { investmentContent, anchorHref, sectionIds, toAnchor } from "@/data/investmentContent";

const Navbar = () => {
  const [activeId, setActiveId] = useState<string>("home");
  const content = investmentContent.siteChrome;
  const navigation = content.header.navigation;
  const homeItem = navigation.items[0];

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => toAnchor(path) === `#${activeId}`;

  const isParentActive = (paths: string[]) => paths.some(isActive);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-[37px] z-50 transition-[top] duration-300 [html[data-topbar=hidden]_&]:top-0 w-full max-w-full overflow-x-clip border-t border-[#2d6fc4] bg-white shadow-sm">
      <nav className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 xl:px-10">

        <div className="hidden h-[80px] w-full items-center justify-between lg:flex">
          {/* LOGO */}
          <Link href={anchorHref(homeItem.href)} className="shrink-0">
            <Image
              src={content.logo}
              alt={content.brandName}
              width={285}
              height={55}
              className="h-auto w-[160px] lg:w-[200px] xl:w-[260px]"
              priority
            />
          </Link>

          {/* LEFT DIVIDER */}
          <div className="mx-2 h-[36px] w-px shrink-0 bg-[#e5e7eb] xl:mx-4" />

          {/* NAV LINKS */}
          <div className="flex h-full min-w-0 flex-1 items-center justify-center gap-4 xl:gap-5">

            {navigation.items.map((item) => {
              const active = isParentActive(item.activePaths);
              return (
                <Link
                  key={item.key}
                  href={anchorHref(item.href)}
                  className={`relative flex h-full items-center whitespace-nowrap text-[13px] xl:text-[14px] ${
                    active
                      ? "font-semibold text-[#1763b5]"
                      : "font-medium text-[#111827] hover:text-[#1763b5]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute bottom-[13px] left-0 h-[3px] w-full rounded-full bg-[#1763b5]" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* RIGHT DIVIDER */}
          <div className="mx-2 h-[36px] w-px shrink-0 bg-[#e5e7eb] xl:mx-4" />

          {/* CTA BUTTON */}
          <Link
            href={anchorHref(navigation.consultationButton.href)}
            className="flex h-[42px] shrink-0 items-center justify-center gap-2 rounded-[6px] bg-[#2d6fc4] px-3.5 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#245fa9] lg:px-3 xl:h-[46px] xl:px-4 xl:text-[14px]"
          >
            <span className="whitespace-nowrap">{navigation.consultationButton.label}</span>
            <ArrowRight size={16} strokeWidth={1.8} className="shrink-0" />
          </Link>
        </div>

        <div className="flex h-[66px] w-full items-center justify-between lg:hidden">
          <Link href={anchorHref(homeItem.href)} onClick={closeMobileMenu} className="shrink-0">
            <Image
              src={content.logo}
              alt={content.brandName}
              width={285}
              height={55}
              className="h-auto w-[160px] sm:w-[190px]"
              priority
            />
          </Link>

          <button
            type="button"
            aria-label={mobileMenuOpen ? navigation.closeMenuLabel : navigation.openMenuLabel}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#e5e7eb] text-[#111827]"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <>
            <button
              type="button"
              aria-label={navigation.closeMenuLabel}
              onClick={closeMobileMenu}
              className="fixed inset-x-0 bottom-0 top-[103px] [html[data-topbar=hidden]_&]:top-[67px] z-40 bg-black/40 lg:hidden"
            />
            <div className="fixed bottom-0 left-0 top-[103px] [html[data-topbar=hidden]_&]:top-[67px] z-50 w-[280px] max-w-[80vw] overflow-y-auto border-r border-[#e5e7eb] bg-white px-5 pb-6 pt-2 shadow-xl lg:hidden">

            {navigation.items.map((item) => (
              <Link
                key={item.key}
                href={anchorHref(item.href)}
                onClick={closeMobileMenu}
                className={`block border-b border-[#f0f0f0] py-3 text-[15px] ${
                  isParentActive(item.activePaths)
                    ? "font-semibold text-[#1763b5]"
                    : "font-medium text-[#111827]"
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* CONSULTATION BUTTON */}
            <Link
              href={anchorHref(navigation.consultationButton.href)}
              onClick={closeMobileMenu}
              className="mt-4 flex h-[46px] w-full items-center justify-center gap-2 rounded-[6px] bg-[#2d6fc4] text-[14px] font-semibold text-white"
            >
              {navigation.consultationButton.label}
              <ArrowRight size={18} strokeWidth={1.8} />
            </Link>
            </div>
          </>
        )}
      </nav>
    </header>
  );
};

export default Navbar;