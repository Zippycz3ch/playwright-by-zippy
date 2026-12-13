# Match the @playwright/test version in package.json to the bundled browsers.
FROM mcr.microsoft.com/playwright:v1.66.0-noble

WORKDIR /work

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY config.ts playwright.config.ts tsconfig.json ./
COPY interface ./interface
COPY tests ./tests

ENTRYPOINT ["npm", "test", "--"]
