const steps = [
  {
    number: "1",
    title: "Tìm xe",
    desc: "Chọn xe phù hợp với lịch trình tại Vũng Tàu.",
  },
  {
    number: "2",
    title: "Gửi yêu cầu",
    desc: "Điền thông tin thuê xe, không cần tạo tài khoản dài dòng.",
  },
  {
    number: "3",
    title: "Chủ xe xác nhận",
    desc: "Chủ xe phản hồi và thống nhất thời gian nhận xe.",
  },
  {
    number: "4",
    title: "Nhận xe",
    desc: "Kiểm tra xe, giấy tờ và bắt đầu hành trình.",
  },
];

export default function RentalSteps() {
  return (
    <section className="mx-auto max-w-[1440px] px-8 py-20">
      <div className="mb-12 text-center">
        <h2 className="text-5xl font-extrabold tracking-tight text-slate-900">
          Quy trình thuê xe đơn giản
        </h2>

        <p className="mt-4 text-lg text-slate-500">
          Chỉ vài bước để có xe phù hợp cho hành trình của bạn.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        {steps.map((step) => (
          <div key={step.number} className="rounded-[30px] bg-white p-8 shadow-lg">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-extrabold text-white">
              {step.number}
            </div>

            <h3 className="mt-6 text-2xl font-extrabold text-slate-900">
              {step.title}
            </h3>

            <p className="mt-4 leading-7 text-slate-500">
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}