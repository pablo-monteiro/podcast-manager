# 🎙️ Podcast Manager

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

## 📖 Descrição

O **Podcast Manager** é uma API robusta e leve, inspirada na interface do Netflix, projetada para centralizar e organizar episódios de podcasts em vídeo. O objetivo principal é oferecer uma experiência de navegação fluida, permitindo que os usuários acessem seus episódios favoritos categorizados por temas como saúde, fitness, mentalidade e humor.

## 🚀 Tecnologias

- **Node.js**: Ambiente de execução Javascript.
- **TypeScript**: Superset de Javascript para tipagem estática e maior escalabilidade.
- **Módulo HTTP Nativo**: Implementação sem frameworks (como Express), focando em aprendizado de fundamentos.
- **tsx/tsup**: Ferramentas modernas para rodar e buildar TypeScript com alta performance.

## 🏗️ Arquitetura

O projeto segue os princípios de **Clean Architecture** e responsabilidade única, dividido em camadas para facilitar a manutenção e testes:

- `controllers`: Responsável por lidar com a requisição e resposta HTTP.
- `services`: Contém a regra de negócio da aplicação.
- `repositories`: Gerencia a persistência e o acesso aos dados (JSON).
- `models`: Define as interfaces e estruturas de dados.
- `routes`: Gerencia o roteamento das requisições.
- `utils`: Funções e constantes utilitárias (como métodos HTTP).

## 📡 Endpoints

### 1. Listar Episódios

Retorna todos os episódios disponíveis categorizados.

- **URL**: `/api/list`
- **Método**: `GET`
- **Resposta**:

```json
[
  {
    "videoId": "fHPk5LZVcmc",
    "podcastName": "Flow Podcast",
    "episodeName": "RONNIE COLEMAN - Flow #523",
    "cover": "https://i.ytimg.com/vi/fHPk5LZVcmc/maxresdefault.jpg",
    "link": "https://www.youtube.com/watch?v=fHPk5LZVcmc",
    "category": ["fitness", "bodybuilder"]
  }
]
```

### 2. Filtrar Episódios

Filtra episódios pelo nome do podcast.

- **URL**: `/api/podcasts?p={nome_do_podcast}`
- **Método**: `GET`
- **Exemplo**: `/api/podcasts?p=FlowPodcast`

## 🛠️ Como Executar

1. **Clone o repositório:**

   ```bash
   git clone https://github.com/pablo-monteiro/podcast-manager.git
   cd podcast-manager
   ```

2. **Instale as dependências:**

   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente:**
   Crie um arquivo `.env` na raiz do projeto (ou edite o existente):

   ```env
   PORT=3333
   ```

4. **Inicie o servidor em modo de desenvolvimento:**

   ```bash
   npm run dev
   ```

5. **Acesse via browser ou Insomnia/Postman:**
   `http://localhost:3333/api/list`
   `http://localhost:3333/api/podcasts?p=`

---

Desenvolvido por **Pablo Monteiro** durante o módulo de Node.js na DIO.
