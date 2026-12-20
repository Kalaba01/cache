import type { Currency } from "@/store/settings-store";
import { CURRENCY_LABELS, useSettingsStore } from "@/store/settings-store";
import type { ReactNode } from "react";
import { createContext, useContext } from "react";

export { CURRENCIES, CURRENCY_LABELS } from "@/store/settings-store";
export type { Currency } from "@/store/settings-store";

type Settings = {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
};

const SettingsContext = createContext<Settings | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const currency = useSettingsStore((s) => s.currency);
  const setCurrency = useSettingsStore((s) => s.setCurrency);

  return (
    <SettingsContext value={{ currency, setCurrency }}>
      {children}
    </SettingsContext>
  );
}

export function useSettings(): Settings {
  const settings = useContext(SettingsContext);
  if (!settings) {
    throw new Error("useSettings must be used inside SettingsProvider");
  }
  return settings;
}

export function useFormatMoney() {
  const { currency } = useSettings();
  return (amount: number) =>
    `${amount.toFixed(2)} ${CURRENCY_LABELS[currency]}`;
}
