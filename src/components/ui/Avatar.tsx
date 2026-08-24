const PALETTE = ['#d7f24a', '#f3f1ec', '#9bb138', '#e2c4ff', '#ffc8a8', '#a8d8ff']

function hashName(name: string) {
  let h = 0
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0
  return h
}

function initials(name: string) {
  return name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export function Avatar({ name, className = '' }: { name: string; className?: string }) {
  const hash = hashName(name)
  const color = PALETTE[hash % PALETTE.length]

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full font-bold text-ink ${className}`}
      style={{ backgroundColor: color }}
    >
      {initials(name)}
    </div>
  )
}
