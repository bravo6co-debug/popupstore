/**
 * 날짜 관련 유틸리티 함수들
 */

/**
 * 날짜를 'YYYY.MM.DD' 형식으로 포맷팅합니다.
 * @param date - Date 객체 또는 날짜 문자열
 * @returns 'YYYY.MM.DD' 형식의 문자열
 */
export function formatDate(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.toISOString().split('T')[0].replace(/-/g, '.');
}

/**
 * 현재 날짜를 'YYYY.MM.DD' 형식으로 반환합니다.
 * @returns 'YYYY.MM.DD' 형식의 문자열
 */
export function getCurrentDate(): string {
  return formatDate(new Date());
}
