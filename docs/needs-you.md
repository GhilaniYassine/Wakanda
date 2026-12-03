# Needs you

Open items first. The owner's one-time steps are in `../README.md` (it replaces the Next.js-era variable and root directory notes of the design's `needs-you.md`).

| # | Question | Options | Recommendation | Blocks | Status |
|---|---|---|---|---|---|
| 1 | Vercel: point `musee-derniere-minute` at this repository, Root Directory `web`, and create a second project for the Rust API? | both; web only | Both. Web only still gives the whole museum on pre-written content | Live agents and shared memory | open |
| 6 | Hosting of the Rust API: Vercel Rust runtime (beta), never deployed | Vercel; another Rust host; none | Try Vercel; web works without it | live agents | open |
| 7 | The Keeper is strict: any number not on the card, or capitalised word outside the museum list, replaces the line. A real model may often fall back. Numbers written in words are not checked | loosen; keep | Keep for the event, run the smoke test and judge | quality of live answers | decided, flagged |
| 8 | The optional Atelier word reaches the model as a theme, but any output repeating it is dropped so it is never stored | keep; allow it on screen | Keep | nothing | decided, flagged |
| 9 | Mock answers are labelled "simulated, no AI" | keep | Keep | nothing | decided, flagged |
| 10 | A real screen reader pass, and a human review of the French and English text | do; accept automated checks | Do before the jury | any claim of accessibility | open |
| 11 | Facts marked "à vérifier" (see `sources-check.md`; Paris Agreement dates; Philae and Nobel 2017 lines) | check; cut | A person checks them | publication | open |
| 13 | Next.js is 16.4.6, copied from the local cache, because the registry was too slow for 16.5 | update later | Update after the event | nothing | decided, flagged |
| 14 | Rust format and lint ran with a temporary toolchain in the session scratch folder; none is installed system-wide | install rustfmt and clippy; keep | `rustup component add rustfmt clippy` when convenient | nothing | flagged |
| 12 | Azure subscription, region, model, caps, plans, data handling terms | yours | Set a budget alert first | live AI | open |
