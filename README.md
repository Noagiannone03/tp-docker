# TP Docker

Une todo list faite en React (avec Vite), mise dans une image Docker multi-stage.

- Étape `build` : image `node:22-alpine`, installe les dépendances (`npm ci`) et
  lance `npm run build` qui génère les fichiers statiques dans `dist/`.
- Étape finale : image `nginx:1.28-alpine`, on copie seulement `dist/` depuis
  l'étape `build`. Node et `node_modules` ne sont pas dans l'image finale.

`package.json` et `package-lock.json` sont copiés avant le reste du code pour que
Docker garde l'installation des dépendances en cache quand seul le code change.

## Lancement

```bash
docker build -t tp-docker:1.0 .
docker run -d --name tp-docker -p 8080:80 tp-docker:1.0
```

L'application est ensuite accessible sur http://localhost:8080

Pour l'arrêter :

```bash
docker stop tp-docker
docker rm tp-docker
```

## Tests

L'image est construite :

```
$ docker images tp-docker
IMAGE           ID             DISK USAGE   CONTENT SIZE
tp-docker:1.0   8e4f98dd9297         92MB         25.9MB
```

Le conteneur tourne :

```
$ docker ps
CONTAINER ID   IMAGE           STATUS         PORTS                  NAMES
2bc4f53ae645   tp-docker:1.0   Up 2 seconds   0.0.0.0:8080->80/tcp   tp-docker
```

L'application répond :

```
$ curl -I http://localhost:8080
HTTP/1.1 200 OK
Server: nginx/1.28.3
Content-Type: text/html
```

L'image finale contient seulement les fichiers construits, sans Node :

```
$ docker exec tp-docker ls /usr/share/nginx/html
50x.html
assets
index.html

$ docker exec tp-docker ls /usr/share/nginx/html/assets
index-Bfc4GvEx.js
index-vBbVwpbl.css

$ docker exec tp-docker which node
$
```

Dans le navigateur :

![Todo list](captures/app.png)

## Sécurité

Pas de secret dans le projet. `node_modules`, `dist` et `.env` sont ignorés par
Git (`.gitignore`) et ne sont pas copiés dans l'image (`.dockerignore`).
