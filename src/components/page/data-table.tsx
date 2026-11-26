import { Reveal } from "@/components/motion/reveal"
import type { Table } from "@/content/types"

/**
 * Comparison/data table. A real table from tablet up; on phones each row
 * becomes a card with labelled values, so nothing scrolls sideways.
 */
export function DataTable({ table }: { table: Table }) {
  const [first, ...rest] = table.columns

  return (
    <Reveal y={30}>
      <figure>
        <figcaption className="text-h2 font-semibold">{table.caption}</figcaption>

        <div className="mt-6 overflow-hidden rounded-lg border border-cloud max-md:hidden">
          <table className="w-full border-collapse text-left">
            <thead className="bg-cloud">
              <tr>
                {table.columns.map((column) => (
                  <th key={column} scope="col" className="px-5 py-4 font-semibold">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row) => (
                <tr key={row.join("|")} className="border-t border-cloud align-top">
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th key={i} scope="row" className="px-5 py-4 font-semibold">
                        {cell}
                      </th>
                    ) : (
                      <td key={i} className="px-5 py-4">
                        {cell}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ul className="mt-6 space-y-3 md:hidden">
          {table.rows.map((row) => (
            <li key={row.join("|")} className="rounded-lg bg-cloud p-5">
              <p className="font-semibold">
                <span className="sr-only">{first}: </span>
                {row[0]}
              </p>
              <dl className="mt-3 space-y-2">
                {rest.map((column, i) => (
                  <div key={column} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3">
                    <dt className="text-mist">{column}</dt>
                    <dd>{row[i + 1]}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>

        {table.note && <p className="mt-4 text-sm text-mist">{table.note}</p>}
      </figure>
    </Reveal>
  )
}
