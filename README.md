# LIAMAD — Laboratório de Inteligência Artificial, Matemática Aplicada e Dados

Site institucional do LIAMAD, iniciativa do Grupo de Pesquisa em Matemática Aplicada e Álgebra (GPMAT) do IFG Câmpus Goiânia.

Site estático: HTML, CSS e JavaScript puros, sem etapa de build.

## Estrutura

```
index.html            página completa (conteúdo, estilos e scripts)
assets/img/           fotos, logos e figuras
assets/fonts/         fontes STIX Two Text (títulos) e Public Sans (texto), em woff2
vercel.json           configuração do Vercel
```

## Rodar localmente

Abra `index.html` no navegador, ou sirva a pasta:

```bash
python3 -m http.server 8000
# acesse http://localhost:8000
```

## Deploy no Vercel

1. Envie esta pasta para um repositório no GitHub.
2. No Vercel: **Add New → Project → Import** o repositório.
3. Framework Preset: **Other**. Build Command: vazio. Output Directory: `.` (raiz).
4. Clique em **Deploy**. Cada `git push` na branch principal publica uma nova versão.

## Onde editar

- **Projetos:** array `P` no `<script>` do final do `index.html` (título, resumo, parceiro e o texto do "Saiba mais").
- **Reconhecimentos:** seção `id="reconhecimentos"` (cada `<article class="slide">` é um prêmio).
- **Equipe:** seção `id="equipe"`; fotos em `assets/img/p_*.jpg` (quadradas, 340×340).
- **Contato:** seção `id="contato"` e rodapé.

## Pendências de conteúdo

- Foto da Profa. Karoline Victor Fernandes.
- Projeto com o MAPA/SDI: nome oficial, vigência e resultados.
- Projeto DATASUS: bases utilizadas e resultados parciais.
