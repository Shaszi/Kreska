# Kreska — trener rysunku

Kreska to polskojęzyczna aplikacja webowa do ćwiczenia rysunku. Użytkownik może odrysować gotowy wzorzec, stworzyć własny lub przygotować ćwiczenie ze zdjęcia. Po ukończeniu rysunku może zobaczyć go w historii i śledzić liczbę dni z aktywnością.

## Jak działa ćwiczenie

- **Ze wzorcem** użytkownik rysuje kolejne linie na płótnie. Aplikacja porównuje punkty kreski ze wzorcem i oblicza ocenę w przeglądarce. Funkcja serwerowa może na podstawie metryk uzyskać komentarz od Claude. Wbudowane rozgrzewki są dostępne bez tworzenia własnego wzorca.
- **Ze zdjęciem** użytkownik wybiera obiekt lub zaznacza obszar lassem. Aplikacja wykorzystuje m.in. MediaPipe i analizę krawędzi. AI pomaga rozpoznawać części obiektu, opisywać kroki i komentować rysunek. Zapisany projekt można wznowić z zachowanym planem.
- **W bibliotece** użytkownik może zgłosić wzorzec do moderacji. Zatwierdzony wzorzec widzą zalogowani użytkownicy. Administrator zarządza rolami.
- **W postępach** liczy się każdy dzień z co najmniej jedną ukończoną sesją od rozpoczęcia celu. Kilka rysunków tego samego dnia daje jeden dzień celu. Seria mierzy kolejne dni aktywności.

## Technologie

| Warstwa | Wersje z pliku blokady lub konfiguracji |
| --- | --- |
| Interfejs | React i React DOM 19.2.5, React Router DOM 7.18.8, Tailwind CSS 4.2.4 |
| Rysowanie i analiza obrazu | Canvas 2D, Pointer Events, MediaPipe Tasks Vision 1.2.3, WebAssembly |
| Dane i konta | supabase-js 2.117.2, Supabase CLI 2.119.0, Auth, PostgreSQL, PostgREST, Storage |
| AI | Supabase Edge Function w Deno, Anthropic SDK w zakresie `^0.104.1` z `supabase/functions/ai/deno.json` |
| Budowanie i kontrola | TypeScript 6.0.3, Vite 8.4.4, ESLint 10.17.0, Vitest 5.0.3 |

Przeglądarka pobiera modele MediaPipe z Google Storage oraz fonty Atkinson Hyperlegible Next i Lato z Google Fonts. W trybie zdjęcia obrazy lub ich fragmenty mogą trafić przez funkcję `ai` do Anthropic. Aplikacja wymaga sieci do pełnej obsługi tych funkcji.

## Uruchomienie lokalne

Sprawdzone środowisko to Windows, Node.js 24.14.0, npm 11.19.0 i Docker Desktop z kontenerami Linux. Polecenia poniżej dotyczą PowerShell. Zachowaj istniejące pliki konfiguracyjne.

1. Uruchom Docker Desktop i przygotuj zależności w katalogu projektu.

```powershell
npm ci
if (!(Test-Path .env.local)) { Copy-Item .env.example .env.local }
if (!(Test-Path supabase/.env)) { Copy-Item supabase/.env.example supabase/.env }
if (!(Test-Path supabase/functions/.env)) { Copy-Item supabase/functions/.env.example supabase/functions/.env }
```

2. W `supabase/config.toml` dostawca Google jest domyślnie włączony. Do pracy wyłącznie z pocztą i hasłem ustaw lokalnie `enabled = false` w sekcji `[auth.external.google]`. Dla Google wpisz identyfikator klienta i sekret w `supabase/.env`. Adres powrotu OAuth to `http://127.0.0.1:54321/auth/v1/callback`.
3. Dla funkcji AI wpisz `ANTHROPIC_API_KEY` w `supabase/functions/.env`. Wywołania mogą być płatne. Klucze serwerowe muszą pozostać poza zmiennymi `VITE_*` i repozytorium.
4. Uruchom usługi i odczytaj konfigurację lokalną.

```powershell
npx supabase start
npx supabase status
```

5. W `.env.local` ustaw `VITE_SUPABASE_URL=http://127.0.0.1:54321` oraz `VITE_SUPABASE_ANON_KEY` na publiczny klucz lokalnego projektu. Uruchom `npm run dev` i otwórz [aplikację](http://localhost:5173). Po zmianie zmiennych uruchom Vite ponownie.
6. Do pracy nad funkcją w osobnym terminalu użyj `npx supabase functions serve ai --env-file supabase/functions/.env`. Lokalnie dostępne są też [Studio](http://127.0.0.1:54323) i [skrzynka testowa](http://127.0.0.1:54324).

## Kontrola projektu

```powershell
npm test
npm run lint
npm run build
npm audit
```

Testy Vitest można uruchomić bez działającej bazy. Kompilacja obejmuje TypeScript i pakowanie przez Vite. Wynik można obejrzeć przez `npm run preview`. Kompilacja frontendu nie sprawdza działania usług zewnętrznych.

Test integracyjny wymaga działającego lokalnego Supabase z migracjami. Tworzy dane w transakcji i wycofuje je po sprawdzeniu ról, publikacji, sesji oraz aktywności.

```powershell
Get-Content -Raw -Encoding UTF8 supabase/tests/practice.sql | docker exec -i supabase_db_praca_inzynierska psql -X -U postgres -d postgres -v ON_ERROR_STOP=1
```

Zmiany schematu zapisuj w `supabase/migrations`. Po zastosowaniu migracji lokalnie można odświeżyć typy przez `npm run db:types`. To polecenie nadpisuje `src/lib/database.types.ts`. Reset lokalnej bazy usuwa jej dane i nie jest potrzebny do powyższego testu.

## Mapa repozytorium

- `src/App.tsx` definiuje trasy. W `src/pages` znajdują się ekrany, a w `src/components` wspólne elementy interfejsu.
- `src/features` zawiera moduły kont, płótna, ćwiczeń, postępów, ustawień i edytora wzorców. Nazwa katalogu `teacher` nie oznacza osobnej roli w bazie.
- `src/services` przygotowuje żądania AI. `supabase/functions/ai/index.ts` sprawdza sesję użytkownika i wywołuje model.
- `references/anime` zawiera przykładowe wzorce JSON. Schemat danych i reguły dostępu są w `supabase/migrations`.
