export default function Hero() {
  return (
    <section className="mx-auto max-w-[1440px] px-8 py-10">

      <div className="overflow-hidden rounded-[40px] bg-white shadow-2xl shadow-slate-200">

        <div className="grid md:grid-cols-2">

          {/* LEFT */}

          <div className="flex flex-col justify-center p-14">

            <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-blue-600">
              VTGO · THUÊ XE TẠI VŨNG TÀU
            </p>

            <h1 className="mt-6 text-6xl font-extrabold leading-tight tracking-tight text-slate-900">
              Giá rõ ràng.
              <br />
              <span className="text-blue-600">
                An tâm mọi hành trình.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Thuê xe máy, ô tô tại Vũng Tàu với quy trình minh bạch,
              chủ xe xác thực, không phí ẩn và hỗ trợ trong suốt hành trình.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              <span className="rounded-full bg-green-50 px-4 py-2 text-sm font-bold text-green-700">
                ✅ Giá đúng như hiển thị
              </span>

              <span className="rounded-full bg-green-50 px-4 py-2 text-sm font-bold text-green-700">
                ✅ Chủ xe xác thực
              </span>

              <span className="rounded-full bg-green-50 px-4 py-2 text-sm font-bold text-green-700">
                ✅ Không phí ẩn
              </span>

              <span className="rounded-full bg-green-50 px-4 py-2 text-sm font-bold text-green-700">
                ✅ Hỗ trợ 24/7
              </span>

            </div>

          </div>

          {/* RIGHT */}

          <div className="bg-blue-50 p-8">

            <img
              src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1400"
              alt="Motorbike"
              className="h-full w-full rounded-[32px] object-cover shadow-xl"
            />

          </div>

        </div>

      </div>

    </section>
  );
}