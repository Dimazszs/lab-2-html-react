function Experience() {
  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl p-6 shadow-md border border-slate-200">
        <h2 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-3 mb-4">
          Про мене
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Здобув ступінь молодшого бакалавра за спеціальністю 122 «Комп'ютерні науки». Спеціалізуюся на комп'ютерних мережах, мережевій безпеці та адмініструванні систем. Впевнено працюю в командному рядку Linux та Windows, пишу скрипти для автоматизації рутинних задач і прагну розвиватися у сфері мережевої інженерії та кіберзахисту.
        </p>
      </section>

      <section className="bg-white rounded-2xl p-6 shadow-md border border-slate-200">
        <h2 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-3 mb-4">
          Досвід та практика
        </h2>

        <article className="mb-5 p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-sky-300 transition">
          <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
            <h3 className="text-lg font-semibold text-sky-700">
              Виробнича практика в ІТ-компанії
            </h3>
            <span className="text-xs font-medium bg-sky-100 text-sky-800 px-2.5 py-0.5 rounded-md">
              Стажер / Технічний спеціаліст
            </span>
          </div>
          <ul className="list-disc list-inside text-slate-700 space-y-1.5 text-sm">
            <li>Робота з мережевою інфраструктурою, базове налаштування та діагностика мережевих з'єднань.</li>
            <li>Адміністрування робочих середовищ на базі Linux і Windows через командний рядок.</li>
            <li>Написання допоміжних скриптів для автоматизації системних перевірок та обробки логів.</li>
          </ul>
        </article>

        <article className="p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-sky-300 transition">
          <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
            <h3 className="text-lg font-semibold text-sky-700">
              Навчальний проєкт: Аналіз безпеки трафіку
            </h3>
            <span className="text-xs font-medium bg-slate-200 text-slate-700 px-2.5 py-0.5 rounded-md">
              2026
            </span>
          </div>
          <ul className="list-disc list-inside text-slate-700 space-y-1.5 text-sm">
            <li>Дослідження роботи протоколів HTTP/HTTPS, DNS, TCP/IP та TLS-шифрування у Chrome DevTools.</li>
            <li>Розробка та стилізація вебінтерфейсів на React та Tailwind CSS з використанням Git.</li>
          </ul>
        </article>
      </section>
    </div>
  );
}

export default Experience;