import { SignalFieldHero } from "@/components/signal-field/SignalFieldHero";

export default function App() {
  return (
    <div className="min-h-screen">
      <div className="fixed inset-x-0 top-0 z-50 bg-[#050505]/92 px-4 py-2 text-center text-xs text-white/40 backdrop-blur-sm">
        Signal Field · <strong className="text-white/70">http://127.0.0.1:3002</strong>
        · 实验场 · 未接入主站
      </div>
      <div className="pt-8">
        <SignalFieldHero />
      </div>
    </div>
  );
}
