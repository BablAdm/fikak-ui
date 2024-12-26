const currencyNames = {
  SAR: {
    en: 'Saudi Riyal',
    ar: 'ريال سعودي',
    fr: 'Riyal saoudien'
  },
  USD: {
    en: 'US Dollar',
    ar: 'دولار أمريكي',
    fr: 'Dollar américain'
  }

  // Add more currencies if needed
}

const formatNumbers = (locale, value, style = 'currency') => {
  // Handle integer format
  if (style === 'int') {
    return new Intl.NumberFormat(`${locale}-SA`, {
      useGrouping: false,
      minimumFractionDigits: 0
    }).format(value)
  }
  if (style == 'currency') {
    // Format currency number
    const formattedNumber = new Intl.NumberFormat(locale + '-SA', {
      style: 'decimal',
      minimumFractionDigits: 0
    }).format(value)

     // Append full currency name if available
  const currencyName = currencyNames['SAR']?.[locale] || 'SAR'

  return `${formattedNumber} ${currencyName}`
  }

  const formattedNumber = new Intl.NumberFormat(locale + '-SA', {
    style: style,
    minimumFractionDigits: 0
  }).format(value)

  return formattedNumber


}

export default formatNumbers
