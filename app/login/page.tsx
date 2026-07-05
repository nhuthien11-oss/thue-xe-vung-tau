import Header from "../components/Header";

export default function LoginPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-[#F6F8FB] px-8 py-16">
        <section className="mx-auto mt-10 max-w-[520px]">
          <div className="rounded-[28px] bg-white p-10 shadow-xl">

            <div className="text-center">
              <h1 className="text-4xl font-black text-slate-900">
                Đăng nhập VTGO
              </h1>

              <p className="mt-3 text-slate-500">
                Nhập số điện thoại để tiếp tục.
                Không cần mật khẩu.
              </p>
            </div>

            <div className="mt-8">

              <label className="text-sm font-bold text-slate-700">
                Số điện thoại
              </label>

              <input
                className="mt-3 w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none focus:border-blue-600"
                placeholder="0901234567"
              />

              <button
                className="mt-6 w-full rounded-2xl bg-blue-600 py-4 font-bold text-white transition hover:bg-blue-700"
              >
                Gửi mã OTP
              </button>

            </div>

            <div className="mt-8 rounded-2xl bg-blue-50 p-5 text-sm leading-7 text-slate-600">
              VTGO sử dụng đăng nhập bằng số điện thoại để khách thuê
              và chủ xe thao tác nhanh hơn, không cần nhớ mật khẩu.
            </div>

          </div>
        </section>
      </main>
    </>
  );
}