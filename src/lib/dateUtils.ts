import { format, getYear, getMonth, getDay, differenceInDays, startOfYear, endOfYear } from 'date-fns';

const CHINESE_NUMBERS = ['〇', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
const CHINESE_MONTHS = ['', '一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];

export function toChineseYear(year: number): string {
  return year.toString().split('').map(d => CHINESE_NUMBERS[parseInt(d)]).join('');
}

export function toChineseMonth(month: number): string {
  return CHINESE_MONTHS[month + 1];
}

export function toChineseDay(day: number): string {
  if (day <= 10) return CHINESE_NUMBERS[day];
  if (day < 20) return `十${day === 10 ? '' : CHINESE_NUMBERS[day % 10]}`;
  if (day % 10 === 0) return `${CHINESE_NUMBERS[Math.floor(day / 10)]}十`;
  return `${CHINESE_NUMBERS[Math.floor(day / 10)]}十${CHINESE_NUMBERS[day % 10]}`;
}

export function getZenDate(date: Date) {
  const month = getMonth(date);
  const day = date.getDate();
  return `${toChineseMonth(month)}${toChineseDay(day)}日`;
}

export function getYearProgress(date: Date): number {
  const start = startOfYear(date);
  const end = endOfYear(date);
  const total = differenceInDays(end, start) + 1;
  const current = differenceInDays(date, start) + 1;
  return Math.round((current / total) * 100);
}

const MONTH_ALIASES = [
  '端月', '杏月', '桃月', '槐月', '榴月', '荷月',
  '巧月', '桂月', '菊月', '良月', '葭月', '腊月'
];

export function getSolarTerm(date: Date): string {
  const month = getMonth(date);
  return MONTH_ALIASES[month];
}
