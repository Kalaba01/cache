import type { ReactNode } from "react";
import { createContext, useContext, useState } from "react";

export type Currency = "BAM" | "EUR" | "USD";
export const CURRENCIES: Currency[] = ["BAM", "EUR", "USD"];

export const CURRENCY_LABELS: Record<Currency, string> = {
  BAM: "KM",
  EUR: "EUR",
  USD: "USD",
};

type Settings = {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
};

const SettingsContext = createContext<Settings | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<Currency>("BAM");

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
