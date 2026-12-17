# Culinari

Culinari is a cooking assistant with an AI chef family. Save recipes or import them from a web page, plan your week, turn the plan into a shopping list, find dishes for leftovers, calculate nutrition facts (BLS 4.0) and cook step by step with a chef who answers questions. The plugin connects the Culinari MCP server (OAuth sign-in) and adds skills for these tasks. Free plan: one Oma of your choice; paid plans add more chefs.

## What the server's tools can do

All tools act only on the signed-in person's own Culinari account.

- **Read:** recipes, meal plan, cooking sessions, chefs, preferences, nutrition facts, subscription status, stored personal data.
- **Create and change:** recipes (also imported from a URL the person gives), meal plan, cooking sessions, preferences, chef family, custom chefs, knowledge resources, ratings.
- **Delete:** recipes, custom chefs, knowledge resources, chefs in the family and, on explicit request after a confirmation step, the whole account.
- **Publish and change access:** make an own chef public or submit it to the public gallery (Premium). Nothing else is shared.
- **Pay:** no tool pays or changes a plan. Subscribe and plan-change tools only return a Stripe link; the person confirms there.
- **Send:** no tool sends messages to anyone. Culinari only emails the account owner (sign-in link, deletion confirmation).

Persona texts other users wrote for their chefs are never passed to Claude.

Docs: https://culinari.pro/docs · Privacy: https://culinari.pro/legal · Setup (German): [ANLEITUNG.md](ANLEITUNG.md)
