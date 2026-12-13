export const formatNgn = (n: number) => new Intl.NumberFormat('en-NG', { style:'currency', currency:'NGN', maximumFractionDigits:0 }).format(n)
export const formatKm = (n: number) => `${new Intl.NumberFormat('en-NG').format(n)} km`
