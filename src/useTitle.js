import { useEffect } from 'react'

export default function useTitle(t) {
  useEffect(() => { document.title = t ? `${t} | AV Research Tech` : 'AV Research Tech — Where Vision Creates the Future' }, [t])
}
