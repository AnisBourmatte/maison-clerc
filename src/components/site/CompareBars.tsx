import { formatEur } from '@/lib/utils'

export function CompareBars({
  margeAn,
  coutPremiereAnnee,
  coutAnneesSuivantes,
}: {
  margeAn: number
  coutPremiereAnnee: number
  coutAnneesSuivantes: number
}) {
  const rows = [
    { label: 'Valeur annuelle du temps facturable libéré', value: margeAn, color: '#5C1A27' },
    { label: 'Coût de la première année, HT (1 490 € + 190 € × 12)', value: coutPremiereAnnee, color: '#8C8178' },
  ]
  const max = Math.max(margeAn, coutPremiereAnnee, 1)
  return (
    <figure className="m-0">
      <figcaption className="font-display text-lg font-semibold">Valeur estimée, comparée au coût de la première année</figcaption>
      <div className="mt-5 space-y-5" aria-hidden>
        {rows.map((r) => (
          <div key={r.label}>
            <p className="mb-2 text-sm text-muted">{r.label}</p>
            <div className="flex items-center gap-3">
              <div className="relative h-5 flex-1">
                <div className="absolute inset-y-0 left-0 w-full border-l border-line" />
                <div
                  className="absolute inset-y-0 left-0"
                  style={{ width: `${Math.max((r.value / max) * 100, 0.8)}%`, background: r.color, maxWidth: '100%' }}
                />
              </div>
              <span className="w-[92px] shrink-0 text-right font-display text-lg font-semibold tabular-nums">{formatEur(r.value)}</span>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-5 border-t border-line pt-4 text-sm text-muted">
        Les années suivantes, seul l’abonnement reste :{' '}
        <span className="font-semibold text-encre">{formatEur(coutAnneesSuivantes)} HT</span> par an.
      </p>
      <div className="sr-only">
        <table>
          <caption>Valeur annuelle estimée et coût de la première année</caption>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                <td>{formatEur(r.value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  )
}
