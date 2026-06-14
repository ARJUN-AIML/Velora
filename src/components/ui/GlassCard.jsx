export default function GlassCard({ children, className = '', bright = false, ...props }) {
  return (
    <div
      className={`${bright ? 'glass-card-bright' : 'glass-card'} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
