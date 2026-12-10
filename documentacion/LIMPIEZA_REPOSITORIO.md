# Limpieza pendiente del repositorio

El repositorio conserva archivos rastreados en `node_modules/` y `dist/`. El nuevo `.gitignore` evita incorporar archivos nuevos de esas carpetas. Para retirarlas del índice de Git hace falta coordinar un cambio separado y verificar que la instalación desde `package-lock.json` y la compilación reproduzcan el entorno.
