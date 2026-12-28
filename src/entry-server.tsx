import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './App'

export { routes, siteUrl, headTags } from './seo'
export const render = (path: string) => renderToString(<StrictMode><App path={path} /></StrictMode>)
