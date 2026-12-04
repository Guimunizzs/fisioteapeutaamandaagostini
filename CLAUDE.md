# Site institucional: Amanda Agostini, Fisioterapia Esportiva

Site de uma página (one-page) para profissional de saúde. Este projeto também é o **modelo base** para os próximos clientes (nutricionistas, fisioterapeutas, clínicas): ao duplicar para outro cliente, siga as mesmas regras de design, SEO e movimento descritas aqui.

## Stack
- HTML + CSS + JavaScript puro. Sem framework, sem build, sem dependências.
- `index.html`: todo o conteúdo e o SEO.
- `css/style.css`: todo o visual. **As cores da marca ficam no bloco `:root` no topo.**
- `js/main.js`: animações de rolagem, menu ativo e linha do tempo.
- `assets/img/`: fotos, logo e favicon.
- Para visualizar localmente: `npx serve .` ou `python3 -m http.server 8000` e abrir `http://localhost:8000`.

## Cliente
- **Nome:** Amanda Agostini
- **Profissão:** Fisioterapeuta Esportiva
- **Foco:** reabilitação e dor do dia a dia (maioria dos pacientes não é atleta), com atendimento também a CrossFit e esportes coletivos
- **Posicionamento:** "Volte a se mover sem conviver com a dor." Fisioterapia e reabilitação para pessoas comuns e atletas.
- **Diferencial:** ela também é atleta e compete no CrossFit (reforço de credibilidade, não o público único).
- **Tom de voz:** próximo, direto e claro, sem jargão. Linguagem de atleta só pontual. Usar "você".

## Informações provisórias (TROCAR)
Todos os pontos estão marcados com `TROCAR` no código. Rode `grep -n "TROCAR" index.html` para listar.

| Item | Valor provisório | Onde aparece |
|---|---|---|
| WhatsApp | `5500000000000` | todos os links `wa.me` (buscar e substituir) |
| CREFITO | `CREFITO-0 000000-F` | selo do hero e rodapé |
| Endereço | `Rua Exemplo, 000 – Bairro, Cidade · UF` | seção Atendimento + JSON-LD |
| Instagram | `instagram.com/usuario` | rodapé + JSON-LD (`sameAs`) |
| Domínio | `www.amandaagostini.com.br` | canonical, og:url, og:image, JSON-LD, sitemap.xml, robots.txt |
| Mapa | (vazio) | div `.map`: colar o iframe do Google Maps |
| História / formação | texto genérico | seção Sobre |
| Depoimentos | cards tracejados de exemplo | seção Pacientes. **Nunca publicar os textos provisórios** |
| Convênio | resposta em aberto | última pergunta do FAQ |
| Cidade no SEO | ausente | `<title>` e `meta description`: incluir quando tiver |

Ao trocar uma informação no HTML, trocar também no JSON-LD (`<script type="application/ld+json">`) para os dados baterem.

## Fotos
Coloque as fotos em `assets/img/` com **exatamente** estes nomes. Enquanto a foto não existe, aparece um fundo listrado com o nome do arquivo esperado.

| Arquivo | O que é | Proporção | Tamanho sugerido |
|---|---|---|---|
| `hero.jpg` | Amanda competindo (foto principal do topo) | 4:5 vertical | 1200×1500 |
| `sobre.jpg` | Amanda atendendo um paciente | 4:5 vertical | 1000×1250 |
| `competicao.jpg` | Outra foto competindo (a menor, sobreposta) | 1:1 quadrada | 800×800 |
| `consultorio.jpg` | Espaço de atendimento | 16:10 horizontal | 1400×875 |
| `og-image.jpg` | Prévia ao compartilhar no WhatsApp/Instagram | 1200×630 | 1200×630 |
| `logo.png` | Logo com fundo transparente (já incluída) | — | — |
| `favicon.png` | Ícone da aba (já incluído) | 1:1 | 192×192 |

Ao receber fotos novas:
1. Converter/comprimir para JPG ou WebP com no máximo ~300 KB cada (ex.: `npx @squoosh/cli` ou `sharp`).
2. Manter os nomes da tabela. Se mudar o nome, atualizar o `src` no HTML.
3. Escrever um `alt` descritivo e real para cada foto (já existem alts prontos no HTML; ajustar se a foto mudar).
4. Se a foto do hero tiver o rosto descentralizado, ajustar `object-position` em `.photo img`.

