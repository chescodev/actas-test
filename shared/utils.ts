export const formatCurrency = (value: number | string) =>
  new Intl.NumberFormat("es-PE", {
    style: "currency",
    currency: "PEN",
    minimumFractionDigits: 2
  }).format(Number(value));

export const toInputDate = (date: string | Date) => new Date(date).toISOString().split("T")[0];
