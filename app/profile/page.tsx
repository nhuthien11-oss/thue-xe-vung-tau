import Header from "../components/Header";

export default function ProfilePage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-[#F6F8FB] px-8 py-12">
        <section className="mx-auto max-w-[1100px]">
          <h1 className="text-5xl font-black text-slate-900">
            Tài khoản của tôi
          </h1>

          <p className="mt-3 text-slate-500">
            Quản lý thông tin cá nhân, lịch thuê xe và các yêu cầu đang xử lý.
          </p>

          <div className="mt-10 grid gap-8 md:grid-cols-[320px_1fr]">
            <aside className="rounded-[30px] bg-white p-8 shadow-lg">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-600 text-3xl font-black text-white">
                N
              </div>

              <h2 className="mt-5 text-2xl font-black">Nguyễn Minh</h2>
              <p className="mt-1 text-slate-500">0901234567</p>

              <div className="mt-6 rounded-2xl bg-green-50 p-4 text-sm font-bold text-green-700">
                ✅ Tài khoản đã xác thực số điện thoại
              </div>
            </aside>

            <section className="space-y-6">
              <div className="rounded-[30px] bg-white p-8 shadow-lg">
                <h2 className="text-2xl font-black">Lịch thuê gần đây</h2>

                <div className="mt-6 rounded-2xl border border-slate-100 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-black">Honda Vision 2023</h3>
                      <p className="mt-1 text-sm text-slate-500">
                        12/07/2026 - 14/07/2026 · Bãi Sau
                      </p>
                    </div>

                    <span className="rounded-full bg-yellow-50 px-4 py-2 text-sm font-bold text-yellow-700">
                      Chờ xác nhận
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-[30px] bg-white p-8 shadow-lg">
                <h2 className="text-2xl font-black">Thông tin cá nhân</h2>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <input
                    className="rounded-2xl border border-slate-200 px-5 py-4 outline-none"
                    placeholder="Họ và tên"
                  />

                  <input
                    className="rounded-2xl border border-slate-200 px-5 py-4 outline-none"
                    placeholder="Số điện thoại"
                  />

                  <input
                    className="rounded-2xl border border-slate-200 px-5 py-4 outline-none md:col-span-2"
                    placeholder="Email"
                  />
                </div>

                <button className="mt-6 rounded-2xl bg-blue-600 px-8 py-4 font-bold text-white">
                  Lưu thay đổi
                </button>
              </div>
            </section>
          </div>
        </section>
      </main>
    </>
  );
}