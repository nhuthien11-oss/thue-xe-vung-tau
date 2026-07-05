export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-8 py-5">
        <div>
          <div className="text-3xl font-extrabold tracking-tight text-blue-600">VTGO</div>
          <div className="text-xs font-medium text-slate-500">Thuê xe tại Vũng Tàu</div>
        </div>

        <nav className="hidden gap-10 text-sm font-bold text-slate-800 md:flex">
          <a href="#">Thuê xe</a>
          <a href="#">Đăng xe</a>
          <a href="#">Hướng dẫn</a>
          <a href="#">Hỗ trợ</a>
        </nav>

        <button className="rounded-2xl bg-blue-600 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-blue-200 hover:bg-blue-700">
          🚀 Đăng xe ngay
        </button>
      </div>
    </header>
  );
}
