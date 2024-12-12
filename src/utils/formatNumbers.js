const formatNumbers = (locale, value, style = 'currency') => {
  if (style === 'int') {
    return new Intl.NumberFormat(`${locale}-SA`, {
      useGrouping: false, // Disable thousands separator
      minimumFractionDigits: 0 // No decimals
    }).format(value)
  }

  const formattedNumber = new Intl.NumberFormat(locale + '-SA', {
    style: style,
    currency: 'SAR',
    minimumFractionDigits: 0 // No decimals
  }).format(value)

  return formattedNumber
}

export default formatNumbers
