// Renders inline [label](/path/) links and **bold** inside content strings.
export default function Rich({ text }) {
  const out = []
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g
  let last = 0, m, k = 0
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    if (m[1]) out.push(<a key={k++} href={m[2]}>{m[1]}</a>)
    else out.push(<b key={k++}>{m[3]}</b>)
    last = re.lastIndex
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}
