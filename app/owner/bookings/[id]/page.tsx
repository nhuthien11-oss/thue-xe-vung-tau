import Header from "../../../components/Header";
import Link from "next/link";

export default function OwnerBookingDetailPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-[#F6F8FB] px-8 py-10">
        <section className="mx-auto max-w-[1400px]">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <Link
                href="/owner/bookings"
                className="text-sm font-bold text-blue-600"
              >
                ← Quay lại danh sách booking
              </Link>

              <h1 className="mt-4 text-5xl font-black text-slate-900">
                Chi tiết booking
              </h1>

              <p className="mt-3 text-slate-500">
                Mã đơn: VTGO-2407-001 · Chờ chủ xe xác nhận
              </p>
            </div>

            <div className="flex gap-3">
              <button className="rounded-2xl border border-slate-300 px-6 py-4 font-bold">
                Từ chối
              </button>

              <button className="rounded-2xl bg-blue-600 px-6 py-4 font-bold text-white">
                Xác nhận booking
              </button>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
            <section className="space-y-8">
              <div className="rounded-[30px] bg-white p-8 shadow-lg">
                <h2 className="text-3xl font-black">Thông tin chuyến thuê</h2>

                <div className="mt-6 grid gap-5 md:grid-cols-3">
                  <div className="rounded-2xl bg-slate-50 p-5">
                    <p className="text-sm text-slate-500">Nhận xe</p>
                    <p className="mt-2 text-xl font-black">12/07 · 09:00</p>
                    <p className="mt-1 text-slate-500">Bãi Sau, Vũng Tàu</p>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-5">
                    <p className="text-sm text-slate-500">Trả xe</p>
                    <p className="mt-2 text-xl font-black">14/07 · 18:00</p>
                    <p className="mt-1 text-slate-500">Bãi Sau, Vũng Tàu</p>
                  </div>

                  <div className="rounded-2xl bg-blue-50 p-5">
                    <p className="text-sm text-slate-500">Tổng dự kiến</p>
                    <p className="mt-2 text-2xl font-black text-blue-600">
                      360.000đ
                    </p>
                    <p className="mt-1 text-slate-500">2 ngày thuê</p>
                  </div>
                </div>
              </div>

              <div className="rounded-[30px] bg-white p-8 shadow-lg">
                <h2 className="text-3xl font-black">Timeline xử lý</h2>

                <div className="mt-8 space-y-6">
                  <div className="flex gap-4">
                    <div className="mt-1 h-4 w-4 rounded-full bg-blue-600" />
                    <div>
                      <p className="font-black">Khách gửi yêu cầu</p>
                      <p className="text-sm text-slate-500">
                        Hôm nay · 09:15
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="mt-1 h-4 w-4 rounded-full bg-yellow-400" />
                    <div>
                      <p className="font-black">Đang chờ chủ xe xác nhận</p>
                      <p className="text-sm text-slate-500">
                        Nên phản hồi trong 5–10 phút để giữ tỷ lệ đặt xe tốt.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 opacity-40">
                    <div className="mt-1 h-4 w-4 rounded-full bg-slate-300" />
                    <div>
                      <p className="font-black">Nhận xe</p>
                      <p className="text-sm text-slate-500">
                        12/07 · 09:00
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 opacity-40">
                    <div className="mt-1 h-4 w-4 rounded-full bg-slate-300" />
                    <div>
                      <p className="font-black">Trả xe</p>
                      <p className="text-sm text-slate-500">
                        14/07 · 18:00
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-[30px] bg-white p-8 shadow-lg">
                <h2 className="text-3xl font-black">Ghi chú nội bộ</h2>

                <textarea
                  rows={5}
                  className="mt-6 w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none"
                  placeholder="Ghi chú chỉ chủ xe và đội hỗ trợ VTGO nhìn thấy..."
                />

                <button className="mt-4 rounded-2xl bg-slate-900 px-6 py-3 font-bold text-white">
                  Lưu ghi chú
                </button>
              </div>
            </section>

            <aside className="space-y-8">
              <div className="rounded-[30px] bg-white p-8 shadow-lg">
                <h2 className="text-2xl font-black">Khách thuê</h2>

                <div className="mt-6 flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-2xl font-black text-white">
                    A
                  </div>

                  <div>
                    <p className="text-xl font-black">Nguyễn Văn A</p>
                    <p className="text-slate-500">0901234567</p>
                  </div>
                </div>

                <div className="mt-6 space-y-3 text-sm">
                  <div className="rounded-2xl bg-green-50 p-4 font-bold text-green-700">
                    ✅ Đã xác thực số điện thoại
                  </div>

                  <div className="rounded-2xl bg-blue-50 p-4 font-bold text-blue-700">
                    ⭐ 4.9 · 6 lần thuê trước
                  </div>
                </div>

                <button className="mt-6 w-full rounded-2xl border border-slate-300 py-4 font-bold">
                  Gọi khách
                </button>
              </div>

              <div className="rounded-[30px] bg-white p-8 shadow-lg">
                <h2 className="text-2xl font-black">Xe được thuê</h2>

                <img
                  src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1200"
                  alt="Honda Vision 2023"
                  className="mt-5 h-44 w-full rounded-2xl object-cover"
                />

                <h3 className="mt-5 text-xl font-black">
                  Honda Vision 2023
                </h3>

                <p className="mt-1 text-slate-500">
                  Xe tay ga · Bãi Sau
                </p>

                <div className="mt-5 rounded-2xl bg-green-50 p-4 text-sm font-bold text-green-700">
                  ✅ Xe đang sẵn sàng cho thuê
                </div>
              </div>

              <div className="rounded-[30px] bg-white p-8 shadow-lg">
                <h2 className="text-2xl font-black">Thanh toán</h2>

                <div className="mt-5 space-y-4 text-sm">
                  <div className="flex justify-between">
                    <span>Giá thuê</span>
                    <span className="font-bold">180.000đ × 2</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Giao xe</span>
                    <span className="font-bold text-green-600">Miễn phí</span>
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between text-xl font-black">
                      <span>Tổng</span>
                      <span className="text-blue-600">360.000đ</span>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>
    </>
  );
}