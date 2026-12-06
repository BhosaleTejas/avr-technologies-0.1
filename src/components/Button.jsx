import { Link } from 'react-router-dom'

const styles = {
  primary: 'bg-gradient-to-r from-brand to-[#1747A8] text-white shadow-lg shadow-brand/25 hover:brightness-110',
  light: 'bg-white text-ink hover:bg-sky/20',
  outline: 'border border-ink/25 text-ink hover:border-brand hover:bg-white',
}

export default function Button({ to, variant = 'primary', children, className = '', ...rest }) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors ${styles[variant]} ${className}`
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>
  return <button className={cls} {...rest}>{children}</button>
}
