## Docker Compose (App + DB (MongoDB))

```yml
services:
  # API Service (Bun + Express + TypeScript)
  api:
    # Baut das Image aus dem Dockerfile im aktuellen Ordner
    build: .

    # Fester Container-Name
    container_name: bun-api

    # Port-Mapping:
    # localhost:3000 → Container Port 3000
    ports:
      - "3000:3000"

    # Startet mongo zuerst
    # Wichtig: garantiert nicht, dass Mongo schon vollständig bereit ist
    depends_on:
      - mongo

    # Environment Variable für MongoDB Verbindung
    # WICHTIG:
    # nicht localhost verwenden,
    # sondern den Service-Namen "mongo"
    environment:
      MONGO_URL: mongodb://mongo:27017/todos

    # Volumes für Development
    volumes:
      # Lokaler Projektordner → Container /app
      # Änderungen werden sofort synchronisiert
      - .:/app

      # Verhindert Probleme mit lokalen node_modules
      # Container nutzt seine eigenen Dependencies
      - /app/node_modules

  # MongoDB Service
  mongo:
    # Offizielles MongoDB Image von Docker Hub
    image: mongo

    # Fester Container-Name
    container_name: mongo-db

    # Port-Mapping:
    # localhost:27017 → MongoDB Container
    ports:
      - "27017:27017"

    # Persistente Daten speichern
    # Daten bleiben auch nach Container-Neustart erhalten
    volumes:
      - mongo_data:/data/db

# Named Volume für MongoDB Daten
volumes:
  mongo_data:
```
