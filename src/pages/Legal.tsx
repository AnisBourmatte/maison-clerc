import type { ReactNode } from 'react'
import { PageHero } from '@/components/site/blocks'
import { SITE } from '@/lib/site'

function LegalLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <PageHero eyebrow="Informations légales" title={title} subtitle="Informations relatives aux services de Maison Clerc." />
      <section className="section section-light">
        <div className="container max-w-3xl space-y-8 text-[15px] leading-relaxed text-muted">{children}</div>
      </section>
    </>
  )
}
function Bloc({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 text-2xl">{title}</h2>
      <div>{children}</div>
    </section>
  )
}
export function MentionsLegales() {
  return (
    <LegalLayout title="Mentions légales">
      <Bloc title="Éditeur du site">
        <p>
          Le site maisonclerc.fr est édité par [Raison sociale], [Forme juridique], au capital de [Montant] €, immatriculée sous le numéro
          [SIREN], dont le siège est situé [Adresse], 94100 Saint-Maur-des-Fossés.
        </p>
        <p>Directeur de la publication : Anis Bourmatte.</p>
        <p>
          Contact :{' '}
          <a className="text-bordeaux underline" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>{' '}
          · {SITE.phoneDisplay}
        </p>
        <p>TVA non applicable, art. 293 B du CGI.</p>
      </Bloc>
      <Bloc title="Hébergement">
        <p>Lovable ([raison sociale et adresse de l’hébergeur]).</p>
      </Bloc>
      <Bloc title="Propriété intellectuelle">
        <p>
          Les textes et éléments graphiques du site sont protégés par le droit de la propriété intellectuelle. Toute reproduction ou
          représentation non autorisée est interdite.
        </p>
        <p className="mt-3">Photographie de l’accueil : Krists Luhaers, via Unsplash, utilisée selon la licence Unsplash.</p>
      </Bloc>
      <Bloc title="Responsabilité">
        <p>
          Les informations du site présentent les prestations de Maison Clerc. Elles ne constituent pas un conseil juridique et ne
          remplacent pas l’analyse de l’avocat.
        </p>
      </Bloc>
    </LegalLayout>
  )
}
export function Confidentialite() {
  return (
    <LegalLayout title="Politique de confidentialité">
      <Bloc title="Responsable et contact">
        <p>
          Le responsable du traitement est [Raison sociale]. Pour toute question relative à vos données, écrivez à{' '}
          <a className="text-bordeaux underline" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
          .
        </p>
      </Bloc>
      <Bloc title="Données traitées">
        <p>
          Lorsqu’un visiteur utilise un formulaire, Maison Clerc traite les coordonnées et informations qu’il transmet, ainsi que sa demande
          et, le cas échéant, les réponses au test. Les données sont utilisées pour répondre, étudier la demande et assurer le suivi des
          échanges.
        </p>
      </Bloc>
      <Bloc title="Fondements et conservation">
        <p>
          Le traitement d’une demande repose sur les démarches précontractuelles sollicitées. Les données de prospects sont conservées
          pendant trois ans après le dernier contact, sauf obligation légale ou demande d’effacement applicable. Les données nécessaires à
          une relation contractuelle sont conservées pendant la durée requise par les obligations légales.
        </p>
      </Bloc>
      <Bloc title="Destinataires et garanties">
        <p>
          Les informations sont accessibles aux seules personnes habilitées et aux prestataires nécessaires au fonctionnement du service,
          dans le cadre d’un contrat de sous-traitance conforme à l’article 28 du RGPD signé avec chaque cabinet. Les automatisations sont
          hébergées dans l’Union européenne, en France lorsque cela est possible. Un engagement de confidentialité couvre le secret
          professionnel. Aucune IA n’est utilisée sur le contenu des dossiers. Les règles et textes sont validés par l’avocat ; rien ne part
          hors de ces règles et les messages partent au nom de l’avocat, depuis son adresse.
        </p>
      </Bloc>
      <Bloc title="Sécurité et droits">
        <p>
          Des mesures organisationnelles et techniques sont mises en œuvre pour protéger les données. Vous pouvez demander l’accès, la
          rectification, l’effacement, la limitation ou l’opposition lorsque ces droits s’appliquent, en écrivant à l’adresse de contact.
          Vous pouvez également saisir la CNIL.
        </p>
      </Bloc>
      <Bloc title="Cookies">
        <p>
          Le site n’utilise pas de cookies de mesure d’audience. Le fonctionnement de services tiers éventuellement ajoutés peut faire
          l’objet d’une information et d’un consentement adaptés.
        </p>
      </Bloc>
    </LegalLayout>
  )
}
export function Cgv() {
  return (
    <LegalLayout title="Conditions générales de vente">
      <Bloc title="1. Prestataire et objet">
        <p>
          Les présentes conditions encadrent les prestations d’automatisation administrative proposées par [Raison sociale], ci-après «
          Maison Clerc », aux cabinets d’avocats professionnels.
        </p>
      </Bloc>
      <Bloc title="2. Prestations et commande">
        <p>
          Les prestations sont définies dans une proposition commerciale acceptée par le cabinet. Cabinet comprend les relances des
          provisions et honoraires, le suivi des pièces et conventions, l’accueil administratif des nouveaux clients et les rappels par SMS.
          Cabinet+ comprend ces éléments ainsi que l’accueil des premières demandes, le suivi du temps et la préparation des factures, un
          rapport du lundi, des publications préparées et un point mensuel. Les prestations Sur mesure font l’objet d’une étude et d’un
          devis spécifiques.
        </p>
        <p>
          La méthode prévoit un appel de 30 minutes, une étude offerte de 1 h 30, une proposition chiffrée sous 48 heures et une mise en
          service en deux semaines, dont une semaine de test avant tout envoi.
        </p>
      </Bloc>
      <Bloc title="3. Prix et paiement">
        <p>
          Cabinet est facturé 190 € HT par mois et 1 490 € HT de mise en service. Cabinet+ est facturé 390 € HT par mois et 2 490 € HT de
          mise en service. Le Sur mesure est facturé selon la proposition acceptée. Les SMS sont refacturés à prix coûtant. Les conditions
          de facturation et d’échéance figurent sur la proposition ou la facture.
        </p>
      </Bloc>
      <Bloc title="4. Durée et résiliation">
        <p>
          Le contrat est conclu pour une durée initiale de trois mois. À l’issue de cette période, il peut être résilié chaque mois selon
          les modalités précisées dans la proposition acceptée.
        </p>
      </Bloc>
      <Bloc title="5. Obligations et validation">
        <p>
          Le cabinet définit les règles, valide les textes et demeure responsable des décisions juridiques et des communications envoyées en
          son nom. Les messages partent depuis l’adresse du cabinet. Les automatismes cessent dès paiement, signature ou réception, ne
          répètent pas un même envoi et déclenchent une alerte en cas de panne.
        </p>
      </Bloc>
      <Bloc title="6. Confidentialité et données personnelles">
        <p>
          Maison Clerc s’engage à la confidentialité, couvrant le secret professionnel. Un contrat de sous-traitance conforme à l’article 28
          du RGPD est signé avec chaque cabinet. Les automatisations sont hébergées dans l’Union européenne, en France lorsque cela est
          possible. Aucune IA n’est utilisée sur le contenu des dossiers. Les données et accès sont limités aux besoins convenus et aux
          règles validées par le cabinet.
        </p>
      </Bloc>
      <Bloc title="7. Responsabilité">
        <p>
          Maison Clerc réalise les prestations selon le périmètre et les règles convenus. Le cabinet vérifie les contenus et paramètres
          avant leur mise en service et conserve la maîtrise des décisions et actes relevant de son exercice professionnel. Les prestations
          ne garantissent ni encaissement, ni résultat juridique, ni résultat d’une procédure.
        </p>
      </Bloc>
      <Bloc title="8. Droit applicable">
        <p>
          Les présentes conditions sont soumises au droit français. Tout différend sera traité selon les règles de compétence applicables
          entre professionnels.
        </p>
      </Bloc>
    </LegalLayout>
  )
}
