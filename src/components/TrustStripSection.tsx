import { Truck, Ruler, RotateCcw, ShieldCheck } from "lucide-react";
import { Container } from "./Container";

const TRUST_ITEMS = [
  {
    icon: Truck,
    iconColor: "text-[#E61938]",
    title: "Upfront Delivery Dates",
    subtitle: "No post-checkout surprises",
  },
  {
    icon: Ruler,
    iconColor: "text-[#0F766E]",
    title: "Smart Fit & Custom Sizing",
    subtitle: "Built-in size recommendation",
  },
  {
    icon: RotateCcw,
    iconColor: "text-[#141416]",
    title: "30-Day Easy Returns",
    subtitle: "Simple self-service exchanges",
  },
  {
    icon: ShieldCheck,
    iconColor: "text-[#0F766E]",
    title: "Direct Factory Pricing",
    subtitle: "All-inclusive tax & duties view",
  },
];

export function TrustStripSection() {
  return (
    <section
      aria-label="Store Guarantees"
      className="py-4"
    >
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 rounded-2xl border border-[#E8E8EC] bg-[#FAFAFC] p-4 sm:px-6">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-center gap-3">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white shadow-xs ${item.iconColor}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#141416]">{item.title}</p>
                  <p className="text-[11px] text-[#63636B]">{item.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
