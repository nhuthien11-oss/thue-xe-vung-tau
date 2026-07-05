import Header from "../../components/Header";
import Link from "next/link";

export default function BookingPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-[#F6F8FB] px-8 py-12">
        <section className="mx-auto max-w-[1100px]">
          <h1 className="text-5xl font-black text-slate-900">
            Xác nhận thuê xe
          </h1>

          <p className="mt-3 text-slate-500">
            Kiểm tra thông tin trước khi gửi yêu cầu đến chủ xe.
          </p>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_380px]">
            {/* FORM */}
            <div className="rounded-[30px] bg-white p-8 shadow-lg">
              <h2 className="text-2xl font-black">
                Thông tin nhận xe
              </h2>

              <div className="mt-6 grid gap-5 md:grid-cols-2">
                <input
                  className="rounded-2xl border border-slate-200 px-5 py-4"
                  placeholder="Họ và tên"
                />

                <input
                  className="rounded-2xl border border-slate-200 px-5 py-4"
                  placeholder="Số điện thoại"
                />

                <input
                  className="rounded-2xl border border-slate-200 px-5 py-4"
                  placeholder="Ngày nhận xe"
                />

                <input
                  className="rounded-2xl border border-slate-200 px-5 py-4"
                  placeholder="Giờ nhận xe"
                />

                <input
                  className="rounded-2xl border border-slate-200 px-5 py-4"
                  placeholder="Ngày trả xe"
                />

                <input
                  className="rounded-2xl border border-slate-200 px-5 py-4"
                  placeholder="Giờ trả xe"
                />

                <input
                  className="rounded-2xl border border-slate-200 px-5 py-4 md:col-span-2"
                  placeholder="Địa điểm nhận xe"
                />

                <textarea
                  rows={5}
                  className="rounded-2xl border border-slate-200 px-5 py-4 md:col-span-2"
                  placeholder="Ghi chú cho chủ xe..."
                />
              </div>
            </div>

            {/* SUMMARY */}
            <aside className="rounded-[30px] bg-white p-8 shadow-lg">
              <h2 className="text-2xl font-black">
                Tóm tắt đơn thuê
              </h2>

              <img
                src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1200"
                className="mt-6 h-44 w-full rounded-2xl object-cover"
              />

              <h3 className="mt-5 text-2xl font-black">
                Honda Vision 2023
              </h3>

              <p className="mt-1 text-slate-500">
                ⭐ 4.9 · Chủ xe xác thực
              </p>

              <div className="mt-6 space-y-4 border-t pt-6">

                <div className="flex justify-between">
                  <span>📅 Nhận xe</span>
                  <span>12/07 · 09:00</span>
                </div>

                <div className="flex justify-between">
                  <span>📅 Trả xe</span>
                  <span>14/07 · 18:00</span>
                </div>

                <div className="flex justify-between">
                  <span>180.000đ × 2 ngày</span>
                  <span>360.000đ</span>
                </div>

                <div className="flex justify-between">
                  <span>Giao xe</span>
                  <span className="font-bold text-green-600">
                    Miễn phí
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Bảo hiểm</span>
                  <span>Đã gồm</span>
                </div>

                <div className="border-t pt-5">
                  <div className="flex justify-between text-2xl font-black">
                    <span>Tổng</span>

                    <span className="text-blue-600">
                      360.000đ
                    </span>
                  </div>
                </div>

              </div>

              <div className="mt-8 space-y-2 rounded-2xl bg-green-50 p-5 text-sm">
                <p>✅ Chủ xe xác thực</p>
                <p>✅ Phản hồi dưới 10 phút</p>
                <p>✅ Không phí ẩn</p>
              </div>

              <Link
                href="/booking/success"
                className="mt-8 block rounded-2xl bg-blue-600 py-5 text-center text-lg font-bold text-white"
              >
                Gửi yêu cầu thuê xe
              </Link>

            </aside>

          </div>
        </section>
      </main>
    </>
  );
}