FROM node:lts

RUN mkdir -p C:/www/aframework
COPY package.json C:/www/aframework

WORKDIR C:/www/aframework

RUN npm install
RUN npm i -g cross-env

EXPOSE 3000

# Bundle app
COPY . .