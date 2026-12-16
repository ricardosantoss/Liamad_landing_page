# LIAMAD — site

Site do Laboratório de Inteligência Artificial, Matemática Aplicada e Dados (IFG Câmpus Goiânia).

Site estático (HTML, CSS e JavaScript, sem etapa de build). O conteúdo fica em arquivos JSON na pasta `content/` e é editado pelo **Pages CMS**, sem mexer em código.

## Como editar fotos e textos (sem programar)

1. Acesse **https://app.pagescms.org** e entre com a conta do GitHub (ou pelo e-mail que recebeu o convite).
2. Abra o projeto **Liamad_landing_page**.
3. No menu à esquerda escolha o que editar:
   - **Equipe**: nome, titulação, descrição, Lattes, foto e enquadramento da foto.
   - **Reconhecimentos**: prêmios do carrossel, com foto.
   - **Projetos**: cards e o texto do "Saiba mais".
   - **Áreas de atuação**, **Apoio (logos)** e **Abertura e contato**.
4. Clique em **Save**. O Vercel publica a nova versão sozinho em cerca de um minuto.

### Dicas para fotos

- **Equipe:** qualquer foto serve; o site recorta em quadrado. Se o rosto ficar cortado, troque o campo **Enquadramento da foto** (Topo, Centro ou Base). Prefira fotos com pelo menos 600 px de largura e até 3 MB.
- **Reconhecimentos:** a foto aparece inteira, sobre um fundo desfocado dela mesma; pode ser em pé ou deitada.
- Use nomes de arquivo simples (ex.: `karoline.jpg`).

### Convidar alguém para editar

No Pages CMS, abra o projeto, vá em **Collaborators → Invite collaborator** e informe o e-mail da pessoa. Ela não precisa de conta no GitHub; entra com o e-mail convidado. Para remover o acesso, apague o convite na mesma tela.

## Estrutura

```
index.html                 estrutura da página
assets/css/estilo.css      visual
assets/js/site.js          monta a página a partir de content/*.json
                           (o "Saiba mais" usa a biblioteca marked, carregada do jsDelivr)
assets/fonts/              STIX Two Text (títulos) e Public Sans (texto)
assets/img/                fotos e logos (todas na mesma pasta)
content/*.json             todo o conteúdo editável
.pages.yml                 configuração do Pages CMS
vercel.json                cabeçalhos de cache no Vercel
```

## Rodar localmente

O conteúdo é carregado por `fetch`, então é preciso um servidor (abrir o `index.html` direto no navegador não funciona):

```bash
python3 -m http.server 8000
# acesse http://localhost:8000
```

## Deploy no Vercel

1. No Vercel: **Add New → Project → Import** este repositório.
2. Framework Preset: **Other**. Build Command: vazio. Output Directory: vazio (raiz).
3. **Deploy**. Cada alteração salva pelo Pages CMS (ou cada `git push`) publica uma nova versão.

## Pendências de conteúdo

- Foto da Profa. Karoline Victor Fernandes.
- Projeto com o MAPA/SDI: nome oficial, vigência e resultados.
- Projeto DATASUS: bases utilizadas e resultados parciais.
- Confirmar o número de WhatsApp da coordenação.
