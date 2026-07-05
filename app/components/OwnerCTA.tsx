export default function OwnerCTA() {
  return (
    <section className="mx-auto max-w-[1440px] px-8 py-24">
      <div className="rounded-[36px] bg-blue-600 p-16 text-white shadow-2xl">

        <div className="grid items-center gap-10 md:grid-cols-2">

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-100">
              DÀNH CHO CHỦ XE
            </p>

            <h2 className="mt-4 text-5xl font-extrabold leading-tight">
              Xe đang để không?
              <br />
              Hãy để VTGO giúp bạn kiếm thêm thu nhập.
            </h2>

            <p className="mt-6 text-lg leading-8 text-blue-100">
              Đăng xe miễn phí.
              Chủ động giá thuê.
              Chủ động lịch.
              VTGO chỉ kết nối khách với chủ xe địa phương.
            </p>

            <button className="mt-10 rounded-2xl bg-white px-8 py-4 text-lg font-bold text-blue-600 transition hover:scale-105">
              Đăng xe miễn phí →
            </button>
          </div>

          <div className="rounded-[30px] bg-blue-500/40 p-10">

            <div className="space-y-5 text-lg">

              <div>✅ Không mất phí đăng xe</div>

              <div>✅ Chủ động giá thuê</div>

              <div>✅ Chủ động thời gian</div>

              <div>✅ Nhận booking trực tiếp</div>

              <div>✅ Hỗ trợ khi có tranh chấp</div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}