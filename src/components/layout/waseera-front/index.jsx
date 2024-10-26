// Component Imports
import Footer from '@components/layout/waseera-front/Footer'
import Header from '@components/layout/waseera-front/Header'

// Server Action Imports
import { getServerMode } from '@core/utils/serverHelpers'

// Util Imports
import { frontLayoutClasses } from '@layouts/utils/layoutClasses'

const FrontLayout = ({ children, dictionary }) => {
  // Vars
  const mode = getServerMode()

  return (
    <div className={frontLayoutClasses.root}>
      <Header mode={mode} dictionary={dictionary} />
      {children}
      <Footer mode={mode} dictionary={dictionary} />
    </div>
  )
}

export default FrontLayout
