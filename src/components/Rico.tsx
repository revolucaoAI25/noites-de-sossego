/** Texto com **negrito** marcado por asteriscos duplos. */
export function Rico({ t, forte = 'font-bold text-noturno' }: { t: string; forte?: string }) {
  return (
    <>
      {t.split(/\*\*(.+?)\*\*/g).map((p, k) =>
        k % 2 ? (
          <b key={k} className={forte}>
            {p}
          </b>
        ) : (
          p
        ),
      )}
    </>
  );
}
