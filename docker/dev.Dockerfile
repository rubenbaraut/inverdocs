FROM node:22-bookworm

WORKDIR /work

RUN corepack enable pnpm

CMD ["bash"]