## Identidade visual
Cores tiradas da logo (degradê laranja → vermelho-alaranjado sobre fundo pêssego):

- `--accent: #EC5B24` laranja principal
- `--accent-2: #F5891F` laranja claro (topo do degradê)
- `--accent-3: #DE4529` vermelho-alaranjado (base do degradê)
- `--accent-soft: #FCE1CC` pêssego
- `--bg: #FAF4EC` fundo creme
- `--ink: #111113` texto e seções escuras

Tipografia (Google Fonts):
- **Inter Tight** (400–700) para tudo, com letter-spacing negativo nos títulos.
- **Instrument Serif itálico** só para a palavra ou frase de destaque no fim dos títulos (classe `.serif`, com o degradê da marca). Regra: **no máximo um trecho em serif por título**.

Padrões visuais do modelo:
- Menu em pílula flutuante, com o item da seção atual destacado.
- Títulos grandes com uma parte em itálico serifado colorido.
- Palavra gigante vazada ao fundo do hero ("MOVIMENTO").
- Selos flutuantes ao redor da foto principal.
- Faixa preta inclinada com especialidades rolando.
- Cantos bem arredondados (22–32px), muito respiro entre seções.
- Alternância de fundos: creme → branco → preto → creme, para dar ritmo.

## Movimento
Inspirado em sites modernos de agência, mas **contido**: é site de saúde, o paciente precisa sentir confiança, não "página de venda".

- Entrada do hero em sequência (classe `.hero__in` com `--d` para o atraso).
- Blocos aparecem ao rolar (classe `.reveal`; `--d` cria o efeito cascata).
- Faixa rolando (`.marquee`), selos flutuando, brilho passando nos cards no hover.
- Linha do tempo de "Como funciona" que se preenche com a rolagem.
- `prefers-reduced-motion` desliga tudo. **Manter sempre.**
- Não usar: glitch, parallax pesado, carrosséis automáticos, vídeos de fundo pesados, bibliotecas de animação (GSAP/AOS) sem necessidade.

## SEO (checklist obrigatório para todo cliente)
- [x] Um único `<h1>`; cada seção com `<h2>`; cards com `<h3>`.
- [x] `<title>` com até ~60 caracteres: Nome | Especialidade (+ cidade quando houver).
- [x] `meta description` com até ~155 caracteres, com especialidade e público.
- [x] `canonical`, Open Graph e `twitter:card`.
- [x] JSON-LD `Physiotherapy` (para nutricionista usar `Dietitian` ou `MedicalBusiness`; para clínica, `MedicalClinic`).
- [x] `alt` descritivo em todas as imagens; `width`/`height` definidos; `loading="lazy"` fora do topo.
- [x] `lang="pt-BR"`, `robots.txt`, `sitemap.xml`.
- [ ] Incluir a cidade no title, na description e no texto (busca local: "fisioterapeuta esportiva em [cidade]").
- [ ] Adicionar JSON-LD `FAQPage` com as perguntas do FAQ depois que as respostas forem confirmadas.
- [ ] Incorporar o Google Maps e criar/otimizar o **Perfil da Empresa no Google** com o mesmo nome, endereço e telefone do site.
- [ ] Testar no PageSpeed Insights (meta: 90+ no celular) e no Rich Results Test do Google.
- [ ] Enviar o `sitemap.xml` no Google Search Console após publicar.

## Regras éticas (COFFITO / conselhos de saúde)
- Sempre exibir nome completo e número do CREFITO.
- Não prometer cura nem resultado garantido ("acabe com a dor em 3 sessões" é proibido).
- Não usar fotos de "antes e depois" de pacientes.
- Não divulgar preços promocionais nem sorteios de consulta.
- Depoimentos só reais e com autorização do paciente. Nunca inventar.
- Para nutricionistas valem as regras do CFN/CRN; para clínicas, exibir o responsável técnico.

## Ao duplicar para um novo cliente
1. Copiar a pasta inteira.
2. Trocar as cores no `:root` pelas da logo do cliente.
3. Trocar textos, `TROCAR`, JSON-LD (tipo de negócio certo), domínio e fotos.
4. Ajustar a palavra gigante do hero e a faixa de especialidades.
5. Revisar o checklist de SEO e as regras éticas da profissão.
