import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import type { Subject } from '../types/academic'
import { metadata } from './metadata'

interface PageSeoOptions {
  title: string
  description?: string
  noIndex?: boolean
  subject?: Subject
}

export function usePageSeo({ title, description = '', noIndex = false, subject }: PageSeoOptions) {
  const { pathname } = useLocation()
  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/'
    const meta = metadata(path, title, description.trim() || title, subject)
    document.title = meta.fullTitle
    for (const [key, value] of Object.entries(meta.tags)) {
      const attr = key.startsWith('og:') ? 'property' : 'name'
      const tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`) ?? document.createElement('meta')
      tag.setAttribute(attr, key)
      tag.content = value
      if (!tag.isConnected) document.head.append(tag)
    }
    document.head.querySelector('link[rel="canonical"]')?.remove()
    document.head.querySelector('meta[name="robots"]')?.remove()
    if (noIndex) {
      const robots = document.createElement('meta')
      robots.name = 'robots'
      robots.content = 'noindex'
      document.head.append(robots)
    } else {
      const canonical = document.createElement('link')
      canonical.rel = 'canonical'
      canonical.href = meta.url
      document.head.append(canonical)
    }
    document.getElementById('course-trail')?.remove()
    if (meta.trail) {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.id = 'course-trail'
      script.textContent = JSON.stringify(meta.trail)
      document.head.append(script)
    }
  }, [title, description, noIndex, subject, pathname])
}
