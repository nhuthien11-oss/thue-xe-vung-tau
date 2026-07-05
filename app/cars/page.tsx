const cars = [
  {
    name: "Honda Vision 2023",
    type: "Xe tay ga",
    price: "180.000đ/ngày",
    location: "Bãi Sau",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?q=80&w=1200",
  },
  {
    name: "SH Mode 2022",
    type: "Xe tay ga",
    price: "280.000đ/ngày",
    location: "Long Cung",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1558981359-219d6364c9c8?q=80&w=1200",
  },
  {
    name: "Toyota Vios 2022",
    type: "Ô tô 5 chỗ",
    price: "850.000đ/ngày",
    location: "Bãi Trước",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1200",
  },
  {
    name: "Mitsubishi Xpander",
    type: "Ô tô 7 chỗ",
    price: "1.200.000đ/ngày",
    location: "Long Hải",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1549924231-f129b911e442?q=80&w=1200",
  },
];

export default function CarsPage() {
  return (
    <main className="min-h-screen bg-[#F6F8FB] px-8 py-10">
      <section className="mx-auto max-w-[1440px]">
        <div className="rounded-[36px] bg-white p-8 shadow-lg">
          <h1 className="text-5xl font-extrabold text-slate-900">
            Tìm xe tại Vũng Tàu
          </h1>

          <p className="mt-3 text-lg text-slate-500">
            Chọn xe phù hợp với lịch trình của bạn.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-5">
            <input
              className="rounded-2xl bg-slate-50 px-5 py-4 outline-none"
              placeholder="📍 Địa điểm"
            />

            <input
              className="rounded-2xl bg-slate-50 px-5 py-4 outline-none"
              placeholder="📅 Ngày nhận"
            />

            <input
              className="rounded-2xl bg-slate-50 px-5 py-4 outline-none"
              placeholder="📅 Ngày trả"
            />

            <select className="rounded-2xl bg-slate-50 px-5 py-4 outline-none">
              <option>Tất cả xe</option>
              <option>Xe máy</option>
              <option>Ô tô</option>
            </select>

            <button className="rounded-2xl bg-blue-600 px-5 py-4 font-extrabold text-white">
              Tìm xe
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-[280px_1fr]">
          <aside className="rounded-[30px] bg-white p-6 shadow-lg">
            <h2 className="text-xl font-extrabold">Bộ lọc</h2>

            <div className="mt-6 space-y-5">
              <div>
                <label className="font-bold">Loại xe</label>
                <div className="mt-3 space-y-2 text-slate-600">
                  <div>☑ Xe máy</div>
                  <div>☑ Ô tô</div>
                  <div>☐ Xe 7 chỗ</div>
                </div>
              </div>

              <div>
                <label className="font-bold">Khoảng giá</label>
                <div className="mt-3 space-y-2 text-slate-600">
                  <div>☑ Dưới 200.000đ</div>
                  <div>☐ 200.000đ - 500.000đ</div>
                  <div>☐ Trên 500.000đ</div>
                </div>
              </div>

              <div>
                <label className="font-bold">Tiện ích</label>
                <div className="mt-3 space-y-2 text-slate-600">
                  <div>☑ Giao tận nơi</div>
                  <div>☑ Chủ xe xác thực</div>
                  <div>☐ Không cần cọc</div>
                </div>
              </div>
            </div>
          </aside>

          <section>
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-extrabold">
                  Xe phù hợp với bạn
                </h2>
                <p className="mt-1 text-slate-500">
                  Tìm thấy {cars.length} xe đang sẵn sàng cho thuê.
                </p>
              </div>

              <select className="rounded-2xl bg-white px-5 py-3 font-bold shadow">
                <option>Sắp xếp phù hợp</option>
                <option>Giá thấp đến cao</option>
                <option>Đánh giá cao</option>
              </select>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {cars.map((car) => (
                <div
                  key={car.name}
                  className="overflow-hidden rounded-[30px] bg-white shadow-lg"
                >
                  <img
                    src={car.image}
                    alt={car.name}
                    className="h-56 w-full object-cover"
                  />

                  <div className="p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-bold text-blue-600">
                          {car.type}
                        </p>
                        <h3 className="mt-1 text-2xl font-extrabold">
                          {car.name}
                        </h3>
                      </div>

                      <button className="rounded-full bg-slate-50 px-3 py-2">
                        ♡
                      </button>
                    </div>

                    <p className="mt-3 text-slate-500">📍 {car.location}</p>

                    <div className="mt-4 flex items-center justify-between">
                      <div>
                        <p className="text-2xl font-extrabold">{car.price}</p>
                        <p className="text-sm text-slate-500">
                          ⭐ {car.rating} · Chủ xe xác thực
                        </p>
                      </div>

                    <a
  href="/booking"
  className="mt-10 block w-full rounded-2xl bg-blue-600 py-5 text-center text-xl font-bold text-white"
>
  Đặt thuê ngay
</a>
                    </div>

                    <div className="mt-4 flex gap-2 text-xs font-bold text-green-700">
                      <span className="rounded-full bg-green-50 px-3 py-1">
                        Giao tận nơi
                      </span>
                      <span className="rounded-full bg-green-50 px-3 py-1">
                        Không phí ẩn
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}