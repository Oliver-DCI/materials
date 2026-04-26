# 1. Basis-Image (Node.js 18 auf dem schlanken Alpine Linux)
FROM node:18-alpine

# 2. Arbeitsverzeichnis erstellen
WORKDIR /app

# 3. Abhängigkeiten kopieren und installieren
# Wir kopieren nur die package.json-Dateien zuerst, um das Caching zu optimieren
COPY package*.json ./
RUN npm install

# 4. Den restlichen Quellcode kopieren
COPY . .

# 5. TypeScript in JavaScript umwnadeln
RUN npm run build
# 6. Den Port für Docker freigeben
EXPOSE 3000

# 7. Startbefehl (Ohne Komma am Ende!)
CMD ["node", "dist/index.js"]