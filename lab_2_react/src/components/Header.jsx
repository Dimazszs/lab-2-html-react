function Header() {
  return (
    <header className="bg-slate-900 text-white rounded-2xl p-8 shadow-lg border-b-4 border-sky-400">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <span className="inline-block bg-sky-500/20 text-sky-300 text-xs font-semibold tracking-wider uppercase px-3 py-1 rounded-full mb-3">
            122 Комп'ютерні науки • Network &amp; Security
          </span>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            Полігай Дмитро
          </h1>
          <p className="text-slate-300 mt-1 text-lg">
            Молодший бакалавр з комп'ютерних наук | Системний та мережевий ентузіаст
          </p>
        </div>

        <ul className="flex flex-col gap-2 text-sm">
          <li>
            <a
              href="mailto:dmytro.polihai.kbz.2026@lpnu.ua"
              className="inline-block bg-slate-800 hover:bg-sky-600 text-sky-300 hover:text-white px-4 py-2 rounded-lg transition duration-200"
            >
              dmytro.polihai.kbz.2026@lpnu.ua
            </a>
          </li>
          <li>
            <a
              href="https://github.com/Dimazszs"
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-slate-800 hover:bg-emerald-600 text-emerald-400 hover:text-white px-4 py-2 rounded-lg transition duration-200"
            >
              github.com/Dimazszs
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

export default Header;