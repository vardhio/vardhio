/** Renders a string, bolding [[dummy values]] and linking /paths written as {Label|/path}. */
export function Text({ children }: { children: string }) {
  const parts = children.split(/(\[\[.+?\]\]|\{.+?\|.+?\})/g)
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('[['))
          return (
            <strong key={i} className="font-bold text-deep">
              {part.slice(2, -2)}
            </strong>
          )
        if (part.startsWith('{')) {
          const [label, href] = part.slice(1, -1).split('|')
          return (
            <a key={i} href={href} className="font-semibold text-teal underline underline-offset-2">
              {label}
            </a>
          )
        }
        return part
      })}
    </>
  )
}
