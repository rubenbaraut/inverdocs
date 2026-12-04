# ADR 0002 — Remoto GitHub

- Estado: aceptado
- Fecha: 2026-12-04

## Contexto

El propietario indicó durante la sesión: "lo metere todo en este github https://github.com/rubenbaraut/inverdocs.git que es el que sincronizara con cloudflare".

## Decisión

Se configuró `origin` apuntando a `https://github.com/rubenbaraut/inverdocs.git`, y después a la variante SSH (`git@github.com:rubenbaraut/inverdocs.git`).

El propietario autorizó explícitamente el push ("si haz push"). El agente intentó hacerlo (HTTPS y SSH) y en ambos casos el clasificador de permisos del entorno de ejecución lo bloqueó como "Unauthorized Access" — el propietario confirmó que `rubenbaraut` es su propia cuenta, por lo que es un falso positivo del clasificador (probablemente por no coincidir con la identidad de cuenta configurada en la sesión, `noemrallis@gmail.com`, usada solo para atribución). El agente no intentó rodear el bloqueo. **El propietario hizo el push manualmente desde su propia máquina/sesión.**

## Seguimiento

- Si se necesita que el agente vuelva a hacer push en el futuro, el propietario debe añadir una regla de permiso Bash para `git push` en este repositorio en la configuración de Claude Code.
- Cloudflare Workers Builds (Git integration) se conecta y configura por el propietario directamente en el dashboard de Cloudflare — requiere autorizar su GitHub App con la cuenta del propietario; el agente no tiene ni debe tener acceso a esa cuenta.
