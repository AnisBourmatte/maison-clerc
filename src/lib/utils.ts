import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)) }

const eur = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
export const formatEur = (n: number) => eur.format(Math.round(Number.isFinite(n) ? n : 0))
const num = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 })
export const formatNum = (n: number) => num.format(Number.isFinite(n) ? n : 0)
