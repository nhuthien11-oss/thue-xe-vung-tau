import Header from "../../components/Header";
import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import Card from "../../components/ui/Card";
import PageHeader from "../../components/ui/PageHeader";
import { cars } from "../../data/cars";

function formatPrice(price: number) {
  return price.toLocaleString("vi-VN") + "đ/ngày";
}

export default function OwnerVehiclesPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-[#F6F8FB] px-8 py-10">
        <section className="mx-auto max-w-[1400px]">
          <PageHeader
            title="Xe của tôi"
            subtitle="Quản lý toàn bộ xe đang đăng trên VTGO."
            action={
              <Button href="/owner/vehicles/new">
                + Đăng xe mới
              </Button>
            }
          />

          <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {cars.slice(0, 3).map((car) => (
              <Card key={car.id} className="overflow-hidden p-0">
                <img
                  src={car.image}
                  className="h-56 w-full object-cover"
                  alt={car.name}
                />

                <div className="p-6">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="text-2xl font-black">
                      {car.name}
                    </h2>

                    <Badge>
                      {car.status}
                    </Badge>
                  </div>

                  <p className="mt-4 text-3xl font-black text-blue-600">
                    {formatPrice(car.price)}
                  </p>

                  <div className="mt-4 text-sm text-slate-500">
                    📍 {car.location} · ⭐ {car.rating} · {car.reviews} đánh giá
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <Button variant="secondary">
                      Chỉnh sửa
                    </Button>

                    <Button>
                      Chi tiết
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}