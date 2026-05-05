import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatNumber(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`
  return num.toLocaleString()
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date))
}

export function getRelativeTime(date: string | Date | number): string {
  const now = new Date()
  const then = new Date(date)
  const diff = now.getTime() - then.getTime()
  const minutes = Math.floor(diff / 60000)
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}

export function getSeverityColor(severity: string): string {
  switch (severity.toLowerCase()) {
    case 'critical': return '#DC2626'
    case 'high': return '#B91C1C'
    case 'medium': return '#4B5563'
    case 'low': return '#9CA3AF'
    default: return '#6B7280'
  }
}

export function getSeverityBg(severity: string): string {
  switch (severity.toLowerCase()) {
    case 'critical': return 'bg-red-500/10 border-red-500/20'
    case 'high': return 'bg-red-900/10 border-red-900/20'
    case 'medium': return 'bg-gray-500/10 border-gray-500/20'
    case 'low': return 'bg-gray-200/50 border-gray-300'
    default: return 'bg-gray-500/10 border-gray-500/20'
  }
}

export function getDisasterIcon(type: string): string {
  switch (type.toLowerCase()) {
    case 'earthquake': return '🌍'
    case 'flood': return '🌊'
    case 'fire': return '🔥'
    case 'hurricane': return '🌀'
    case 'tornado': return '🌪️'
    case 'tsunami': return '🌊'
    case 'volcanic': return '🌋'
    default: return '⚠️'
  }
}
