import type { RootState } from '../store/store'
import {useSelector} from 'react-redux'
const Executing = () => {
    const { isRunning } = useSelector((state: RootState) => state.run)
  return (
    <div>
      {/* //executing message */}
      {
        isRunning && (
          <div className="fixed left-1/2 top-16 z-[60] flex -translate-x-1/2 items-center gap-x-2 whitespace-nowrap text-white pointer-events-none">
            <p>Executing</p>
            <span className="ml-1 inline-block h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-slate-300/30 border-t-violet-400"></span>
          </div>
        )
      }
    </div>
  )
}

export default Executing
