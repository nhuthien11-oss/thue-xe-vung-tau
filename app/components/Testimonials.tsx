const reviews = [
  {
    name: "Minh Anh",
    vehicle: "Honda Vision 2023",
    text: "Đặt xe nhanh, chủ xe phản hồi rõ ràng. Nhận xe đúng giờ tại homestay.",
  },
  {
    name: "Hoàng Nam",
    vehicle: "SH Mode 2022",
    text: "Giá hiển thị rõ, không phát sinh thêm. Rất phù hợp khi đi Vũng Tàu cuối tuần.",
  },
  {
    name: "Thu Trang",
    vehicle: "Toyota Vios",
    text: "Xe sạch, giao tận nơi, quy trình dễ hiểu. Mình thấy yên tâm hơn so với thuê qua inbox.",
  },
];

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-[1440px] px-8 py-20">
      <div className="mb-12 text-center">
        <h2 className="text-5xl font-extrabold tracking-tight text-slate-900">
          Khách hàng nói gì về VTGO?
        </h2>

        <p className="mt-4 text-lg text-slate-500">
          Những trải nghiệm đầu tiên từ khách thuê xe tại Vũng Tàu.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {reviews.map((review) => (
          <div key={review.name} className="rounded-[30px] bg-white p-8 shadow-lg">
            <div className="text-xl text-yellow-400">★★★★★</div>

            <p className="mt-5 leading-7 text-slate-600">
              “{review.text}”
            </p>

            <div className="mt-6">
              <div className="font-extrabold text-slate-900">
                {review.name}
              </div>

              <div className="text-sm text-slate-500">
                Đã thuê {review.vehicle}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}