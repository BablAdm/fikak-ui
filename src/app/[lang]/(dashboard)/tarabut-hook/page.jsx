// Components Imports
import TarbutHook from '@views/tarabut-hook'
const Hook = async params => {
  /* const router = useNavigation()  */
  const { intentId } = params.searchParams // router.query // Access the route parameter `intentId`
  const { status } = params.searchParams // router.query // Access the route parameter `status`*/
  return <TarbutHook intentId={intentId} status={status}></TarbutHook>
}

export default Hook
