const items = [
  {
    icon: "🛡️",
    title: "Chủ xe xác thực",
    desc: "Tất cả chủ xe đều được xác minh CCCD và số điện thoại.",
  },
  {
    icon: "💰",
    title: "Giá minh bạch",
    desc: "Hiển thị đúng giá thuê, không phụ phí bất ngờ.",
  },
  {
    icon: "🚚",
    title: "Giao xe tận nơi",
    desc: "Nhận xe tại khách sạn, homestay hoặc địa điểm yêu cầu.",
  },
  {
    icon: "📞",
    title: "Hỗ trợ 24/7",
    desc: "Đội ngũ VTGO luôn đồng hành trong suốt chuyến đi.",
  },
];

export default function Benefits() {
  return (
    <section className="mx-auto max-w-[1440px] px-8 py-20">

      <div className="mb-12 text-center">

        <h2 className="text-5xl font-extrabold tracking-tight text-slate-900">
          Vì sao chọn VTGO?
        </h2>

        <p className="mt-4 text-lg text-slate-500">
          Một nền tảng thuê xe được xây dựng dành riêng cho Vũng Tàu.
        </p>

      </div>

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

        {items.map((item) => (

          <div
            key={item.title}
            className="rounded-[30px] bg-white p-8 shadow-lg transition hover:-translate-y-2 hover:shadow-2xl"
          >

            <div className="text-5xl">
              {item.icon}
            </div>

            <h3 className="mt-6 text-2xl font-bold">
              {item.title}
            </h3>

            <p className="mt-4 leading-7 text-slate-500">
              {item.desc}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}