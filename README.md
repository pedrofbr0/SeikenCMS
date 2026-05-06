# Lucas Rodrigues Portfolio CMS

Strapi CMS para gerenciar perfil, projetos, imagens, experiências e ferramentas do portfólio de Lucas Rodrigues.

## Stack

- Strapi 5
- TypeScript
- SQLite local em desenvolvimento
- REST API consumida pelo frontend Nuxt
- Content types versionados em `src/api`

## Rodar localmente

```bash
npm install
npm run develop
```

Admin local: `http://localhost:1337/admin`.

No primeiro acesso, crie o usuário administrador no formulário do Strapi. Depois disso, use o painel para editar conteúdo em **Content Manager**.

## Variáveis de ambiente

Use `.env.example` como referência. Para desenvolvimento local, o projeto já espera:

```bash
HOST=0.0.0.0
PORT=1337
DATABASE_CLIENT=sqlite
DATABASE_FILENAME=.tmp/data.db
STRAPI_AUTO_SEED=true
```

`STRAPI_AUTO_SEED=true` tenta criar conteúdo inicial e liberar leitura pública para o frontend. Em produção, use `false` e configure permissões manualmente ou via API token.

## Content types implementados

- `Project`: projetos, renders, galerias, softwares e SEO.
- `Experience`: experiências profissionais.
- `Skill`: softwares e ferramentas.
- `Profile`: perfil, resumo, contatos e imagens principais.

Os schemas estão em:

```txt
src/api/project/content-types/project/schema.json
src/api/experience/content-types/experience/schema.json
src/api/skill/content-types/skill/schema.json
src/api/profile/content-types/profile/schema.json
```

## Como usar no painel

1. Acesse `http://localhost:1337/admin`.
2. Crie o primeiro administrador.
3. Vá em **Content Manager**.
4. Edite o **Single Type > Profile** com dados reais.
5. Cadastre projetos em **Collection Types > Project**.
6. Faça upload das imagens em `coverImage` e `gallery`.
7. Clique em **Publish** nos conteúdos que devem aparecer no frontend.

## Permissões públicas

Para o frontend consumir sem token:

1. Vá em **Settings > Users & Permissions Plugin > Roles**.
2. Abra a role **Public**.
3. Libere `find` e `findOne` para `Project`, `Experience`, `Skill` e `Profile`.
4. Salve.

O seed automático tenta fazer isso no desenvolvimento local, mas a configuração manual é a forma mais transparente para produção.

## Endpoints úteis

- `http://localhost:1337/api/profile?populate[profileImage]=true&populate[heroImage]=true`
- `http://localhost:1337/api/projects?populate[coverImage]=true&populate[gallery]=true`
- `http://localhost:1337/api/experiences`
- `http://localhost:1337/api/skills`

## Documentação

- Content types: `docs/strapi-content-types.md`
- Guia de população: `docs/cms-population-guide.md`
- Docs oficiais Strapi: https://docs.strapi.io/cms/quick-start
