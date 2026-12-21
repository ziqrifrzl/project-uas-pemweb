export type WasteEstimate = {
  dailyKg: number;
  weeklyKg: number;
  monthlyKg: number;
  yearlyKg: number;
};

export type CalculatorValidation =
  | { ok: true; householdSize: number; kgPerPersonPerDay: number }
  | { ok: false; error: string };

export function validateCalculatorInput(
  rawHouseholdSize: string,
  rawKgPerPerson: string
): CalculatorValidation {
  const householdText = rawHouseholdSize.trim();
  const kgText = rawKgPerPerson.trim();

  if (!householdText && !kgText) {
    return {
      ok: false,
      error: "Isi jumlah anggota rumah tangga dan estimasi sampah per orang.",
    };
  }

  if (!householdText) {
    return { ok: false, error: "Jumlah anggota rumah tangga wajib diisi." };
  }

  if (!kgText) {
    return {
      ok: false,
      error: "Estimasi sampah per orang per hari wajib diisi.",
    };
  }

  const householdSize = Number(householdText);
  const kgPerPersonPerDay = Number(kgText.replace(",", "."));

  if (!Number.isFinite(householdSize)) {
    return { ok: false, error: "Jumlah anggota rumah tangga harus berupa angka." };
  }

  if (householdSize < 0) {
    return { ok: false, error: "Jumlah anggota rumah tangga tidak boleh negatif." };
  }

  if (householdSize === 0 || !Number.isInteger(householdSize)) {
    return {
      ok: false,
      error: "Jumlah anggota rumah tangga harus bilangan bulat lebih dari 0.",
    };
  }

  if (!Number.isFinite(kgPerPersonPerDay)) {
    return { ok: false, error: "Estimasi sampah harus berupa angka." };
  }

  if (kgPerPersonPerDay < 0) {
    return { ok: false, error: "Estimasi sampah tidak boleh negatif." };
  }

  if (kgPerPersonPerDay === 0) {
    return {
      ok: false,
      error: "Estimasi sampah per orang per hari harus lebih dari 0.",
    };
  }

  return { ok: true, householdSize, kgPerPersonPerDay };
}

export function calculateWaste(
  householdSize: number,
  kgPerPersonPerDay: number
): WasteEstimate {
  const dailyKg = householdSize * kgPerPersonPerDay;

  return {
    dailyKg,
    weeklyKg: dailyKg * 7,
    monthlyKg: dailyKg * 30,
    yearlyKg: dailyKg * 365,
  };
}

export function formatKg(value: number): string {
  return `${new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 1,
  }).format(value)} kg`;
}
