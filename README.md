# AI-Sistem.online

Рабочее пространство владельца для инструментов и задач развития AI-Sistem.

## Текущая структура

- **Dashboard** — главная страница рабочего пространства.
- **Bundle** — первый инструмент в списке. Пока отображается как заглушка; его реализация будет создана с нуля.

## Границы проекта

- `ai-sistem.ru` — пользовательская сторона продукта AI-Sistem.
- `ai-sistem.online` — рабочее пространство и инструменты.
- `Ai-Sistem-Treader` — отдельное торговое ядро.

Торговая логика и пользовательский интерфейс продукта не дублируются в этом репозитории.

Общие правила разделения ответственности: [Shared project boundaries](docs/ecosystem/project-boundaries.md).

## Hosting and access control

The Cloudflare migration is prepared in this branch and is not deployed yet.

- Cloudflare Workers Static Assets serves the files from `public/`.
- `worker/index.js` validates the existing AI-SISTEM.ru Supabase Auth session before serving workspace files.
- Sign-in accepts the existing account's email or username. This workspace does not create accounts.
- Session tokens are stored in Secure, HttpOnly, SameSite cookies; browser JavaScript cannot read them.
- The Worker uses only the Supabase publishable key. No Supabase secret/service-role key is stored in this repository.
- `index.html` at the repository root is kept in sync with `public/index.html` while the old GitHub Pages deployment remains available for rollback.

See [Cloudflare Workers deployment and authentication](docs/deployment/cloudflare-workers.md) for deployment prerequisites, security boundaries, and migration steps.
