# Atende Franca: página comercial que capta cliente (design curto)

Data: 27/11/2026. Status: aguardando aprovação do Victor. Nada foi implementado.

## Intenção e porquê
O Victor precisa de uma carta de apresentação para abordar donos de negócio em Franca e região. A página publicada (https://atende-ai-franca.netlify.app/) é visualmente forte, mas hoje não capta nenhum contato e tem imagens repetidas e mal encaixadas. O nome **Atende Franca** está decidido (27/11/2026) e não se reabre.

## Objetivos
1. A página recebe contato real: botão de WhatsApp e formulário que chega ao Victor.
2. Os bugs conhecidos somem, sem tocar no visual.
3. Cada função tem uma imagem só, sem repetir, e nenhuma imagem com texto embutido sai cortada.
4. Bina, Samuel e Luma continuam como elenco (decisão do Victor, 27/11/2026).

## Não objetivos
- Redesenhar, trocar cores, trocar personagens ou refatorar (o `AGENTS.md` do projeto proíbe sem pedido específico).
- Adotar o elenco novo (cartum escuro, estilo Toolzz) que o Victor gerou. Fica fora desta página.
- Preço, depoimento, número de cliente ou logo de cliente. Nada disso existe e não se inventa.
- Publicar. Só com aprovação explícita dele.

## Anti-objetivos (falha mesmo que "funcione")
- Perder a galeria 3D de cenários no celular (o Victor quer preservar).
- Prometer na página algo que o produto ainda não faz (voz, WhatsApp, agenda e CRM são demonstração).
- Dependência ou script novo sem necessidade comprovada.

## Restrições
- Fonte de verdade: `site/`. Trabalho numa branch (`comercial-contato`); o commit `v1.0-golden` e `backups/` ficam intactos.
- Netlify: o Victor publica, ou aprova antes de eu publicar. Notificação por e-mail do formulário se configura no painel do Netlify, por ele.
- Verificar desktop e celular antes de dizer "pronto".

## Abordagens consideradas
- **A. Ajuste cirúrgico no que existe (escolhida).** Contato, bugs, imagens. Menor risco, entrega rápida, respeita o `AGENTS.md`.
- B. Encurtar a página de ~35 seções para ~10. Vende melhor, mas é redesenho de conteúdo e estrutura. Fica para depois, se a A não bastar.
- C. Reconstruir em React/Next. Desnecessário para uma página estática.

## O que foi decidido pelo Victor
- Nome: Atende Franca.
- Elenco: Bina, Samuel, Luma.

## Minhas decisões (marcadas como minhas, a corrigir)
1. **Contato:** botão de WhatsApp (`wa.me` com mensagem pronta) no cabeçalho, no hero e no rodapé. O formulário de briefing passa a enviar pelo Netlify Forms; o download de `.txt` sai. Estado de "enviado" visível.
2. **Bugs:** corrigir o alvo `.sites` do ScrollTrigger, a `<img>` de `src` vazio, os 3 `alt` ausentes e os links do menu que apontam todos para `#conversa` e `#central`; mais a lista de bugs de celular que o Victor passar.
3. **Imagens:** uma imagem por função. O menu grande deixa de usar as fotos das seções como miniatura e usa a família de 21 ícones SVG que já existe. Imagens com texto embutido (por exemplo `people-reference`) usam enquadramento que não corta, ou versão sem texto.
4. **Bina:** é a mulher de tailleur teal (a documentação mestra a define assim). O robô sai das seções visíveis; os arquivos ficam em `assets/`. A cena Bina Voice precisa de conferência visual depois.
5. **Arquivos sem uso (14):** não apagar; só listar.

## Pendente do Victor
- WhatsApp com DDD (e e-mail, se quiser mostrar).
- Lista de bugs que ele vê, principalmente no celular.
- Confirmar que Bina é a mulher e o robô sai.

## Fica para o construtor
Escolha dos pontos exatos de cada botão, texto da mensagem pronta do WhatsApp (sem promessa de prazo ou preço), nomes das imagens finais e como organizar `assets/`.
