export default function CarDetailPage() {
  return (
    <main className="min-h-screen bg-[#F6F8FB]">
      <section className="mx-auto max-w-[1440px] px-8 py-10">

        <div className="grid gap-10 lg:grid-cols-2">

          {/* Ảnh xe */}
          <div>
            <div className="overflow-hidden rounded-[32px] bg-white shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1558981806-ec527fa84c39"
                alt=""
                className="h-[500px] w-full object-cover"
              />
            </div>

            <div className="mt-5 grid grid-cols-4 gap-4">
              <img
                src="https://images.unsplash.com/photo-1558981806-ec527fa84c39"
                className="h-24 w-full rounded-xl object-cover"
              />

              <img
                src="https://images.unsplash.com/photo-1525609004556-c46c7d6cf023"
                className="h-24 w-full rounded-xl object-cover"
              />

              <img
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70"
                className="h-24 w-full rounded-xl object-cover"
              />

              <img
                src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7"
                className="h-24 w-full rounded-xl object-cover"
              />
            </div>
          </div>

          {/* Thông tin */}
          <div>

            <span className="rounded-full bg-blue-100 px-4 py-2 text-blue-600">
              Xe tay ga
            </span>

            <h1 className="mt-5 text-5xl font-black">
              Honda Vision 2023
            </h1>

            <div className="mt-5 text-2xl font-bold text-blue-600">
              180.000đ / ngày
            </div>

            <div className="mt-8 space-y-4">

              <div className="rounded-2xl bg-white p-5 shadow">
                📍 Giao xe: Bãi Sau
              </div>

              <div className="rounded-2xl bg-white p-5 shadow">
                ⭐ Chủ xe xác thực
              </div>

              <div className="rounded-2xl bg-white p-5 shadow">
                🛵 Giao tận nơi
              </div>

              <div className="rounded-2xl bg-white p-5 shadow">
                ⛽ Xe mới, bảo dưỡng định kỳ
              </div>

            </div>

            <a
  href="/booking"
  className="mt-10 block w-full rounded-2xl bg-blue-600 py-5 text-center text-xl font-bold text-white"
>
  Đặt thuê ngay
</a>

          </div>

        </div>

      </section>
    </main>
  );
}