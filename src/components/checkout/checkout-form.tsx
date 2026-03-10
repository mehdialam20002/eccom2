"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";

import { useStore } from "@/components/providers/store-provider";

export function CheckoutForm() {
  const router = useRouter();
  const { cartItems, clearCart, totals } = useStore();
  const [paymentMethod, setPaymentMethod] = useState("Credit / Debit Card");
  const [form, setForm] = useState({
    email: "",
    phone: "",
    fullName: "",
    address: "",
    city: "",
    state: "",
    pinCode: "",
  });
  const [error, setError] = useState("");

  function updateField(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (cartItems.length === 0) {
      setError("Please add products to cart before checkout.");
      return;
    }

    const missingField = Object.values(form).some((value) => value.trim() === "");

    if (missingField) {
      setError("Please complete all checkout details.");
      return;
    }

    setError("");
    clearCart();
    router.push("/checkout/success");
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="space-y-6">
        <FormCard title="Contact">
          <Input label="Email Address" placeholder="you@example.com" value={form.email} onChange={(value) => updateField("email", value)} />
          <Input label="Phone Number" placeholder="+91 98765 43210" value={form.phone} onChange={(value) => updateField("phone", value)} />
        </FormCard>
        <FormCard title="Delivery">
          <Input label="Full Name" placeholder="Mehdi Khan" value={form.fullName} onChange={(value) => updateField("fullName", value)} />
          <Input label="Address" placeholder="12 Carter Road" value={form.address} onChange={(value) => updateField("address", value)} />
          <div className="grid gap-4 sm:grid-cols-3">
            <Input label="City" placeholder="Mumbai" value={form.city} onChange={(value) => updateField("city", value)} />
            <Input label="State" placeholder="Maharashtra" value={form.state} onChange={(value) => updateField("state", value)} />
            <Input label="PIN Code" placeholder="400050" value={form.pinCode} onChange={(value) => updateField("pinCode", value)} />
          </div>
        </FormCard>
        <FormCard title="Payment">
          <div className="grid gap-3">
            {["Credit / Debit Card", "UPI / Wallet", "Cash on Delivery"].map((method) => (
              <label key={method} className="rounded-[1.4rem] border border-black/12 bg-white px-4 py-4 text-sm">
                <input
                  type="radio"
                  name="payment"
                  className="mr-3"
                  checked={paymentMethod === method}
                  onChange={() => setPaymentMethod(method)}
                />
                {method}
              </label>
            ))}
          </div>
        </FormCard>
      </div>

      <aside className="rounded-[2.5rem] bg-white p-8 shadow-[0_20px_60px_rgba(24,20,16,0.08)]">
        <p className="text-xs uppercase tracking-[0.3em] text-black/45">Order Summary</p>
        <div className="mt-8 space-y-4 text-sm text-black/65">
          <SummaryRow label="Subtotal" value={`$${totals.subtotal.toFixed(2)}`} />
          <SummaryRow label="Shipping" value={totals.shipping === 0 ? "Free" : `$${totals.shipping.toFixed(2)}`} />
          <SummaryRow label="Tax" value={`$${totals.tax.toFixed(2)}`} />
          <SummaryRow label="Grand Total" value={`$${totals.total.toFixed(2)}`} strong />
          <SummaryRow label="Payment" value={paymentMethod} />
        </div>
        <div className="mt-10 rounded-[1.8rem] bg-[linear-gradient(180deg,#221814_0%,#153f38_100%)] p-6 text-white">
          <p className="text-xs uppercase tracking-[0.28em] text-white/45">Benefits</p>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            <li>Guest checkout supported</li>
            <li>COD in eligible regions</li>
            <li>7 day exchange support</li>
          </ul>
        </div>
        {error ? <p className="mt-6 text-sm text-[var(--color-rust)]">{error}</p> : null}
        <button type="submit" className="button-primary mt-8 block w-full rounded-full px-6 py-4 text-center text-sm uppercase tracking-[0.24em]">
          Place Order
        </button>
      </aside>
    </form>
  );
}

function FormCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="luxury-card rounded-[2.2rem] p-6">
      <p className="mb-5 text-xs uppercase tracking-[0.3em] text-black/45">{title}</p>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function Input({
  label,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm text-black/60">{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-[1.4rem] border border-black/12 bg-[#fcfaf7] px-4 py-4 outline-none ring-0 placeholder:text-black/28"
      />
    </label>
  );
}

function SummaryRow({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div className={`flex items-center justify-between gap-4 ${strong ? "border-t border-black/8 pt-4 text-base font-medium text-black" : ""}`}>
      <span>{label}</span>
      <span className="text-right">{value}</span>
    </div>
  );
}
