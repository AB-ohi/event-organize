import Navbar from "@/component/shared/navbar/navbar";

export default function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <footer className="border-t border-[#eee5df] bg-[#fbf8f5] px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p className="font-serif text-xl font-semibold text-[#342725]">wish<span className="text-[#bd7779]">.</span></p>
          <p className="text-xs text-[#8a7d77]">A little help for your forever kind of day.</p>
          <p className="text-xs text-[#a0928c]">© {new Date().getFullYear()} Wish Wedding Planner</p>
        </div>
      </footer>
    </>
  );
}
