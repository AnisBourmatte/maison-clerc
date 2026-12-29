import { useState } from 'react'
import { PageHero } from '@/components/site/blocks'
import { Reveal } from '@/components/site/Reveal'
import { EstimationForm } from '@/components/site/forms'
import { Slider } from '@/components/ui/slider'
import { Input } from '@/components/ui/form'
import { CALC_DEFAULTS, computeCalc, type CalcInputs } from '@/lib/calc'
import { formatEur, formatNum } from '@/lib/utils'

const FIELDS: { key: keyof CalcInputs; label: string; unit: string; min: number; max: number; step: number }[] = [
  { key: 'avocats', label: 'Avocats concernés', unit: 'personnes', min: 1, max: 20, step: 1 },
  { key: 'heuresAdmin', label: 'Heures administratives par avocat et par semaine', unit: 'h', min: 0, max: 40, step: 0.5 },
  { key: 'taux', label: 'Valeur de votre heure facturable', unit: '€ HT', min: 50, max: 1000, step: 10 },
  { key: 'automatisable', label: 'Part de ces tâches que vous estimez automatisable', unit: '%', min: 0, max: 100, step: 5 },
  { key: 'provisions', label: 'Provisions et honoraires en retard chaque mois', unit: '€ HT', min: 0, max: 100000, step: 500 },
]
export default function Calculateur() {
  const [inputs, setInputs] = useState<CalcInputs>(CALC_DEFAULTS)
  const r = computeCalc(inputs)
  return (
    <>
      <PageHero
        eyebrow="Calculateur · temps facturable"
        title="Combien d’heures facturables"
        accent="votre cabinet perd-il ?"
        subtitle="Estimez le temps administratif qui pourrait être rendu au cabinet, et gardez en vue vos provisions et honoraires en retard. Une estimation indicative, selon vos hypothèses."
      />
      <section className="section section-light" aria-label="Simulateur">
        <div className="container grid gap-8 lg:grid-cols-2">
          <Reveal className="card p-6 md:p-8">
            <h2>Vos hypothèses</h2>
            <div className="mt-7 space-y-6">
              {FIELDS.map((f) => (
                <label key={f.key} className="block border-b border-line pb-5">
                  <span className="text-[15px] font-medium">{f.label}</span>
                  <div className="mt-3 flex items-center gap-4">
                    <Slider
                      aria-label={f.label}
                      min={f.min}
                      max={f.max}
                      step={f.step}
                      value={[inputs[f.key]]}
                      onValueChange={([v]) => setInputs((s) => ({ ...s, [f.key]: v }))}
                    />
                    <Input
                      type="number"
                      min={f.min}
                      max={f.max}
                      step={f.step}
                      value={inputs[f.key]}
                      onChange={(e) => setInputs((s) => ({ ...s, [f.key]: Number(e.target.value) }))}
                      className="w-32"
                      aria-label={f.label}
                    />
                    <span className="text-sm text-muted">{f.unit}</span>
                  </div>
                </label>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setInputs(CALC_DEFAULTS)}
              className="mt-6 text-sm text-bordeaux underline underline-offset-2"
            >
              Revenir aux valeurs par défaut
            </button>
          </Reveal>
          <div className="space-y-5" aria-live="polite">
            <div className="card p-6 md:p-8">
              <p className="eyebrow">Temps potentiellement récupérable</p>
              <p className="mt-3 font-display text-4xl text-bordeaux">{formatNum(r.heuresMois)} h / mois</p>
              <p className="mt-2 text-muted">
                Soit {formatEur(r.valeurMois)} de temps facturable estimé par mois, ou {formatEur(r.valeurAn)} par an.
              </p>
            </div>
            <div className="card p-6 md:p-8">
              <p className="eyebrow">Trésorerie à suivre</p>
              <p className="mt-3 font-display text-3xl">{formatEur(inputs.provisions)} HT</p>
              <p className="mt-2 text-muted">
                Montant de provisions et honoraires en retard que vous avez indiqué chaque mois. Ce montant n’est pas assimilé à un
                encaissement garanti.
              </p>
            </div>
            <div className="card p-6 md:p-8">
              <p>
                À titre de repère, l’abonnement Cabinet est de 190 € HT par mois ; la mise en service standard est de 1 490 € HT. Sur vos
                hypothèses, {formatNum(r.heuresPourPayer)} heure facturable couvre le montant mensuel.
              </p>
              <p className="mt-3 text-sm text-muted">
                Estimation indicative : elle ne constitue ni une promesse de gain ni une promesse de recouvrement.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container max-w-3xl">
          <h2>Recevoir votre estimation</h2>
          <p className="lead mt-3">Vos hypothèses peuvent accompagner votre demande d’échange.</p>
          <div className="card mt-7 p-6">
            <EstimationForm
              simulateur={{
                ...inputs,
                heures_facturables_mois: r.heuresMois,
                valeur_facturable_mois: r.valeurMois,
                valeur_facturable_an: r.valeurAn,
              }}
            />
          </div>
        </div>
      </section>
    </>
  )
}
