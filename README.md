# RB Reboques & Soldas · Site institucional

Site da empresa (React + Vite), com as mesmas cores do painel de orçamentos. Não mostra valores: quem quer preço vai para a aplicação de orçamento em PDF.

## Seções

- **Topo fixo** com menu que destaca a seção visível, menu em tela cheia no celular e botão "Orçamento em PDF".
- **Abertura** com a frase da marca e faíscas de solda animadas que seguem o mouse ou o dedo.
- **Pilares**: Qualidade, Segurança, Agilidade.
- **Serviços**: 5 cartões (Engates, Carretinhas, Peças e acessórios, Manutenção e reforma, Solda). Cada um abre uma janela com os itens, sem preço.
- **Carretinhas**: escolha uma das 8 medidas e veja a planta em escala, mais o que vem incluso.
- **Como funciona o orçamento**: 3 passos e uma faixa com o link da aplicação.
- **Dúvidas frequentes** em sanfona.
- **Contato**: endereço (com "Como chegar"), telefone, WhatsApp, e-mail e mapa do Google.
- **Rodapé**, botão flutuante de WhatsApp e botão de voltar ao topo.

## Como rodar

```powershell
npm install      # uma vez
npm run dev      # http://localhost:5190
npm run build    # gera dist/
npm run preview  # serve o dist/
```

## Onde editar

| Arquivo | O quê |
|---|---|
| [`src/config.js`](src/config.js) | Contatos, textos dos serviços, medidas das carretinhas, passos e dúvidas |
| `.env` ([modelo](.env.example)) | `VITE_ORCAMENTO_URL`: endereço da aplicação de orçamento |
| [`src/styles.css`](src/styles.css) | Cores (mesmas do painel: `--accent` âmbar sobre fundo escuro) e layout |
| [`public/assets/`](public/assets) | Logos e favicon |

Os botões de orçamento abrem https://rbreboques.lauds.tech/. Para trocar, defina `VITE_ORCAMENTO_URL`.

## Publicar no Coolify

1. *New Resource → Repository*, aponte para este repositório, branch `main`, **Build Pack: Dockerfile**, porta `80`.
2. (Opcional) Em *Environment Variables*, crie `VITE_ORCAMENTO_URL` como **Build Variable** para trocar o endereço do orçamento.
3. Configure o domínio e faça o deploy.
