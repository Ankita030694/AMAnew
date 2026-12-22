import type { ReactNode } from "react";

/* A real <table> on larger screens; on phones each row stacks as a card so nothing is cut off sideways. */
const th = "p-4 text-left border-b border-gray-200 text-base font-bold text-gray-900";
const td =
  "p-4 align-top border-b border-gray-100 text-base leading-relaxed text-gray-700 max-md:block max-md:border-0 max-md:px-4 max-md:py-1.5 max-md:before:block max-md:before:text-xs max-md:before:font-semibold max-md:before:text-gray-500 max-md:before:content-[attr(data-label)]";

export default function ResponsiveTable({ caption, head, rows, highlightLast = false }: { caption: string; head: string[]; rows: ReactNode[][]; highlightLast?: boolean }) {
  const lastCol = head.length - 1;
  return (
    <div className="md:rounded-lg md:border md:border-gray-200 md:overflow-hidden">
      <table className="w-full border-collapse max-md:block">
        <caption className="sr-only">{caption}</caption>
        <thead className="max-md:sr-only">
          <tr className="bg-gray-100">
            {head.map((h, i) => (
              <th key={h} scope="col" className={`${th} ${highlightLast && i === lastCol ? "bg-[#F6EBD0]" : ""}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="max-md:block max-md:space-y-3">
          {rows.map((cells, r) => (
            <tr key={r} className="max-md:block max-md:border max-md:border-gray-200 max-md:rounded-xl max-md:overflow-hidden max-md:pb-2">
              <th scope="row" className="p-4 align-top text-left border-b border-gray-100 text-base font-semibold text-gray-900 md:w-[24%] max-md:block max-md:bg-gray-100 max-md:py-3 max-md:mb-1.5">
                {cells[0]}
              </th>
              {cells.slice(1).map((c, i) => (
                <td key={i} data-label={head[i + 1]} className={`${td} ${highlightLast && i + 1 === lastCol ? "md:bg-[#FDFAF2] max-md:font-medium max-md:text-gray-900" : ""}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
