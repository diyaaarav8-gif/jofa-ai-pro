# Setup notes
- This is a Vite React TypeScript app. `npm run build` should produce `dist/`.
- Supabase credentials belong in deployment environment variables, not committed secrets.
- Run `supabase/schema.sql` once in Supabase SQL Editor.
- Do not expose service-role keys in browser code.
- The five-minute holding cap must be enforced by a trusted server/broker integration, not only a browser timer.
- Validate market data and forward-test signals before enabling live publication.
