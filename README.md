# Pokédex — Expo SDK 58 (iOS, Android e Web)

App em React Native + Expo que consome a [PokéAPI](https://pokeapi.co/docs/v2) (sem chave).

Requisito: Node.js 22.13+ (ou 24.3+ / 26+).

## 1. Instalar (uma vez)
    npm install
    npx expo install --fix     # alinha todas as versões ao SDK 58
    npx expo-doctor            # confere se está tudo certo

## 2. Testar
    npx expo start             # Android/iOS: Expo Go ou development build
    npx expo start --web       # navegador

> O Expo Go da loja só abre projetos do SDK em que ele estiver. Se o seu Expo Go ainda for do SDK 57,
> use um development build ou o navegador.

## 3. Publicar

### Web
    npm run build:web          # gera a pasta dist/ (site estático, SPA)
Envie a pasta `dist/` para Netlify, Vercel, Cloudflare Pages etc.
(Em SPA, configure "qualquer rota -> index.html" se a hospedagem pedir.)

### Android / iOS (EAS)
    npm i -g eas-cli
    eas login
    eas init                   # cria o projectId e grava no app.json
    eas build -p android --profile preview      # .apk para testar
    eas build -p android --profile production   # .aab para a Play Store
    eas build -p ios --profile production       # iOS (precisa de conta Apple Developer)
    eas submit -p android      # envia para a Play Store
    eas submit -p ios          # envia para a App Store

Antes de publicar nas lojas, troque o identificador em `app.json`
(`ios.bundleIdentifier` e `android.package`, hoje `com.pokedexexpo.app`) por um que seja seu.

## APIs usadas
- [PokéAPI](https://pokeapi.co/docs/v2): lista, tipos e detalhes dos Pokémon (sem chave).
- [Pokémon TCG API](https://docs.pokemontcg.io): cartas de cada Pokémon, em "Ver cartas" no detalhe.
  Funciona sem chave (1.000 req/dia, 30/min). Opcional: chave gratuita em https://dev.pokemontcg.io
  (20.000 req/dia). Copie `.env.example` para `.env.local` e preencha. Nos builds do EAS, cadastre a mesma
  variável (`eas env:create`), pois o `.env.local` não vai para o repositório.

## Estrutura
- `index.js` — ponto de entrada (registerRootComponent)
- `App.js` — tela principal: busca, filtro por tipo, favoritos, grade responsiva
- `src/api.js` — chamadas à PokéAPI com cache em memória
- `src/tcg.js` — chamadas à Pokémon TCG API (cartas)
- `src/storage.js` — favoritos persistidos com AsyncStorage
- `src/theme.js` — cores, tipos e traduções
- `src/components/` — `PokemonCard`, `DetailModal` e `TcgCards`
- `assets/` — ícone, ícone adaptativo (Android) e favicon (placeholders: troque pelos seus)
- `app.json` / `eas.json` — configuração do Expo e dos builds
