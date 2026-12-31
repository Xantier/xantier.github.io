const specs = [
  ['CPU', 'Ryzen 5 3600, 6 cores / 12 threads'],
  ['Memory', '64 GB DDR4-2400, about 62 GiB usable'],
  ['GPU', 'AMD Radeon RX 9070, 16 GB VRAM'],
  ['OS', 'Debian 13, kernel 7.2.6'],
]

export function CaturraSpecs({ content }: { content?: string }) {
  return (
    <span className="group relative inline-block">
      <button
        type="button"
        aria-describedby="caturra-specs"
        className="cursor-help rounded-sm underline decoration-dotted underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
      >
        {content ?? 'my box'}
      </button>
      <span
        id="caturra-specs"
        role="tooltip"
        className="pointer-events-none invisible absolute bottom-full left-1/2 z-20 mb-2 w-64 -translate-x-1/2 rounded-lg bg-zinc-900 p-3 text-left text-xs leading-relaxed font-normal text-zinc-50 opacity-0 shadow-lg transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 dark:bg-zinc-100 dark:text-zinc-900"
      >
        <span className="mb-2 block font-semibold">Caturra specs</span>
        {specs.map(([label, value]) => (
          <span key={label} className="block">
            <span className="font-medium">{label}:</span> {value}
          </span>
        ))}
      </span>
    </span>
  )
}
