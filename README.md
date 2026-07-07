# Site — Romain Allègre

Site vitrine de Romain Allègre (version **prête à mettre en ligne**).

Ce dépôt contient le **site déjà construit** : ce sont des fichiers statiques
(HTML, CSS, JS, images, polices, vidéos) que l'hébergeur sert directement.
Aucune étape de compilation n'est nécessaire côté serveur.

## Mise en ligne sur Hostinger (Git)

1. Dans hPanel Hostinger → **Avancé → Git**.
2. Connecte ce dépôt GitHub et choisis la branche `main`.
3. Déploie dans le dossier **`public_html`** (racine du site).
4. Le site est en ligne : `index.html` s'affiche à la racine du domaine.

> Astuce : si Hostinger propose l'« auto-déploiement », active-le pour que
> chaque push mette le site à jour automatiquement.

## Contenu

- `index.html` — page d'accueil
- `mentions-legales.html` — mentions légales
- `assets/` — images (galerie, avatar), polices auto-hébergées, CSS/JS compilés
- `files/` — images de l'animation scroll et vidéo de l'avatar animé
- `.htaccess` — compression et cache navigateur

## Mettre à jour le site

Le code source (modifiable) n'est pas dans ce dépôt : il vit dans le projet
`romain-allegre-portfolio`. Pour publier une modification :

1. Modifier le projet source, puis `npm run build`.
2. Copier le contenu de `dist/` dans ce dépôt.
3. `git add . && git commit -m "maj" && git push`.
