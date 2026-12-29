import { lazy, type ComponentType } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/site/Layout'
import { DOMAINES } from '@/data/domaines'
import Home from '@/pages/Home'


// Côté navigateur, les pages se chargent à la demande. Le pré-rendu (entry-server) fournit les mêmes pages chargées d'avance.
const Offres = lazy(() => import('@/pages/Offres'))
const Calculateur = lazy(() => import('@/pages/Calculateur'))

const Test = lazy(() => import('@/pages/Test'))
const Domaine = lazy(() => import('@/pages/Domaine'))
const Methode = lazy(() => import('@/pages/Methode'))
const APropos = lazy(() => import('@/pages/APropos'))
const Contact = lazy(() => import('@/pages/Contact'))
const MentionsLegales = lazy(() => import('@/pages/Legal').then((m) => ({ default: m.MentionsLegales })))
const Confidentialite = lazy(() => import('@/pages/Legal').then((m) => ({ default: m.Confidentialite })))
const Cgv = lazy(() => import('@/pages/Legal').then((m) => ({ default: m.Cgv })))
const NotFound = lazy(() => import('@/pages/NotFound'))

/* eslint-disable @typescript-eslint/no-explicit-any */
export type Pages = { [K in 'Home' | 'Offres' | 'Calculateur' | 'Test' | 'Domaine' | 'Methode' | 'APropos' | 'Contact' | 'MentionsLegales' | 'Confidentialite' | 'Cgv' | 'NotFound']: ComponentType<any> }

const LAZY_PAGES: Pages = { Home, Offres, Calculateur, Test, Domaine, Methode, APropos, Contact, MentionsLegales, Confidentialite, Cgv, NotFound }

export function AppRoutes({ pages = LAZY_PAGES }: { pages?: Pages }) {
  const { Home, Offres, Calculateur, Test, Domaine, Methode, APropos, Contact, MentionsLegales, Confidentialite, Cgv, NotFound } = pages
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="offres" element={<Offres />} />
        <Route path="calculateur" element={<Calculateur />} />
        {DOMAINES.map((x) => <Route key={x.slug} path={`domaines/${x.slug}`} element={<Domaine slug={x.slug} />} />)}
        <Route path="methode" element={<Methode />} />
        <Route path="a-propos" element={<APropos />} />

        <Route path="test" element={<Test />} />
        <Route path="contact" element={<Contact />} />
        <Route path="mentions-legales" element={<MentionsLegales />} />
        <Route path="confidentialite" element={<Confidentialite />} />
        <Route path="cgv" element={<Cgv />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
