# ASTROS QUIZ

Quiz independente para uso pessoal em gravações de vídeo.

## Funcionalidades
- Rodadas de 5 a 30 perguntas.
- Quatro alternativas (A, B, C e D).
- Gabarito escondido até clicar em **Revelar resposta**.
- Perguntas sorteadas sem repetição dentro da rodada.
- Proporção planejada de 70% perguntas tradicionais e 30% atualidades.
- Layout responsivo, pensado para computador e tela cheia.

## Publicação no GitHub Pages
1. Abra **Settings → Pages**.
2. Em **Build and deployment**, selecione **GitHub Actions**.
3. O workflow deste repositório publica o conteúdo automaticamente a cada push na branch `main`.
4. Acesse a URL apresentada na área Pages após a primeira implantação.

## Banco de perguntas e atualidades
As perguntas estão em `app.js` no array `QUESTIONS`. Cada item contém tipo, dificuldade, categoria, enunciado, quatro alternativas, índice da resposta e explicação. Itens de atualidades também incluem fonte e URL.

**Importante:** esta primeira versão é estática. As questões de atualidades foram pesquisadas e verificadas na preparação desta versão, com fontes e datas indicadas. O site não realiza pesquisas nem gera novas perguntas em tempo real durante uma partida. Para atualização automática real será necessário conectar um serviço externo de busca/IA com uma chave mantida fora do código público (por exemplo, em um backend ou GitHub Actions Secrets). Não coloque chaves privadas em arquivos publicados no GitHub Pages.

## Fontes usadas para a seleção inicial de atualidades
- YouTube Brasil — retrospectiva de temas, criadores e músicas de 2026 (03/12/2026): https://blog.youtube/intl/pt-br/culture-and-trends/os-principais-criadores-musicas-e-temas-em-alta-no-youtube-no-brasil-em-2026/
- TikTok Newsroom — tendências e momentos de 2026 (04/12/2026): https://newsroom.tiktok.com/tiktok-revela-as-tendncias-e-os-momentos-que-marcaram-2026-no-brasil-e-no-mundo?lang=pt-BR

## Observação editorial
As perguntas são originais e inspiradas no formato de quiz de programas de auditório. Não foi copiado um banco proprietário de programas de televisão.
