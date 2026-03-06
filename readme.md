# Podcast Manager

### Descrição

um app ao estilo netflix, aonde eu posa centralizar diferentes episódios podcasts separados por categoria.

### Domínio

Podcasts feitos em vídeo

### Features

- Listar os episódios podcasts em sessões de categorias
  - [saúde, fitness, mentalidade, humor]
- Filtrar episódios por nome de podcast

### Como vou implementar

- Listgar os episódios podcasts em sessões de categorias
  Vou retornar em uma api rest o: nome do podcast, nome do episódio, imagem de capa, link.

```js
[
  {
    videoId: "fHPk5LZVcmc",
    podcastName: "Flow Podcast",
    episodeName: "RONNIE COLEMAN - Flow #523",
    cover: "https://i.ytimg.com/vi/fHPk5LZVcmc/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=fHPk5LZVcmc",
    category: ["fitness", "bodybuilder"],
  },
  {
    videoId: "MUogXEAt9_U",
    podcastName: "Flow Podcast",
    episodeName: "JULIO BALESTRIN E RICHARD RASMUSSEN - Flow #450",
    cover: "https://i.ytimg.com/vi/MUogXEAt9_U/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=MUogXEAt9_U",
    category: ["fitness", "bodybuilder"],
  },
];
```
