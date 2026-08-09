# Bar mobile - Stop & Pour

Site web moderne pour le service de bar mobile Stop & Pour à Montréal.

## Démarrage

```bash
npm install
npm run dev
```

Le site sera accessible sur `http://localhost:5173`

## Build production

```bash
npm run build
npm run preview
```

## Cocktail catalog

Add and edit cocktails in `src/data/cocktails.js`. Each entry supports FR/EN names, descriptions, categories, and an optional image path.

The cocktails page is at `/cocktails`.

## Configuration des formulaires (courriel)

Les formulaires envoient les soumissions à votre courriel via [Web3Forms](https://web3forms.com) (gratuit).

1. Allez sur [web3forms.com](https://web3forms.com) et entrez votre adresse courriel
2. Copiez la clé d'accès reçue par courriel
3. Créez un fichier `.env` à la racine du projet :

```
VITE_WEB3FORMS_ACCESS_KEY=votre_cle_ici
```

4. Redémarrez le serveur de développement (`npm run dev`)

## Fonctionnalités

- Contenu bilingue (Français / English) avec basculement
- Thème charcoal et or
- Section À propos
- Galerie avec placeholders pour événements et cocktails
- Bar mobile avec 2 formulaires (demande détaillée et première rencontre)
- Section Café & Thé (bientôt disponible)

## Stack

- React 18
- Vite 6
- Tailwind CSS 3
