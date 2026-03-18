FROM alpine:latest

# Descargar y preparar PocketBase
RUN apk add --no-cache wget unzip ca-certificates \
    && wget https://github.com/pocketbase/pocketbase/releases/download/v0.21.1/pocketbase_0.21.1_linux_amd64.zip \
    && unzip pocketbase_0.21.1_linux_amd64.zip \
    && chmod +x pocketbase \
    && rm pocketbase_0.21.1_linux_amd64.zip

# Ejecutar PocketBase usando shell para que $PORT funcione
ENTRYPOINT ["/bin/sh", "-c"]
CMD ["./pocketbase serve --http=0.0.0.0:${PORT}"]