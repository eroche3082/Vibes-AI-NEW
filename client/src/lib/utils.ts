import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string | null): string {
  if (!date) return '';
  
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  });
}

export function formatDateRange(startDate: Date | string | null, endDate: Date | string | null): string {
  if (!startDate || !endDate) return '';
  
  const start = typeof startDate === 'string' ? new Date(startDate) : startDate;
  const end = typeof endDate === 'string' ? new Date(endDate) : endDate;
  
  const startMonth = start.toLocaleDateString('en-US', { month: 'short' });
  const endMonth = end.toLocaleDateString('en-US', { month: 'short' });
  
  if (startMonth === endMonth && start.getFullYear() === end.getFullYear()) {
    return `${startMonth} ${start.getDate()}-${end.getDate()}, ${start.getFullYear()}`;
  }
  
  return `${formatDate(start)} - ${formatDate(end)}`;
}

export function truncateText(text: string, maxLength: number): string {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

export function getDaysUntil(date: Date | string | null): number {
  if (!date) return 0;
  
  const targetDate = typeof date === 'string' ? new Date(date) : date;
  const today = new Date();
  
  // Set both dates to midnight for accurate day calculation
  today.setHours(0, 0, 0, 0);
  const targetCopy = new Date(targetDate);
  targetCopy.setHours(0, 0, 0, 0);
  
  const diffTime = targetCopy.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return diffDays > 0 ? diffDays : 0;
}

export function getMonthsUntil(date: Date | string | null): number {
  if (!date) return 0;
  
  const targetDate = typeof date === 'string' ? new Date(date) : date;
  const today = new Date();
  
  const monthDiff = (targetDate.getFullYear() - today.getFullYear()) * 12 + 
                     (targetDate.getMonth() - today.getMonth());
  
  return monthDiff > 0 ? monthDiff : 0;
}

export function getTimeStatus(startDate: Date | string | null, endDate: Date | string | null): string {
  if (!startDate || !endDate) return '';
  
  const start = typeof startDate === 'string' ? new Date(startDate) : startDate;
  const end = typeof endDate === 'string' ? new Date(endDate) : endDate;
  const today = new Date();
  
  if (today < start) {
    const months = getMonthsUntil(start);
    return months > 0 ? `In ${months} Months` : `In ${getDaysUntil(start)} Days`;
  } else if (today >= start && today <= end) {
    return 'Happening Now';
  } else {
    return 'Past Event';
  }
}

export function getStatusColor(status: string): string {
  switch (status.toLowerCase()) {
    case 'happening now':
    case 'ongoing':
      return 'bg-neon-green/90';
    case 'upcoming':
      return 'bg-magenta/90';
    case 'last tickets':
      return 'bg-neon-green/90';
    case 'sold out':
      return 'bg-destructive/80';
    case 'past event':
    case 'past':
      return 'bg-violet-deep/90';
    default:
      return 'bg-app-gray/50';
  }
}
