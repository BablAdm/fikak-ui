const formatNumbers = (locale, value, style = 'currency') => {
  const formattedNumber = new Intl.NumberFormat(locale + '-SA', {
    style: style,
    currency: 'SAR',
    minimumFractionDigits: 0 // No decimals
  }).format(value)

  return formattedNumber
}

export default formatNumbers
