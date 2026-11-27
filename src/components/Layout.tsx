import { useEffect, useState } from "react";
import { Outlet } from "react-router";
import Navigation from "./Navigation";

export default function Layout() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div
        className={`absolute top-0 right-0 block h-30 w-30 max-md:hidden ${
          scrolled ? "spiderHidden" : ""
        }`}
      >
        <img
          src="/spiderweb.svg"
          alt=""
          width={120}
          height={120}
          className="spiderWeb fixed rotate-[1.2deg] select-none"
          draggable={false}
        />
        <div className="spiderPivot">
          <div className="spiderLine select-none"></div>
          <img
            src="/spider.svg"
            alt=""
            width={32}
            height={32}
            className="spider select-none"
            draggable={false}
          />
        </div>
      </div>

      <header className="bg-primary sticky top-0 z-20 mx-auto w-full max-w-4xl space-y-8 px-16 pt-16 pb-6 max-md:px-8 max-md:pt-8 max-md:space-y-6 max-md:pb-5 max-sm:space-y-4 max-sm:px-4 max-sm:pt-5 max-sm:pb-3">
        <h1 className="text-center text-4xl font-bold tracking-tighter max-sm:text-2xl">
          Youssef Ahrour
        </h1>
        <Navigation />
      </header>

      <main className="mx-auto flex h-fit w-full max-w-4xl flex-col items-center gap-16 p-16 max-md:p-10 max-sm:p-6">
        <Outlet />
      </main>
    </>
  );
}
