import Header from "../../components/Header";

export default function OwnerChatPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-[#F6F8FB] px-8 py-10">
        <section className="mx-auto max-w-[1400px]">
          <h1 className="text-5xl font-black text-slate-900">
            Tin nhắn
          </h1>

          <p className="mt-3 text-slate-500">
            Trao đổi với khách thuê và lưu lại toàn bộ thông tin liên quan đến booking.
          </p>

          <div className="mt-10 grid overflow-hidden rounded-[32px] bg-white shadow-xl lg:grid-cols-[360px_1fr_320px]">

            <aside className="border-r border-slate-100">
              <div className="border-b border-slate-100 p-5">
                <input
                  className="w-full rounded-2xl bg-slate-50 px-5 py-4 outline-none"
                  placeholder="Tìm khách hoặc mã booking..."
                />
              </div>

              {[
                ["Nguyễn Văn A", "Honda Vision 2023", "Đang chờ xác nhận"],
                ["Trần Minh", "Toyota Vios", "Đã xác nhận"],
                ["Thu Trang", "SH Mode", "Sắp nhận xe"],
              ].map(([name, car, status]) => (
                <div key={name} className="cursor-pointer border-b border-slate-100 p-5 hover:bg-blue-50">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 font-black text-white">
                      {name.charAt(0)}
                    </div>

                    <div>
                      <p className="font-black">{name}</p>
                      <p className="text-sm text-slate-500">{car}</p>
                      <p className="mt-1 text-xs font-bold text-blue-600">
                        {status}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </aside>

            <section className="flex min-h-[620px] flex-col">
              <div className="border-b border-slate-100 p-6">
                <h2 className="text-2xl font-black">Nguyễn Văn A</h2>
                <p className="text-sm text-slate-500">
                  Booking VTGO-2407-001 · Honda Vision 2023
                </p>
              </div>

              <div className="flex-1 space-y-5 overflow-y-auto p-6">
                <div className="max-w-[70%] rounded-3xl bg-slate-100 p-5">
                  <p>
                    Chào anh, em muốn nhận xe tại Bãi Sau lúc 9h sáng được không ạ?
                  </p>
                  <p className="mt-2 text-xs text-slate-400">09:15</p>
                </div>

                <div className="ml-auto max-w-[70%] rounded-3xl bg-blue-600 p-5 text-white">
                  <p>
                    Được em nhé. Anh sẽ giao xe đúng 9h tại Bãi Sau.
                  </p>
                  <p className="mt-2 text-xs text-blue-100">09:17</p>
                </div>

                <div className="max-w-[70%] rounded-3xl bg-slate-100 p-5">
                  <p>
                    Em gửi thêm vị trí chính xác giúp anh nhé.
                  </p>
                  <p className="mt-2 text-xs text-slate-400">09:18</p>
                </div>

                <div className="max-w-[70%] rounded-3xl border border-blue-100 bg-blue-50 p-5">
                  <p className="font-bold text-blue-700">📍 Vị trí nhận xe</p>
                  <p className="mt-1 text-slate-600">
                    Bãi Sau, gần quảng trường Cột Cờ
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-100 p-5">
                <div className="flex gap-3">
                  <button className="rounded-2xl border px-4 font-bold">
                    📎
                  </button>

                  <input
                    className="flex-1 rounded-2xl bg-slate-50 px-5 py-4 outline-none"
                    placeholder="Nhập tin nhắn..."
                  />

                  <button className="rounded-2xl bg-blue-600 px-6 font-bold text-white">
                    Gửi
                  </button>
                </div>
              </div>
            </section>

            <aside className="border-l border-slate-100 p-6">
              <h2 className="text-2xl font-black">Thông tin nhanh</h2>

              <div className="mt-6 space-y-4">
                <div className="rounded-2xl bg-blue-50 p-5">
                  <p className="text-sm text-slate-500">Trạng thái</p>
                  <p className="mt-1 font-black text-blue-600">
                    Chờ xác nhận
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">Xe</p>
                  <p className="mt-1 font-black">Honda Vision 2023</p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">Thời gian</p>
                  <p className="mt-1 font-black">12/07 · 09:00</p>
                  <p className="text-sm text-slate-500">đến 14/07 · 18:00</p>
                </div>

                <div className="rounded-2xl bg-green-50 p-5">
                  <p className="text-sm text-slate-500">Tổng dự kiến</p>
                  <p className="mt-1 text-2xl font-black text-green-700">
                    360.000đ
                  </p>
                </div>
              </div>

              <div className="mt-8 space-y-3">
                <button className="w-full rounded-2xl bg-blue-600 py-4 font-bold text-white">
                  Xem booking
                </button>

                <button className="w-full rounded-2xl border py-4 font-bold">
                  Gọi khách
                </button>

                <button className="w-full rounded-2xl border py-4 font-bold">
                  Gửi vị trí
                </button>
              </div>
            </aside>

          </div>
        </section>
      </main>
    </>
  );
}