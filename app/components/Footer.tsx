export default function Footer() {
  return (
    <footer className="mt-24 bg-slate-900 text-white">
      <div className="mx-auto max-w-[1440px] px-8 py-16">

        <div className="grid gap-12 md:grid-cols-4">

          <div>
            <h2 className="text-3xl font-black text-blue-400">
              VTGO
            </h2>

            <p className="mt-4 leading-7 text-slate-300">
              Nền tảng kết nối thuê xe máy và ô tô
              tại Vũng Tàu.
            </p>

            <p className="mt-6 text-slate-400">
              © 2026 VTGO
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-xl font-bold">
              Dành cho khách
            </h3>

            <ul className="space-y-3 text-slate-300">
              <li>Thuê xe</li>
              <li>Xe máy</li>
              <li>Ô tô</li>
              <li>Hướng dẫn thuê xe</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-xl font-bold">
              Dành cho chủ xe
            </h3>

            <ul className="space-y-3 text-slate-300">
              <li>Đăng xe</li>
              <li>Quản lý xe</li>
              <li>Quản lý booking</li>
              <li>Điều khoản</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-xl font-bold">
              Liên hệ
            </h3>

            <ul className="space-y-3 text-slate-300">
              <li>📍 Vũng Tàu</li>
              <li>☎ 0900 000 000</li>
              <li>✉ support@vtgo.vn</li>
              <li>Hỗ trợ 24/7</li>
            </ul>
          </div>

        </div>

        <div className="mt-16 border-t border-slate-700 pt-8 text-center text-sm text-slate-400">
          VTGO • Giá rõ ràng • Chủ xe xác thực • Không phí ẩn
        </div>

      </div>
    </footer>
  );
}