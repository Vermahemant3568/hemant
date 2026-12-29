import { useState } from 'react'
import { ImagePlus } from 'lucide-react'

export default function StoneflowImageSlot({
  src,
  label,
  className = 'aspect-[16/9]',
  imageClassName = 'object-contain',
}) {
  const [failed, setFailed] = useState(false)

  return (
    <div className={`relative overflow-hidden rounded-2xl bg-slate-100 ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={label}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full ${imageClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={`${label} screenshot not added yet. Expected file: ${src}`}
          className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-white to-indigo-50/80 px-5 py-6 text-center"
        >
          <span
            aria-hidden="true"
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white bg-white text-indigo-600 shadow-sm"
          >
            <ImagePlus size={19} />
          </span>
          <span className="mt-3 text-xs font-semibold text-slate-700">{label}</span>
          <span className="mt-1 text-[10px] leading-4 text-slate-500">
            Screenshot slot · add your exported PNG at
          </span>
          <code className="mt-1 max-w-full break-all font-mono text-[9px] leading-4 text-indigo-700">
            {src}
          </code>
        </div>
      )}
    </div>
  )
}
