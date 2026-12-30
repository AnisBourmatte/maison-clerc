import { Link } from 'react-router-dom'
import { Sceau } from '@/components/site/Sceau'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <section className="section section-light">
      <div className="container flex min-h-[65vh] flex-col items-center justify-center py-16 text-center">
        <Sceau className="mb-8 w-28 text-bordeaux" />
        <p className="eyebrow">Erreur 404</p>
        <h1 className="mt-4 max-w-3xl text-[40px] leading-[0.98] md:text-[64px]">
          Cette page n’existe pas <span className="accent">ou n’est plus disponible.</span>
        </h1>
        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted">Vérifiez l’adresse ou revenez à l’accueil.</p>
        <Button asChild size="lg" className="mt-8">
          <Link to="/">Revenir à l’accueil</Link>
        </Button>
      </div>
    </section>
  )
}
