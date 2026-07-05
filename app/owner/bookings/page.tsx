import Header from "../../components/Header";

export default function OwnerBookingsPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-[#F6F8FB] px-8 py-10">

        <section className="mx-auto max-w-[1400px]">

          <div className="flex items-center justify-between">

            <div>
              <h1 className="text-5xl font-black">
                Quản lý Booking
              </h1>

              <p className="mt-3 text-slate-500">
                Xử lý yêu cầu thuê xe của khách.
              </p>
            </div>

            <button className="rounded-2xl bg-blue-600 px-6 py-4 font-bold text-white">
              Xuất Excel
            </button>

          </div>

          <div className="mt-10 overflow-hidden rounded-[30px] bg-white shadow-lg">

            <table className="w-full">

              <thead className="bg-slate-100">

                <tr>

                  <th className="p-5 text-left">Khách</th>

                  <th className="text-left">
                    Xe
                  </th>

                  <th className="text-left">
                    Thời gian
                  </th>

                  <th className="text-left">
                    Tổng tiền
                  </th>

                  <th className="text-left">
                    Trạng thái
                  </th>

                  <th></th>

                </tr>

              </thead>

              <tbody>

                <tr className="border-t">

                  <td className="p-5">

                    <p className="font-black">
                      Nguyễn Văn A
                    </p>

                    <p className="text-sm text-slate-500">
                      0901234567
                    </p>

                  </td>

                  <td>
                    Honda Vision
                  </td>

                  <td>
                    12/07 - 14/07
                  </td>

                  <td className="font-bold">
                    360.000đ
                  </td>

                  <td>

                    <span className="rounded-full bg-yellow-100 px-4 py-2 text-sm font-bold text-yellow-700">
                      Chờ xác nhận
                    </span>

                  </td>

                  <td>

                    <div className="flex gap-3">

                      <button className="rounded-xl bg-green-600 px-4 py-2 text-white">
                        Duyệt
                      </button>

                      <button className="rounded-xl bg-red-600 px-4 py-2 text-white">
                        Từ chối
                      </button>

                    </div>

                  </td>

                </tr>

                <tr className="border-t">

                  <td className="p-5">

                    <p className="font-black">
                      Trần Minh
                    </p>

                    <p className="text-sm text-slate-500">
                      0912345678
                    </p>

                  </td>

                  <td>
                    Toyota Vios
                  </td>

                  <td>
                    15/07 - 18/07
                  </td>

                  <td className="font-bold">
                    1.800.000đ
                  </td>

                  <td>

                    <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                      Đã xác nhận
                    </span>

                  </td>

                  <td>

                    <button className="rounded-xl border px-4 py-2">
                      Chi tiết
                    </button>

                  </td>

                </tr>

              </tbody>

            </table>

          </div>

        </section>

      </main>

    </>
  );
}