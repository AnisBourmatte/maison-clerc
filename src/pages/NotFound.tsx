import { Link } from 'react-router-dom'
import { PageHero } from '@/components/site/blocks'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <PageHero
      eyebrow="Erreur 404"
      title="Cette page n’existe pas"
      accent="ou n’est plus disponible."
      subtitle="Vérifiez l’adresse ou revenez à l’accueil."
    >
      <Button asChild size="lg">
        <Link to="/">Revenir à l’accueil</Link>
      </Button>
    </PageHero>
  )
}
