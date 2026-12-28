import { Rings } from '../components/Rings'

export function NotFound() {
  return (
    <div className="relative grid min-h-[65vh] place-items-center overflow-hidden px-5 py-20 text-center">
      <Rings className="bottom-0 w-[28rem] text-tint" />
      <div className="relative">
        <h1 className="text-4xl font-extrabold">Page not found</h1>
        <p className="mt-3 text-muted">The address may be mistyped, or the page has moved.</p>
        <a href="/" className="btn btn-primary mt-7">Go to the homepage</a>
      </div>
    </div>
  )
}
