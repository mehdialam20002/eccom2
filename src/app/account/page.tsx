import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Account");

const orders = [
  { id: "ATC-20481", date: "March 8, 2026", status: "In Transit", total: "$491" },
  { id: "ATC-20370", date: "February 24, 2026", status: "Delivered", total: "$229" },
];

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
      <div className="mb-10">
        <p className="text-xs uppercase tracking-[0.35em] text-black/45">Account</p>
        <h1 className="mt-4 font-serif text-6xl leading-none">Orders, saved pieces, and profile.</h1>
      </div>
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-[2.3rem] bg-[#201a16] p-8 text-white">
          <p className="text-xs uppercase tracking-[0.3em] text-white/45">Member</p>
          <h2 className="mt-5 font-serif text-4xl">Mehdi Khan</h2>
          <p className="mt-3 text-sm text-white/70">mehdi@example.com</p>
          <div className="mt-10 space-y-3 text-sm text-white/75">
            <p>Default size: M</p>
            <p>Preferred palette: neutrals</p>
            <p>Stored address: Mumbai</p>
          </div>
        </div>
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="rounded-[2rem] border border-black/8 bg-white/85 p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-black/45">Order</p>
                  <h2 className="mt-2 font-serif text-3xl">{order.id}</h2>
                </div>
                <span className="rounded-full bg-black px-4 py-2 text-xs uppercase tracking-[0.24em] text-white">
                  {order.status}
                </span>
              </div>
              <div className="mt-5 grid gap-3 text-sm text-black/65 sm:grid-cols-3">
                <p>{order.date}</p>
                <p>Total {order.total}</p>
                <p>2 items</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
