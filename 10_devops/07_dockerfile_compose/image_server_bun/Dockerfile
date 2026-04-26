
# 1. Basis-Image: Offizielles Bun-Image (leichtgewichtig)
FROM oven/bun:latest

# 2. Arbeitsverzeichnis
WORKDIR /app

# 3. Abhängigkeiten installieren
COPY package.json bun.lock* ./
RUN bun install

# 4. Quellcode kopieren
COPY . .

# 5. Port dokumentieren
EXPOSE 3000

# 6. Startbefehl: Bun führt .ts Dateien direkt aus!
CMD ["bun", "run", "src/index.ts"]