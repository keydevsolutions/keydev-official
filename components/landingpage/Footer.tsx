export default function Footer() {
  return (
    <footer className="border-t border-zinc-200/60 bg-white py-8 sm:py-10 text-sm text-zinc-600 dark:border-zinc-800/60 dark:bg-black dark:text-zinc-400">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:gap-4 px-4 sm:px-6 sm:flex-row">
        <div className="font-medium text-black dark:text-white text-center sm:text-left">KeyDev Solutions</div>
        <div className="text-center sm:text-right text-xs sm:text-sm">© {new Date().getFullYear()} • Empowering businesses through digital innovation.</div>
      </div>
    </footer>
  );
}


