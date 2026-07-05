type VehicleCardProps = {
  image: string;
  name: string;
  type: string;
  location: string;
  price: string;
};

export default function VehicleCard({
  image,
  name,
  type,
  location,
  price,
}: VehicleCardProps) {
  return (
    <div className="overflow-hidden rounded-[28px] bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">

      <div className="relative">

        <img
          src={image}
          alt={name}
          className="h-64 w-full object-cover"
        />

        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-green-600 shadow">
          ✅ Chủ xe xác thực
        </span>

        <button className="absolute right-4 top-4 h-9 w-9 rounded-full bg-white shadow">
          ♡
        </button>

      </div>

      <div className="p-6">

        <p className="text-sm font-semibold text-blue-600">
          {type}
        </p>

        <h3 className="mt-2 text-2xl font-extrabold text-slate-900">
          {name}
        </h3>

        <p className="mt-2 text-slate-500">
          📍 {location}
        </p>

        <div className="mt-5 flex items-center justify-between">

          <div>
            <p className="text-3xl font-extrabold text-slate-900">
              {price}
            </p>

            <p className="text-sm text-slate-500">
              / ngày
            </p>
          </div>

          <button className="rounded-xl bg-blue-600 px-5 py-3 font-bold text-white hover:bg-blue-700">
            Xem
          </button>

        </div>

      </div>

    </div>
  );
}