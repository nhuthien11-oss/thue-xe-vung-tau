import Header from "../components/Header";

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
            <div className="rounded-[30px] bg-white p-8 shadow-lg">
              <h2 className="text-2xl font-black">Thông tin nhận xe</h2>

              <div className="mt-6 grid gap-5 md:grid-cols-2">
                <input className="rounded-2xl border border-slate-200 px-5 py-4 outline-none" placeholder="Họ và tên" />
                <input className="rounded-2xl border border-slate-200 px-5 py-4 outline-none" placeholder="Số điện thoại" />
                <input className="rounded-2xl border border-slate-200 px-5 py-4 outline-none" placeholder="Ngày nhận xe" />
                <input className="rounded-2xl border border-slate-200 px-5 py-4 outline-none" placeholder="Giờ nhận xe" />
                <input className="rounded-2xl border border-slate-200 px-5 py-4 outline-none" placeholder="Ngày trả xe" />
                <input className="rounded-2xl border border-slate-200 px-5 py-4 outline-none" placeholder="Giờ trả xe" />
                <input className="rounded-2xl border border-slate-200 px-5 py-4 outline-none md:col-span-2" placeholder="Địa điểm nhận xe" />
                <textarea className="rounded-2xl border border-slate-200 px-5 py-4 outline-none md:col-span-2" rows={5} placeholder="Ghi chú cho chủ xe..." />
              </div>
            </div>

            <aside className="rounded-[30px] bg-white p-8 shadow-lg">
              <h2 className="text-2xl font-black">Tóm tắt đơn thuê</h2>

              <div className="mt-6 overflow-hidden rounded-2xl border border-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1200"
                  alt="Honda Vision 2023"
                  className="h-44 w-full object-cover"
                />

                <div className="p-5">
                  <h3 className="text-xl font-black">Honda Vision 2023</h3>
                  <p className="mt-1 text-sm text-slate-500">Xe tay ga · Bãi Sau</p>
                </div>
              </div>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Giá thuê</span>
                  <span className="font-bold">180.000đ / ngày</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Số ngày</span>
                  <span className="font-bold">2 ngày</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Phí giao xe</span>
                  <span className="font-bold">Miễn phí</span>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <div className="flex justify-between text-lg">
                    <span className="font-black">Tổng dự kiến</span>
                    <span className="font-black text-blue-600">360.000đ</span>
                  </div>
                </div>
              </div>

              <button className="mt-8 w-full rounded-2xl bg-blue-600 py-5 text-lg font-bold text-white">
                Gửi yêu cầu thuê xe
              </button>

              <p className="mt-4 text-center text-xs leading-5 text-slate-500">
                Chủ xe sẽ xác nhận yêu cầu trước khi đơn thuê được hoàn tất.
              </p>
            </aside>
          </div>
        </section>
      </main>
    </>
  );
}