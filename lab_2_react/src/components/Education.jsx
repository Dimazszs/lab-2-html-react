function Education() {
  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl p-6 shadow-md border border-slate-200">
        <h2 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-3 mb-4">
          Освіта
        </h2>
        <div className="p-4 rounded-xl bg-sky-50 border border-sky-100">
          <p className="font-bold text-slate-900">
            Молодший бакалавр, спеціальність 122 «Комп'ютерні науки»
          </p>
          <p className="text-sm text-sky-800 mt-1">
            Поточне навчання: Бакалаврат (група КБ21-з)
          </p>
        </div>
      </section>

      <section className="bg-white rounded-2xl p-6 shadow-md border border-slate-200">
        <h2 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-3 mb-4">
          Технічні навички
        </h2>
        <ul className="space-y-3 text-sm text-slate-700">
          <li className="p-3 rounded-lg bg-slate-50 border-l-4 border-sky-500">
            <span className="font-semibold text-slate-900 block">Мережі та безпека:</span>
            Стек протоколів TCP/IP, DNS, HTTP/HTTPS, TLS, базові принципи захисту комп'ютерних мереж.
          </li>
          <li className="p-3 rounded-lg bg-slate-50 border-l-4 border-emerald-500">
            <span className="font-semibold text-slate-900 block">ОС та командний рядок:</span>
            Впевнена робота в терміналі Linux (Bash) та Windows (PowerShell / CMD), права доступу, процеси.
          </li>
          <li className="p-3 rounded-lg bg-slate-50 border-l-4 border-indigo-500">
            <span className="font-semibold text-slate-900 block">Скрипти та веброзробка:</span>
            Bash, Python / PowerShell, HTML5, CSS3, Tailwind CSS, React, Git та GitHub.
          </li>
        </ul>
      </section>
    </div>
  );
}

export default Education;