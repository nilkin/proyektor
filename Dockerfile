FROM node:22-alpine
# yt-dlp: film səhifəsinin linkindən stream linkini çıxarmaq üçün.
# Saytlar tez-tez dəyişir: yt-dlp-ni yeniləmək üçün  docker compose build --no-cache && docker compose up -d
RUN apk add --no-cache python3 py3-pip ca-certificates \
 && pip install --no-cache-dir --break-system-packages -U yt-dlp \
 && yt-dlp --version
WORKDIR /app
COPY server.js index.html phone.html ./
ENV PORT=8080
EXPOSE 8080
USER node
CMD ["node", "server.js", "--no-open"]
