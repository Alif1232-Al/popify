'use client'

interface ProgressBarProps {
  progress: number
  className?: string
  showLabels?: boolean
  current?: string
  total?: string
}

export default function ProgressBar({ progress, className = '', showLabels = false, current, total }: ProgressBarProps) {
  return (
    <div className={`w-full ${className}`}>
      <div className="relative h-1.5 w-full bg-surface-variant rounded-full overflow-hidden">
        <div
          className="absolute top-0 left-0 h-full bg-primary rounded-full shadow-[0_0_12px_rgba(207,188,255,0.6)] transition-all duration-300"
          style={{ width: `${Math.min(progress, 100)}%` }}
        ></div>
      </div>
      {showLabels && (
        <div className="flex justify-between mt-xs">
          <span className="font-label-sm text-label-sm text-on-surface-variant/60">{current || '0:00'}</span>
          <span className="font-label-sm text-label-sm text-on-surface-variant/60">{total || '0:00'}</span>
        </div>
      )}
    </div>
  )
}
