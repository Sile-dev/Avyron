# AVYRON — Phase 1 starter

A mobile-first web application foundation for AVYRON: a digital-finance education and market-learning platform.

## Included
- Responsive landing page with premium dark/gold identity
- Splash screen
- Academy course previews
- Public market price snapshot (CoinGecko public endpoint; subject to rate limits and availability)
- Simulated trading with virtual funds only
- PWA manifest and basic offline shell
- Supabase configuration placeholders

## Important limitations
This is a **front-end starter**, not a production cryptocurrency exchange.
- Login and signup are preview placeholders until Supabase is configured and integrated.
- Demo trading is local to the current browser and is not saved to an account.
- No real deposits, withdrawals, custody, wallets or live-money trading are implemented.
- Market data is informational and may be delayed, unavailable or rate-limited.
- Do not present courses or simulated results as investment advice or guaranteed returns.

## Deploy with GitHub Pages
1. Create a new GitHub repository named `avyron`.
2. Upload the contents of this ZIP (upload the files inside the folder, not the outer folder itself).
3. In the repository, open **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish the site.

## Connect Supabase next
1. Create a Supabase project.
2. Open `config.js`.
3. Set `supabaseUrl` to your project URL and `supabaseAnonKey` to the public anon/publishable key.
4. Never place a `service_role` key in browser JavaScript.
5. Before enabling user data, configure Row Level Security policies and authentication redirect URLs.

The current form deliberately does not pretend to authenticate users. Supabase integration, database schema, course progress and admin permissions are the next development milestone.

## Suggested next milestones
1. Supabase authentication and user profiles.
2. Course database, lesson progress and instructor/admin roles.
3. Persisted demo portfolios and trade history.
4. More complete charting and market-data provider integration.
5. Security, legal and regulatory review before any real-money exchange features.
