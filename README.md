# App Food

Aplicativo mobile para exibir restaurantes e comidas em destaque, desenvolvido com Expo, React Native, NativeWind e TailwindCSS.

## Funcionalidades

- Listagem de restaurantes famosos
- Listagem de comidas em alta
- Busca de comidas
- Banners promocionais
- Interface responsiva e estilizada com TailwindCSS via NativeWind

## Estrutura do Projeto

- `src/app/`: Arquivos de rotas e páginas principais
- `src/components/`: Componentes reutilizáveis (Header, Banner, Search, Section, Trending, Restaurants, RestaurantsList)
- `src/styles/`: Estilos globais
- `assets/images/`: Imagens utilizadas no app
- `db.json`: Mock de dados para restaurantes e comidas

## Tecnologias Utilizadas

- [Expo](https://expo.dev/)
- [React Native](https://reactnative.dev/)
- [NativeWind](https://www.nativewind.dev/)
- [TailwindCSS](https://tailwindcss.com/)
- [expo-router](https://expo.github.io/router/)
- [json-server](https://github.com/typicode/json-server) (mock de API)

## Como rodar o projeto

1. Instale as dependências:
   ```sh
   npm install
   ```

2. Inicie o servidor de dados (mock):
   ```sh
   npx json-server --watch db.json --port 3000
   ```

3. Inicie o app:
   ```sh
   npx expo start
   `