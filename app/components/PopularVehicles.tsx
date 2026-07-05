import VehicleCard from "./VehicleCard";

const vehicles = [
  {
    name: "Honda Vision 2023",
    type: "Xe tay ga",
    price: "180.000đ",
    location: "Bãi Sau",
    image:
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?q=80&w=1200",
  },
  {
    name: "SH Mode 2022",
    type: "Xe tay ga",
    price: "280.000đ",
    location: "Long Cung",
    image:
      "https://images.unsplash.com/photo-1558981359-219d6364c9c8?q=80&w=1200",
  },
  {
    name: "Toyota Vios 2022",
    type: "Ô tô 5 chỗ",
    price: "850.000đ",
    location: "Bãi Trước",
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1200",
  },
];

export default function PopularVehicles() {
  return (
    <section className="mx-auto max-w-[1440px] px-8 py-10">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-4xl font-extrabold tracking-tight">
            🔥 Xe được thuê nhiều
          </h2>
          <p className="mt-2 text-slate-500">
            Những lựa chọn phổ biến nhất tại Vũng Tàu.
          </p>
        </div>

        <button className="font-extrabold text-blue-600">
          Xem tất cả →
        </button>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {vehicles.map((vehicle) => (
          <VehicleCard key={vehicle.name} {...vehicle} />
        ))}
      </div>
    </section>
  );
}