import Header from "../components/Header";

export default function OTPPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-[#F6F8FB] px-8 py-16">
        <section className="mx-auto mt-10 max-w-[520px]">
          <div className="rounded-[28px] bg-white p-10 shadow-xl">

            <div className="text-center">
              <h1 className="text-4xl font-black text-slate-900">
                Xác thực OTP
              </h1>

              <p className="mt-3 text-slate-500">
                Chúng tôi đã gửi mã gồm 6 số đến số điện thoại của bạn.
              </p>
            </div>

            <div className="mt-10 flex justify-center gap-3">

              <input className="h-16 w-14 rounded-2xl border text-center text-2xl font-bold outline-none focus:border-blue-600" maxLength={1} />

              <input className="h-16 w-14 rounded-2xl border text-center text-2xl font-bold outline-none focus:border-blue-600" maxLength={1} />

              <input className="h-16 w-14 rounded-2xl border text-center text-2xl font-bold outline-none focus:border-blue-600" maxLength={1} />

              <input className="h-16 w-14 rounded-2xl border text-center text-2xl font-bold outline-none focus:border-blue-600" maxLength={1} />

              <input className="h-16 w-14 rounded-2xl border text-center text-2xl font-bold outline-none focus:border-blue-600" maxLength={1} />

              <input className="h-16 w-14 rounded-2xl border text-center text-2xl font-bold outline-none focus:border-blue-600" maxLength={1} />

            </div>

            <button className="mt-10 w-full rounded-2xl bg-blue-600 py-4 font-bold text-white hover:bg-blue-700 transition">
              Xác nhận
            </button>

            <div className="mt-8 text-center text-sm text-slate-500">
              Không nhận được mã?
            </div>

            <button className="mt-3 w-full rounded-2xl border py-4 font-bold text-blue-600 hover:bg-blue-50 transition">
              Gửi lại OTP
            </button>

          </div>
        </section>
      </main>
    </>
  );
}