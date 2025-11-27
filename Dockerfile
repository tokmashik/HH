ARG NODE_VERSION=18.17

FROM node:${NODE_VERSION}-alpine as base

WORKDIR /frontend

COPY ./crt/*.crt /usr/local/share/ca-certificates/
RUN cat /usr/local/share/ca-certificates/*.crt >> /etc/ssl/certs/ca-certificates.crt || true

FROM base as deps

RUN --mount=type=bind,source=package.json,target=package.json \
    --mount=type=bind,source=package-lock.json,target=package-lock.json \
    --mount=type=cache,target=/root/.npm \
    npm config set -g cafile /etc/ssl/certs/ca-certificates.crt && \
    npm ci --omit=dev

FROM deps as build

RUN --mount=type=bind,source=package.json,target=package.json \
    --mount=type=bind,source=package-lock.json,target=package-lock.json \
    --mount=type=cache,target=/root/.npm \
    npm ci

COPY . .
RUN npm run build

FROM base as final

ENV NODE_ENV production

USER node

COPY package.json .

COPY --from=deps /frontend/node_modules ./node_modules
COPY --from=build /frontend/.nuxt ./.nuxt
COPY --from=build /frontend/.output ./.output

EXPOSE 3000

CMD npm run preview
