# Lista de Super-Heróis

Pequena aplicação web que consome a API pública de super-heróis e exibe uma grade com o nome e a imagem de cada herói.

Arquivos gerados:
- `index.html` — página principal (HTML)
- `styles.css` — estilos (CSS)
- `app.js` — lógica JavaScript para buscar a API e renderizar os cards

Como executar localmente:
1. Abra a pasta do projeto no seu computador.
2. Dê um duplo clique em `index.html` para abri-lo no navegador. A página buscará os dados da API e exibirá os heróis.

Como publicar no GitHub Pages:
1. Crie um repositório público no GitHub.
2. Na sua máquina, na pasta do projeto, execute os comandos a seguir (PowerShell):

```powershell
cd 'C:\Users\lipes\OneDrive\Desktop\entrega trab'
git init
git add .
git commit -m "Entrega: lista de super-heróis"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/SEU_REPO.git
git push -u origin main
```

3. No GitHub, vá em Settings → Pages e selecione a branch `main` (pasta `/`) para publicar. O link será mostrado nessa página.

Critérios atendidos
- Lista todos os super-heróis com nome e imagem.
- Layout organizado com `div` para cada card.

Observações
- A pesquisa filtra por nome em tempo real.
- A API é pública e a página precisa de internet para carregar os dados.
- Se preferir, posso adicionar paginação, placeholders de carregamento ou gerar um `.gitignore` antes do push.

Boa entrega!