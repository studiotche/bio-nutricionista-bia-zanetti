# Nutricionista Bia Zanetti — Página de Bio

Página de links (bio do Instagram) estática, pensada para o celular, da **Beatriz (Bia) Zanetti**, nutricionista formada pela UFCSPA, com consultório no Bom Fim, em Porto Alegre/RS, e atendimento online. A página tem foto, nome e botões (WhatsApp, consulta online, rota, Instagram e e-mail), seguidos de áreas de atuação, planos de saúde, Sobre, depoimento, endereço com mapa e dúvidas frequentes. Tem dados estruturados (Schema.org) e prévia de link própria.

Base: a bio da Sandra Fagundes ([studiotche/bio-nutricionista-sandra-fagundes](https://github.com/studiotche/bio-nutricionista-sandra-fagundes)), já com as melhorias da bio da Luanda Conrado: carrossel de depoimentos, fundo de folhas nas seções, cartões com o ícone na frente do título, títulos centralizados e fontes com `font-display: swap`. Com um só depoimento, o carrossel mostra o cartão centralizado e esconde setas e bolinhas.

## Identidade visual

Verde-eucalipto, a partir do 🌿 da bio do Instagram dela:

| Uso | Token | Cor |
| --- | --- | --- |
| Botão principal e destaques | `--terracotta` | `#2F6B55` |
| Segundo botão (consulta online) | `--sage-dark` | `#4E6E5E` |
| Demais botões e seções em menta | `--mint` | `#E4EEE6` |
| Bloco "Sobre" | `--block` | `#2C4A3E` |
| Cartões e ícones | `--sand-deep` | `#DCE8DF` |
| Fundo | `--sand` | `#F6F4EE` |
| Texto | `--ink` | `#1F2A24` |

Todos os textos passam no contraste AA (4,5:1).

## Conteúdo

Todos os dados estão em `src/data/site.ts`. Fontes usadas:

- Perfil no Google ("Nutricionista Bia Zanetti"): endereço (Av. Osvaldo Aranha, 1022, sala 1402, Baltimore Office Park, Bom Fim), telefone, acessibilidade, formas de pagamento, nota 5,0 com 1 avaliação e o depoimento.
- Instagram [@nutribiazanetti](https://www.instagram.com/nutribiazanetti/): "Nutricionista formada pela UFCSPA", WhatsApp (51) 99632-0065, e-mail nutribeazanetti@gmail.com e atendimento em consultório e online.
- Informado pela profissional (dez/2026): planos de saúde SulAmérica e CAF RBS.
- Informado pelo estúdio (dez/2026): horários (segunda a sexta, 8h15 às 12h).

## Imagens que mudam por cliente

Em `public/assets/images/`:

| Imagem | Arquivo | Tamanho |
| --- | --- | --- |
| Foto do topo (no consultório, de jaleco), enviada pelo estúdio | `hero-bia-zanetti.webp` | 960×845 |
| Prévia de link (Open Graph) | `og-bia-zanetti.webp` | 1200×630 |
| Favicon (monograma "BZ") | `favicon-bia-zanetti.webp` | 192×192 |
| Logos dos planos de saúde (arquivos oficiais) | `plano-sulamerica.webp`, `plano-caf-rbs.webp` | — |
| Folhas do fundo (máscara) | `folhas-esquerda/direita-bia-zanetti.webp`, `folha-bia-zanetti.webp` | — |

## Pendências

- **CRN-2:** não aparece no Google nem no Instagram (campo `crn` vazio).
- **Áreas de atuação:** os textos são uma base de nutrição clínica; confirmar as especialidades com ela.
- **E-mail:** o Instagram traz "nutribeazanetti@gmail.com" (com "bea"); confirmar a grafia.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

O deploy no GitHub Pages roda pelo workflow `.github/workflows/astro.yml` a cada push na `main` (em Settings → Pages, a fonte precisa estar em "GitHub Actions").
