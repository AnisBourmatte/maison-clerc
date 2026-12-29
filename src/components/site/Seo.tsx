import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { seoFor } from '@/lib/seo-data'
import { SITE } from '@/lib/site'

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = value
}

/** Met à jour titre, description, canonique et Open Graph lors de la navigation côté client. */
export function Seo() {
  // Les hébergeurs statiques ajoutent une barre oblique finale (/offres → /offres/) : même page.
  const pathname = useLocation().pathname.replace(/(.)\/+$/, '$1')
  useEffect(() => {
    const page = seoFor(pathname) ?? { title: 'Page introuvable – Maison Clerc', description: 'Cette page n’existe pas ou a été déplacée.' }
    document.title = page.title
    setMeta('name', 'description', page.description)
    setMeta('property', 'og:title', page.title)
    setMeta('property', 'og:site_name', SITE.name)
    setMeta('property', 'og:description', page.description)
    setMeta('property', 'og:url', SITE.url + pathname)
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = SITE.url + pathname
  }, [pathname])
  return null
}
