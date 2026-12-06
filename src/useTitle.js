import { useEffect } from 'react'

export default function useTitle(t) {
  useEffect(() => { document.title = t ? `${t} | AVR Technologies` : 'AVR Technologies — Where Vision Creates the Future' }, [t])
}
