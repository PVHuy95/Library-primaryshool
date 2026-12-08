const THOUSANDS_SEPARATOR = '\u00A0';

/**
 * Định dạng số theo cách viết trong SGK Việt Nam:
 * dấu phẩy thập phân, tách lớp nghìn bằng khoảng trắng với số có từ 5 chữ số.
 *
 * @param value Giá trị cần định dạng.
 * @param fractionDigits Số chữ số thập phân tối đa.
 * @param trimZeros Bỏ các số 0 thừa ở phần thập phân.
 */
export function formatNumber(value: number, fractionDigits = 0, trimZeros = true): string {
  const sign = value < 0 ? '-' : '';
  const [intPart, rawFraction = ''] = Math.abs(value).toFixed(fractionDigits).split('.');
  const fraction = trimZeros ? rawFraction.replace(/0+$/, '') : rawFraction;
  const grouped =
    intPart.length > 4 ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, THOUSANDS_SEPARATOR) : intPart;
  return sign + grouped + (fraction ? `,${fraction}` : '');
}
