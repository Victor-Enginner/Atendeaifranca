# Demonstração de segunda-feira: Atende Franca + Bina

Estado verificado em 28/11/2026.

## O que está no ar e funcionando

| Peça | Onde | Estado |
|---|---|---|
| Site | https://atende-ai-franca.netlify.app | Publicado automaticamente pelo GitHub (`Atendeaifranca`, `main`, pasta `site`). Sem erros no console, sem imagens quebradas, ok no celular. |
| Bina (voz) | https://bina-voz.onrender.com | Ligação real testada pela Render: resposta em ~1,5 s. Modo atual: cascata (Groq + ElevenLabs Flash). |
| Áudio na rede | Metered (TURN) | Funcionando. Plano grátis de 500 MB. |
| Legendas ao vivo | Widget | Novas: mostram o que o cliente fala e o que a Bina responde durante a ligação. |
| Privacidade, termos, 404 | Site | No ar. |

## Antes da reunião (em ordem)

1. **Ativar o Gemini Live na Render** (conversa natural; Bina com voz Leda). Em `bina-voz` → Environment → Edit, adicionar:
   - `GOOGLE_API_KEY` = a chave do Google AI Studio (a mesma que está em `voz-agentes/bot/.env`);
   - `MODO_VOZ` = `gemini`.
   Clicar em **Save, rebuild and deploy**. Testado localmente: resposta em 1,2 s.
   Para voltar ao modo antigo, basta trocar `MODO_VOZ` para `cascata`.
2. **Acordar a Bina 5 minutos antes**: abrir https://bina-voz.onrender.com/saude e esperar `{"ok":true}`.
   No plano grátis ela dorme após 15 min sem uso (a 1ª ligação leva ~50 s).
   Solução definitiva: plano **Starter da Render (US$ 7/mês)**, que também deixa o processamento mais rápido.
3. **Fazer uma ligação de ensaio** no navegador que vai usar na reunião (Chrome), com o microfone real.
   Se a Bina não ouvir, usar o seletor de microfone do widget (seta ao lado do microfone).
4. **Trocar a chave do Groq** (ela apareceu num print). Gerar nova em console.groq.com e atualizar na Render.

## Roteiro sugerido da demonstração (5 minutos)

1. Abrir o site e mostrar o hero com a equipe (Bina, Samuel e Luma).
2. Clicar no botão verde de ligar (canto inferior direito) e conversar com a Bina como se fosse um cliente:
   "Tenho uma clínica de estética e perco cliente que manda mensagem à noite."
3. Mostrar as legendas aparecendo e os botões "Ver proposta", "Agendar" e "Falar com pessoa".
4. Clicar em "Navegar enquanto conversa" e rolar o site com a ligação ativa.
5. Fechar mostrando a seção de contato e o WhatsApp.

## Depois de pagar o ElevenLabs

- No modo cascata, trocar `ELEVENLABS_VOICE_ID` para a Keren (`33B4UnXyTNbgLmdEDh5P`).
- No modo Gemini, a voz é do Google (Leda); a do ElevenLabs não é usada.

## Pendências que dependem de você

- Aprovar o "despertador" automático no GitHub (bloqueado pelo sistema de permissões; precisa do seu ok).
- CNPJ e razão social na Política de Privacidade.
- Trocar a chave do Groq.
