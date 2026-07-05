const faqs = [
  ["Thuê xe có cần đăng ký tài khoản không?", "Không cần tạo tài khoản dài dòng. Khi gửi yêu cầu thuê xe, bạn chỉ cần nhập số điện thoại để xác nhận."],
  ["Giá hiển thị đã phải là giá cuối chưa?", "VTGO ưu tiên hiển thị giá rõ ràng. Các khoản phát sinh như giao xe, cọc hoặc phụ phí sẽ được thông báo trước."],
  ["Chủ xe có được xác thực không?", "Có. VTGO định hướng xác thực thông tin chủ xe để tăng sự an tâm cho khách thuê."],
  ["Nếu có sự cố thì ai hỗ trợ?", "VTGO sẽ hỗ trợ kết nối hai bên và ghi nhận thông tin để xử lý theo quy trình minh bạch."],
];

export default function FAQ() {
  return (
    <section className="mx-auto max-w-[1200px] px-8 py-20">
      <div className="mb-10 text-center">
        <h2 className="text-5xl font-extrabold tracking-tight text-slate-900">
          Câu hỏi thường gặp
        </h2>
        <p className="mt-4 text-lg text-slate-500">
          Một vài điều khách thuê và chủ xe thường quan tâm.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {faqs.map(([question, answer]) => (
          <div key={question} className="rounded-[28px] bg-white p-7 shadow-lg">
            <h3 className="text-xl font-extrabold text-slate-900">
              {question}
            </h3>
            <p className="mt-3 leading-7 text-slate-500">
              {answer}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}