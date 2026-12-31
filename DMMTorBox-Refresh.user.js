// ==UserScript==
// @name         DMM × TorBox Enhanced
// @namespace    kelvin.torbox.webdav
// @version      1.2.1
// @homepageURL  https://github.com/XkelvinX/DMM-X-TorBox-Refresh
// @updateURL    https://raw.githubusercontent.com/XkelvinX/DMM-X-TorBox-Refresh/main/DMMTorBox-Refresh.user.js
// @downloadURL  https://raw.githubusercontent.com/XkelvinX/DMM-X-TorBox-Refresh/main/DMMTorBox-Refresh.user.js
// @description  Sincroniza a API key do TorBox no DMM, adiciona filtros TRaSH Guides, Dolby Vision e HDR10+, acompanha torrents, Usenet e WebDL, controla downloads/fila, abre no Infuse, consulta MediaInfo do DMM e atualiza o WebDAV.
// @icon         data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22bg%22%20cx%3D%2225%25%22%20cy%3D%2215%25%22%20r%3D%2290%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%231e293b%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23111827%22%2F%3E%3C%2FradialGradient%3E%3CradialGradient%20id%3D%22glow%22%20cx%3D%2250%25%22%20cy%3D%2248%25%22%20r%3D%2248%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2322d3ee%22%20stop-opacity%3D%220.18%22%2F%3E%3Cstop%20offset%3D%2255%25%22%20stop-color%3D%22%236366f1%22%20stop-opacity%3D%220.1%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23111827%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%222%22%20y1%3D%224%22%20x2%3D%2222%22%20y2%3D%2220%22%20gradientUnits%3D%22userSpaceOnUse%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2322d3ee%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%236366f1%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20x%3D%220.3%22%20y%3D%220.3%22%20width%3D%2223.4%22%20height%3D%2223.4%22%20rx%3D%225.2%22%20fill%3D%22url(%23bg)%22%2F%3E%3Crect%20x%3D%220.3%22%20y%3D%220.3%22%20width%3D%2223.4%22%20height%3D%2223.4%22%20rx%3D%225.2%22%20fill%3D%22url(%23glow)%22%2F%3E%3Crect%20x%3D%220.3%22%20y%3D%220.3%22%20width%3D%2223.4%22%20height%3D%2223.4%22%20rx%3D%225.2%22%20stroke%3D%22rgba(255%2C255%2C255%2C0.12)%22%20stroke-width%3D%220.6%22%2F%3E%3Cg%20transform%3D%22translate(2.4%202.4)%20scale(0.8)%22%20stroke%3D%22url(%23g)%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M6%2018A4.2%204.2%200%200%201%205.91%209.6A6.1%206.1%200%200%201%2018.09%209.6A4.2%204.2%200%200%201%2018%2018%22%20stroke-width%3D%221.85%22%2F%3E%3Cpath%20d%3D%22M12%2012.1%2015.46%2014.1%2012%2016.1%208.54%2014.1Z%22%20fill%3D%22url(%23g)%22%20fill-opacity%3D%220.32%22%20stroke%3D%22none%22%2F%3E%3Cpath%20d%3D%22M12%2012.1%2015.46%2014.1v4L12%2020.1l-3.46-2v-4Z%22%20stroke-width%3D%221.6%22%2F%3E%3Cpath%20d%3D%22M8.54%2014.1%2012%2016.1l3.46-2%22%20stroke-width%3D%221.45%22%2F%3E%3Cpath%20d%3D%22M12%2016.1v4%22%20stroke-width%3D%221.45%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E
// @match        https://torbox.app/*
// @match        https://www.torbox.app/*
// @match        https://debridmediamanager.com/*
// @match        https://www.debridmediamanager.com/*
// @run-at       document-end
// @inject-into  content
// @noframes
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_xmlhttpRequest
// @grant        GM_registerMenuCommand
// @grant        GM_addValueChangeListener
// @grant        GM_setClipboard
// @connect      api.torbox.app
// @connect      webdav.torbox.app
// @connect      torbox.app
// @connect      tb-cdn.cx
// @connect      tb-cdn.io
// @connect      tb-cdn.st
// @connect      tb-cdn.pw
// @connect      tb-cdn.sh
// @connect      tb-cdn.to
// @connect      tb-cdn.earth
// ==/UserScript==

/*
 * Fluxo: NZB e torrent enviados pelo DMM (nativamente) ou em torbox.app.
 * Não sobrescreve fetch/XHR da página: GM com privilégios roda isolado no wBlock atual.
 * No DMM, sincroniza automaticamente a API key do TorBox (localStorage['tb:apiKey'],
 * incluindo troca de conta) e adiciona os chips nativos de filtro TRaSH Guides, Dolby Vision e HDR10+.
 * Faz consultas enquanto a aba está visível; retoma ao voltar ao Safari.
 * Ao ocultar, conclui somente o ciclo já iniciado e o refresh dos itens prontos.
 * Sem novos ciclos/retries ocultos; tolerância de conclusão limitada a 60 s.
 * O iOS pode suspender a execução. Não é um serviço de background.
 * Primeira configuração: um refresh para sincronizar os arquivos já prontos.
 * Depois: novos arquivos disponíveis, inclusive os concluídos fora desta aba.
 * O refresh do servidor não força a varredura da biblioteca do Infuse.
 *
 * 1.2.1:
 *   - Restaura o botão Link em torrents de vídeo único em seeding (evitando perda de função
 *     após a deduplicação da aba Downloads).
 *   - Corrige reconcile() para recalcular pendingCount também quando performRefresh() devolve
 *     'unchanged' (caso outra aba tenha concluído o refresh durante a espera da trava).
 *   - Substitui os booleanos accountLoading/queuedLoading por sequências monotônicas
 *     (accountSeq/queuedSeq), evitando bloquear consultas logo após troca de API key.
 *   - Completa o foco por teclado em #tbwd-filter-menu (ArrowDown no chip e abertura via teclado
 *     focam o item ativo ou o primeiro; Escape devolve o foco ao chip).
 *   - Refina o acabamento sobre vidro fosco: abas em controle segmentado (sem linha atravessando
 *     a transparência), barra de seeding verde suave (45% opacidade), traduções adicionais em
 *     formatDownloadState() (cached/completed/downloaded/stalled) e botão limpar embutido no
 *     próprio campo MediaInfo para preservar largura em telas de 320 px.
 *
 * 1.2.0:
 *   - Alinha ao DMM atual (30/12/2026, main df60cb0): exclui a nova aba File Lockers (/lockers)
 *     de filtros e paginação automática (NON_FILTER_TAB_RE) e preserva filtros/TB ✓ ao alternar
 *     entre Torrents, Usenet, HTTP Streams e File Lockers.
 *   - Correções de estado e concorrência:
 *     * Desbloqueia e restaura botões em controlDownload() após concluir (Reanunciar mostra
 *       "Feito" por 1,4 s e restaura; demais ações liberam após 1,6 s caso o card permaneça).
 *     * Descarta respostas atrasadas em runLibrarySearch(), runMediaLookup(), fetchServerEvents(),
 *       fetchAccountInfo() e fetchQueued() usando sequências monotônicas e checagem de revision.
 *     * Restaura automaticamente o rótulo de "Copiar diagnóstico" após 1,8 s.
 *     * Evita cards duplicados de torrents em seeding na aba Downloads, adiciona ▶ Infuse /
 *       seletor de episódios e Range probe MKV/MP4 direto no card ativo em seeding e exibe
 *       pílula de cooldown_until da conta quando ativa.
 *   - Otimização: lê e valida stateNow() uma única vez por ciclo em reconcile() e performRefresh().
 *   - UI e acessibilidade:
 *     * Rótulos legíveis de estado (Seedando, Baixando, Pausado etc.), barra verde para seeding,
 *       aba ativa conectada sem emenda com filete superior centralizado, linhas do MediaInfo
 *       alinhadas à esquerda, botão limpar condicional no campo MediaInfo, color-scheme: dark,
 *       checkbox ciano, scrollbar fina, estado vazio refinado e prefers-reduced-motion completo.
 *     * Navegação por teclado (ArrowLeft/Right/Home/End) e aria-controls/labelledby no tablist,
 *       além de navegação por setas e devolução de foco no menu de filtros.
 *
 * 1.1.1:
 *   - Move o botão circular flutuante (#tbwd-control) para o canto inferior direito no DMM
 *     (right: 12px; bottom: 8px) e no TorBox (right: 10px), deixando livres Instant TB (Torrents),
 *     TorBox/NZB (Usenet) e a pílula nativa FloatingLibraryIndicator no desktop, com painel
 *     alinhado pela borda direita do botão.
 *   - Adiciona espaçamento inferior via CSS no DMM mobile/horizontal (56px + safe-area) para
 *     que o último card da lista role completamente acima do círculo sem criar nó extra no DOM.
 *   - Remove código legado de ancoragem em FloatingLibraryIndicator e otimiza autoClickShowMore():
 *     checa [data-testid="search-source-progress"] antes de varrer botões e zera a espera de
 *     350 ms por toast em telas <= 639 px (onde o DMM não exibe toasts de contagem).
 *
 * 1.1.0:
 *   - Alinha integralmente ao DMM atual (28/12/2026, main 5d3141b):
 *     * Atualiza altura mínima dos chips para min-h-6 (24 px, commit bef21cd), acompanhando
 *       ResolutionTokens, ReleaseSelects, TrackLanguageSelect, SearchTokens e AvailabilityTokens.
 *     * Ignora a nova aba HTTP Streams (/http) sem perder filtros ao alternar entre Torrents,
 *       HTTP e Usenet; reseta a paginação automática ao trocar ?episode= em séries/animes.
 *     * Reconhece o botão TorBox em audiobooks (/books) para boost de sondagem e cliques em
 *       qualquer chip nativo de disponibilidade mesmo quando TB ✓ está oculto.
 *   - Alinha ao TRaSH Guides (51ee012, 27/12/2026): adiciona chortle ao Radarr WEB Tier 02.
 *   - Alinha à TorBox API v1 (OpenAPI) e TorBox AI Skills:
 *     * Consulta a fila multi-tipo (torrent, webdl e usenet apenas em contas Pro/desconhecido)
 *       após obter o plano em /user/me.
 *     * Preserva ready real em torrents em seeding (uploading/stalledUP), exibe velocidade ↑ e
 *       oferece botão Parar seed (stop_seeding) para liberar slots sem apagar o item.
 *     * Adiciona append_name=true em requestdl, lê X-RateLimit-Reset como fallback de Retry-After,
 *       trata ITEM_NOT_FOUND / data: null como lista vazia, inspeciona PLAN_RESTRICTED_FEATURE em
 *       HTTP 500, repassa detail da API e separa limites de conta (429 ACTIVE_LIMIT etc.) do
 *       rate limit compartilhado entre abas.
 *     * Adiciona &files=true no fallback /{kind}/mylist e esconde ▶ Infuse em itens não-vídeo.
 *   - Parser binário, wBlock 4.0.2 e otimizações:
 *     * Assume eng por padrão no MKV (RFC 9559) quando Language/LanguageBCP47 são omitidos, mapeia
 *       MP3/MP2, corrige offset de canais MP4 AudioSampleEntry v2 e adiciona timeout no fetch de fallback.
 *     * Limpa chaves GM órfãs (tb_webdav_poll_v1_*) ao trocar/apagar a API key (teto iOS wBlock 4.0.2),
 *       pula re-render de cards inalterados e otimiza ordenação por timestamp UTC.
 *
 * 1.0.3:
 *   - Reduz o ruído cromático dentro do painel flutuante e no vidro fosco sobre os cards do DMM:
 *     * Reduz a saturação do backdrop-filter de saturate(125%) para saturate(85%) em #tbwd-panel e
 *       #tbwd-filter-menu, suavizando as cores nativas que atravessam a transparência.
 *     * Adota estrutura neutra monocromática (emblema do cabeçalho, filetes laterais removidos,
 *       pílulas de conta normais, status em repouso, badges de serviço e botões secundários
 *       Reanunciar, Link, MI inativo e Excluir/Remover).
 *     * Reserva cor apenas para ações principais (Verificar e atualizar, Infuse, Iniciar,
 *       Buscar/Ver/Salvar), MI aberto (aria-pressed="true"), barra de progresso, destaque PT-BR
 *       no MediaInfo, ponto de status e avisos/erros reais.
 *
 * 1.0.2:
 *   - Alinha integralmente ao DMM atual (18/12/2026, main b1d38e4):
 *     * Restaura os chips e a sincronia bidirecional na aba Usenet reescrita (UsenetReleases.tsx),
 *       passando a filtrar nativamente pelo input "Filter results" (sem is:tb) e removendo o código
 *       legado de ocultação de linhas <tr> da antiga tabela ReleaseSection.
 *     * Alinha o visual dos chips ao padrão compacto restaurado pelo DMM (commit 293e67a:
 *       rounded / border / px-2 py-0.5 / text-xs, altura 22 px e raio 4 px, sem min-h-8/rounded-md).
 *     * Atualiza isDmmTorBoxAction() para os botões ativos (Instant TB, DL with TB, TB if cached,
 *       TorBox na Usenet e TB / TB Download (N) em /hashlist), mantendo Cast (TB) e TB (XX%) fora.
 *     * Reconhece o estado vazio data-testid="anime-no-torrents" em páginas de anime no auto Show More.
 *
 * 1.0.1:
 *   - Novo ícone de marca exclusivo ("Cloud-Prism": nuvem aberta com prisma cúbico do TorBox),
 *     ampliado para 23 px dentro do círculo flutuante (#tbwd-control), exibido no cabeçalho do
 *     painel e publicado via @icon / icon.svg.
 *   - Translucidez do painel e do menu de filtros calibrada no meio-termo usando os primitivos
 *     oficiais do DMM (gray-900 / border-white/10 / --blur-md 12 px).
 *
 * 1.0.0:
 *   - Identidade unificada como "DMM × TorBox Enhanced" em todo o userscript (cabeçalho,
 *     título, acessibilidade e diagnóstico).
 *   - Novo ícone de nuvem simétrico e centralizado no botão flutuante (#tbwd-control).
 *   - Translucidez ampliada em todo o painel e menu dropdown (vidro fosco blur 18 px com
 *     camadas internas semitransparentes preservando contraste e leitura).
 *
 * 0.99:
 *   - Reformulação visual alinhada ao DMM v4.0.1 (commit aab44f6, paleta Tailwind gray-*):
 *     * Cabeçalho enxuto ("DMM × TorBox Enhanced") com ponto de status vivo e botão fechar bordado.
 *     * Painel e menu dropdown de filtros com fundo translúcido em vidro fosco (backdrop-filter).
 *     * Abas no estilo ResultsTabs, acordeões em Opções no estilo ReleaseSection (com chevron
 *       rotativo), badges por serviço (TB em indigo #4f46e5), filete lateral de 3 px nos cards
 *       por categoria e codificação semântica de botões DMM com ícones Lucide inline.
 *     * Ícone RefreshCw giratório no botão flutuante durante Verificando/Atualizando e alvos de
 *       toque mínimos de 32 px em telas touch (@media pointer:coarse).
 *
 * 0.98:
 *   - Limpeza e otimização de código:
 *     * Consolida chamadas GM_xmlhttpRequest em gmSend() (HTTP e Probe via Range) e extrai
 *       fetchTorBoxPage() para eliminar duplicação entre listas unificadas e por tipo.
 *     * Corrige ocultação da caixa .tbwd-mi-result[hidden] ao alternar o botão MI (regras
 *       [hidden] consolidadas no CSS de #tbwd-panel).
 *     * Adiciona cache em memória para preferências (prefsNow), nó âncora (#tbwd-control),
 *       disponibilidade de tiers (tierAvailable) e listas de vídeos por item, reduzindo
 *       leituras repetidas de storage, queries DOM e normalizações em toda a biblioteca.
 *     * Otimiza renderControl(), renderPanel(), captureLiveItems(), autoClickShowMore() e
 *       listeners globais (remove pageshow duplicado, usa passive listeners e ignora
 *       eventos de scroll/ponterdown fora de um menu aberto).
 *
 * 0.97:
 *   - Limpeza de workarounds legados do DMM antigo:
 *     * Remove a supressão de toasts empilhados (syncToaster, toastObserver, toastHost e regras
 *       CSS de [data-rht-toaster]), já que o DMM removeu os toasts de contagem no celular
 *       (showSearchCounts() = false) e aplica pointer-events:none nativamente aos toasts.
 *     * Remove fallbacks legados de seletores do DMM antigo (chips <span>, #reset, .overflow-x-auto
 *       direto) e rótulos de botões TorBox removidos (DL with TB, TB if cached, TB Add) em
 *       isDmmTorBoxAction(), mantendo apenas os seletores e botões ativos do DMM atual.
 *
 * 0.96:
 *   - Alinhamento completo ao DMM atual (12/12/2026, commit aab44f6, Tailwind v4.3.3):
 *     * Restaura a paginação automática ("Show More Results") no celular (<= 639 px), onde o DMM
 *       passou a suprimir o toast de contagem (showSearchCounts() = false), com fallback por páginas
 *       após janela de graça de 350 ms e leitura do contador na tela (title="Cached / matching results").
 *     * Atualiza os chips de filtro para o novo padrão visual do DMM (<button type="button">,
 *       min-h-8, rounded-md, alinhamento e feedback tátil), corrigindo herança de classes nativas.
 *     * Corrige detecção, posicionamento e ativação imediata do chip nativo TB ✓ (agora <button>
 *       e oculto pelo DMM quando inativo com contagem 0), eliminando o atraso de 120 ms.
 *     * Corrige detecção do novo botão Reset (agora <button title="Reset search"> sem #reset).
 *     * Atualiza isDmmTorBoxAction() para os novos botões TorBox · Cache only, TorBox · May fetch,
 *       TorBox NZB · may fetch e TB if cached.
 *
 * 0.95:
 *   - Corrige colapso do painel #tbwd-panel quando o teclado virtual do iOS Safari desloca
 *     visualViewport.offsetTop: placePanel() passa a usar as coordenadas de layout calculadas por
 *     buttonLayout() quando vp.shifted está ativo, evitando misturar getBoundingClientRect()
 *     (relativo ao visual viewport no WebKit) com visualViewport.offsetTop.
 *   - Garante flex:0 0 auto no cabeçalho/abas e flex:1 1 auto; min-height:0 no corpo rolável, e
 *     sincroniza botão e painel em setActiveTab()/toggleOptionBox() via updatePlacement().
 *
 * 0.94:
 *   - Reposicionamento dinâmico em tempo real pelo visualViewport: mantém botão flutuante e painel
 *     ancorados acima do teclado virtual no iOS Safari/mobile (com compensação de offsetTop/offsetLeft,
 *     redimensionamento de maxHeight/maxWidth, scroll do visualViewport, ResizeObserver no painel e
 *     estabilização após focusin/focusout).
 *   - Proteção anti-zoom automático no iOS (font-size: 16px em campos de toque) e contenção de rolagem
 *     no corpo do painel (overscroll-behavior: contain).
 *
 * 0.93:
 *   - Cascata completa de MediaInfo em 3 camadas: 1) snapshot do DMM (/api/torrents/mediainfo);
 *     2) parser binário puro em JS para cabeçalhos MKV (EBML) e MP4 (ISOBMFF/moov) via HTTP Range
 *     (~256 KB, sem WASM/CDNs externos) no link direto do TorBox para itens prontos (Torrents,
 *     Usenet e WebDL), extraindo codec, resolução, duração, HDR10/HLG, perfil Dolby Vision (dvcC/dvvC),
 *     áudios (BCP-47/PT-BR, canais, Atmos JOC) e legendas (inclusive PGS/Forced); 3) fallback
 *     /v1/api/torrents/torrentinfo enriquecido com legendas externas e pistas do nome.
 *   - Botão MI disponível em itens prontos de Torrents, Usenet e WebDL (inclusive em torbox.app),
 *     aproveitando e alimentando o cache de link direto para abertura instantânea no Infuse.
 *   - Declara @connect restrito aos domínios oficiais da CDN Hyperdrive do TorBox (tb-cdn.* / torbox.app).
 *
 * 0.92:
 *   - Reorganiza o painel flutuante em 3 abas compactas (Downloads, Buscar e Opções com acordeão
 *     exclusivo), reduzindo a rolagem e mantendo as ações principais sempre visíveis no iPhone.
 *   - Atualização incremental por item nos cards do painel (sem reconstrução completa a cada 3 s):
 *     preserva consultas MediaInfo em andamento, seletores de episódios abertos, scroll e botões.
 *   - Cache curto de links diretos (10 min) e fallback síncrono com link real <a href="infuse://">
 *     no card para garantir abertura confiável no Safari iOS mesmo quando o gesto expira após rede.
 *   - Corrige normalização de tiers de Remux em séries (/show/): degrada Tiers 1–3 para Tiers 1–2
 *     e evita regex vazio para Tier 3 inexistente no Sonarr, eliminando loops de re-sync do #query.
 *
 * 0.91:
 *   - Seletor inline de episódios/arquivos em Season Packs no botão ▶ Infuse e cópia de link
 *     direto de download (GM_setClipboard) para abrir em outros players.
 *   - Busca rápida sob demanda na biblioteca TorBox (/v1/api/downloads/search) direto no painel.
 *   - Feed sob demanda de eventos do servidor TorBox (/v1/api/notifications/mynotifications + clear).
 *   - Preferências editáveis no painel via GM_setValue (filtro padrão, TB ✓ padrão e limite de
 *     "Show More Results", sincronizadas entre abas).
 *   - Fallback de lista de arquivos via TorBox (/v1/api/torrents/torrentinfo) quando o DMM não
 *     possui snapshot em /api/torrents/mediainfo.
 *
 * 0.90:
 *   - Migra a sondagem para o endpoint unificado /v1/api/downloads/mylist?files=true (1 requisição
 *     por ciclo em vez de 2 e cobertura automática de WebDL além de torrents e Usenet, com fallback
 *     por tipo se o endpoint retornar 404/410 e migração sem perda do estado salvo).
 *   - Painel flutuante ampliado: resumo da conta/slots (/v1/api/user/me sob demanda), monitor de
 *     downloads ativos (%, velocidade, ETA e ações pausar/retomar/reanunciar/excluir), fila
 *     (/v1/api/queued/getqueued + iniciar/remover) e prontos recentes com abertura direta em 1 toque
 *     no Infuse (/v1/api/{torrents,usenet,webdl}/requestdl + infuse://).
 *   - Consulta MediaInfo real do DMM (/api/torrents/mediainfo sob demanda) tanto em 1 toque nos
 *     torrents do painel quanto colando magnet/hash de qualquer card do DMM (perfil DV, HDR10+,
 *     Atmos e destaque para faixas PT/PT-BR).
 *   - Evita varredura de botões durante o cooldown já agendado em autoClickShowMore() e usa
 *     GM_setClipboard como caminho rápido ao copiar diagnósticos.
 *
 * Revalidado em 30/12/2026:
 *   - DMM v4.0.1 (main df60cb0; Tailwind v4.3.3; ResultsTabs/resultsTab com aba /lockers,
 *     HttpStreams/ResolutionTokens/ReleaseSelects/TrackLanguageSelect/SearchControls/
 *     AvailabilityTokens/UsenetReleases/CacheAction/books/mediainfo).
 *   - TorBox API v1 (https://api.torbox.app/openapi.json), AI Skills e WebDAV /refresh
 *     (https://support.torbox.app/en/articles/14662867-torbox-webdav).
 *   - TRaSH Guides (51ee012, 27/12/2026).
 *   - wBlock 4.0.2 (d2695f5; cache iOS 256 KB/script, storage 1 MB/script).
 * Endpoints preservados; círculo independente no canto inferior direito com espaçador mobile.
 * HTTP 429 RATE_LIMIT_EXCEEDED pausa torrents, Usenet e WebDL entre abas do userscript.
 * Contador: arquivos conhecidos; + indica arquivos ainda não enumerados.
 */
(() => {
  'use strict';
  if (window.top !== window.self) return;
  // Fonte única: @version do cabeçalho. O literal só é usado se GM_info não existir.
  const SCRIPT_VERSION = (typeof GM_info === 'object' && GM_info?.script?.version) || '1.2.1';
  const SCRIPT_TITLE = 'DMM × TorBox Enhanced';
  const API = 'https://api.torbox.app/v1/api';
  const DAV = 'https://webdav.torbox.app/refresh';
  const KEY = 'torbox_api_key'; // Mantém a chave se editar o userscript antigo.
  const DMM_KEY = 'tb:apiKey';
  const STATE = 'tb_webdav_v2_state';
  const PAUSE = 'tb_webdav_v2_paused';
  const PREFS = 'tb_webdav_v2_prefs';
  const DEFAULT_PREFS = Object.freeze({ fmt: 'web', tier: '1', hdr: 'dv', tb: true, moreTarget: 3000 });
  const VALID_TIERS = new Set(['1', '2', '3', '12', '123']);
  const API_KEY_RE = /^[\x21-\x7e]+$/;
  const DEAD_STATE_RE = /error|failed|cancel|expired|missingfiles|dead|deleted|removed/;
  const USENET_PATH_RE = /\/usenet\/?$/;
  const NON_FILTER_TAB_RE = /\/(?:http|lockers)\/?$/;
  // Repositório público: nenhuma chave no código. A chave salva pelas versões
  // anteriores continua no armazenamento do wBlock e segue sendo usada.
  const KINDS = ['torrents', 'usenet', 'webdl'];
  const KIND_FROM_TYPE = Object.freeze({ torrent: 'torrents', torrents: 'torrents', usenet: 'usenet', webdl: 'webdl' });
  const KIND_BADGE = Object.freeze({ torrents: 'TB', usenet: 'NZB', webdl: 'WEB' });
  const PLAN_INFO = Object.freeze({
    0: { name: 'Free', slots: 1 },
    1: { name: 'Essential', slots: 3 },
    3: { name: 'Standard', slots: 5 },
    2: { name: 'Pro', slots: 10 }
  });
  const ACCOUNT_TTL = 300000;
  const DIRECT_LINK_TTL = 600000;
  const VIDEO_EXT_RE = /\.(?:mkv|mp4|m4v|mov|avi|ts|m2ts|webm|mpg|mpeg)$/i;
  const HASH40_RE = /^[a-f0-9]{40}$/i;
  const AC3_CH = Object.freeze([2, 1, 2, 3, 3, 4, 4, 5]);
  const PROBE_MKV_RE = /\.(?:mkv|mka|webm)$/i;
  const PROBE_MP4_RE = /\.(?:mp4|m4v|mov)$/i;
  const SUB_EXT_RE = /\.(?:srt|ass|ssa|sup|vtt|sub)$/i;
  const PROBE_INITIAL_BYTES = 262144;
  const PROBE_MAX_BYTES = 2 * 1024 * 1024;
  const isProbeableContainer = name => PROBE_MKV_RE.test(String(name || '')) || PROBE_MP4_RE.test(String(name || ''));
  const POLL = 15000;
  const ACTIVE_POLL = 3000;
  const ACTIVE_WINDOW = 60000;
  const CACHE_LIMIT = 4 * 1024 * 1024;
  const PAGE_SIZE = 1000;
  const COOLDOWN = 10000;
  const LOCK = 'tb_webdav_refresh_lease_v1';
  const OWNER = crypto.randomUUID();
  const POLL_LEASE_MS = 45000;
  const FINISH_WINDOW = 60000;
  const STATE_LIMIT = 900000;
  const IS_DMM = /^(www\.)?debridmediamanager\.com$/.test(window.location.hostname);

  // ---------------------------------------------------------------- Estados
  const S = Object.freeze({
    CONFIG: 'Configurar', PAUSED: 'Pausado', CHECKING: 'Verificando',
    UPDATING: 'Atualizando', WAITING: 'Aguardando',
    OTHER_TAB: 'Outra aba', AUTH: 'Verificar acesso', RETRY: 'Tentando novamente',
    PARTIAL: 'Consulta parcial', API_DOWN: 'API indisponível', ATTENTION: 'Atenção',
    PENDING: 'Pendente', OK: 'OK', MONITORING: 'Monitorando'
  });
  // icon: símbolo fixo; problem: cor de alerta; clock/busy: estados transitórios;
  // keepSuccess: não cancela o "OK" temporário. Estados desconhecidos (relatórios
  // de versões antigas) são exibidos sem efeito colateral.
  const STATUS_INFO = Object.freeze({
    [S.CONFIG]: { icon: 'settings' },
    [S.PAUSED]: { icon: 'pause' },
    [S.AUTH]: { problem: 'error' },
    [S.RETRY]: { problem: 'warning' },
    [S.PARTIAL]: { problem: 'warning' },
    [S.API_DOWN]: { problem: 'warning' },
    [S.ATTENTION]: { problem: 'warning' },
    [S.WAITING]: { clock: true },
    [S.OTHER_TAB]: { clock: true },
    [S.UPDATING]: { busy: true },
    [S.CHECKING]: { busy: true, keepSuccess: true },
    [S.PENDING]: { keepSuccess: true },
    [S.OK]: { keepSuccess: true },
    [S.MONITORING]: { keepSuccess: true }
  });

  // ------------------------------------------------------- Estado em memória
  const identityCache = { torrents: new Map(), usenet: new Map(), webdl: new Map() };
  const activityCache = { torrents: new Map(), usenet: new Map(), webdl: new Map() };
  const cacheBytes = { torrents: 0, usenet: 0, webdl: 0 };
  const listRetry = { torrents: 0, usenet: 0, webdl: 0 };
  const listFailures = { torrents: 0, usenet: 0, webdl: 0 };
  const emptyPending = () => ({ files: 0, downloads: 0, unknown: 0, active: 0 });
  const pendingByKind = { torrents: emptyPending(), usenet: emptyPending(), webdl: emptyPending() };
  const diagnostics = [];
  const mediaInfoCache = new Map();
  const directLinkCache = new Map();
  const openMediaKeys = new Set();
  const openFilesKeys = new Set();
  const activeCardMap = new Map();
  const readyCardMap = new Map();
  let pollTicket = null;
  let pollInvalidated = false;
  let pollHeartbeat = null;
  let finishEligible = false;
  let finishUntil = 0;
  let scopeKey = '';
  let scopeName = '';
  let lastUiAt = 0;
  let cachedPrefs = null;
  let layoutFrame = 0;
  let focusSettleA = 0;
  let focusSettleB = 0;
  let timer = null;
  let running = false;
  let blockedAuth = false;
  let failures = 0;
  let retryAt = 0;
  let manualPending = false;
  let manualVersion = 0;
  let wakePending = false;
  let revision = 0;
  let button;
  let labelNode;
  let panel, panelDot, panelTabBtns, panelTabPanels, panelAccount, panelDetail, panelPrimaryBtn, panelPause;
  let panelSections, secActive, secActiveTitle, secActiveList, secQueued, secQueuedTitle, secQueuedList, secReady, secReadyList, secEmpty;
  let panelSearchBox, panelSearchNoKey, panelSearchInput, panelSearchOut;
  let panelMediaBox, panelMediaInput, panelMediaOut;
  let panelOptBtns, panelOptBoxes, panelEventsAcc, panelEventsOut, panelPrefsFields, panelPrefsHint, panelDiagText, panelCopy;
  let activeTab = 'downloads';
  let openOptBox = '';
  let lastAccountSig = '';
  let lastQueuedSig = '';
  let liveActive = [];
  let liveReady = [];
  let liveActiveSlots = 0;
  let accountInfo = null;
  let accountFetchedAt = 0;
  let accountSeq = 0;
  let queuedItems = [];
  let queuedSeq = 0;
  let serverEvents = [];
  let searchSeq = 0;
  let mediaLookupSeq = 0;
  let eventsSeq = 0;
  let copyDiagTimer = 0;
  let unifiedFallback = false;
  let successUntil = 0;
  let successTimer = null;
  let actionBoostUntil = 0;
  let boostPending = false;
  let pendingCount = 0;
  let pendingDownloads = 0;
  let unknownCount = 0;
  let activeCount = 0;
  // Última listagem válida desta aba: usada pelo refresh manual.
  let lastReady = {};
  let lastCounts = {};
  let status = S.CONFIG;
  let detail = 'Toque para configurar a API key do TorBox.';

  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
  const jitter = () => sleep(50 + Math.random() * 250);
  const canFinishHidden = () => running && finishEligible && finishUntil > Date.now();
  const read = (name, fallback) => GM_getValue(name, fallback);
  const keyNow = () => String(read(KEY, '') || '').trim();
  const paused = () => read(PAUSE, false) === true;
  const visible = () => document.visibilityState !== 'hidden';
  const TEXT_ENCODER = new TextEncoder();
  const TEXT_DECODER = new TextDecoder('utf-8');
  const toHex = bytes => Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, '0')).join('');

  // ----------------------------------------------------------- Posicionamento
  function setStyle(el, prop, value) {
    if (el && el.style[prop] !== value) el.style[prop] = value;
  }
  function clearFocusTimers() {
    clearTimeout(focusSettleA);
    clearTimeout(focusSettleB);
    focusSettleA = 0;
    focusSettleB = 0;
  }
  function viewportMetrics() {
    const layoutW = document.documentElement.clientWidth || window.innerWidth || 0;
    const layoutH = document.documentElement.clientHeight || window.innerHeight || 0;
    const vv = window.visualViewport;
    if (!vv || !Number.isFinite(vv.height) || vv.height <= 0) {
      return {
        left: 0, top: 0, width: layoutW, height: layoutH,
        layoutW, layoutH, shifted: false, kbOpen: false
      };
    }
    const width = Math.max(0, vv.width || layoutW);
    const height = Math.max(0, vv.height);
    const offsetLeft = Number.isFinite(vv.offsetLeft) ? vv.offsetLeft : 0;
    const offsetTop = Number.isFinite(vv.offsetTop) ? vv.offsetTop : 0;
    const scale = Number.isFinite(vv.scale) && vv.scale > 0 ? vv.scale : 1;
    // height * scale separa encolhimento real do teclado de pinch-zoom no Safari iOS.
    const kbOpen = (layoutH - height * scale) > 80;
    const shifted = kbOpen || (layoutH - height) > 20 || offsetTop > 1 || offsetLeft > 1 || scale > 1.01;
    return { left: offsetLeft, top: offsetTop, width, height, layoutW, layoutH, shifted, kbOpen };
  }
  function buttonLayout(vp = viewportMetrics()) {
    const baseRight = IS_DMM ? 12 : 10;
    if (!vp.shifted) {
      return {
        style: {
          left: 'auto',
          right: `${baseRight}px`,
          top: 'auto',
          bottom: IS_DMM ? '8px' : 'calc(110px + env(safe-area-inset-bottom, 0px))'
        },
        top: null,
        left: null
      };
    }
    // Com teclado virtual, zoom ou rolagem do visualViewport, ancora por top/left no espaço visual.
    const btnH = button?.offsetHeight || 36;
    const btnW = button?.offsetWidth || 36;
    const bottomGap = vp.kbOpen ? 8 : IS_DMM ? 8 : 110;
    const minTop = vp.top + 8;
    const btnTop = Math.round(Math.max(minTop, vp.top + vp.height - btnH - bottomGap));
    const minLeft = vp.left + 8;
    const btnLeft = Math.round(Math.max(minLeft, vp.left + vp.width - btnW - baseRight));
    return {
      style: {
        left: `${btnLeft}px`,
        right: 'auto',
        top: `${btnTop}px`,
        bottom: 'auto'
      },
      top: btnTop,
      left: btnLeft
    };
  }
  function updatePlacement() {
    if (!button) return;
    const vp = viewportMetrics();
    const btn = buttonLayout(vp);
    // Evita reescrever estilos e invalidar layout sem alteração real.
    for (const [property, value] of Object.entries(btn.style)) {
      setStyle(button, property, value);
    }
    placePanel(vp, btn);
  }

  function queuePlacement() {
    if (layoutFrame) return;
    layoutFrame = requestAnimationFrame(() => {
      layoutFrame = 0;
      updatePlacement();
    });
  }
  function scheduleFocusPlacement(event) {
    const t = event?.target;
    if (!t || t.nodeType !== 1) return;
    if (!t.matches?.('input, textarea, select') && !t.isContentEditable) return;
    queuePlacement();
    clearFocusTimers();
    // O Safari iOS anima o teclado e pode atrasar o ajuste final de visualViewport.offsetTop.
    focusSettleA = setTimeout(() => { focusSettleA = 0; queuePlacement(); }, 150);
    focusSettleB = setTimeout(() => { focusSettleB = 0; queuePlacement(); }, 360);
  }
  function watchPlacement() {
    if (typeof ResizeObserver === 'function') {
      const sizeObserver = new ResizeObserver(queuePlacement);
      sizeObserver.observe(button);
      if (panel) sizeObserver.observe(panel);
    }
    if (IS_DMM) {
      // Observador único em document.body: sincroniza a barra de filtros,
      // ignorando mutações exclusivas da nossa própria interface.
      const isOwnUiNode = node => !!node && (
        node === button || button?.contains(node) ||
        node === panel || panel?.contains(node) ||
        node === fMenu || fMenu?.contains(node)
      );
      const listHasOnlyOwn = list => {
        for (const node of list) if (!isOwnUiNode(node)) return false;
        return true;
      };
      const isOwnRecord = record => isOwnUiNode(record.target) || (
        (record.addedNodes.length > 0 || record.removedNodes.length > 0) &&
        listHasOnlyOwn(record.addedNodes) && listHasOnlyOwn(record.removedNodes)
      );
      new MutationObserver(records => {
        for (const record of records) {
          if (!isOwnRecord(record)) { dmmFilterQueue?.(); return; }
        }
      }).observe(document.body, { childList: true, subtree: true });
    }
    window.addEventListener('resize', queuePlacement);
    window.visualViewport?.addEventListener('resize', queuePlacement);
    window.visualViewport?.addEventListener('scroll', queuePlacement, { passive: true });
    document.addEventListener('focusin', scheduleFocusPlacement, true);
    document.addEventListener('focusout', scheduleFocusPlacement, true);
    updatePlacement();
  }

  // -------------------------------------------------------------- Interface
  const SVG_NS = 'http://www.w3.org/2000/svg';
  // Traços próprios no estilo Lucide usado pelo DMM. Sem dependência externa.
  const ICONS = {
    cloud: {
      f: [['M12 12.1 15.46 14.1 12 16.1 8.54 14.1Z', '.28']],
      p: [
        ['M6 18A4.2 4.2 0 0 1 5.91 9.6A6.1 6.1 0 0 1 18.09 9.6A4.2 4.2 0 0 1 18 18', '1.75'],
        ['M12 12.1 15.46 14.1v4L12 20.1l-3.46-2v-4Z', '1.55'],
        ['M8.54 14.1 12 16.1l3.46-2', '1.4'],
        ['M12 16.1v4', '1.4']
      ]
    },
    clock: { c: [[12, 12, 10]], p: ['M12 6v6l4 2'] },
    pause: { p: ['M14 4h4v16h-4z', 'M6 4h4v16H6z'] },
    settings: { p: ['M12 5v14', 'M5 12h14'] },
    alert: { c: [[12, 12, 10]], p: ['M12 8v4', 'M12 16h.01'] },
    close: { p: ['M18 6 6 18', 'm6 6 12 12'] },
    refresh: { p: ['M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8', 'M21 3v5h-5', 'M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16', 'M8 16H3v5'] },
    download: { p: ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'm7 10 5 5 5-5', 'M12 15V3'] },
    search: { c: [[11, 11, 8]], p: ['m21 21-4.3-4.3'] },
    sliders: { p: ['M4 21v-7', 'M4 10V3', 'M12 21v-9', 'M12 8V3', 'M20 21v-5', 'M20 12V3', 'M2 14h4', 'M10 8h4', 'M18 16h4'] },
    play: { p: ['M6 4l14 8-14 8V4z'] },
    link: { p: ['M9 17H7A5 5 0 0 1 7 7h2', 'M15 7h2a5 5 0 1 1 0 10h-2', 'M8 12h8'] },
    info: { c: [[12, 12, 10]], p: ['M12 16v-4', 'M12 8h.01'] },
    trash: { p: ['M3 6h18', 'M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6', 'M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2'] },
    chevron: { p: ['m6 9 6 6 6-6'] },
    bell: { p: ['M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9', 'M10.3 21a1.94 1.94 0 0 0 3.4 0'] },
    terminal: { p: ['m4 17 6-6-6-6', 'M12 19h8'] },
    key: { c: [[7.5, 15.5, 5.5]], p: ['m21 2-9.6 9.6', 'm15.5 7.5 3 3L22 7l-3-3'] },
    copy: { p: ['M8 8h12v12H8z', 'M4 16H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v1'] }
  };
  function icon(name, size = 16) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    const sz = String(size);
    for (const [k, v] of Object.entries({viewBox:'0 0 24 24', width:sz, height:sz,
      fill:'none', stroke:'currentColor', 'stroke-width':'1.9',
      'stroke-linecap':'round', 'stroke-linejoin':'round', 'aria-hidden':'true'}))
      svg.setAttribute(k, v);
    const def = ICONS[name] || ICONS.cloud;
    if (def.c) {
      for (const [cx, cy, r] of def.c) {
        const circle = document.createElementNS(SVG_NS, 'circle');
        circle.setAttribute('cx', String(cx));
        circle.setAttribute('cy', String(cy));
        circle.setAttribute('r', String(r));
        svg.appendChild(circle);
      }
    }
    if (def.f) {
      for (const [d, op] of def.f) {
        const fillPath = document.createElementNS(SVG_NS, 'path');
        fillPath.setAttribute('d', d);
        fillPath.setAttribute('fill', 'currentColor');
        fillPath.setAttribute('fill-opacity', op);
        fillPath.setAttribute('stroke', 'none');
        svg.appendChild(fillPath);
      }
    }
    for (const item of def.p) {
      const path = document.createElementNS(SVG_NS, 'path');
      if (Array.isArray(item)) {
        path.setAttribute('d', item[0]);
        path.setAttribute('stroke-width', item[1]);
      } else {
        path.setAttribute('d', item);
      }
      svg.appendChild(path);
    }
    return svg;
  }
  function renderControl() {
    if (!button) return;
    const info = STATUS_INFO[status] || {};
    let mode = 'idle', symbol = 'cloud', text = '';
    if (info.icon) symbol = info.icon;
    else if (info.problem) { mode = info.problem; symbol = 'alert'; }
    else if (Date.now() < successUntil) { mode = 'success'; text = 'OK'; }
    else if (pendingCount > 0 || unknownCount > 0) {
      mode = 'pending'; text = pendingCount ? `${pendingCount}${unknownCount ? '+' : ''}` : '?';
    }
    else if (info.clock) symbol = 'clock';
    else if (info.busy) { mode = 'busy'; symbol = 'refresh'; }
    const label = text || `icon:${symbol}`;
    if (labelNode.dataset.label !== label) {
      labelNode.replaceChildren(text ? document.createTextNode(text) : icon(symbol, symbol === 'cloud' ? 23 : 17));
      labelNode.dataset.label = label;
    }
    const digits = text.length > 3 ? 'many' : 'normal';
    const ariaLabel = `${SCRIPT_TITLE}: ${detail} Abrir controles.`;
    if (button.dataset.state !== mode) button.dataset.state = mode;
    if (button.dataset.digits !== digits) button.dataset.digits = digits;
    if (button.getAttribute('aria-label') !== ariaLabel) button.setAttribute('aria-label', ariaLabel);
    if (panelDot && panelDot.dataset.state !== mode) panelDot.dataset.state = mode;
    if (panelDetail) {
      const detailTone = mode === 'error' ? 'danger' : mode === 'warning' ? 'warn'
        : mode === 'success' ? 'ok' : mode === 'busy' ? 'info' : 'neutral';
      if (panelDetail.dataset.tone !== detailTone) panelDetail.dataset.tone = detailTone;
    }
    // Sem title: evita também o balão nativo de tooltip.
    renderPanel();
  }
  function show(label, explanation = label) {
    status = label;
    detail = explanation;
    lastUiAt = Date.now();
    const info = STATUS_INFO[label];
    if (label === S.OK) {
      successUntil = Date.now() + 6000;
      clearTimeout(successTimer);
      successTimer = setTimeout(renderControl, 6000);
    } else if (info && !info.keepSuccess) {
      successUntil = 0;
      clearTimeout(successTimer);
    }
    renderControl();
  }
  function notify(text) {
    // Mensagens disponíveis ao toque, sem toast ou balão sobre a página.
    detail = text;
    renderControl();
  }

  // ------------------------------------------------------------------ Painel
  const panelOpen = () => !!panel && !panel.hidden;
  function formatBytes(bytes) {
    const n = Number(bytes) || 0;
    if (n <= 0) return '';
    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    let v = n, i = 0;
    while (v >= 1024 && i < units.length - 1) { v /= 1024; i++; }
    return `${v >= 10 || i === 0 ? v.toFixed(0) : v.toFixed(1)} ${units[i]}`;
  }
  function formatSpeed(bps) {
    const s = formatBytes(bps);
    return s ? `${s}/s` : '';
  }
  function formatEta(sec) {
    const n = Number(sec);
    if (!Number.isFinite(n) || n <= 0 || n > 86400 * 30) return '';
    const h = Math.floor(n / 3600), m = Math.floor((n % 3600) / 60), s = Math.floor(n % 60);
    if (h > 0) return `${h}h ${m}m`;
    if (m > 0) return `${m}m ${s}s`;
    return `${s}s`;
  }
  function formatExpiry(iso) {
    if (!iso) return null;
    const ms = Date.parse(iso);
    if (!Number.isFinite(ms)) return null;
    const diff = ms - Date.now();
    if (diff <= 0) return { text: 'Expirado', tone: 'danger' };
    const hours = diff / 3600000;
    if (hours < 48) return { text: `Expira em ${Math.max(1, Math.round(hours))}h`, tone: 'warn' };
    const days = Math.ceil(hours / 24);
    if (days <= 7) return { text: `Expira em ${days}d`, tone: 'warn' };
    const d = new Date(ms);
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    return { text: `Até ${dd}/${mm}/${d.getFullYear()}`, tone: 'ok' };
  }
  const baseName = path => {
    const s = String(path || '');
    const i = s.lastIndexOf('/');
    return i >= 0 ? s.slice(i + 1) : s;
  };
  const sortFiles = files => [...files].sort((a, b) => baseName(a.name).localeCompare(baseName(b.name), undefined, { numeric: true, sensitivity: 'base' }));
  function videoFilesOf(files) {
    if (!Array.isArray(files) || !files.length) return [];
    const videos = files.filter(f => VIDEO_EXT_RE.test(f.name));
    if (!videos.length) return [];
    const nonSample = videos.filter(f => !/\bsample\b/i.test(f.name));
    return sortFiles(nonSample.length ? nonSample : videos);
  }
  const largestFile = list => list.length
    ? list.reduce((best, cur) => ((Number(cur.size) || 0) > (Number(best.size) || 0) ? cur : best), list[0])
    : null;
  const pickVideoFile = files => largestFile(videoFilesOf(files)) || largestFile(Array.isArray(files) ? files : []);
  async function copyText(text) {
    try {
      if (typeof GM_setClipboard === 'function') { GM_setClipboard(text, 'text'); return true; }
      await navigator.clipboard.writeText(text);
      return true;
    } catch { return false; }
  }
  function formatEventDate(iso) {
    const ms = Date.parse(iso || '');
    if (!Number.isFinite(ms)) return '';
    const d = new Date(ms);
    const p = n => String(n).padStart(2, '0');
    return `${p(d.getDate())}/${p(d.getMonth() + 1)} ${p(d.getHours())}:${p(d.getMinutes())}`;
  }
  function extractHash(raw) {
    const text = String(raw || '').trim();
    const m = text.match(/btih:([a-f0-9]{40})/i) || text.match(/\b([a-f0-9]{40})\b/i);
    return m ? m[1].toLowerCase() : '';
  }
  function formatChannels(ch, layout) {
    if (ch === 8) return '7.1';
    if (ch === 6) return '5.1';
    if (ch === 2) return '2.0';
    if (ch === 1) return '1.0';
    if (ch > 0) return `${ch}.0`;
    const l = String(layout || '').toLowerCase();
    if (l.includes('7.1')) return '7.1';
    if (l.includes('5.1')) return '5.1';
    if (l.includes('stereo') || l.includes('2.0')) return '2.0';
    if (l.includes('mono') || l.includes('1.0')) return '1.0';
    return '';
  }
  function isPtLang(lang, title) {
    return /^(?:por|pt|pt[-_]?br|pob)$/i.test(String(lang || '').trim()) ||
      /\b(?:portugu[eê]s|brazil|pt[-_ ]?br)\b/i.test(String(title || ''));
  }
  function formatMediaRows(info, sourceLabel = '') {
    if (!info) return null;
    const rows = [];
    if (sourceLabel) rows.push({ label: 'Fonte', value: sourceLabel, highlight: false });
    const v = info.video;
    if (v) {
      const parts = [];
      if (v.codec) parts.push(v.codec);
      if (v.width > 0 && v.height > 0) parts.push(`${v.width}x${v.height}`);
      if (v.dvProfile > 0) {
        const suffix = v.dvProfile === 8 && v.dvCompat > 0 ? `.${v.dvCompat}` : '';
        parts.push(`DV P${v.dvProfile}${suffix}`);
      }
      if (v.hdr10p) parts.push('HDR10+');
      else if (v.hdr) parts.push(v.hdr);
      if (parts.length) rows.push({ label: 'Vídeo', value: parts.join(' • '), highlight: false });
    }
    const audios = Array.isArray(info.audios) ? info.audios : [];
    if (audios.length) {
      const mapped = audios.map(a => {
        const langRaw = String(a.lang || '').trim();
        const titleRaw = String(a.title || '').trim();
        const pt = isPtLang(langRaw, titleRaw);
        const lang = pt ? 'PT-BR/PT' : (langRaw ? langRaw.toUpperCase() : 'UND');
        const codec = String(a.codec || '').toUpperCase();
        const ch = formatChannels(a.channels, a.layout);
        const atmos = a.atmos || /atmos/i.test(`${a.profile || ''} ${titleRaw}`) ? ' Atmos' : '';
        const detail = [codec, ch].filter(Boolean).join(' ');
        return { pt, text: `${lang}${detail || atmos ? ` (${detail}${atmos})` : ''}` };
      });
      mapped.sort((a, b) => Number(b.pt) - Number(a.pt));
      rows.push({
        label: `Áudio (${audios.length})`,
        value: mapped.slice(0, 6).map(x => x.text).join(', ') + (mapped.length > 6 ? ` +${mapped.length - 6}` : ''),
        highlight: mapped.some(x => x.pt)
      });
    }
    const subs = Array.isArray(info.subs) ? info.subs : [];
    if (subs.length) {
      const seen = new Set();
      const list = [];
      for (const s of subs) {
        const langRaw = String(s.lang || '').trim();
        const titleRaw = String(s.title || '').trim();
        const pt = isPtLang(langRaw, titleRaw);
        const base = pt ? 'PT-BR/PT' : (langRaw ? langRaw.toUpperCase() : 'UND');
        const tag = [s.codec === 'PGS' || s.codec === 'VOBSUB' ? s.codec : '', s.forced ? 'Forced' : ''].filter(Boolean).join(' ');
        const key = tag ? `${base} (${tag})` : base;
        if (seen.has(key)) continue;
        seen.add(key);
        list.push({ pt, key });
      }
      list.sort((a, b) => Number(b.pt) - Number(a.pt));
      rows.push({
        label: `Legendas (${subs.length})`,
        value: list.slice(0, 8).map(x => x.key).join(', ') + (list.length > 8 ? ` +${list.length - 8}` : ''),
        highlight: list.some(x => x.pt)
      });
    }
    const dur = Number(info.duration);
    if (Number.isFinite(dur) && dur > 0) {
      const h = Math.floor(dur / 3600);
      const m = Math.floor((dur % 3600) / 60);
      rows.push({ label: 'Duração', value: h > 0 ? `${h}h ${m}m` : m > 0 ? `${m}m` : `${Math.max(1, Math.round(dur))}s`, highlight: false });
    }
    return rows.length > (sourceLabel ? 1 : 0) ? rows : null;
  }
  function parseMediaInfo(payload) {
    const selected = payload?.SelectedFiles;
    if (!selected || typeof selected !== 'object') return null;
    let mi = null;
    for (const entry of Object.values(selected)) {
      if (Array.isArray(entry?.MediaInfo?.streams) && entry.MediaInfo.streams.length) {
        mi = entry.MediaInfo;
        break;
      }
    }
    if (!mi) return null;
    const streams = mi.streams;
    const v = streams.find(s => s.codec_type === 'video');
    let video = null;
    if (v) {
      const side = Array.isArray(v.side_data_list) ? v.side_data_list : [];
      const dv = side.find(sd => Number(sd?.dv_profile) > 0);
      const hasHdr10p = side.some(sd => /hdr10\+|2094|dynamic hdr/i.test(JSON.stringify(sd)));
      const tr = String(v.color_transfer || '').toLowerCase();
      video = {
        codec: v.codec_name ? String(v.codec_name).toUpperCase() : '',
        width: Number(v.width) || 0,
        height: Number(v.height) || 0,
        dvProfile: dv ? Number(dv.dv_profile) : 0,
        dvCompat: 0,
        hdr10p: hasHdr10p,
        hdr: tr === 'smpte2084' ? 'HDR10' : tr === 'arib-std-b67' ? 'HLG' : ''
      };
    }
    return formatMediaRows({
      video,
      audios: streams.filter(s => s.codec_type === 'audio').map(s => ({
        lang: s.tags?.language || '', title: s.tags?.title || '',
        codec: s.codec_name || '', channels: s.channels, layout: s.channel_layout, profile: s.profile || ''
      })),
      subs: streams.filter(s => s.codec_type === 'subtitle').map(s => ({
        lang: s.tags?.language || '', title: s.tags?.title || ''
      })),
      duration: parseFloat(mi.format?.duration)
    });
  }

  // ------------------------------------------------ Probe MKV/MP4 via Range
  function readUintBE(bytes, pos, len) {
    let v = 0;
    for (let i = 0; i < len; i++) v = v * 256 + bytes[pos + i];
    return v;
  }
  const decodeUtf8 = (bytes, pos, len) => TEXT_DECODER.decode(bytes.subarray(pos, pos + len)).replace(/\0+$/, '').trim();
  const readFourCC = (bytes, pos) => String.fromCharCode(bytes[pos], bytes[pos + 1], bytes[pos + 2], bytes[pos + 3]);
  function parseDoviRecord(bytes, pos, len) {
    if (len < 4) return null;
    const dvProfile = (bytes[pos + 2] >> 1) & 0x7F;
    const dvCompat = len >= 5 ? (bytes[pos + 4] >> 4) & 0x0F : 0;
    return dvProfile > 0 ? { dvProfile, dvCompat } : null;
  }
  function readEbmlId(bytes, pos, end) {
    if (pos >= end) return null;
    const b0 = bytes[pos];
    let len = 1, mask = 0x80;
    while (len <= 4 && (b0 & mask) === 0) { mask >>= 1; len++; }
    if (len > 4 || pos + len > end) return null;
    return { id: readUintBE(bytes, pos, len), next: pos + len };
  }
  function readEbmlSize(bytes, pos, end) {
    if (pos >= end) return null;
    const b0 = bytes[pos];
    let len = 1, mask = 0x80;
    while (len <= 8 && (b0 & mask) === 0) { mask >>= 1; len++; }
    if (len > 8 || pos + len > end) return null;
    let val = b0 & ~mask;
    let allOnes = val === (mask - 1);
    for (let i = 1; i < len; i++) {
      const b = bytes[pos + i];
      if (b !== 0xFF) allOnes = false;
      val = val * 256 + b;
    }
    return { size: allOnes ? -1 : val, next: pos + len };
  }
  function readEbmlFloat(bytes, pos, len) {
    const view = new DataView(bytes.buffer, bytes.byteOffset + pos, len);
    if (len === 4) return view.getFloat32(0);
    if (len === 8) return view.getFloat64(0);
    return 0;
  }
  function mapMkvCodec(codecId) {
    const c = String(codecId || '').toUpperCase();
    if (c === 'V_MPEGH/ISO/HEVC') return 'HEVC';
    if (c === 'V_MPEG4/ISO/AVC') return 'H264';
    if (c === 'V_AV1') return 'AV1';
    if (c.startsWith('V_VP9')) return 'VP9';
    if (c === 'V_MPEG2') return 'MPEG2';
    if (c === 'A_TRUEHD') return 'TRUEHD';
    if (c === 'A_EAC3') return 'EAC3';
    if (c === 'A_AC3') return 'AC3';
    if (c.startsWith('A_DTS/LOSSLESS')) return 'DTS-HD MA';
    if (c.startsWith('A_DTS')) return 'DTS';
    if (c.startsWith('A_AAC')) return 'AAC';
    if (c === 'A_OPUS') return 'OPUS';
    if (c === 'A_FLAC') return 'FLAC';
    if (c === 'A_MPEG/L3') return 'MP3';
    if (c === 'A_MPEG/L2') return 'MP2';
    if (c.startsWith('A_PCM')) return 'PCM';
    if (c === 'S_HDMV/PGS') return 'PGS';
    if (c === 'S_VOBSUB') return 'VOBSUB';
    if (c === 'S_TEXT/UTF8') return 'SRT';
    if (c === 'S_TEXT/ASS' || c === 'S_TEXT/SSA') return 'ASS';
    if (c === 'S_TEXT/WEBVTT') return 'VTT';
    return c.replace(/^[VAS]_(?:MPEG[24]\/ISO\/)?/, '').split('/')[0];
  }
  function forEachEbmlChild(bytes, start, end, fn) {
    let p = start;
    while (p < end) {
      const id = readEbmlId(bytes, p, end);
      if (!id) break;
      const sz = readEbmlSize(bytes, id.next, end);
      if (!sz || sz.size < 0) break;
      const childEnd = Math.min(end, sz.next + sz.size);
      fn(id.id, sz.next, childEnd);
      p = childEnd;
    }
  }
  function parseEbmlSeekHead(bytes, start, end, seeks) {
    forEachEbmlChild(bytes, start, end, (id, s, e) => {
      if (id !== 0x4DBB) return;
      let seekId = 0, seekPos = -1;
      forEachEbmlChild(bytes, s, e, (cid, cs, ce) => {
        const len = ce - cs;
        if (cid === 0x53AB && len >= 1 && len <= 4) seekId = readUintBE(bytes, cs, len);
        else if (cid === 0x53AC && len >= 1 && len <= 8) seekPos = readUintBE(bytes, cs, len);
      });
      if (seekId && seekPos >= 0 && !seeks.has(seekId)) seeks.set(seekId, seekPos);
    });
  }
  function parseEbmlInfo(bytes, start, end) {
    let scale = 1000000, dur = 0;
    forEachEbmlChild(bytes, start, end, (id, s, e) => {
      const len = e - s;
      if (id === 0x2AD7B1 && len >= 1 && len <= 8) scale = readUintBE(bytes, s, len) || 1000000;
      else if (id === 0x4489 && (len === 4 || len === 8)) dur = readEbmlFloat(bytes, s, len);
    });
    return dur > 0 ? (dur * scale) / 1e9 : 0;
  }
  function parseEbmlTracks(bytes, start, end) {
    const out = { video: null, audios: [], subs: [] };
    forEachEbmlChild(bytes, start, end, (id, s, e) => {
      if (id !== 0xAE) return;
      let type = 0, codec = '', lang = '', bcp47 = '', hasLang = false, hasBcp47 = false, name = '', forced = false;
      let width = 0, height = 0, transfer = 0, channels = 0, dovi = null;
      forEachEbmlChild(bytes, s, e, (cid, cs, ce) => {
        const len = ce - cs;
        if (cid === 0x83 && len >= 1) type = readUintBE(bytes, cs, len);
        else if (cid === 0x86) codec = decodeUtf8(bytes, cs, len);
        else if (cid === 0x22B59C) { lang = decodeUtf8(bytes, cs, len); hasLang = true; }
        else if (cid === 0x22B59D) { bcp47 = decodeUtf8(bytes, cs, len); hasBcp47 = true; }
        else if (cid === 0x536E) name = decodeUtf8(bytes, cs, len);
        else if (cid === 0x55AA && len >= 1) forced = readUintBE(bytes, cs, len) !== 0;
        else if (cid === 0xE0) {
          forEachEbmlChild(bytes, cs, ce, (vid, vs, ve) => {
            const vlen = ve - vs;
            if (vid === 0xB0 && vlen >= 1) width = readUintBE(bytes, vs, vlen);
            else if (vid === 0xBA && vlen >= 1) height = readUintBE(bytes, vs, vlen);
            else if (vid === 0x55B0) {
              forEachEbmlChild(bytes, vs, ve, (colId, colS, colE) => {
                if (colId === 0x55BA && colE > colS) transfer = readUintBE(bytes, colS, colE - colS);
              });
            }
          });
        } else if (cid === 0xE1) {
          forEachEbmlChild(bytes, cs, ce, (aid, as, ae) => {
            if (aid === 0x9F && ae > as) channels = readUintBE(bytes, as, ae - as);
          });
        } else if (cid === 0x41E4) {
          let mapType = 0, extra = null;
          forEachEbmlChild(bytes, cs, ce, (mid, ms, me) => {
            if (mid === 0x41E7 && me > ms && me - ms <= 8) mapType = readUintBE(bytes, ms, me - ms);
            else if (mid === 0x41ED && me > ms) extra = bytes.subarray(ms, me);
          });
          if ((mapType === 0x64766343 || mapType === 0x64767643) && extra) dovi = parseDoviRecord(extra, 0, extra.length) || dovi;
        }
      });
      // RFC 9559: quando Language e LanguageBCP47 são omitidos (mkvmerge), o padrão Matroska é eng.
      const finalLang = hasBcp47
        ? (bcp47 && bcp47.toLowerCase() !== 'und' ? bcp47 : '')
        : hasLang
          ? (lang && lang.toLowerCase() !== 'und' ? lang : '')
          : 'eng';
      const mapped = mapMkvCodec(codec);
      if (type === 1 && !out.video) {
        out.video = {
          codec: mapped, width, height,
          dvProfile: dovi?.dvProfile || 0, dvCompat: dovi?.dvCompat || 0,
          hdr10p: false, hdr: transfer === 16 ? 'HDR10' : transfer === 18 ? 'HLG' : ''
        };
      } else if (type === 2) {
        out.audios.push({ lang: finalLang, title: name, codec: mapped, channels, profile: '' });
      } else if (type === 17) {
        out.subs.push({ lang: finalLang, title: name, codec: mapped, forced });
      }
    });
    return out;
  }
  async function fetchRangeBytes(url, start, end) {
    const headers = { Range: `bytes=${start}-${Math.max(start, end)}` };
    const parseRes = (status, resHeaders, buf) => {
      if (status !== 206 && status !== 200) throw error(`Probe HTTP ${status}`);
      const ab = buf instanceof ArrayBuffer ? buf : ArrayBuffer.isView(buf) ? buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) : null;
      if (!ab || !ab.byteLength) throw error('Probe vazio');
      if (status === 200 && ab.byteLength > PROBE_MAX_BYTES) throw error('Servidor ignorou Range');
      const bytes = new Uint8Array(ab);
      if (bytes[0] === 0x3C || bytes[0] === 0x7B) throw error('Resposta não binária');
      const cr = String(resHeaders || '').match(/^content-range:\s*bytes\s+\d+-\d+\/(\d+)/im);
      const totalSize = cr ? Number(cr[1]) : (status === 200 ? bytes.length : 0);
      return { bytes, totalSize };
    };
    let gmRes = null, gmFailed = false;
    try {
      gmRes = await gmSend({
        method: 'GET', url, headers, responseType: 'arraybuffer', redirect: 'follow', timeout: 18000
      }, 20000, {
        label: 'Probe', binary: true,
        error: 'Erro probe', timeout: 'Timeout probe', abort: 'Abort probe', start: 'Erro probe'
      });
    } catch {
      gmFailed = true;
    }
    if (!gmFailed) return parseRes(gmRes.status, gmRes.responseHeaders, gmRes.response);
    const r = await fetch(url, {
      headers,
      credentials: 'omit',
      signal: typeof AbortSignal?.timeout === 'function' ? AbortSignal.timeout(18000) : undefined
    });
    const ab = await r.arrayBuffer();
    return parseRes(r.status, r.headers.get('content-range') ? `content-range: ${r.headers.get('content-range')}` : '', ab);
  }
  async function probeMkvContainer(url, firstBytes, fileSize) {
    if (firstBytes.length < 16 || firstBytes[0] !== 0x1A || firstBytes[1] !== 0x45 || firstBytes[2] !== 0xDF || firstBytes[3] !== 0xA3) return null;
    const ebmlId = readEbmlId(firstBytes, 0, firstBytes.length);
    const ebmlSz = ebmlId && readEbmlSize(firstBytes, ebmlId.next, firstBytes.length);
    if (!ebmlSz || ebmlSz.size < 0) return null;
    const segPos = ebmlSz.next + ebmlSz.size;
    const segId = readEbmlId(firstBytes, segPos, firstBytes.length);
    const segSz = segId && segId.id === 0x18538067 ? readEbmlSize(firstBytes, segId.next, firstBytes.length) : null;
    if (!segSz) return null;
    const segDataStart = segSz.next;
    const seeks = new Map();
    let duration = 0, tracks = null, pendingInfo = null, pendingTracks = null;
    let p = segDataStart;
    while (p < firstBytes.length) {
      const id = readEbmlId(firstBytes, p, firstBytes.length);
      if (!id || id.id === 0x1F43B675) break;
      const sz = readEbmlSize(firstBytes, id.next, firstBytes.length);
      if (!sz || sz.size < 0) break;
      const elStart = sz.next, elEnd = elStart + sz.size;
      if (id.id === 0x114D9B74 && elEnd <= firstBytes.length) parseEbmlSeekHead(firstBytes, elStart, elEnd, seeks);
      else if (id.id === 0x1549A966) {
        if (elEnd <= firstBytes.length) duration = parseEbmlInfo(firstBytes, elStart, elEnd);
        else if (sz.size <= PROBE_MAX_BYTES) pendingInfo = { start: elStart, size: sz.size };
      } else if (id.id === 0x1654AE6B) {
        if (elEnd <= firstBytes.length) tracks = parseEbmlTracks(firstBytes, elStart, elEnd);
        else if (sz.size <= PROBE_MAX_BYTES) { pendingTracks = { start: elStart, size: sz.size }; break; }
      }
      p = elEnd;
    }
    const fetchElemBody = async (absPos, expectedId, maxBytes = PROBE_INITIAL_BYTES) => {
      const maxEnd = fileSize > 0 ? Math.min(fileSize - 1, absPos + maxBytes - 1) : absPos + maxBytes - 1;
      const first = await fetchRangeBytes(url, absPos, maxEnd);
      const b = first.bytes;
      const eid = readEbmlId(b, 0, b.length);
      const esz = eid && eid.id === expectedId ? readEbmlSize(b, eid.next, b.length) : null;
      if (!esz || esz.size <= 0 || esz.size > PROBE_MAX_BYTES) return null;
      const bodyStart = esz.next, bodyEnd = bodyStart + esz.size;
      if (bodyEnd <= b.length) return { bytes: b, start: bodyStart, end: bodyEnd, fullChunk: b, baseOffset: absPos };
      const rest = await fetchRangeBytes(url, absPos + bodyStart, absPos + bodyEnd - 1);
      return { bytes: rest.bytes, start: 0, end: rest.bytes.length, fullChunk: null, baseOffset: absPos };
    };
    if (!tracks && pendingTracks) {
      const extra = await fetchRangeBytes(url, pendingTracks.start, pendingTracks.start + pendingTracks.size - 1);
      tracks = parseEbmlTracks(extra.bytes, 0, extra.bytes.length);
    }
    if (!tracks && seeks.has(0x1654AE6B)) {
      const tAbs = segDataStart + seeks.get(0x1654AE6B);
      const res = await fetchElemBody(tAbs, 0x1654AE6B, PROBE_INITIAL_BYTES);
      if (res) {
        tracks = parseEbmlTracks(res.bytes, res.start, res.end);
        // Aproveita o mesmo Range se o bloco Info estiver adjacente no fim do arquivo.
        if (!duration && seeks.has(0x1549A966) && res.fullChunk) {
          const iAbs = segDataStart + seeks.get(0x1549A966);
          const rel = iAbs - res.baseOffset;
          if (rel >= 0 && rel + 8 < res.fullChunk.length) {
            const iid = readEbmlId(res.fullChunk, rel, res.fullChunk.length);
            const isz = iid && iid.id === 0x1549A966 ? readEbmlSize(res.fullChunk, iid.next, res.fullChunk.length) : null;
            if (isz && isz.size > 0 && isz.next + isz.size <= res.fullChunk.length) {
              duration = parseEbmlInfo(res.fullChunk, isz.next, isz.next + isz.size);
            }
          }
        }
      }
    }
    if (!duration && pendingInfo && pendingInfo.size <= 65536) {
      const extra = await fetchRangeBytes(url, pendingInfo.start, pendingInfo.start + pendingInfo.size - 1);
      duration = parseEbmlInfo(extra.bytes, 0, extra.bytes.length);
    } else if (!duration && seeks.has(0x1549A966)) {
      const iAbs = segDataStart + seeks.get(0x1549A966);
      const res = await fetchElemBody(iAbs, 0x1549A966, 32768);
      if (res) duration = parseEbmlInfo(res.bytes, res.start, res.end);
    }
    if (!tracks || (!tracks.video && !tracks.audios.length && !tracks.subs.length)) return null;
    const rows = formatMediaRows({ ...tracks, duration }, 'Cabeçalho MKV (TorBox)');
    return rows ? { rows } : null;
  }
  function readMp4Box(bytes, pos, end) {
    const limit = Math.min(bytes.length, end);
    if (pos + 8 > limit) return null;
    const rawSize = readUintBE(bytes, pos, 4);
    const type = readFourCC(bytes, pos + 4);
    let size = rawSize, headerSize = 8;
    if (rawSize === 1) {
      if (pos + 16 > limit) return null;
      size = readUintBE(bytes, pos + 8, 8);
      headerSize = 16;
    } else if (rawSize === 0) {
      size = end - pos;
    }
    if (!Number.isFinite(size) || size < headerSize) return null;
    return { type, size, headerSize, dataStart: pos + headerSize, end: pos + size };
  }
  function decodeMp4Lang(packed) {
    const a = (packed >> 10) & 0x1F, b = (packed >> 5) & 0x1F, c = packed & 0x1F;
    if (!a || !b || !c || a > 26 || b > 26 || c > 26) return '';
    const lang = String.fromCharCode(a + 0x60, b + 0x60, c + 0x60);
    return lang === 'und' ? '' : lang;
  }
  function mapMp4Codec(fourcc) {
    const f = String(fourcc || '');
    if (f === 'hvc1' || f === 'hev1' || f === 'dvh1' || f === 'dvhe') return 'HEVC';
    if (f === 'avc1' || f === 'avc3') return 'H264';
    if (f === 'av01') return 'AV1';
    if (f === 'vp09') return 'VP9';
    if (f === 'ec-3') return 'EAC3';
    if (f === 'ac-3') return 'AC3';
    if (f === 'mlpa') return 'TRUEHD';
    if (f === 'mp4a') return 'AAC';
    if (f === 'Opus') return 'OPUS';
    if (f === 'fLaC') return 'FLAC';
    if (/^dts/i.test(f)) return 'DTS';
    if (f === 'tx3g') return 'TX3G';
    if (f === 'wvtt') return 'VTT';
    if (f === 'stpp') return 'TTML';
    return f.toUpperCase();
  }
  function parseDec3Atmos(bytes, start, end) {
    if (start + 2 > end) return { channels: 0, atmos: false };
    const numIndSub = (bytes[start + 1] & 0x07) + 1;
    let q = start + 2, maxCh = 0;
    for (let i = 0; i < numIndSub && q + 3 <= end; i++) {
      const acmod = (bytes[q + 1] >> 1) & 0x07;
      const lfe = bytes[q + 1] & 1;
      const ch = (AC3_CH[acmod] || 2) + lfe;
      if (ch > maxCh) maxCh = ch;
      const numDepSub = (bytes[q + 2] >> 1) & 0x0F;
      q += numDepSub > 0 ? 4 : 3;
    }
    const atmos = q + 2 <= end && (bytes[q] & 0x01) === 1;
    return { channels: maxCh, atmos };
  }
  function forEachMp4Box(bytes, start, end, fn) {
    let p = start;
    while (p + 8 <= end) {
      const box = readMp4Box(bytes, p, end);
      if (!box) break;
      const clampedEnd = Math.min(end, box.end);
      fn(box, clampedEnd);
      p = clampedEnd;
    }
  }
  function parseMp4Track(bytes, start, end) {
    let handler = '', lang = '', elng = '', hdlrName = '', udtaName = '', stsdBox = null;
    const scanMdia = (s, e) => forEachMp4Box(bytes, s, e, (box, ce) => {
      if (box.type === 'mdhd') {
        const ver = bytes[box.dataStart];
        const off = box.dataStart + (ver === 1 ? 32 : 20);
        if (off + 2 <= ce) lang = decodeMp4Lang(readUintBE(bytes, off, 2));
      } else if (box.type === 'elng' && ce - box.dataStart > 4) {
        elng = decodeUtf8(bytes, box.dataStart + 4, ce - box.dataStart - 4);
      } else if (box.type === 'hdlr' && box.dataStart + 12 <= ce) {
        handler = readFourCC(bytes, box.dataStart + 8);
        if (box.dataStart + 24 < ce) {
          let raw = decodeUtf8(bytes, box.dataStart + 24, ce - box.dataStart - 24);
          if (raw && !/^(?:VideoHandler|SoundHandler|SubtitleHandler|GPAC ISO|Core Media)/i.test(raw)) hdlrName = raw;
        }
      } else if (box.type === 'minf') scanMinf(box.dataStart, ce);
    });
    const scanMinf = (s, e) => forEachMp4Box(bytes, s, e, (box, ce) => {
      if (box.type === 'stbl') {
        forEachMp4Box(bytes, box.dataStart, ce, (sb, sbe) => { if (sb.type === 'stsd') stsdBox = { s: sb.dataStart, e: sbe }; });
      }
    });
    forEachMp4Box(bytes, start, end, (box, ce) => {
      if (box.type === 'mdia') scanMdia(box.dataStart, ce);
      else if (box.type === 'udta') {
        forEachMp4Box(bytes, box.dataStart, ce, (ub, ube) => {
          if ((ub.type === 'name' || ub.type === '\xA9nam') && ube > ub.dataStart) udtaName = decodeUtf8(bytes, ub.dataStart, ube - ub.dataStart);
        });
      }
    });
    if (!stsdBox || stsdBox.s + 16 > stsdBox.e) return null;
    const entry = readMp4Box(bytes, stsdBox.s + 8, stsdBox.e);
    if (!entry) return null;
    const codec = mapMp4Codec(entry.type);
    const finalLang = elng || lang;
    const title = udtaName || hdlrName;
    if (handler === 'vide') {
      const width = entry.dataStart + 26 <= stsdBox.e ? readUintBE(bytes, entry.dataStart + 24, 2) : 0;
      const height = entry.dataStart + 28 <= stsdBox.e ? readUintBE(bytes, entry.dataStart + 26, 2) : 0;
      let dovi = null, hdr = '';
      forEachMp4Box(bytes, entry.dataStart + 78, Math.min(stsdBox.e, entry.end), (sb, sbe) => {
        if (sb.type === 'dvcC' || sb.type === 'dvvC') dovi = parseDoviRecord(bytes, sb.dataStart, sbe - sb.dataStart) || dovi;
        else if (sb.type === 'colr' && sb.dataStart + 8 <= sbe && readFourCC(bytes, sb.dataStart) === 'nclx') {
          const tr = readUintBE(bytes, sb.dataStart + 6, 2);
          hdr = tr === 16 ? 'HDR10' : tr === 18 ? 'HLG' : hdr;
        }
      });
      return {
        kind: 'video',
        data: { codec, width, height, dvProfile: dovi?.dvProfile || 0, dvCompat: dovi?.dvCompat || 0, hdr10p: false, hdr }
      };
    }
    if (handler === 'soun') {
      const ver = entry.dataStart + 10 <= stsdBox.e ? readUintBE(bytes, entry.dataStart + 8, 2) : 0;
      let channels = ver === 2
        ? (entry.dataStart + 36 <= stsdBox.e ? readUintBE(bytes, entry.dataStart + 32, 4) : 0)
        : (entry.dataStart + 18 <= stsdBox.e ? readUintBE(bytes, entry.dataStart + 16, 2) : 0);
      let atmos = false;
      const subOff = entry.dataStart + (ver === 2 ? 64 : ver === 1 ? 44 : 28);
      forEachMp4Box(bytes, subOff, Math.min(stsdBox.e, entry.end), (sb, sbe) => {
        if (sb.type === 'dec3') {
          const dec = parseDec3Atmos(bytes, sb.dataStart, sbe);
          if (dec.channels > 0) channels = dec.channels;
          if (dec.atmos) atmos = true;
        } else if (sb.type === 'dac3' && sb.dataStart + 2 <= sbe) {
          const acmod = (bytes[sb.dataStart + 1] >> 3) & 0x07;
          const lfe = (bytes[sb.dataStart + 1] >> 2) & 1;
          channels = (AC3_CH[acmod] || 2) + lfe;
        }
      });
      return { kind: 'audio', data: { lang: finalLang, title, codec, channels, atmos, profile: '' } };
    }
    if (handler === 'sbtl' || handler === 'text' || handler === 'subt') {
      return { kind: 'sub', data: { lang: finalLang, title, codec, forced: false } };
    }
    return null;
  }
  function parseMp4Moov(bytes, start, end) {
    const out = { video: null, audios: [], subs: [], duration: 0 };
    forEachMp4Box(bytes, start, end, (box, ce) => {
      if (box.type === 'mvhd') {
        const ver = bytes[box.dataStart];
        const tsOff = box.dataStart + (ver === 1 ? 20 : 12);
        const durLen = ver === 1 ? 8 : 4;
        if (tsOff + 4 + durLen <= ce) {
          const scale = readUintBE(bytes, tsOff, 4);
          const dur = readUintBE(bytes, tsOff + 4, durLen);
          if (scale > 0 && dur > 0) out.duration = dur / scale;
        }
      } else if (box.type === 'trak') {
        const tr = parseMp4Track(bytes, box.dataStart, ce);
        if (tr?.kind === 'video' && !out.video) out.video = tr.data;
        else if (tr?.kind === 'audio') out.audios.push(tr.data);
        else if (tr?.kind === 'sub') out.subs.push(tr.data);
      }
    });
    if (!out.video && !out.audios.length && !out.subs.length) return null;
    const rows = formatMediaRows(out, 'Cabeçalho MP4 (TorBox)');
    return rows ? { rows } : null;
  }
  async function probeMp4Container(url, firstBytes, totalSize) {
    let chunk = firstBytes, baseOffset = 0;
    for (let hop = 0; hop < 4; hop++) {
      let p = 0, jumpTo = 0;
      while (p + 8 <= chunk.length) {
        if (readUintBE(chunk, p, 4) === 1 && p + 16 > chunk.length) { jumpTo = baseOffset + p; break; }
        const box = readMp4Box(chunk, p, chunk.length + 1e15);
        if (!box) break;
        if (box.type === 'moov') {
          if (box.end <= chunk.length) return parseMp4Moov(chunk, box.dataStart, box.end);
          if (box.size <= PROBE_MAX_BYTES) {
            const moovChunk = await fetchRangeBytes(url, baseOffset + box.dataStart, baseOffset + box.end - 1);
            return parseMp4Moov(moovChunk.bytes, 0, moovChunk.bytes.length);
          }
          return null;
        }
        if (box.end > chunk.length) { jumpTo = baseOffset + box.end; break; }
        p = box.end;
      }
      if (!jumpTo || (totalSize > 0 && jumpTo >= totalSize)) break;
      const nextEnd = totalSize > 0 ? Math.min(totalSize - 1, jumpTo + PROBE_INITIAL_BYTES - 1) : jumpTo + PROBE_INITIAL_BYTES - 1;
      const nextRes = await fetchRangeBytes(url, jumpTo, nextEnd);
      chunk = nextRes.bytes;
      baseOffset = jumpTo;
    }
    return null;
  }
  async function probeRemoteContainer(item, chosenFile) {
    const file = chosenFile || pickVideoFile(item?.files);
    if (!file || !isProbeableContainer(file.name)) return null;
    try {
      const url = await requestDirectLink(item, file);
      const end = file.size > 0 ? Math.min(PROBE_INITIAL_BYTES - 1, file.size - 1) : PROBE_INITIAL_BYTES - 1;
      const first = await fetchRangeBytes(url, 0, end);
      const b = first.bytes;
      const total = first.totalSize || file.size || 0;
      const isMkv = b.length >= 4 && b[0] === 0x1A && b[1] === 0x45 && b[2] === 0xDF && b[3] === 0xA3;
      if (isMkv || PROBE_MKV_RE.test(file.name)) return await probeMkvContainer(url, b, total);
      const isMp4 = b.length >= 8 && /^(?:ftyp|free|skip|wide|mdat|moov)$/.test(readFourCC(b, 4));
      if (isMp4 || PROBE_MP4_RE.test(file.name)) return await probeMp4Container(url, b, total);
      return null;
    } catch { return null; }
  }
  function extractFilenameHints(name, videoName) {
    const text = `${name || ''} ${videoName || ''}`;
    const hints = [];
    if (/\b(?:2160p|4k|uhd)\b/i.test(text)) hints.push('4K');
    else if (/\b1080p\b/i.test(text)) hints.push('1080p');
    if (/\b(?:hevc|x265|h\.?265)\b/i.test(text)) hints.push('HEVC');
    else if (/\b(?:av1)\b/i.test(text)) hints.push('AV1');
    else if (/\b(?:x264|h\.?264|avc)\b/i.test(text)) hints.push('H264');
    if (/\b(?:dv|dovi|dolby\.?vision)\b/i.test(text)) hints.push('DV');
    if (/\bhdr10(?:\+|[-._]?plus|p)\b/i.test(text)) hints.push('HDR10+');
    else if (/\bhdr10?\b/i.test(text)) hints.push('HDR10');
    if (/\batmos\b/i.test(text)) hints.push('Atmos');
    if (/\btruehd\b/i.test(text)) hints.push('TrueHD');
    else if (/\b(?:ddp|e-?ac-?3|eac3)\b/i.test(text)) hints.push('EAC3');
    else if (/\bdts-?hd(?:\s*ma)?\b/i.test(text)) hints.push('DTS-HD');
    if (/\b(?:dual|multi|pt[-_ ]?br|portugu[eê]s|dublado)\b/i.test(text)) hints.push('PT/Multi (no título)');
    return [...new Set(hints)].join(' • ');
  }
  async function fetchTorBoxTorrentInfo(hash) {
    const key = keyNow();
    if (!key || blockedAuth) return null;
    try {
      const res = await request(`${API}/torrents/torrentinfo?hash=${encodeURIComponent(hash)}&timeout=5&use_cache_lookup=true`, `Bearer ${key}`);
      if (res.status < 200 || res.status >= 300) return null;
      const body = JSON.parse(res.responseText);
      const data = body?.success === true ? body.data : null;
      if (!data) return null;
      const files = Array.isArray(data.files) ? data.files : [];
      const videos = videoFilesOf(files);
      const extSubs = files.filter(f => SUB_EXT_RE.test(f.name));
      const rows = [{ label: 'Fonte', value: 'Sem MediaInfo no DMM — arquivos via TorBox', highlight: false }];
      const summary = [formatBytes(data.size),
        Number.isFinite(data.seeds) && data.seeds > 0 ? `${data.seeds} seeds` : '',
        Number.isFinite(data.peers) && data.peers > 0 ? `${data.peers} peers` : ''].filter(Boolean).join(' • ');
      if (summary) rows.push({ label: 'Torrent', value: summary, highlight: false });
      const hints = extractFilenameHints(data.name, videos[0]?.name);
      if (hints) rows.push({ label: 'Pistas no nome', value: hints, highlight: false });
      if (extSubs.length) {
        const ptSub = extSubs.some(f => isPtLang('', baseName(f.name)));
        const subNames = extSubs.slice(0, 4).map(f => baseName(f.name)).join(' | ');
        rows.push({
          label: `Legendas externas (${extSubs.length})`,
          value: subNames + (extSubs.length > 4 ? ` (+${extSubs.length - 4})` : ''),
          highlight: ptSub
        });
      }
      const shown = (videos.length ? videos : files).slice(0, 5);
      if (shown.length) {
        const listText = shown.map(f => `${baseName(f.name)}${f.size ? ` (${formatBytes(f.size)})` : ''}`).join(' | ');
        const extra = (videos.length || files.length) - shown.length;
        rows.push({
          label: `${videos.length ? 'Vídeos' : 'Arquivos'} (${videos.length || files.length})`,
          value: listText + (extra > 0 ? ` (+${extra})` : ''),
          highlight: false
        });
      }
      return rows.length > 1 ? { hash, rows, fallback: true } : null;
    } catch { return null; }
  }
  function cacheMediaResult(keys, res) {
    if (!res) return;
    for (const k of keys) {
      if (!k) continue;
      if (mediaInfoCache.size >= 64) mediaInfoCache.delete(mediaInfoCache.keys().next().value);
      mediaInfoCache.set(k, res);
    }
  }
  async function queryDmmSnapshot(hash) {
    if (!IS_DMM || !hash) return { missing: true };
    try {
      const res = await fetch(`/api/torrents/mediainfo?hash=${hash}`, { credentials: 'same-origin' });
      if (res.status === 404) return { missing: true };
      if (res.status === 429) return { rateLimited: true, error: 'Limite temporário do DMM atingido. Tente novamente em instantes.' };
      if (!res.ok) return { missing: true, error: `DMM: HTTP ${res.status}.` };
      const data = await res.json();
      const rows = parseMediaInfo(data);
      return rows ? { hash, rows } : { missing: true };
    } catch {
      return { missing: true, error: 'Falha ao consultar MediaInfo no DMM.' };
    }
  }
  async function fetchItemMediaInfo(item, allowProbe = true) {
    const hash = item.kind === 'torrents' && HASH40_RE.test(item.hash) ? item.hash.toLowerCase() : '';
    const cacheKey = allowProbe ? `${item.kind}:${item.id}` : `hash:${hash}`;
    const cached = mediaInfoCache.get(cacheKey) || (hash && mediaInfoCache.get(hash));
    if (cached && !(cached.fallback && allowProbe && item.ready)) return cached;
    let dmmErr = '';
    if (IS_DMM && hash) {
      const snap = await queryDmmSnapshot(hash);
      if (snap.rows) { cacheMediaResult([cacheKey, hash], snap); return snap; }
      if (snap.rateLimited) return { error: snap.error };
      if (snap.error) dmmErr = snap.error;
    }
    if (allowProbe && item.ready && keyNow() && !blockedAuth) {
      const probed = await probeRemoteContainer(item);
      if (probed?.rows) { cacheMediaResult([cacheKey, hash], probed); return probed; }
    }
    if (hash) {
      const fb = await fetchTorBoxTorrentInfo(hash);
      if (fb) { cacheMediaResult([cacheKey, hash], fb); return fb; }
    }
    return { error: dmmErr || 'Sem MediaInfo disponível para este arquivo.' };
  }
  async function fetchDmmMediaInfo(rawHashOrMagnet) {
    if (!IS_DMM) return { error: 'Disponível apenas no DMM.' };
    const hash = extractHash(rawHashOrMagnet);
    if (!hash) return { error: 'Hash/magnet inválido (precisa de 40 caracteres hex).' };
    const cached = mediaInfoCache.get(hash);
    const readyItem = liveReady.find(x => x.kind === 'torrents' && x.hash.toLowerCase() === hash);
    if (cached && !(cached.fallback && readyItem)) return cached;
    const snap = await queryDmmSnapshot(hash);
    if (snap.rows) { cacheMediaResult([hash], snap); return snap; }
    if (snap.rateLimited) return { error: snap.error };
    if (readyItem && keyNow() && !blockedAuth) {
      const probed = await probeRemoteContainer(readyItem);
      if (probed?.rows) { cacheMediaResult([hash, `${readyItem.kind}:${readyItem.id}`], probed); return probed; }
    }
    const fb = await fetchTorBoxTorrentInfo(hash);
    if (fb) { cacheMediaResult([hash], fb); return fb; }
    return { error: snap.error || 'Sem snapshot de MediaInfo no DMM para este release.' };
  }
  function renderMediaInfoRows(container, res) {
    container.replaceChildren();
    if (!res) return;
    if (res.error) {
      const p = document.createElement('div');
      p.className = 'tbwd-mi-msg';
      p.textContent = res.error;
      container.appendChild(p);
      return;
    }
    for (const row of res.rows) {
      const line = document.createElement('div');
      line.className = `tbwd-mi-row${row.highlight ? ' tbwd-mi-pt' : ''}`;
      const k = document.createElement('strong');
      k.textContent = `${row.label}: `;
      line.append(k, document.createTextNode(row.value));
      container.appendChild(line);
    }
  }
  async function fetchAccountInfo(force = false) {
    const key = keyNow();
    if (!key || blockedAuth) return;
    if (!force && accountInfo && Date.now() - accountFetchedAt < ACCOUNT_TTL) return;
    const seq = ++accountSeq;
    const rev = revision;
    try {
      const res = await request(`${API}/user/me?settings=true&download_stats=true`, `Bearer ${key}`);
      if (seq !== accountSeq || rev !== revision || key !== keyNow()) return;
      if (res.status >= 200 && res.status < 300) {
        const body = JSON.parse(res.responseText);
        if (body?.success === true && body.data) {
          accountInfo = body.data;
          accountFetchedAt = Date.now();
          renderPanel();
        }
      }
    } catch { /* consulta opcional ao abrir o painel */ }
  }
  async function fetchQueued() {
    const key = keyNow();
    if (!key || blockedAuth) return;
    const seq = ++queuedSeq;
    const rev = revision;
    try {
      const types = accountInfo && accountInfo.plan !== 2 ? ['torrent', 'webdl'] : ['torrent', 'usenet', 'webdl'];
      const results = await Promise.allSettled(
        types.map(async t => {
          const res = await request(`${API}/queued/getqueued?type=${t}&bypass_cache=true&limit=50`, `Bearer ${key}`);
          if (res.status < 200 || res.status >= 300) return [];
          const body = JSON.parse(res.responseText);
          if (body?.success !== true || !body.data) return [];
          const list = Array.isArray(body.data) ? body.data : [body.data];
          return list.map(q => ({ ...q, type: q.type || t }));
        })
      );
      if (seq !== queuedSeq || rev !== revision || key !== keyNow()) return;
      const merged = new Map();
      for (const r of results) {
        if (r.status !== 'fulfilled') continue;
        for (const q of r.value) merged.set(`${String(q.type)}:${q.id}`, q);
      }
      queuedItems = [...merged.values()].sort((a, b) => {
        const ac = String(a.created_at || ''), bc = String(b.created_at || '');
        return bc > ac ? 1 : bc < ac ? -1 : Number(b.id) - Number(a.id);
      });
      renderPanel();
    } catch { /* fila opcional */ }
  }
  async function controlDownload(kind, id, operation, btn) {
    const key = keyNow();
    if (!key) return;
    if (operation === 'delete' && !confirm('Excluir este item do TorBox?')) return;
    const map = {
      torrents: { path: '/torrents/controltorrent', field: 'torrent_id' },
      usenet: { path: '/usenet/controlusenetdownload', field: 'usenet_id' },
      webdl: { path: '/webdl/controlwebdownload', field: 'webdl_id' },
      queued: { path: '/queued/controlqueued', field: 'queued_id' }
    };
    const cfg = map[kind];
    if (!cfg) return;
    const prevText = btn?._lbl?.textContent || btn?.textContent || '';
    if (btn) { btn.disabled = true; setBtnText(btn, '...'); }
    try {
      const res = await request(`${API}${cfg.path}`, `Bearer ${key}`, {
        method: 'POST',
        body: { [cfg.field]: Number(id), operation }
      });
      checkHttp(res, 'TorBox');
      const body = JSON.parse(res.responseText);
      if (body?.success !== true) throw error(body?.detail || 'TorBox recusou a ação.');
      notify(body.detail || 'Ação executada no TorBox.');
      if (btn) {
        if (operation === 'reannounce' && btn.isConnected) setBtnText(btn, 'Feito');
        setTimeout(() => {
          if (btn.isConnected) { btn.disabled = false; setBtnText(btn, prevText); }
        }, operation === 'reannounce' ? 1400 : 1600);
      }
      if (kind === 'queued') void fetchQueued();
      schedule(0);
    } catch (e) {
      notify(e?.message || 'Não foi possível executar a ação no TorBox.');
      if (btn && btn.isConnected) { btn.disabled = false; setBtnText(btn, prevText); }
    }
  }
  function directLinkKey(item, file) {
    return `${item.kind}:${item.id}:${file.id}`;
  }
  function cachedDirectLink(item, chosenFile) {
    const file = chosenFile || pickVideoFile(item.files);
    if (!file) return null;
    const cacheKey = directLinkKey(item, file);
    const hit = directLinkCache.get(cacheKey);
    if (!hit) return null;
    if (Date.now() - hit.at > DIRECT_LINK_TTL) {
      directLinkCache.delete(cacheKey);
      return null;
    }
    return { url: hit.url, file };
  }
  function rememberDirectLink(item, file, url) {
    if (directLinkCache.size >= 32) directLinkCache.delete(directLinkCache.keys().next().value);
    directLinkCache.set(directLinkKey(item, file), { url, at: Date.now() });
  }
  async function requestDirectLink(item, chosenFile) {
    const key = keyNow();
    if (!key) throw error('API key não configurada.');
    const file = chosenFile || pickVideoFile(item.files);
    if (!file) throw error('Nenhum arquivo disponível neste item.');
    const hit = cachedDirectLink(item, file);
    if (hit) return hit.url;
    const paramByKind = { torrents: 'torrent_id', usenet: 'usenet_id', webdl: 'web_id' };
    const idParam = paramByKind[item.kind];
    if (!idParam) throw error('Tipo de item não suportado.');
    const qs = `token=${encodeURIComponent(key)}&${idParam}=${encodeURIComponent(item.id)}&file_id=${encodeURIComponent(file.id)}&append_name=true`;
    const res = await request(`${API}/${item.kind}/requestdl?${qs}`, `Bearer ${key}`);
    checkHttp(res, 'TorBox');
    const body = JSON.parse(res.responseText);
    if (body?.success !== true || typeof body.data !== 'string' || !/^https?:\/\//i.test(body.data)) {
      throw error(body?.detail || 'Link direto indisponível.');
    }
    rememberDirectLink(item, file, body.data);
    return body.data;
  }
  function triggerInfuseHref(infuseHref) {
    const a = document.createElement('a');
    a.href = infuseHref;
    a.rel = 'noopener';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
  function showInfuseLink(card, infuseHref, fileName) {
    if (!card || !card.isConnected) return;
    let bar = card.querySelector(':scope > .tbwd-infuse-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.className = 'tbwd-infuse-bar';
      card.appendChild(bar);
    }
    const link = document.createElement('a');
    link.className = 'tbwd-mini tbwd-mini-watch tbwd-infuse-link';
    link.href = infuseHref;
    link.rel = 'noopener';
    link.textContent = fileName ? `Abrir ${fileName} no Infuse ↗` : 'Abrir no Infuse ↗';
    const close = miniBtn('×', () => bar.remove());
    close.setAttribute('aria-label', 'Fechar link do Infuse');
    bar.replaceChildren(link, close);
  }
  async function openInInfuse(item, btn, chosenFile, card) {
    const file = chosenFile || pickVideoFile(item.files);
    if (!file) { notify('Nenhum arquivo disponível neste item.'); return; }
    const hit = cachedDirectLink(item, file);
    if (hit) {
      // Caminho síncrono dentro do gesto do usuário: Safari iOS aceita o esquema infuse:// sem bloquear.
      const infuseHref = `infuse://x-callback-url/play?url=${encodeURIComponent(hit.url)}`;
      showInfuseLink(card, infuseHref, chosenFile ? baseName(file.name) : '');
      triggerInfuseHref(infuseHref);
      notify('Abrindo no Infuse…');
      return;
    }
    const prevText = btn?._lbl?.textContent || btn?.textContent || '';
    if (btn) { btn.disabled = true; setBtnText(btn, '...'); }
    try {
      const url = await requestDirectLink(item, file);
      const infuseHref = `infuse://x-callback-url/play?url=${encodeURIComponent(url)}`;
      showInfuseLink(card, infuseHref, chosenFile ? baseName(file.name) : '');
      triggerInfuseHref(infuseHref);
      notify('Link pronto — se o Infuse não abrir, toque em "Abrir no Infuse ↗".');
    } catch (e) {
      notify(e?.message || 'Falha ao solicitar link para o Infuse.');
    } finally {
      if (btn && btn.isConnected) { btn.disabled = false; setBtnText(btn, prevText); }
    }
  }
  async function copyDirectLink(item, btn, chosenFile) {
    const file = chosenFile || pickVideoFile(item.files);
    if (!file) { notify('Nenhum arquivo disponível neste item.'); return; }
    const prevText = btn?._lbl?.textContent || btn?.textContent || '';
    const finishCopy = async url => {
      const copied = await copyText(url);
      notify(copied ? 'Link direto copiado para a área de transferência.' : 'Não foi possível copiar o link.');
      if (btn && btn.isConnected) {
        setBtnText(btn, copied ? 'Copiado' : prevText);
        setTimeout(() => { if (btn.isConnected) setBtnText(btn, prevText); }, 1600);
      }
    };
    const hit = cachedDirectLink(item, file);
    if (hit) { await finishCopy(hit.url); return; }
    if (btn) { btn.disabled = true; setBtnText(btn, '...'); }
    try {
      const url = await requestDirectLink(item, file);
      await finishCopy(url);
    } catch (e) {
      notify(e?.message || 'Falha ao gerar link direto.');
      if (btn && btn.isConnected) setBtnText(btn, prevText);
    } finally {
      if (btn && btn.isConnected) btn.disabled = false;
    }
  }
  async function runLibrarySearch() {
    const key = keyNow();
    if (!key || !panelSearchInput || !panelSearchOut) return;
    const seq = ++searchSeq;
    const rev = revision;
    const q = panelSearchInput.value.trim();
    if (!q) { panelSearchOut.replaceChildren(); return; }
    panelSearchOut.textContent = 'Buscando na biblioteca TorBox…';
    try {
      const url = `${API}/downloads/search?query=${encodeURIComponent(q)}&files=true&limit=10`;
      const res = await request(url, `Bearer ${key}`);
      if (seq !== searchSeq || rev !== revision || !panelOpen()) return;
      checkHttp(res, 'TorBox');
      const body = JSON.parse(res.responseText);
      const listData = body?.success === true && Array.isArray(body.data) ? body.data : [];
      panelSearchOut.replaceChildren();
      if (!listData.length) {
        const empty = document.createElement('div');
        empty.className = 'tbwd-mi-msg';
        empty.textContent = 'Nenhum item encontrado na sua biblioteca TorBox.';
        panelSearchOut.appendChild(empty);
        return;
      }
      for (const raw of listData) {
        const kind = KIND_FROM_TYPE[raw.download_type];
        if (!kind) continue;
        panelSearchOut.appendChild(renderReadyCard(normalizeDownloadItem(raw, kind), true));
      }
    } catch (e) {
      if (seq !== searchSeq || rev !== revision || !panelOpen()) return;
      panelSearchOut.textContent = e?.message || 'Falha ao buscar na biblioteca TorBox.';
    }
  }
  async function fetchServerEvents() {
    const key = keyNow();
    if (!key || blockedAuth || !panelEventsOut) return;
    const seq = ++eventsSeq;
    const rev = revision;
    panelEventsOut.textContent = 'Carregando eventos do TorBox…';
    try {
      const res = await request(`${API}/notifications/mynotifications?bypass_cache=true`, `Bearer ${key}`);
      if (seq !== eventsSeq || rev !== revision) return;
      checkHttp(res, 'TorBox');
      const body = JSON.parse(res.responseText);
      serverEvents = body?.success === true && Array.isArray(body.data) ? body.data : [];
      renderEventsBox();
    } catch (e) {
      if (seq !== eventsSeq || rev !== revision) return;
      panelEventsOut.textContent = e?.message || 'Falha ao carregar eventos do TorBox.';
    }
  }
  async function clearServerEvent(id, btn) {
    const key = keyNow();
    const rev = revision;
    if (!key) return;
    if (id === null && !confirm('Limpar todos os eventos do TorBox?')) return;
    if (btn) btn.disabled = true;
    try {
      const path = id === null ? '/notifications/clear' : `/notifications/clear/${encodeURIComponent(id)}`;
      const res = await request(`${API}${path}`, `Bearer ${key}`, { method: 'POST' });
      if (rev !== revision || key !== keyNow()) return;
      checkHttp(res, 'TorBox');
      eventsSeq++;
      serverEvents = id === null ? [] : serverEvents.filter(ev => String(ev.id) !== String(id));
      renderEventsBox();
    } catch (e) {
      notify(e?.message || 'Não foi possível limpar eventos.');
      if (btn && btn.isConnected) btn.disabled = false;
    }
  }
  function renderEventsBox() {
    if (!panelEventsOut) return;
    panelEventsOut.replaceChildren();
    if (!serverEvents.length) {
      const msg = document.createElement('div');
      msg.className = 'tbwd-mi-msg';
      msg.textContent = 'Nenhum evento pendente no servidor do TorBox.';
      panelEventsOut.appendChild(msg);
      return;
    }
    const bar = document.createElement('div');
    bar.className = 'tbwd-item-btns';
    bar.append(
      miniBtn('Atualizar', () => void fetchServerEvents(), 'primary', 'refresh'),
      miniBtn('Limpar tudo', b => void clearServerEvent(null, b), 'danger', 'trash')
    );
    panelEventsOut.appendChild(bar);
    for (const ev of serverEvents.slice(0, 15)) {
      const row = document.createElement('div');
      row.className = 'tbwd-ev-row';
      const head = document.createElement('div');
      head.className = 'tbwd-ev-head';
      const title = document.createElement('strong');
      title.textContent = String(ev.title || 'TorBox');
      const right = document.createElement('span');
      right.className = 'tbwd-ev-meta';
      const dt = formatEventDate(ev.created_at);
      if (dt) right.appendChild(document.createTextNode(dt + ' '));
      right.appendChild(miniBtn('×', b => void clearServerEvent(ev.id, b)));
      head.append(title, right);
      const body = document.createElement('div');
      body.className = 'tbwd-mi-msg';
      body.textContent = String(ev.message || '');
      row.append(head, body);
      panelEventsOut.appendChild(row);
    }
  }
  function setBtnText(btn, text) {
    if (!btn) return;
    const target = btn._lbl || btn;
    if (target.textContent !== text) target.textContent = text;
  }
  function decorateBtn(b, text, iconName, iconSize) {
    if (!iconName) {
      b.textContent = text;
      return;
    }
    const lbl = document.createElement('span');
    lbl.className = 'tbwd-btn-lbl';
    lbl.textContent = text;
    b._lbl = lbl;
    b.append(icon(iconName, iconSize), lbl);
  }
  function miniBtn(text, handler, variant = '', iconName = '') {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `tbwd-mini${variant ? ` tbwd-mini-${variant}` : ''}`;
    decorateBtn(b, text, iconName, 12);
    b.addEventListener('click', event => { event.stopPropagation(); handler(b); });
    return b;
  }
  function action(text, handler, close = true, variant = '', iconName = '') {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `tbwd-action${variant ? ` tbwd-action-${variant}` : ''}`;
    decorateBtn(b, text, iconName, 14);
    b.addEventListener('click', event => {
      event.stopPropagation();
      if (close) closePanel();
      handler();
    });
    return b;
  }
  // --------------------------------------------------------------- Painel UI
  function buildPanel() {
    panel = document.createElement('div');
    panel.id = 'tbwd-panel';
    panel.hidden = true;
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', `Controles do ${SCRIPT_TITLE}`);
    const header = document.createElement('div');
    header.className = 'tbwd-header';
    const headMain = document.createElement('div');
    headMain.className = 'tbwd-head-main';
    const brandMark = document.createElement('span');
    brandMark.className = 'tbwd-brand';
    brandMark.setAttribute('aria-hidden', 'true');
    brandMark.appendChild(icon('cloud', 20));
    panelDot = document.createElement('span');
    panelDot.className = 'tbwd-dot';
    panelDot.dataset.state = 'idle';
    panelDot.setAttribute('aria-hidden', 'true');
    const title = document.createElement('h2');
    title.className = 'tbwd-title';
    title.textContent = SCRIPT_TITLE;
    headMain.append(brandMark, title, panelDot);
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'tbwd-close';
    closeBtn.setAttribute('aria-label', 'Fechar');
    closeBtn.appendChild(icon('close', 15));
    closeBtn.addEventListener('click', event => {
      event.stopPropagation();
      closePanel();
      button?.focus();
    });
    header.append(headMain, closeBtn);

    const TAB_ORDER = ['downloads', 'search', 'options'];
    const tablist = document.createElement('div');
    tablist.className = 'tbwd-tabs';
    tablist.setAttribute('role', 'tablist');
    tablist.addEventListener('keydown', event => {
      const idx = TAB_ORDER.indexOf(activeTab);
      if (idx < 0) return;
      let next = -1;
      if (event.key === 'ArrowRight') next = (idx + 1) % TAB_ORDER.length;
      else if (event.key === 'ArrowLeft') next = (idx + TAB_ORDER.length - 1) % TAB_ORDER.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = TAB_ORDER.length - 1;
      if (next < 0) return;
      event.preventDefault();
      const targetId = TAB_ORDER[next];
      setActiveTab(targetId);
      panelTabBtns[targetId]?.focus();
    });
    panelTabBtns = {};
    panelTabPanels = {};
    const makeTab = (id, label, iconName) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.id = `tbwd-tab-${id}`;
      b.className = 'tbwd-tab';
      b.dataset.tbwdTab = id;
      b.tabIndex = id === activeTab ? 0 : -1;
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', id === activeTab ? 'true' : 'false');
      b.setAttribute('aria-controls', `tbwd-tabpanel-${id}`);
      decorateBtn(b, label, iconName, 13);
      b.addEventListener('click', event => { event.stopPropagation(); setActiveTab(id); });
      panelTabBtns[id] = b;
      tablist.appendChild(b);
      const p = document.createElement('div');
      p.id = `tbwd-tabpanel-${id}`;
      p.className = 'tbwd-tabpanel';
      p.dataset.tbwdTabpanel = id;
      p.setAttribute('role', 'tabpanel');
      p.setAttribute('aria-labelledby', b.id);
      p.hidden = id !== activeTab;
      panelTabPanels[id] = p;
      return p;
    };
    const tabDownloads = makeTab('downloads', 'Downloads', 'download');
    const tabSearch = makeTab('search', 'Buscar', 'search');
    const tabOptions = makeTab('options', 'Opções', 'sliders');

    // Aba Downloads: conta, status, ações rápidas e seções incrementais
    panelAccount = document.createElement('div');
    panelAccount.className = 'tbwd-account';
    panelAccount.hidden = true;
    panelDetail = document.createElement('p');
    panelDetail.className = 'tbwd-detail';
    panelDetail.setAttribute('aria-live', 'polite');
    const quickBar = document.createElement('div');
    quickBar.className = 'tbwd-quick-bar';
    panelPrimaryBtn = action('Verificar e atualizar', requestManual, true, 'primary', 'refresh');
    panelPause = action('Pausar', togglePause, false, '', 'pause');
    quickBar.append(panelPrimaryBtn, panelPause);
    panelSections = document.createElement('div');
    panelSections.className = 'tbwd-sections';
    const makeSec = heading => {
      const sec = document.createElement('div');
      sec.className = 'tbwd-sec';
      sec.hidden = true;
      const h = document.createElement('div');
      h.className = 'tbwd-sec-title';
      h.textContent = heading;
      const list = document.createElement('div');
      list.className = 'tbwd-sec-list';
      sec.append(h, list);
      return { sec, h, list };
    };
    ({ sec: secActive, h: secActiveTitle, list: secActiveList } = makeSec('Em andamento'));
    ({ sec: secQueued, h: secQueuedTitle, list: secQueuedList } = makeSec('Na fila'));
    ({ sec: secReady, list: secReadyList } = makeSec('Prontos recentes'));
    secEmpty = document.createElement('div');
    secEmpty.className = 'tbwd-empty';
    secEmpty.textContent = 'Nenhum download ativo ou recente listado.';
    secEmpty.hidden = true;
    panelSections.append(secActive, secQueued, secReady, secEmpty);
    tabDownloads.append(panelAccount, panelDetail, quickBar, panelSections);

    // Aba Buscar: busca na biblioteca TorBox + MediaInfo manual (DMM)
    panelSearchBox = document.createElement('div');
    panelSearchBox.className = 'tbwd-search-box tbwd-card-box';
    panelSearchBox.hidden = true;
    const sHead = document.createElement('div');
    sHead.className = 'tbwd-sec-title';
    sHead.textContent = 'Biblioteca TorBox';
    const sRow = document.createElement('div');
    sRow.className = 'tbwd-mi-form';
    panelSearchInput = document.createElement('input');
    panelSearchInput.type = 'search';
    panelSearchInput.className = 'tbwd-mi-input';
    panelSearchInput.placeholder = 'Buscar filme, série ou arquivo…';
    panelSearchInput.setAttribute('aria-label', 'Buscar na biblioteca TorBox');
    panelSearchInput.addEventListener('keydown', event => {
      if (event.key === 'Enter') { event.preventDefault(); void runLibrarySearch(); }
    });
    const sGo = miniBtn('Buscar', () => void runLibrarySearch(), 'primary', 'search');
    const sClr = miniBtn('×', () => { searchSeq++; panelSearchInput.value = ''; panelSearchOut.replaceChildren(); });
    sClr.setAttribute('aria-label', 'Limpar busca');
    sRow.append(panelSearchInput, sGo, sClr);
    panelSearchOut = document.createElement('div');
    panelSearchOut.className = 'tbwd-search-out';
    panelSearchBox.append(sHead, sRow, panelSearchOut);
    panelSearchNoKey = document.createElement('div');
    panelSearchNoKey.className = 'tbwd-mi-msg';
    panelSearchNoKey.textContent = 'Configure sua API key do TorBox na aba Opções para buscar na biblioteca.';
    panelSearchNoKey.hidden = true;
    tabSearch.append(panelSearchBox, panelSearchNoKey);

    if (IS_DMM) {
      panelMediaBox = document.createElement('div');
      panelMediaBox.className = 'tbwd-mi-box';
      panelMediaBox.dataset.tbwdBox = 'mediainfo';
      const mHead = document.createElement('div');
      mHead.className = 'tbwd-sec-title';
      mHead.textContent = 'MediaInfo do release (DMM)';
      const row = document.createElement('div');
      row.className = 'tbwd-mi-form';
      panelMediaInput = document.createElement('input');
      panelMediaInput.type = 'text';
      panelMediaInput.className = 'tbwd-mi-input';
      panelMediaInput.placeholder = 'Cole magnet (Copy) ou hash 40-hex…';
      panelMediaInput.setAttribute('aria-label', 'Magnet ou hash do release');
      const mWrap = document.createElement('div');
      mWrap.className = 'tbwd-input-wrap';
      const mClr = document.createElement('button');
      mClr.type = 'button';
      mClr.className = 'tbwd-input-clr';
      mClr.setAttribute('aria-label', 'Limpar campo');
      mClr.textContent = '×';
      mClr.hidden = true;
      const syncMediaClr = () => {
        const hasVal = !!panelMediaInput.value.trim();
        mClr.hidden = !hasVal;
        mWrap.classList.toggle('has-val', hasVal);
      };
      mClr.addEventListener('click', event => {
        event.stopPropagation();
        mediaLookupSeq++;
        panelMediaInput.value = '';
        panelMediaOut.replaceChildren();
        syncMediaClr();
        panelMediaInput.focus();
      });
      panelMediaInput.addEventListener('input', syncMediaClr);
      panelMediaInput.addEventListener('keydown', event => {
        if (event.key === 'Enter') { event.preventDefault(); void runMediaLookup(); }
      });
      mWrap.append(panelMediaInput, mClr);
      const pasteBtn = miniBtn('Colar', async () => {
        try {
          const clip = await navigator.clipboard.readText();
          if (clip) { panelMediaInput.value = clip.trim(); syncMediaClr(); void runMediaLookup(); return; }
        } catch { /* iOS pode exigir colagem manual no campo */ }
        panelMediaInput.focus();
      });
      const goBtn = miniBtn('Ver', () => void runMediaLookup(), 'primary', 'info');
      row.append(mWrap, pasteBtn, goBtn);
      panelMediaOut = document.createElement('div');
      panelMediaOut.className = 'tbwd-mi-result';
      panelMediaBox.append(mHead, row, panelMediaOut);
      tabSearch.appendChild(panelMediaBox);
    }

    // Aba Opções: acordeão exclusivo no estilo ReleaseSection + conta TorBox
    panelOptBtns = {};
    panelOptBoxes = {};
    const optGroup = document.createElement('div');
    optGroup.className = 'tbwd-actions';
    const addAccordion = (id, label, box, iconName) => {
      const acc = document.createElement('div');
      acc.className = 'tbwd-acc';
      const b = action(label, () => toggleOptionBox(id), false, '', iconName);
      b.classList.add('tbwd-acc-head');
      const chev = icon('chevron', 14);
      chev.classList.add('tbwd-chev');
      b.appendChild(chev);
      b.dataset.tbwdOpt = id;
      b.setAttribute('aria-expanded', 'false');
      box.dataset.tbwdBox = id;
      box.hidden = true;
      panelOptBtns[id] = b;
      panelOptBoxes[id] = box;
      acc.append(b, box);
      optGroup.appendChild(acc);
      return acc;
    };

    if (IS_DMM) {
      const prefsBox = document.createElement('div');
      prefsBox.className = 'tbwd-mi-box tbwd-opt-panel';
      const mkSelect = (label, opts) => {
        const wrap = document.createElement('label');
        wrap.className = 'tbwd-pref-row';
        const span = document.createElement('span');
        span.textContent = label;
        const sel = document.createElement('select');
        sel.className = 'tbwd-mi-input';
        for (const [v, t] of opts) {
          const o = document.createElement('option');
          o.value = v; o.textContent = t;
          sel.appendChild(o);
        }
        wrap.append(span, sel);
        return { wrap, sel };
      };
      const fFmt = mkSelect('Formato padrão', [['web', 'WEB-DL'], ['remux', 'Remux'], ['', 'Nenhum']]);
      const fTier = mkSelect('Tier padrão', [['1', 'Tier 1'], ['2', 'Tier 2'], ['3', 'Tier 3'], ['12', 'Tiers 1–2'], ['123', 'Tiers 1–3']]);
      const fHdr = mkSelect('HDR padrão', [['dv', 'Dolby Vision'], ['hdr10p', 'HDR10+'], ['', 'Nenhum']]);
      panelPrefsHint = document.createElement('div');
      panelPrefsHint.className = 'tbwd-pref-hint';
      panelPrefsHint.hidden = true;
      fFmt.sel.addEventListener('change', () => { fTier.sel.disabled = !fFmt.sel.value; updatePrefsHint(); });
      fTier.sel.addEventListener('change', updatePrefsHint);
      const tbWrap = document.createElement('label');
      tbWrap.className = 'tbwd-pref-check';
      const tbChk = document.createElement('input');
      tbChk.type = 'checkbox';
      tbWrap.append(tbChk, document.createTextNode('Ativar TB ✓ por padrão'));
      const moreWrap = document.createElement('label');
      moreWrap.className = 'tbwd-pref-row';
      const moreSpan = document.createElement('span');
      moreSpan.textContent = 'Show More (0=off)';
      const moreInp = document.createElement('input');
      moreInp.type = 'number'; moreInp.min = '0'; moreInp.max = '10000'; moreInp.step = '100';
      moreInp.className = 'tbwd-mi-input';
      moreWrap.append(moreSpan, moreInp);
      const pBtns = document.createElement('div');
      pBtns.className = 'tbwd-item-btns';
      pBtns.append(
        miniBtn('Salvar e aplicar', () => savePrefsFromUi(), 'primary'),
        miniBtn('Restaurar padrão', () => resetPrefsFromUi())
      );
      panelPrefsFields = { fmt: fFmt.sel, tier: fTier.sel, hdr: fHdr.sel, tb: tbChk, moreTarget: moreInp };
      prefsBox.append(fFmt.wrap, fTier.wrap, panelPrefsHint, fHdr.wrap, tbWrap, moreWrap, pBtns);
      addAccordion('prefs', 'Preferências de filtro', prefsBox, 'sliders');
    }

    const eventsBox = document.createElement('div');
    eventsBox.className = 'tbwd-mi-box tbwd-opt-panel';
    panelEventsOut = document.createElement('div');
    panelEventsOut.className = 'tbwd-ev-list';
    eventsBox.appendChild(panelEventsOut);
    panelEventsAcc = addAccordion('events', 'Eventos TorBox', eventsBox, 'bell');

    const diagBox = document.createElement('div');
    diagBox.className = 'tbwd-diag tbwd-opt-panel';
    panelDiagText = document.createElement('pre');
    panelCopy = action('Copiar diagnóstico', copyDiagnostics, false, '', 'copy');
    diagBox.append(panelDiagText, panelCopy);
    addAccordion('diag', 'Ver diagnóstico', diagBox, 'terminal');

    const keyHeading = document.createElement('div');
    keyHeading.className = 'tbwd-sec-title tbwd-opt-sep';
    keyHeading.textContent = 'Conta TorBox';
    optGroup.append(
      keyHeading,
      action('Definir/trocar API key', configure, true, '', 'key'),
      action('Apagar chave armazenada', forget, true, 'danger', 'trash')
    );
    tabOptions.appendChild(optGroup);

    const body = document.createElement('div');
    body.className = 'tbwd-body';
    body.append(tabDownloads, tabSearch, tabOptions);
    panel.append(header, tablist, body);
    document.body.appendChild(panel);
    document.addEventListener('pointerdown', event => {
      if (panelOpen() && !panel.contains(event.target) && !button.contains(event.target)) closePanel();
    }, { capture: true, passive: true });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && panelOpen()) { closePanel(); button.focus(); }
    });
  }
  function setActiveTab(tab) {
    if (!panelTabPanels?.[tab]) return;
    activeTab = tab;
    for (const [id, b] of Object.entries(panelTabBtns)) {
      const selected = id === tab;
      b.setAttribute('aria-selected', selected ? 'true' : 'false');
      b.tabIndex = selected ? 0 : -1;
    }
    for (const [id, p] of Object.entries(panelTabPanels)) {
      p.hidden = id !== tab;
    }
    renderPanel();
    updatePlacement();
  }
  function closeOptionBoxes() {
    openOptBox = '';
    clearTimeout(copyDiagTimer); copyDiagTimer = 0;
    if (!panelOptBoxes) return;
    for (const [id, box] of Object.entries(panelOptBoxes)) {
      box.hidden = true;
      panelOptBtns[id]?.setAttribute('aria-expanded', 'false');
    }
  }
  function toggleOptionBox(id) {
    if (!panelOptBoxes?.[id]) return;
    const willOpen = openOptBox !== id;
    closeOptionBoxes();
    if (!willOpen) { updatePlacement(); return; }
    openOptBox = id;
    panelOptBoxes[id].hidden = false;
    panelOptBtns[id]?.setAttribute('aria-expanded', 'true');
    if (id === 'prefs') syncPrefsUi();
    else if (id === 'events') void fetchServerEvents();
    else if (id === 'diag') {
      setBtnText(panelCopy, 'Copiar diagnóstico');
      panelDiagText.textContent = diagnosticsText();
    }
    updatePlacement();
  }
  function updatePrefsHint() {
    if (!panelPrefsHint || !panelPrefsFields) return;
    const isRemux = panelPrefsFields.fmt.value === 'remux';
    const t = panelPrefsFields.tier.value;
    if (isRemux && (t === '3' || t === '123')) {
      panelPrefsHint.textContent = t === '123'
        ? 'Em séries (/show), o Sonarr não define Remux Tier 3; aplica Tiers 1–2.'
        : 'Em séries (/show), o Sonarr não define Remux Tier 3; aplica apenas Remux.';
      panelPrefsHint.hidden = false;
    } else {
      panelPrefsHint.hidden = true;
    }
  }
  function syncPrefsUi() {
    if (!panelPrefsFields) return;
    const p = prefsNow();
    panelPrefsFields.fmt.value = p.fmt || '';
    panelPrefsFields.tier.value = p.tier || '1';
    panelPrefsFields.tier.disabled = !p.fmt;
    panelPrefsFields.hdr.value = p.hdr || '';
    panelPrefsFields.tb.checked = p.tb;
    panelPrefsFields.moreTarget.value = String(p.moreTarget);
    updatePrefsHint();
  }
  function savePrefsFromUi() {
    if (!panelPrefsFields) return;
    const rawTarget = Number(panelPrefsFields.moreTarget.value);
    const next = sanitizePrefs({
      fmt: panelPrefsFields.fmt.value || null,
      tier: panelPrefsFields.fmt.value ? panelPrefsFields.tier.value : null,
      hdr: panelPrefsFields.hdr.value || null,
      tb: panelPrefsFields.tb.checked,
      moreTarget: Number.isFinite(rawTarget) ? Math.round(rawTarget) : DEFAULT_PREFS.moreTarget
    });
    cachedPrefs = next;
    GM_setValue(PREFS, next);
    syncPrefsUi();
    applyPrefsToPage(next);
    notify('Preferências salvas e aplicadas.');
  }
  function resetPrefsFromUi() {
    GM_deleteValue(PREFS);
    cachedPrefs = null;
    const next = prefsNow();
    syncPrefsUi();
    applyPrefsToPage(next);
    notify('Preferências restauradas para o padrão.');
  }
  async function runMediaLookup() {
    if (!panelMediaInput || !panelMediaOut) return;
    const seq = ++mediaLookupSeq;
    panelMediaOut.textContent = 'Consultando MediaInfo no DMM…';
    const res = await fetchDmmMediaInfo(panelMediaInput.value);
    if (seq !== mediaLookupSeq || !panelOpen()) return;
    renderMediaInfoRows(panelMediaOut, res);
  }
  function placePanel(vp = viewportMetrics(), btn = null) {
    if (!panelOpen() || !button) return;
    // No WebKit iOS com teclado/offsetTop > 0, getBoundingClientRect() devolve coordenada do
    // visual viewport em elementos fixed; usar buttonLayout() mantém o mesmo referencial de vp.
    let anchorTop;
    let anchorLeft;
    if (vp.shifted) {
      const layoutBtn = btn || buttonLayout(vp);
      anchorTop = layoutBtn.top;
      anchorLeft = layoutBtn.left;
    } else {
      const rect = button.getBoundingClientRect();
      anchorTop = rect.top;
      anchorLeft = rect.left;
    }
    const anchorRight = anchorLeft + (button.offsetWidth || 36);
    const minTop = Math.round(vp.top + 8);
    const aboveBottom = Math.round(anchorTop - 8);
    const rawAvail = aboveBottom - minTop;
    const maxW = Math.max(200, Math.round(vp.width - 16));
    const capH = vp.kbOpen ? rawAvail : Math.min(Math.round(vp.height * 0.76), rawAvail);
    const maxH = Math.max(72, capH);
    setStyle(panel, 'maxWidth', `${maxW}px`);
    setStyle(panel, 'maxHeight', `${maxH}px`);
    const panelW = panel.offsetWidth || Math.min(344, maxW);
    const panelH = panel.offsetHeight || maxH;
    const minLeft = Math.round(vp.left + 8);
    const maxLeft = Math.max(minLeft, Math.round(vp.left + vp.width - panelW - 8));
    const panelLeft = Math.round(Math.min(Math.max(minLeft, anchorRight - panelW), maxLeft));
    const panelTop = Math.round(Math.max(minTop, aboveBottom - panelH));
    setStyle(panel, 'left', `${panelLeft}px`);
    setStyle(panel, 'right', 'auto');
    setStyle(panel, 'top', `${panelTop}px`);
    setStyle(panel, 'bottom', 'auto');
  }
  function renderAccountBar() {
    if (!panelAccount) return;
    if (!accountInfo || !keyNow()) {
      panelAccount.hidden = true;
      lastAccountSig = '';
      return;
    }
    const planMeta = PLAN_INFO[accountInfo.plan] || { name: `Plano ${accountInfo.plan}`, slots: 0 };
    const totalSlots = planMeta.slots + (Number(accountInfo.additional_concurrent_slots) || 0);
    const pills = [
      { text: planMeta.name, tone: accountInfo.plan === 0 ? 'warn' : 'info' },
      { text: `Slots ${liveActiveSlots}/${totalSlots}`, tone: totalSlots > 0 && liveActiveSlots >= totalSlots ? 'warn' : 'ok' }
    ];
    const exp = formatExpiry(accountInfo.premium_expires_at);
    if (exp) pills.push(exp);
    else if (accountInfo.is_subscribed === false && accountInfo.plan !== 0) pills.push({ text: 'Sem assinatura', tone: 'danger' });
    const cdMs = accountInfo.cooldown_until ? Date.parse(accountInfo.cooldown_until) : NaN;
    if (Number.isFinite(cdMs) && cdMs > Date.now()) {
      pills.push({ text: `Cooldown ${formatEta(Math.ceil((cdMs - Date.now()) / 1000)) || '<1m'}`, tone: 'warn' });
    }
    const sig = pills.map(p => `${p.tone}:${p.text}`).join('|');
    panelAccount.hidden = false;
    if (sig === lastAccountSig) return;
    lastAccountSig = sig;
    panelAccount.replaceChildren(...pills.map(p => {
      const s = document.createElement('span');
      s.className = p.tone === 'warn' || p.tone === 'danger' ? `tbwd-pill tbwd-pill-${p.tone}` : 'tbwd-pill';
      s.textContent = p.text;
      return s;
    }));
  }
  function buildItemMediaButton(item, card, allowProbe = true) {
    const hash = item.kind === 'torrents' && HASH40_RE.test(item.hash) ? item.hash.toLowerCase() : '';
    const key = allowProbe ? `${item.kind}:${item.id}` : `hash:${hash}`;
    let slot = card.querySelector(':scope > .tbwd-mi-result');
    const ensureSlot = () => {
      if (!slot || !slot.isConnected) {
        slot = card.querySelector(':scope > .tbwd-mi-result');
        if (!slot) {
          slot = document.createElement('div');
          slot.className = 'tbwd-mi-result';
          card.appendChild(slot);
        }
      }
      return slot;
    };
    const btn = miniBtn('MI', async b => {
      if (openMediaKeys.has(key)) {
        openMediaKeys.delete(key);
        b.setAttribute('aria-pressed', 'false');
        if (slot) slot.hidden = true;
        return;
      }
      openMediaKeys.add(key);
      b.setAttribute('aria-pressed', 'true');
      const box = ensureSlot();
      box.hidden = false;
      box.textContent = 'Consultando…';
      b.disabled = true;
      const res = await fetchItemMediaInfo(item, allowProbe);
      if (b.isConnected) b.disabled = false;
      if (openMediaKeys.has(key) && box.isConnected) renderMediaInfoRows(box, res);
    }, 'mi', 'info');
    btn.setAttribute('aria-pressed', openMediaKeys.has(key) ? 'true' : 'false');
    const cached = mediaInfoCache.get(key) || (hash && mediaInfoCache.get(hash));
    if (openMediaKeys.has(key) && cached) {
      const box = ensureSlot();
      box.hidden = false;
      renderMediaInfoRows(box, cached);
    }
    return btn;
  }
  function formatDownloadState(raw) {
    const s = String(raw || '').toLowerCase();
    if (/^(?:uploading|stalledup|forcedup)$/.test(s)) return 'Seedando';
    if (/^(?:downloading|forceddl)$/.test(s)) return 'Baixando';
    if (/^(?:metadl|allocating)$/.test(s)) return 'Metadados';
    if (/^(?:paused|stopped)/.test(s)) return 'Pausado';
    if (s === 'stalleddl') return 'Aguardando peers';
    if (s === 'stalled') return 'Parado';
    if (s === 'cached') return 'Em cache';
    if (s === 'completed' || s === 'downloaded') return 'Concluído';
    if (s.startsWith('checking')) return 'Verificando';
    if (/^(?:extracting|unpacking)$/.test(s)) return 'Extraindo';
    if (/^(?:processing|repairing|moving)$/.test(s)) return 'Processando';
    if (s === 'queued') return 'Na fila';
    return String(raw || '');
  }
  function buildItemFileActions(item, card, videos) {
    const hasVideo = videos.length > 0;
    const listFiles = hasVideo ? videos : sortFiles(Array.isArray(item.files) ? item.files : []);
    const fileKey = `${item.kind}:${item.id}`;
    let filesBox = card.querySelector(':scope > .tbwd-files');
    const renderFilesList = () => {
      if (!filesBox || !filesBox.isConnected) {
        filesBox = document.createElement('div');
        filesBox.className = 'tbwd-files';
        card.appendChild(filesBox);
      }
      filesBox.replaceChildren(...listFiles.map(f => {
        const fRow = document.createElement('div');
        fRow.className = 'tbwd-file-row';
        const fName = document.createElement('span');
        fName.className = 'tbwd-file-name';
        fName.textContent = `${baseName(f.name)}${f.size ? ` (${formatBytes(f.size)})` : ''}`;
        const fActs = document.createElement('span');
        fActs.className = 'tbwd-file-acts';
        if (VIDEO_EXT_RE.test(f.name)) fActs.appendChild(miniBtn('▶', b => void openInInfuse(item, b, f, card), 'watch'));
        fActs.appendChild(miniBtn('Link', b => void copyDirectLink(item, b, f), '', 'link'));
        fRow.append(fName, fActs);
        return fRow;
      }));
    };
    const buttons = [];
    if (listFiles.length > 1) {
      const packBtn = miniBtn(hasVideo ? `▶ Infuse (${listFiles.length}) ▾` : `Arquivos (${listFiles.length}) ▾`, b => {
        if (openFilesKeys.has(fileKey)) {
          openFilesKeys.delete(fileKey);
          b.setAttribute('aria-expanded', 'false');
          if (filesBox) filesBox.hidden = true;
          return;
        }
        openFilesKeys.add(fileKey);
        b.setAttribute('aria-expanded', 'true');
        renderFilesList();
        filesBox.hidden = false;
      }, hasVideo ? 'watch' : '');
      packBtn.setAttribute('aria-expanded', openFilesKeys.has(fileKey) ? 'true' : 'false');
      buttons.push(packBtn);
    } else if (listFiles.length === 1) {
      if (hasVideo) buttons.push(miniBtn('▶ Infuse', b => void openInInfuse(item, b, null, card), 'watch'));
      buttons.push(miniBtn('Link', b => void copyDirectLink(item, b, listFiles[0]), '', 'link'));
    }
    return {
      buttons,
      renderOpenFiles: () => {
        if (listFiles.length > 1 && openFilesKeys.has(fileKey)) {
          renderFilesList();
          if (filesBox) filesBox.hidden = false;
        }
      }
    };
  }
  function renderReadyCard(item, allowNonReady = false, precomputedVideos = null) {
    const card = document.createElement('div');
    card.className = 'tbwd-item';
    const top = document.createElement('div');
    top.className = 'tbwd-item-top';
    const badge = document.createElement('span');
    badge.className = 'tbwd-badge';
    badge.textContent = KIND_BADGE[item.kind] || item.kind;
    const name = document.createElement('span');
    name.className = 'tbwd-item-name';
    name.textContent = item.name;
    top.append(badge, name);
    const exp = formatExpiry(item.expires_at);
    const metaParts = [formatBytes(item.size)];
    if (allowNonReady && item.state) metaParts.push(formatDownloadState(item.state));
    if (item.airlocked) metaParts.push('Airlocked');
    if (exp && exp.tone !== 'ok') metaParts.push(exp.text);
    const meta = document.createElement('div');
    meta.className = 'tbwd-item-meta';
    meta.textContent = metaParts.filter(Boolean).join(' • ');
    const btns = document.createElement('div');
    btns.className = 'tbwd-item-btns';
    const videos = precomputedVideos || videoFilesOf(item.files);
    const fileActs = buildItemFileActions(item, card, videos);
    btns.append(...fileActs.buttons);
    const canDmm = IS_DMM && item.kind === 'torrents' && HASH40_RE.test(item.hash);
    const mainVid = largestFile(videos);
    const canProbe = item.ready && !!mainVid && isProbeableContainer(mainVid.name);
    if (canDmm || canProbe) {
      btns.appendChild(buildItemMediaButton(item, card, canProbe));
    }
    btns.appendChild(miniBtn('Excluir', b => void controlDownload(item.kind, item.id, 'delete', b), 'danger', 'trash'));
    card.append(top);
    if (meta.textContent) card.appendChild(meta);
    card.appendChild(btns);
    fileActs.renderOpenFiles();
    return card;
  }
  function syncOrderedChildren(parent, desired) {
    const keep = new Set(desired);
    for (const child of [...parent.children]) {
      if (!keep.has(child)) child.remove();
    }
    for (let i = 0; i < desired.length; i++) {
      const node = desired[i];
      if (parent.children[i] !== node) parent.insertBefore(node, parent.children[i] || null);
    }
  }
  const isSeedingTorrent = item => item.kind === 'torrents' && item.ready && item.active && !/paused|stopped/i.test(item.state);
  function fillActiveButtons(entry, precomputedVideos = null) {
    const item = entry.item;
    const st = item.state.toLowerCase();
    const nodes = [];
    let afterFiles = null;
    if (item.kind === 'torrents') {
      if (isSeedingTorrent(item)) {
        const videos = precomputedVideos || videoFilesOf(item.files);
        const fileActs = buildItemFileActions(item, entry.card, videos);
        nodes.push(...fileActs.buttons);
        afterFiles = fileActs.renderOpenFiles;
        nodes.push(miniBtn('Parar seed', b => void controlDownload('torrents', entry.item.id, 'stop_seeding', b), '', 'pause'));
        const mainVid = largestFile(videos);
        const canProbe = !!mainVid && isProbeableContainer(mainVid.name);
        if ((IS_DMM && HASH40_RE.test(item.hash)) || canProbe) {
          nodes.push(buildItemMediaButton(item, entry.card, canProbe));
        }
      } else {
        if (/paused|stalled|stopped/.test(st)) nodes.push(miniBtn('Retomar', b => void controlDownload('torrents', entry.item.id, 'resume', b), 'success', 'play'));
        nodes.push(miniBtn('Reanunciar', b => void controlDownload('torrents', entry.item.id, 'reannounce', b), '', 'refresh'));
        if (IS_DMM && HASH40_RE.test(item.hash)) nodes.push(buildItemMediaButton(item, entry.card, false));
      }
    } else if (item.kind === 'usenet') {
      const isPaused = /paused|stopped/.test(st);
      nodes.push(miniBtn(isPaused ? 'Retomar' : 'Pausar', b => void controlDownload('usenet', entry.item.id, isPaused ? 'resume' : 'pause', b),
        isPaused ? 'success' : '', isPaused ? 'play' : 'pause'));
    }
    nodes.push(miniBtn('Excluir', b => void controlDownload(entry.item.kind, entry.item.id, 'delete', b), 'danger', 'trash'));
    entry.btnsEl.replaceChildren(...nodes);
    if (afterFiles) afterFiles();
  }
  function syncActiveSection() {
    if (!liveActive.length) {
      secActive.hidden = true;
      if (activeCardMap.size) { activeCardMap.clear(); secActiveList.replaceChildren(); }
      return;
    }
    secActive.hidden = false;
    const title = `Em andamento (${liveActive.length})`;
    if (secActiveTitle.textContent !== title) secActiveTitle.textContent = title;
    const seen = new Set();
    const desired = [];
    for (const item of liveActive) {
      const key = `${item.kind}:${item.id}`;
      seen.add(key);
      let entry = activeCardMap.get(key);
      if (entry && entry.item === item) { desired.push(entry.card); continue; }
      const pct = Math.max(0, Math.min(100, Math.round(item.progress * 100)));
      const width = `${pct}%`;
      const eta = formatEta(item.eta);
      const isSeeding = isSeedingTorrent(item);
      const speedText = item.speed > 0
        ? formatSpeed(item.speed)
        : isSeeding && item.uploadSpeed > 0 ? `↑ ${formatSpeed(item.uploadSpeed)}` : '';
      const metaText = [`${pct}%`, speedText, eta ? `ETA ${eta}` : '', formatDownloadState(item.state)]
        .filter(Boolean).join(' • ');
      const st = item.state.toLowerCase();
      const isPausedBar = !isSeeding && /paused|stalled|stopped/.test(st);
      const seedVideos = isSeeding ? videoFilesOf(item.files) : null;
      const seedMainVid = isSeeding ? largestFile(seedVideos) : null;
      const seedCanProbe = isSeeding && !!seedMainVid && isProbeableContainer(seedMainVid.name);
      const btnSig = item.kind === 'torrents'
        ? `t:${isSeeding ? 1 : 0}:${isPausedBar ? 1 : 0}:${IS_DMM && HASH40_RE.test(item.hash) ? item.hash.toLowerCase() : ''}:${isSeeding ? `${seedVideos.length}:${(item.files || []).length}:${seedCanProbe ? 1 : 0}` : ''}`
        : item.kind === 'usenet' ? `u:${/paused|stopped/.test(st) ? 1 : 0}` : 'w';
      if (!entry) {
        const card = document.createElement('div');
        card.className = 'tbwd-item';
        const top = document.createElement('div');
        top.className = 'tbwd-item-top';
        const badge = document.createElement('span');
        badge.className = 'tbwd-badge';
        badge.textContent = KIND_BADGE[item.kind] || item.kind;
        const nameEl = document.createElement('span');
        nameEl.className = 'tbwd-item-name';
        nameEl.textContent = item.name;
        top.append(badge, nameEl);
        const bar = document.createElement('div');
        bar.className = 'tbwd-bar';
        const fillEl = document.createElement('div');
        fillEl.className = 'tbwd-bar-fill';
        fillEl.style.width = width;
        if (isPausedBar) fillEl.dataset.paused = '1';
        if (isSeeding) fillEl.dataset.seeding = '1';
        bar.appendChild(fillEl);
        const metaEl = document.createElement('div');
        metaEl.className = 'tbwd-item-meta';
        metaEl.textContent = metaText;
        const btnsEl = document.createElement('div');
        btnsEl.className = 'tbwd-item-btns';
        card.append(top, bar, metaEl, btnsEl);
        entry = { card, nameEl, fillEl, metaEl, btnsEl, btnSig, item };
        fillActiveButtons(entry, seedVideos);
        activeCardMap.set(key, entry);
      } else {
        entry.item = item;
        if (entry.nameEl.textContent !== item.name) entry.nameEl.textContent = item.name;
        if (entry.fillEl.style.width !== width) entry.fillEl.style.width = width;
        const pausedFlag = isPausedBar ? '1' : '';
        if ((entry.fillEl.dataset.paused || '') !== pausedFlag) entry.fillEl.dataset.paused = pausedFlag;
        const seedingFlag = isSeeding ? '1' : '';
        if ((entry.fillEl.dataset.seeding || '') !== seedingFlag) entry.fillEl.dataset.seeding = seedingFlag;
        if (entry.metaEl.textContent !== metaText) entry.metaEl.textContent = metaText;
        if (entry.btnSig !== btnSig) {
          entry.btnSig = btnSig;
          fillActiveButtons(entry, seedVideos);
        }
      }
      desired.push(entry.card);
    }
    for (const key of activeCardMap.keys()) if (!seen.has(key)) activeCardMap.delete(key);
    syncOrderedChildren(secActiveList, desired);
  }
  function syncQueuedSection() {
    if (!queuedItems.length) {
      secQueued.hidden = true;
      if (lastQueuedSig) { lastQueuedSig = ''; secQueuedList.replaceChildren(); }
      return;
    }
    secQueued.hidden = false;
    const slice = queuedItems.slice(0, 6);
    const sig = `${queuedItems.length}|${slice.map(q => `${q.id}:${q.type}:${q.name_override || q.name || ''}`).join(',')}`;
    if (sig === lastQueuedSig) return;
    lastQueuedSig = sig;
    secQueuedTitle.textContent = `Na fila (${queuedItems.length})`;
    secQueuedList.replaceChildren(...slice.map(q => {
      const card = document.createElement('div');
      card.className = 'tbwd-item';
      const top = document.createElement('div');
      top.className = 'tbwd-item-top';
      const qKind = KIND_FROM_TYPE[q.type] || '';
      const badge = document.createElement('span');
      badge.className = 'tbwd-badge';
      badge.textContent = KIND_BADGE[qKind] || String(q.type || 'Q').toUpperCase();
      const name = document.createElement('span');
      name.className = 'tbwd-item-name';
      name.textContent = String(q.name_override || q.name || `#${q.id}`);
      top.append(badge, name);
      const btns = document.createElement('div');
      btns.className = 'tbwd-item-btns';
      btns.append(
        miniBtn('Iniciar', b => void controlDownload('queued', q.id, 'start', b), 'success', 'play'),
        miniBtn('Remover', b => void controlDownload('queued', q.id, 'delete', b), 'danger', 'trash')
      );
      card.append(top, btns);
      return card;
    }));
  }
  function syncReadySection() {
    if (!liveReady.length) {
      secReady.hidden = true;
      if (readyCardMap.size) { readyCardMap.clear(); secReadyList.replaceChildren(); }
      return;
    }
    secReady.hidden = false;
    const seen = new Set();
    const desired = [];
    for (const item of liveReady) {
      const key = `${item.kind}:${item.id}`;
      seen.add(key);
      let entry = readyCardMap.get(key);
      if (entry && entry.item === item) { desired.push(entry.card); continue; }
      const exp = formatExpiry(item.expires_at);
      const videos = videoFilesOf(item.files);
      const sig = `${item.name}|${item.size}|${item.airlocked ? 1 : 0}|${exp && exp.tone !== 'ok' ? exp.text : ''}|${videos.map(f => `${f.id}:${f.size}`).join(',')}|${(item.files || []).length}`;
      if (!entry || entry.sig !== sig) {
        entry = { card: renderReadyCard(item, false, videos), sig, item };
        readyCardMap.set(key, entry);
      } else {
        entry.item = item;
      }
      desired.push(entry.card);
    }
    for (const key of readyCardMap.keys()) if (!seen.has(key)) readyCardMap.delete(key);
    syncOrderedChildren(secReadyList, desired);
  }
  function renderPanelSections() {
    if (!panelSections) return;
    syncActiveSection();
    syncQueuedSection();
    syncReadySection();
    secEmpty.hidden = !keyNow() || liveActive.length > 0 || queuedItems.length > 0 || liveReady.length > 0;
  }
  function renderPanel() {
    if (!panelOpen()) return;
    const hasKey = !!keyNow();
    const badgeCount = liveActive.length + queuedItems.length;
    const dlTabText = badgeCount > 0 ? `Downloads (${badgeCount})` : 'Downloads';
    setBtnText(panelTabBtns.downloads, dlTabText);
    if (activeTab === 'downloads') {
      renderAccountBar();
      if (panelDetail.textContent !== detail) panelDetail.textContent = detail;
      const primaryLabel = hasKey ? 'Verificar e atualizar' : 'Configurar API key';
      setBtnText(panelPrimaryBtn, primaryLabel);
      const pauseLabel = paused() ? 'Retomar' : 'Pausar';
      setBtnText(panelPause, pauseLabel);
      if (panelPause.hidden !== !hasKey) panelPause.hidden = !hasKey;
      renderPanelSections();
    }
    if (panelSearchBox.hidden !== !hasKey) panelSearchBox.hidden = !hasKey;
    if (panelSearchNoKey.hidden !== hasKey) panelSearchNoKey.hidden = hasKey;
    if (panelEventsAcc && panelEventsAcc.hidden !== !hasKey) panelEventsAcc.hidden = !hasKey;
    if (!hasKey && openOptBox === 'events') closeOptionBoxes();
    if (openOptBox === 'diag') {
      const diagTxt = diagnosticsText();
      if (panelDiagText.textContent !== diagTxt) panelDiagText.textContent = diagTxt;
    }
  }
  function openPanel() {
    if (!panel) return;
    panel.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    renderPanel();
    updatePlacement();
    if (keyNow() && !blockedAuth) {
      void (async () => {
        await fetchAccountInfo();
        void fetchQueued();
      })();
    }
  }
  function clearPanelCards() {
    activeCardMap.clear();
    readyCardMap.clear();
    lastAccountSig = '';
    lastQueuedSig = '';
    secActiveList?.replaceChildren();
    secQueuedList?.replaceChildren();
    secReadyList?.replaceChildren();
  }
  function closePanel() {
    if (!panel) return;
    panel.hidden = true;
    searchSeq++;
    mediaLookupSeq++;
    openMediaKeys.clear();
    openFilesKeys.clear();
    clearPanelCards();
    closeOptionBoxes();
    activeTab = 'downloads';
    for (const [id, b] of Object.entries(panelTabBtns || {})) {
      const selected = id === activeTab;
      b.setAttribute('aria-selected', selected ? 'true' : 'false');
      b.tabIndex = selected ? 0 : -1;
    }
    for (const [id, p] of Object.entries(panelTabPanels || {})) p.hidden = id !== activeTab;
    button?.setAttribute('aria-expanded', 'false');
  }
  function togglePanel() {
    if (panelOpen()) closePanel(); else openPanel();
  }
  async function copyDiagnostics() {
    const text = diagnosticsText();
    const okCopy = await copyText(text);
    if (okCopy) {
      setBtnText(panelCopy, 'Copiado');
    } else {
      // Sem permissão de área de transferência: seleciona o texto para cópia manual.
      const range = document.createRange();
      range.selectNodeContents(panelDiagText);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      setBtnText(panelCopy, 'Texto selecionado');
    }
    clearTimeout(copyDiagTimer);
    copyDiagTimer = setTimeout(() => {
      copyDiagTimer = 0;
      if (panelCopy?.isConnected) setBtnText(panelCopy, 'Copiar diagnóstico');
    }, 1800);
  }

  // ------------------------------------------------------------ Configuração
  function sanitizePrefs(raw) {
    if (!raw || typeof raw !== 'object') return DEFAULT_PREFS;
    const fmt = raw.fmt === 'web' || raw.fmt === 'remux' ? raw.fmt : null;
    const tier = fmt ? (VALID_TIERS.has(String(raw.tier)) ? String(raw.tier) : DEFAULT_PREFS.tier) : null;
    const hdr = raw.hdr === 'dv' || raw.hdr === 'hdr10p' ? raw.hdr : null;
    const tb = typeof raw.tb === 'boolean' ? raw.tb : DEFAULT_PREFS.tb;
    const n = Number(raw.moreTarget);
    const moreTarget = Number.isFinite(n) ? Math.max(0, Math.min(10000, Math.round(n))) : DEFAULT_PREFS.moreTarget;
    return Object.freeze({ fmt, tier, hdr, tb, moreTarget });
  }
  const prefsNow = () => cachedPrefs || (cachedPrefs = sanitizePrefs(read(PREFS, null)));
  function applyPrefsToPage(p) {
    if (!IS_DMM) return;
    sharedFilterState = { fmt: p.fmt, tier: effectiveTier(p.fmt, p.tier), hdr: p.hdr };
    sharedTb = p.tb;
    if (fMode === 'torrents' || fMode === 'usenet') {
      const rest = queryTerms().filter(term => !OUR_TOKENS.has(term) && (fMode !== 'torrents' || term !== 'is:tb'));
      const nextTerms = [...rest, ...termsFromState(sharedFilterState)];
      if (fMode === 'torrents' && sharedTb) nextTerms.push('is:tb');
      setQueryValue(nextTerms.join(' '));
      if (fMode === 'torrents') {
        if (p.moreTarget <= 0) { resetAutoMore(); autoMoreDone = true; }
        else if (autoMoreDone && (autoMoreBaseCount < 0 ? !!findShowMoreButton() : autoMoreBaseCount <= p.moreTarget)) {
          autoMoreDone = false;
          autoClickShowMore();
        }
      }
    }
    renderFilterChips();
  }
  const emptyState = () => ({ version: 2, ready: { torrents: [], usenet: [], webdl: [] }, lastRefresh: 0 });
  function stateNow() {
    const s = read(STATE, null);
    const baseValid = s?.version === 2 && ['torrents', 'usenet'].every(kind =>
      Array.isArray(s.ready?.[kind]) && s.ready[kind].every(v => typeof v === 'string'));
    if (!baseValid) return emptyState();
    const webdl = Array.isArray(s.ready?.webdl) && s.ready.webdl.every(v => typeof v === 'string') ? s.ready.webdl : [];
    const lastRefresh = Number.isFinite(s.lastRefresh) && s.lastRefresh >= 0
      && s.lastRefresh <= Date.now() ? s.lastRefresh : 0;
    return { version: 2, ready: { torrents: s.ready.torrents, usenet: s.ready.usenet, webdl }, lastRefresh };
  }
  function pollDelay() {
    return activeCount > 0 || Date.now() < successUntil || Date.now() < actionBoostUntil ? ACTIVE_POLL : POLL;
  }
  function boostPolling() {
    actionBoostUntil = Date.now() + ACTIVE_WINDOW;
    boostPending = true;
    schedule(1200);
  }
  function isDmmTorBoxAction(target) {
    const btn = target?.closest?.('button');
    if (!btn || btn.disabled || btn.closest('#tbwd-panel, #tbwd-control, #tbwd-filter-menu')) return false;
    const label = btn.getAttribute('aria-label') || '';
    if (/^Send .+ to TorBox$/.test(label) || /^Instant TB(?:\s*\(|$)/.test(label)) return true;
    const text = (btn.textContent || '').replace(/\s+/g, ' ').trim();
    if (/^(?:Instant TB(?:\s*\([^)]+\))?|DL with TB(?:\s*\(archive\))?|TB if cached)$/i.test(text)) return true;
    if (window.location.pathname === '/books' && text === 'TorBox' && btn.closest('[data-testid="audiobooks-results"]')) return true;
    return /^\/hashlist\b/.test(window.location.pathname) && /^(?:TB|TB Download\s*\(\d+\))$/.test(text);
  }
  function schedule(delay = pollDelay()) {
    clearTimeout(timer);
    if (!visible() || paused() || blockedAuth || !keyNow()) return;
    if (running) { if (delay === 0) wakePending = true; return; }
    timer = setTimeout(() => void cycle(), Math.max(delay, retryAt - Date.now(), manualPending ? 0 : apiPauseRemaining(), 0));
  }
  function changedSettings() {
    releasePolling(0, false);
    revision++;
    blockedAuth = false;
    failures = 0;
    retryAt = 0;
    manualPending = false;
    pendingCount = 0;
    pendingDownloads = 0; unknownCount = 0; activeCount = 0;
    successUntil = 0; actionBoostUntil = 0; boostPending = false;
    lastReady = {}; lastCounts = {};
    liveActive = []; liveReady = []; liveActiveSlots = 0;
    accountInfo = null; accountFetchedAt = 0; queuedItems = []; serverEvents = []; unifiedFallback = false;
    accountSeq++; queuedSeq++; searchSeq++; mediaLookupSeq++; eventsSeq++;
    clearTimeout(copyDiagTimer); copyDiagTimer = 0;
    directLinkCache.clear();
    mediaInfoCache.clear();
    clearPanelCards();
    clearTimeout(successTimer);
    for (const kind of KINDS) {
      listRetry[kind] = 0; listFailures[kind] = 0;
      pendingByKind[kind] = emptyPending();
      identityCache[kind].clear(); activityCache[kind].clear(); cacheBytes[kind] = 0;
    }
    clearTimeout(timer);
    show(paused() ? S.PAUSED : keyNow() ? S.CHECKING : S.CONFIG,
      paused() ? 'Toque para retomar o acompanhamento.'
        : keyNow() ? 'Consultando as listas do TorBox.' : 'Toque para configurar a API key do TorBox.');
    schedule(0);
  }
  function readDmmTorBoxKey() {
    if (!IS_DMM) return '';
    try {
      const raw = window.localStorage?.getItem(DMM_KEY);
      if (!raw) return '';
      let parsed;
      try { parsed = JSON.parse(raw); } catch { parsed = raw; }
      if (parsed && typeof parsed === 'object' && 'value' in parsed) {
        if (Number.isFinite(parsed.expiry) && parsed.expiry < Date.now()) return '';
        parsed = parsed.value;
      }
      const candidate = typeof parsed === 'string' ? parsed.trim() : '';
      return API_KEY_RE.test(candidate) ? candidate : '';
    } catch { return ''; }
  }
  function clearScopedPollKeys() {
    if (!scopeName) return;
    GM_deleteValue(scopeName);
    GM_deleteValue(`${scopeName}_report`);
    GM_deleteValue(`${scopeName}_api_retry_at`);
    scopeName = '';
    scopeKey = '';
  }
  function syncDmmApiKey(notifyChange = true) {
    const dmmKey = readDmmTorBoxKey();
    if (!dmmKey || dmmKey === keyNow()) return false;
    clearScopedPollKeys();
    GM_deleteValue(STATE);
    GM_setValue(KEY, dmmKey);
    if (notifyChange) changedSettings();
    return true;
  }
  function configure() {
    if (syncDmmApiKey(true)) return;
    const value = prompt('Cole sua API key do TorBox. Ela será salva pelo wBlock para este userscript. Não use a senha da sua conta.');
    if (value === null) return;
    const key = value.trim();
    if (!key || !API_KEY_RE.test(key)) {
      show(S.ATTENTION, 'Chave inválida: cole apenas a API key, sem espaços.');
      return;
    }
    if (key !== keyNow()) {
      clearScopedPollKeys();
      GM_deleteValue(STATE);
      GM_setValue(KEY, key);
    }
    changedSettings();
  }
  function forget() {
    if (!confirm('Apagar a chave armazenada? O acompanhamento fica parado até você definir uma nova chave.')) return;
    clearScopedPollKeys();
    GM_deleteValue(KEY);
    GM_deleteValue(STATE);
    changedSettings();
  }
  function togglePause() {
    GM_setValue(PAUSE, !paused());
    changedSettings();
  }
  function requestManual() {
    if (!keyNow() && !syncDmmApiKey(true)) { configure(); return; }
    if (paused()) { notify('Retome o acompanhamento antes de atualizar.'); return; }
    if (blockedAuth) { configure(); return; }
    manualPending = true;
    manualVersion++;
    schedule(0);
  }
  function diagnosticsText() {
    return [
      `${SCRIPT_TITLE} ${SCRIPT_VERSION}`,
      `Estado: ${status}`,
      `Aba: ${visible() ? 'visível' : 'oculta'}; pausa: ${paused() ? 'sim' : 'não'}`,
      `Chave armazenada: ${keyNow() ? 'sim' : 'não'}`,
      ...diagnostics
    ].join('\n');
  }
  function showDiagnostics() {
    // Diagnóstico sem chave ou nomes de arquivos.
    openPanel();
    setActiveTab('options');
    if (openOptBox !== 'diag') toggleOptionBox('diag');
  }
  function recordResponse(url, res, labelOverride = '', isBinary = false) {
    const operation = labelOverride || (url === DAV ? 'WebDAV'
      : url.includes('/downloads/mylist') ? 'Downloads'
      : url.includes('/downloads/search') ? 'Busca'
      : url.includes('/notifications/') ? 'Eventos'
      : url.includes('/torrents/torrentinfo') ? 'TorrentInfo'
      : url.includes('/user/me') ? 'Conta'
      : url.includes('/queued/getqueued') ? 'Fila'
      : url.includes('/control') ? 'Controle'
      : url.includes('/requestdl') ? 'Link'
      : url.includes('/webdl/') ? 'WebDL'
      : url.includes('/usenet/') ? 'Usenet' : 'Torrents');
    let format = 'binário';
    if (!isBinary && !(res.response instanceof ArrayBuffer) && !ArrayBuffer.isView(res.response)) {
      const text = String(res.responseText || '').trim();
      format = /^[{[]/.test(text) ? 'JSON' : /<html\b/i.test(text) ? 'HTML' : 'outro';
    }
    // finalUrl indica se o gerenciador expõe o destino após redirecionamentos.
    const final = url === DAV ? `; finalUrl ${res.finalUrl ? 'informado' : 'ausente'}` : '';
    diagnostics.push(`${operation}: HTTP ${res.status || 0}; formato ${format}${final}`);
    if (diagnostics.length > 12) diagnostics.shift();
  }
  function mount() {
    if (button || !document.body) return;
    button = document.createElement('button');
    button.type = 'button';
    const z = IS_DMM ? 40 : 2147483646;
    const style = document.createElement('style');
    style.textContent = `
      @keyframes tbwd-spin { to { transform:rotate(360deg); } }
      @keyframes tbwd-pulse { 0%, 100% { opacity:1; } 50% { opacity:.45; } }
      @keyframes tbwd-slide-up {
        from { opacity:0; transform:translateY(8px); }
        to { opacity:1; transform:translateY(0); }
      }
      #tbwd-control {
        box-sizing:border-box; appearance:none; -webkit-appearance:none;
        position:fixed; margin:0; padding:0; width:36px; height:36px;
        min-width:36px; min-height:36px; max-width:36px; max-height:36px;
        border:1px solid rgb(55 65 81 / .6); border-radius:9999px; background:rgb(31 41 55 / .5);
        backdrop-filter:blur(4px); -webkit-backdrop-filter:blur(4px);
        color:#9ca3af; display:grid; place-items:center; cursor:pointer;
        font-family:ui-sans-serif,system-ui,sans-serif;
        font-size:13px; font-weight:500; line-height:1; letter-spacing:normal;
        box-shadow:0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);
        z-index:${z}; transition:transform 75ms, background-color 150ms, color 150ms, border-color 150ms;
        -webkit-tap-highlight-color:transparent; touch-action:manipulation;
      }
      #tbwd-control:active { transform:scale(.95); }
      #tbwd-control::before { content:''; position:absolute; inset:-4px; border-radius:9999px; }
      #tbwd-control .tbwd-label {
        display:grid; place-items:center; color:inherit; font:inherit;
        pointer-events:none; font-variant-numeric:tabular-nums;
      }
      #tbwd-control[data-state="pending"] { color:#f3f4f6; border-color:rgb(99 102 241 / .65); }
      #tbwd-control[data-state="busy"] { background:rgb(22 78 99 / .5); color:#22d3ee; border-color:rgb(6 182 212 / .45); }
      #tbwd-control[data-state="busy"] svg { animation:tbwd-spin 1s linear infinite; }
      #tbwd-control[data-state="success"] { color:#4ade80; }
      #tbwd-control[data-state="warning"] { background:rgb(113 63 18 / .5); color:#facc15; border-color:rgb(234 179 8 / .45); }
      #tbwd-control[data-state="error"] { background:rgb(127 29 29 / .5); color:#f87171; border-color:rgb(239 68 68 / .45); }
      #tbwd-control[data-digits="many"] { font-size:10px; }
      #tbwd-control:focus-visible { outline:2px solid #22d3ee; outline-offset:3px; }
      @media(prefers-reduced-motion:reduce) {
        #tbwd-control[data-state="busy"] svg,
        #tbwd-panel,
        #tbwd-panel .tbwd-dot[data-state="busy"] { animation:none; }
        #tbwd-control, #tbwd-panel .tbwd-bar-fill, #tbwd-panel .tbwd-chev { transition:none; }
      }
      @media(hover:hover) {
        #tbwd-control:hover { background:rgb(55 65 81 / .5); border-color:rgb(107 114 128 / .7); color:#e5e7eb; }
        #tbwd-control[data-state="busy"]:hover { background:rgb(21 94 117 / .5); color:#67e8f9; }
        #tbwd-control[data-state="warning"]:hover { background:rgb(133 77 14 / .5); }
        #tbwd-control[data-state="error"]:hover { background:rgb(153 27 27 / .5); }
      }
      #tbwd-panel {
        box-sizing:border-box; position:fixed; margin:0; padding:0; color-scheme:dark;
        width:min(344px, calc(100vw - 16px)); max-height:76vh; overflow:hidden;
        display:flex; flex-direction:column;
        border:1px solid rgb(255 255 255 / .12); border-radius:12px;
        background:rgb(17 24 39 / .64);
        backdrop-filter:blur(12px) saturate(85%); -webkit-backdrop-filter:blur(12px) saturate(85%);
        color:#e5e7eb; font:13px/1.4 ui-sans-serif,system-ui,sans-serif;
        text-align:left; box-shadow:0 25px 50px -12px rgb(0 0 0 / .6), inset 0 1px 0 rgb(255 255 255 / .08); z-index:${z};
        animation:tbwd-slide-up 180ms cubic-bezier(.34,1.56,.64,1);
      }
      #tbwd-panel .tbwd-header {
        flex:0 0 auto; display:flex; align-items:center; justify-content:space-between; gap:8px;
        padding:9px 12px; border-bottom:1px solid rgb(255 255 255 / .11);
      }
      #tbwd-panel .tbwd-head-main { display:flex; align-items:center; gap:7px; min-width:0; }
      #tbwd-panel .tbwd-brand { display:grid; place-items:center; flex:0 0 auto; color:#e5e7eb; }
      #tbwd-panel .tbwd-dot { width:8px; height:8px; border-radius:9999px; flex:0 0 auto; background:#6b7280; }
      #tbwd-panel .tbwd-dot[data-state="busy"] { background:#22d3ee; box-shadow:0 0 8px rgb(34 211 238 / .55); animation:tbwd-pulse 1.4s ease-in-out infinite; }
      #tbwd-panel .tbwd-dot[data-state="pending"] { background:#818cf8; }
      #tbwd-panel .tbwd-dot[data-state="success"] { background:#4ade80; }
      #tbwd-panel .tbwd-dot[data-state="warning"] { background:#facc15; }
      #tbwd-panel .tbwd-dot[data-state="error"] { background:#f87171; }
      #tbwd-panel .tbwd-title {
        font-size:13.5px; font-weight:700; color:#fff; margin:0;
        white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
      }
      #tbwd-panel .tbwd-close {
        box-sizing:border-box; appearance:none; -webkit-appearance:none; flex:0 0 auto;
        margin:0; padding:4px; min-width:28px; min-height:28px; border:1px solid rgb(156 163 175 / .3); border-radius:6px;
        background:rgb(31 41 55 / .46); color:#d1d5db; display:grid; place-items:center; cursor:pointer;
        transition:transform 75ms, color 150ms, background-color 150ms, border-color 150ms;
        -webkit-tap-highlight-color:transparent; touch-action:manipulation;
      }
      #tbwd-panel .tbwd-close:active { transform:scale(.98); }
      #tbwd-panel .tbwd-close:focus-visible { outline:2px solid #22d3ee; outline-offset:2px; }
      @media(hover:hover) { #tbwd-panel .tbwd-close:hover { color:#fff; background:rgb(55 65 81 / .62); } }
      #tbwd-panel .tbwd-tabs {
        flex:0 0 auto; display:grid; grid-template-columns:repeat(3, 1fr); gap:3px;
        margin:8px 12px 0; padding:4px; border:1px solid rgb(255 255 255 / .1);
        border-radius:8px; background:rgb(17 24 39 / .38);
      }
      #tbwd-panel .tbwd-tab {
        box-sizing:border-box; appearance:none; -webkit-appearance:none; margin:0; padding:6px 4px;
        display:inline-flex; align-items:center; justify-content:center; gap:5px;
        border:1px solid transparent; border-radius:6px;
        background:transparent; color:#9ca3af; font:600 12px/1.2 ui-sans-serif,system-ui,sans-serif;
        cursor:pointer; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
        touch-action:manipulation; -webkit-tap-highlight-color:transparent;
        transition:background-color 120ms, color 120ms, border-color 120ms;
      }
      #tbwd-panel .tbwd-tab svg, #tbwd-panel .tbwd-action svg, #tbwd-panel .tbwd-mini svg { flex:0 0 auto; pointer-events:none; }
      #tbwd-panel .tbwd-tab[aria-selected="true"] {
        border-color:rgb(255 255 255 / .14); background:rgb(31 41 55 / .72); color:#fff;
        box-shadow:0 1px 2px rgb(0 0 0 / .25);
      }
      #tbwd-panel .tbwd-tab[aria-selected="true"] svg { color:#22d3ee; }
      #tbwd-panel .tbwd-tab:focus-visible { outline:2px solid #22d3ee; outline-offset:1px; }
      @media(hover:hover) { #tbwd-panel .tbwd-tab:not([aria-selected="true"]):hover { background:rgb(31 41 55 / .34); color:#e5e7eb; } }
      #tbwd-panel .tbwd-body {
        flex:1 1 auto; min-height:0; padding:10px 12px 12px;
        overflow-y:auto; overscroll-behavior:contain; -webkit-overflow-scrolling:touch;
        scrollbar-width:thin; scrollbar-color:rgb(156 163 175 / .28) transparent;
      }
      #tbwd-panel .tbwd-detail {
        margin:0 0 8px; padding:7px 10px; border:1px solid rgb(255 255 255 / .11); border-radius:6px;
        background:rgb(31 41 55 / .38); font-size:11.5px; line-height:1.42; color:#d1d5db;
        white-space:pre-wrap; overflow-wrap:anywhere;
      }
      #tbwd-panel .tbwd-detail[data-tone="warn"] { border-color:rgb(234 179 8 / .5); background:rgb(113 63 18 / .32); color:#fef08a; }
      #tbwd-panel .tbwd-detail[data-tone="danger"] { border-color:rgb(239 68 68 / .5); background:rgb(127 29 29 / .34); color:#fecaca; }
      #tbwd-panel .tbwd-quick-bar { display:grid; grid-template-columns:1fr auto; gap:6px; margin:0 0 10px; }
      #tbwd-panel .tbwd-actions { display:grid; gap:6px; }
      #tbwd-panel .tbwd-action {
        box-sizing:border-box; appearance:none; -webkit-appearance:none; width:100%;
        display:inline-flex; align-items:center; gap:7px; min-height:34px;
        margin:0; padding:7px 10px; border:1px solid rgb(255 255 255 / .13); border-radius:6px;
        background:rgb(31 41 55 / .46); color:#e5e7eb; font:500 12.5px/1.3 ui-sans-serif,system-ui,sans-serif;
        text-align:left; cursor:pointer; touch-action:manipulation;
        transition:transform 75ms, background-color 150ms, border-color 150ms, color 150ms;
        -webkit-tap-highlight-color:transparent;
      }
      #tbwd-panel .tbwd-action:active { transform:scale(.98); }
      #tbwd-panel .tbwd-action-primary {
        border-color:rgb(6 182 212 / .55); background:rgb(22 78 99 / .46); color:#67e8f9; font-weight:600;
      }
      #tbwd-panel .tbwd-action-danger {
        color:#fca5a5;
      }
      #tbwd-panel .tbwd-action:focus-visible { outline:2px solid #22d3ee; outline-offset:2px; }
      @media(hover:hover) {
        #tbwd-panel .tbwd-action:hover { background:rgb(55 65 81 / .58); border-color:rgb(156 163 175 / .45); }
        #tbwd-panel .tbwd-action-primary:hover { background:rgb(21 94 117 / .58); border-color:#06b6d4; color:#a5f3fc; }
        #tbwd-panel .tbwd-action-danger:hover { background:rgb(127 29 29 / .48); border-color:rgb(239 68 68 / .55); color:#fecaca; }
      }
      #tbwd-panel .tbwd-acc { border:1px solid rgb(255 255 255 / .11); border-radius:8px; background:rgb(31 41 55 / .38); overflow:hidden; }
      #tbwd-panel .tbwd-acc-head { border:0; border-radius:0; background:transparent; padding:9px 10px; font-weight:600; color:#f3f4f6; }
      #tbwd-panel .tbwd-chev { margin-left:auto; color:#9ca3af; transform:rotate(-90deg); transition:transform 150ms, color 150ms; }
      #tbwd-panel .tbwd-acc-head[aria-expanded="true"] .tbwd-chev { transform:rotate(0deg); color:#22d3ee; }
      #tbwd-panel .tbwd-opt-sep { margin-top:4px; padding-top:8px; border-top:1px solid rgb(255 255 255 / .11); }
      #tbwd-panel .tbwd-diag pre {
        margin:0 0 8px; padding:8px; border:1px solid rgb(255 255 255 / .11); border-radius:6px;
        background:rgb(17 24 39 / .44); color:#d1d5db; white-space:pre-wrap; overflow-wrap:anywhere;
        font:11px/1.4 ui-monospace,SFMono-Regular,Menlo,monospace;
        user-select:text; -webkit-user-select:text;
      }
      #tbwd-panel .tbwd-account { display:flex; flex-wrap:wrap; gap:5px; margin:0 0 8px; }
      #tbwd-panel .tbwd-pill {
        padding:2px 8px; border-radius:9999px; font-size:11px; font-weight:600;
        border:1px solid rgb(255 255 255 / .14); background:rgb(31 41 55 / .46); color:#d1d5db;
      }
      #tbwd-panel .tbwd-pill-warn { border-color:rgb(234 179 8 / .48); background:rgb(113 63 18 / .38); color:#fde047; }
      #tbwd-panel .tbwd-pill-danger { border-color:rgb(239 68 68 / .48); background:rgb(127 29 29 / .38); color:#fca5a5; }
      #tbwd-panel .tbwd-sec { margin:0 0 10px; display:grid; gap:6px; }
      #tbwd-panel .tbwd-sec-list { display:grid; gap:6px; }
      #tbwd-panel .tbwd-sec-title { font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.04em; color:#d1d5db; }
      #tbwd-panel .tbwd-item {
        padding:8px 9px; border:1px solid rgb(255 255 255 / .11); border-radius:8px;
        background:rgb(31 41 55 / .38); display:grid; gap:6px;
      }
      #tbwd-panel .tbwd-item-top { display:flex; align-items:flex-start; gap:6px; }
      #tbwd-panel .tbwd-badge {
        flex:0 0 auto; padding:1px 5px; border-radius:4px; font-size:10px; font-weight:700;
        background:rgb(255 255 255 / .08); border:1px solid rgb(255 255 255 / .14); color:#d1d5db;
      }
      #tbwd-panel .tbwd-item-name {
        font-size:12px; font-weight:600; color:#f3f4f6; line-height:1.25;
        display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; overflow-wrap:anywhere;
      }
      #tbwd-panel .tbwd-bar { height:5px; border-radius:9999px; background:rgb(55 65 81 / .55); overflow:hidden; }
      #tbwd-panel .tbwd-bar-fill { height:100%; background:linear-gradient(90deg, #06b6d4, #22d3ee); transition:width 200ms; }
      #tbwd-panel .tbwd-bar-fill[data-seeding="1"] { background:rgb(52 211 153 / .45); }
      #tbwd-panel .tbwd-bar-fill[data-paused="1"] { background:#f59e0b; }
      #tbwd-panel .tbwd-item-meta { font-size:11px; color:#d1d5db; font-variant-numeric:tabular-nums; }
      #tbwd-panel .tbwd-item-btns { display:flex; flex-wrap:wrap; gap:5px; }
      #tbwd-panel .tbwd-mini {
        appearance:none; -webkit-appearance:none; display:inline-flex; align-items:center; justify-content:center; gap:4px;
        min-height:26px; padding:3px 8px; border:1px solid rgb(255 255 255 / .14); border-radius:6px;
        background:rgb(31 41 55 / .48); color:#e5e7eb; font:600 11px/1.2 ui-sans-serif,system-ui,sans-serif; cursor:pointer;
        touch-action:manipulation; -webkit-tap-highlight-color:transparent;
        transition:transform 75ms, background-color 150ms, border-color 150ms, color 150ms;
      }
      #tbwd-panel .tbwd-mini:active { transform:scale(.98); }
      #tbwd-panel .tbwd-mini:disabled { opacity:.5; cursor:default; }
      #tbwd-panel .tbwd-mini-watch { border-color:rgb(20 184 166 / .55); background:rgb(19 78 74 / .36); color:#99f6e4; }
      #tbwd-panel .tbwd-mini-mi[aria-pressed="true"] { border-color:rgb(168 85 247 / .7); background:rgb(126 34 206 / .72); color:#fff; }
      #tbwd-panel .tbwd-mini-success { border-color:rgb(34 197 94 / .5); background:rgb(20 83 45 / .34); color:#bbf7d0; }
      #tbwd-panel .tbwd-mini-primary { border-color:rgb(6 182 212 / .55); background:rgb(22 78 99 / .38); color:#a5f3fc; }
      #tbwd-panel .tbwd-mini-danger:not(:disabled):active { border-color:rgb(239 68 68 / .55); background:rgb(127 29 29 / .48); color:#fecaca; }
      @media(hover:hover) {
        #tbwd-panel .tbwd-mini:not(:disabled):hover { background:rgb(55 65 81 / .65); }
        #tbwd-panel .tbwd-mini-watch:not(:disabled):hover { background:rgb(17 94 89 / .58); }
        #tbwd-panel .tbwd-mini-success:not(:disabled):hover { background:rgb(22 101 52 / .56); }
        #tbwd-panel .tbwd-mini-primary:not(:disabled):hover { background:rgb(21 94 117 / .58); }
        #tbwd-panel .tbwd-mini-danger:not(:disabled):hover { border-color:rgb(239 68 68 / .55); background:rgb(127 29 29 / .48); color:#fecaca; }
      }
      #tbwd-panel .tbwd-card-box,
      #tbwd-panel .tbwd-mi-box {
        margin:10px 0 0; padding:8px 9px; border:1px solid rgb(255 255 255 / .11); border-radius:8px;
        background:rgb(31 41 55 / .38); display:grid; gap:6px;
      }
      #tbwd-panel .tbwd-search-box { margin:0 0 10px; }
      #tbwd-panel .tbwd-opt-panel {
        margin:0; border:0; border-top:1px solid rgb(255 255 255 / .1); border-radius:0;
        background:rgb(17 24 39 / .28); padding:9px 10px;
      }
      #tbwd-panel .tbwd-mi-form { display:flex; gap:5px; }
      #tbwd-panel .tbwd-input-wrap { position:relative; flex:1 1 auto; min-width:0; display:flex; align-items:center; }
      #tbwd-panel .tbwd-input-wrap.has-val .tbwd-mi-input { padding-right:26px; }
      #tbwd-panel .tbwd-input-clr {
        appearance:none; -webkit-appearance:none; position:absolute; right:4px;
        width:22px; height:22px; padding:0; border:0; border-radius:4px;
        background:transparent; color:#9ca3af; font:600 14px/1 ui-sans-serif,system-ui,sans-serif;
        display:grid; place-items:center; cursor:pointer; touch-action:manipulation;
      }
      #tbwd-panel .tbwd-input-clr[hidden] { display:none; }
      @media(hover:hover) { #tbwd-panel .tbwd-input-clr:hover { color:#f3f4f6; background:rgb(255 255 255 / .1); } }
      #tbwd-panel .tbwd-mi-input {
        flex:1 1 auto; min-width:0; min-height:30px; padding:5px 8px; border:1px solid rgb(156 163 175 / .3); border-radius:6px;
        background:rgb(17 24 39 / .52); color:#f3f4f6; font:12px/1.3 ui-sans-serif,system-ui,sans-serif;
      }
      #tbwd-panel .tbwd-mi-input:focus {
        border-color:#06b6d4; box-shadow:0 0 0 1px #06b6d4; outline:none; background:rgb(17 24 39 / .74);
      }
      #tbwd-panel input[type="checkbox"] { accent-color:#06b6d4; width:15px; height:15px; }
      @media(hover:none) and (pointer:coarse) {
        #tbwd-panel .tbwd-mi-input { font-size:16px; padding:6px 8px; }
        #tbwd-panel .tbwd-mini { min-height:32px; padding:5px 9px; font-size:12px; }
        #tbwd-panel .tbwd-close { min-width:32px; min-height:32px; }
      }
      #tbwd-panel .tbwd-mi-result {
        font-size:11px; color:#e5e7eb; display:grid; gap:3px; padding:6px 8px;
        border:1px solid rgb(255 255 255 / .11); border-radius:6px; background:rgb(17 24 39 / .44);
      }
      #tbwd-panel .tbwd-mi-result:empty { display:none; padding:0; border:0; }
      #tbwd-panel .tbwd-mi-row { padding:2px 6px; border-radius:4px; overflow-wrap:anywhere; }
      #tbwd-panel .tbwd-mi-row strong { color:#9ca3af; font-weight:600; }
      #tbwd-panel .tbwd-mi-pt { color:#86efac; background:rgb(20 83 45 / .34); border:1px solid rgb(34 197 94 / .24); }
      #tbwd-panel .tbwd-mi-msg { color:#d1d5db; }
      #tbwd-panel .tbwd-empty {
        padding:14px 10px; border:1px dashed rgb(255 255 255 / .12); border-radius:8px;
        text-align:center; color:#9ca3af; font-size:12px;
      }
      #tbwd-panel .tbwd-infuse-bar { display:flex; align-items:center; gap:5px; padding-top:5px; border-top:1px solid rgb(255 255 255 / .11); }
      #tbwd-panel .tbwd-infuse-link {
        flex:1 1 auto; text-decoration:none; text-align:center; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;
      }
      #tbwd-panel .tbwd-pref-hint { font-size:11px; color:#fde047; line-height:1.3; }
      #tbwd-panel .tbwd-search-out { display:grid; gap:6px; }
      #tbwd-panel .tbwd-search-out:empty { display:none; }
      #tbwd-panel .tbwd-files { display:grid; gap:4px; padding-top:5px; border-top:1px solid rgb(255 255 255 / .11); }
      #tbwd-panel .tbwd-file-row { display:flex; align-items:center; justify-content:space-between; gap:6px; font-size:11px; }
      #tbwd-panel .tbwd-file-name { color:#d1d5db; overflow-wrap:anywhere; flex:1 1 auto; }
      #tbwd-panel .tbwd-file-acts { display:flex; gap:4px; flex:0 0 auto; }
      #tbwd-panel .tbwd-ev-list { display:grid; gap:6px; }
      #tbwd-panel .tbwd-ev-row { padding-top:5px; border-top:1px solid rgb(255 255 255 / .11); display:grid; gap:2px; font-size:11px; }
      #tbwd-panel .tbwd-ev-head { display:flex; align-items:center; justify-content:space-between; gap:6px; color:#f3f4f6; }
      #tbwd-panel .tbwd-ev-meta { display:inline-flex; align-items:center; gap:4px; color:#9ca3af; font-size:10px; flex:0 0 auto; }
      #tbwd-panel .tbwd-pref-row { display:grid; grid-template-columns:116px 1fr; align-items:center; gap:6px; font-size:11px; color:#d1d5db; }
      #tbwd-panel .tbwd-pref-check { display:flex; align-items:center; gap:6px; font-size:12px; color:#d1d5db; cursor:pointer; }
      #tbwd-panel[hidden], #tbwd-panel [hidden] { display:none; }
      ${IS_DMM ? '@media(max-width:639.98px),(max-height:479.98px) { body { padding-bottom:calc(56px + env(safe-area-inset-bottom, 0px)); } }' : ''}
    `;
    (document.head || document.documentElement).appendChild(style);
    button.id = 'tbwd-control';
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-expanded', 'false');
    Object.assign(button.style, { position: 'fixed', ...buttonLayout().style });
    labelNode = document.createElement('span');
    labelNode.className = 'tbwd-label';
    labelNode.setAttribute('aria-hidden', 'true');
    button.appendChild(labelNode);
    button.addEventListener('click', togglePanel);
    document.body.appendChild(button);
    buildPanel();
    show(status, detail);
    watchPlacement();
    if (IS_DMM) initDmmFilters();
  }

  // -------------------------------------------------------------------- HTTP
  function error(message, auth = false, wait = 0) {
    return Object.assign(new Error(message), { auth, wait });
  }
  function retryDelay(headers = '', fallback = 60000) {
    const str = String(headers);
    const match = str.match(/^retry-after:\s*(.+)$/im);
    if (match) {
      const value = match[1].trim();
      const ms = /^\d+(?:\.\d+)?$/.test(value) ? Number(value) * 1000 : Date.parse(value) - Date.now();
      if (Number.isFinite(ms)) return Math.max(1000, ms);
    }
    const resetMatch = str.match(/^x-ratelimit-reset:\s*(\d+(?:\.\d+)?)$/im);
    if (resetMatch) {
      const n = Number(resetMatch[1]);
      const ms = n > 1e12 ? n - Date.now() : n > 1e9 ? n * 1000 - Date.now() : n * 1000;
      if (Number.isFinite(ms) && ms > 0) return Math.min(300000, Math.max(1000, ms));
    }
    return fallback;
  }
  function gmSend(gmOpts, watchdogMs, msgs = {}) {
    return new Promise((resolve, reject) => {
      let handle;
      let settled = false;
      const watchdog = setTimeout(() => {
        settled = true;
        reject(error(msgs.timeout || 'Tempo limite de conexão.'));
        try { handle?.abort(); } catch { /* já encerrada */ }
      }, watchdogMs);
      const finish = fn => value => {
        if (settled) return;
        settled = true; clearTimeout(watchdog); fn(value);
      };
      try {
        handle = GM_xmlhttpRequest({
          anonymous: true,
          ...gmOpts,
          onload: finish(res => { recordResponse(gmOpts.url, res, msgs.label || '', !!msgs.binary); resolve(res); }),
          onerror: finish(() => reject(error(msgs.error || 'Falha de conexão.'))),
          ontimeout: finish(() => reject(error(msgs.timeout || 'Tempo limite de conexão.'))),
          onabort: finish(() => reject(error(msgs.abort || 'Conexão interrompida.')))
        });
      } catch {
        clearTimeout(watchdog);
        reject(error(msgs.start || 'O wBlock não conseguiu iniciar a requisição.'));
      }
    });
  }
  function request(url, authorization, opts = {}) {
    // URLs fixas da API do TorBox / WebDAV; nenhuma chave vai para logs ou mensagens.
    const headers = { Authorization: authorization, 'Cache-Control': 'no-cache', ...opts.headers };
    let data;
    if (opts.body !== undefined) {
      headers['Content-Type'] = 'application/json';
      data = JSON.stringify(opts.body);
    }
    return gmSend({
      method: opts.method || 'GET', url, data, timeout: 30000,
      // "redirect" é extensão do Tampermonkey; gerenciadores que a ignoram
      // seguem o redirecionamento. Nesse caso valem finalUrl e validWebDAV.
      redirect: opts.redirect || (url === DAV ? 'follow' : 'error'),
      headers
    }, 35000);
  }
  const ACCOUNT_LIMIT_CODES = new Set([
    'ACTIVE_LIMIT', 'MONTHLY_LIMIT', 'COOLDOWN_LIMIT', 'AIRLOCK_LIMIT_REACHED',
    'DOWNLOAD_LIMIT_REACHED', 'DAILY_BANDWIDTH_LIMIT_EXCEEDED', 'ASSISTANT_DAILY_LIMIT', 'ASSISTANT_FREE_LIMIT'
  ]);
  const AUTH_ERROR_RE = /^(?:NO_AUTH|BAD_TOKEN|INVALID_TOKEN|EXPIRED_TOKEN|INVALID_API_KEY|API_KEY_INVALID|AUTH_ERROR|AUTHENTICATION_ERROR|UNAUTHORIZED)$/;
  function parseTorBoxError(res) {
    // Só códigos estruturados: texto de páginas de bloqueio não prova chave inválida.
    try {
      const body = JSON.parse(String(res.responseText || ''));
      const code = String(typeof body?.error === 'string' ? body.error
        : body?.error?.code || body?.code || '').toUpperCase();
      const rawDetail = typeof body?.detail === 'string' ? body.detail.trim() : '';
      return { code, detail: rawDetail && rawDetail.length <= 240 ? rawDetail : '' };
    } catch { return { code: '', detail: '' }; }
  }
  function checkHttp(res, name) {
    if (res.status >= 200 && res.status < 300) return;
    const { code, detail: apiDetail } = parseTorBoxError(res);
    if ((res.status === 403 || res.status === 500) && (code === 'PLAN_RESTRICTED_FEATURE' || code === 'UPGRADE_REQUIRED'))
      throw error(`${name}: conta no plano gratuito do TorBox (sem acesso à API).`, true);
    if (res.status === 401 || (res.status === 403 && AUTH_ERROR_RE.test(code)))
      throw error(`${name}: autenticação recusada (HTTP ${res.status}). Verifique a API key.`, true);
    if (res.status === 403)
      throw error(`${name}: acesso bloqueado (HTTP 403); a resposta não confirma uma chave inválida. Nova tentativa automática.`, false, retryDelay(res.responseHeaders));
    if (res.status === 429) {
      if (ACCOUNT_LIMIT_CODES.has(code))
        throw error(apiDetail || `${name}: limite da conta atingido (${code}).`);
      throw Object.assign(error(apiDetail || `${name}: limite temporário de requisições.`, false,
        retryDelay(res.responseHeaders, 61000)), { rateLimited: true });
    }
    throw error(apiDetail ? `${name}: ${apiDetail}` : `${name}: HTTP ${res.status || 'sem resposta'}.`);
  }
  function checkCurrent(key, rev) {
    if (key !== keyNow() || rev !== revision) throw error('Configuração alterada.');
  }
  function checkActive(key, rev) {
    checkCurrent(key, rev);
    if ((!visible() && !canFinishHidden()) || paused() || (pollInvalidated || (pollTicket && !ownsPolling())))
      throw Object.assign(error('Acompanhamento suspenso.'), { suspended: true });
  }

  // ----------------------------------------------------------- Listas TorBox
  async function fetchTorBoxPage(url, key, rev, allowFallback = false) {
    checkActive(key, rev);
    const wait = apiPauseRemaining(key);
    if (wait > 0) throw Object.assign(error('TorBox: aguardando o limite compartilhado da API.', false, wait), { rateLimited: true });
    const res = await request(url, `Bearer ${key}`);
    checkCurrent(key, rev);
    if (res.status === 404) {
      if (parseTorBoxError(res).code === 'ITEM_NOT_FOUND') return [];
      if (allowFallback) throw Object.assign(error('Endpoint unificado indisponível.'), { fallback: true });
    }
    if (allowFallback && res.status === 410) {
      throw Object.assign(error('Endpoint unificado indisponível.'), { fallback: true });
    }
    try { checkHttp(res, 'TorBox'); }
    catch (e) {
      // Publica o 429 ao recebê-lo, antes de outra página ou aba iniciar consultas.
      if (e.rateLimited) rememberApiPause(key, rev, e.wait);
      throw e;
    }
    let body;
    try { body = JSON.parse(res.responseText); } catch { throw error('TorBox: resposta inválida.'); }
    if (body?.success === false && String(body?.error || '').toUpperCase() === 'ITEM_NOT_FOUND') return [];
    if (body?.success === true && (body.data === null || body.data === undefined)) return [];
    if (body?.success !== true || !Array.isArray(body.data)) {
      const auth = /AUTH|INVALID_API_KEY|UNAUTHORIZED|BAD_TOKEN|PLAN_RESTRICTED_FEATURE|UPGRADE_REQUIRED/i.test(String(body?.error || ''));
      throw error('TorBox: a API não confirmou uma lista válida.', auth);
    }
    return body.data;
  }
  async function listUnified(key, rev) {
    const all = new Map();
    const byKind = { torrents: [], usenet: [], webdl: [] };
    for (let page = 0; page < 100; page++) {
      const items = await fetchTorBoxPage(
        `${API}/downloads/mylist?bypass_cache=true&files=true&offset=${page * PAGE_SIZE}&limit=${PAGE_SIZE}`,
        key, rev, true
      );
      let added = 0;
      for (const item of items) {
        if (item?.id === undefined || item.id === null) throw error('TorBox: item sem identificador.');
        const kind = KIND_FROM_TYPE[item.download_type];
        if (!kind) continue;
        const composite = `${kind}:${item.id}`;
        if (!all.has(composite)) added++;
        all.set(composite, { kind, item });
      }
      if (items.length < PAGE_SIZE) {
        for (const entry of all.values()) byKind[entry.kind].push(entry.item);
        return byKind;
      }
      if (!added) throw error('TorBox: paginação repetida; acompanhamento preservado.');
    }
    throw error('TorBox: lista grande demais para uma verificação completa.');
  }
  async function list(kind, key, rev) {
    const all = new Map();
    for (let page = 0; page < 100; page++) {
      const items = await fetchTorBoxPage(
        `${API}/${kind}/mylist?bypass_cache=true&files=true&offset=${page * PAGE_SIZE}&limit=${PAGE_SIZE}`,
        key, rev, false
      );
      let added = 0;
      for (const item of items) {
        if (item?.id === undefined || item.id === null) throw error('TorBox: item sem identificador.');
        if (!all.has(String(item.id))) added++;
        all.set(String(item.id), item);
      }
      if (items.length < PAGE_SIZE) return [...all.values()];
      if (!added) throw error('TorBox: paginação repetida; acompanhamento preservado.');
    }
    throw error('TorBox: lista grande demais para uma verificação completa.');
  }
  function ready(item) {
    // progress da API usa 0..1; 1 não garante processamento/finalização.
    // download_finished sozinho também não garante que os dados ainda existam.
    if (!Array.isArray(item.files) || item.files.length === 0) return false;
    if (typeof item.download_finished === 'boolean' || typeof item.download_present === 'boolean') {
      return item.download_finished === true && item.download_present === true;
    }
    const st = String(item.download_state || '').toLowerCase();
    return (item.progress === 1 || item.cached === true) &&
      !/error|failed|cancel|expired|missingfiles|dead|deleted|removed|downloading|metadl|checking|processing|repair|unpack|extract|verif|moving/.test(st);
  }
  function normalizeDownloadItem(item, kind, isReady = ready(item)) {
    return {
      kind,
      id: item.id,
      name: String(item.name || `#${item.id}`),
      hash: String(item.hash || ''),
      size: Number(item.size) || 0,
      progress: Number(item.progress) || 0,
      speed: Number(item.download_speed) || 0,
      uploadSpeed: Number(item.upload_speed) || 0,
      eta: Number(item.eta) || 0,
      state: String(item.download_state || ''),
      ready: isReady,
      active: item.active === true,
      airlocked: item.airlocked === true,
      created_at: String(item.created_at || ''),
      expires_at: String(item.expires_at || ''),
      files: Array.isArray(item.files) ? item.files.map(f => ({ id: f.id, name: String(f.name || ''), size: Number(f.size) || 0 })) : []
    };
  }
  function captureLiveItems(byKind) {
    const activeEntries = [];
    const readyEntries = [];
    let slots = 0;
    for (const kind of KINDS) {
      const items = byKind[kind];
      if (!Array.isArray(items)) continue;
      for (const item of items) {
        if (item.active === true) slots++;
        const isReady = ready(item);
        const st = String(item.download_state || '').toLowerCase();
        const isDead = DEAD_STATE_RE.test(st);
        const createdAt = String(item.created_at || '');
        if (isReady) readyEntries.push({ item, kind, createdAt, isReady: true });
        if (!isDead && (item.active === true || (!isReady && item.download_finished !== true && item.active !== false))) {
          activeEntries.push({ item, kind, createdAt, isReady });
        }
      }
    }
    const byNewest = (a, b) => (b.createdAt > a.createdAt ? 1 : b.createdAt < a.createdAt ? -1 : Number(b.item.id) - Number(a.item.id));
    activeEntries.sort(byNewest);
    readyEntries.sort(byNewest);
    liveActiveSlots = slots;
    liveActive = activeEntries.slice(0, 8).map(e => normalizeDownloadItem(e.item, e.kind, e.isReady));
    const activeKeys = new Set(liveActive.map(x => `${x.kind}:${x.id}`));
    liveReady = readyEntries.filter(e => !activeKeys.has(`${e.kind}:${e.item.id}`)).slice(0, 5).map(e => normalizeDownloadItem(e.item, e.kind, true));
  }
  async function identity(item, kind, key, rev) {
    // Compara os campos exatos antes de ordenar/calcular SHA novamente.
    // cached_at não entra no digest, pois pode mudar sem arquivo novo.
    const files = item.files.map(f => [String(f.id), f.size, f.name]);
    const values = [String(item.id), item.hash || '', item.created_at || '', files];
    const source = JSON.stringify(values);
    const cache = identityCache[kind];
    const previous = cache.get(String(item.id));
    if (previous?.source === source) return previous.digest;
    const payload = files.length > 1 ? (files.sort((a, b) => a[0].localeCompare(b[0])), JSON.stringify(values)) : source;
    const bytes = await crypto.subtle.digest('SHA-256', TEXT_ENCODER.encode(payload));
    checkCurrent(key, rev);
    const digest = toHex(bytes);
    if (previous) { cacheBytes[kind] -= previous.source.length * 2; cache.delete(String(item.id)); }
    if (source.length * 2 <= CACHE_LIMIT) {
      while (cache.size && (cacheBytes[kind] + source.length * 2 > CACHE_LIMIT || cache.size >= 2048)) {
        const first = cache.keys().next().value;
        cacheBytes[kind] -= cache.get(first).source.length * 2; cache.delete(first);
      }
      cache.set(String(item.id), { source, digest }); cacheBytes[kind] += source.length * 2;
    }
    return digest;
  }
  function summarizePending(items, kind) {
    const result = emptyPending();
    const liveIds = new Set(items.map(item => String(item.id)));
    for (const [id, value] of identityCache[kind]) {
      if (!liveIds.has(id)) { cacheBytes[kind] -= value.source.length * 2; identityCache[kind].delete(id); }
    }
    const pendingIds = new Set();
    for (const item of items) {
      if (ready(item) || item.download_finished === true || item.active === false) continue;
      const state = String(item.download_state || '').toLowerCase();
      if (DEAD_STATE_RE.test(state)) continue;
      const count = Array.isArray(item.files) ? item.files.length : 0;
      const id = String(item.id); pendingIds.add(id);
      const signature = JSON.stringify([state, item.progress, item.downloaded, item.download_present, count]);
      let activity = activityCache[kind].get(id);
      if (!activity || activity.signature !== signature) {
        activity = { signature, changedAt: Date.now() }; activityCache[kind].set(id, activity);
      }
      const stopped = /paused|stalled|queued|stopped|inactive/.test(state);
      const working = /downloading|metadl|checking|processing|repair|unpack|extract|verif|moving/.test(state);
      const recent = Date.now() - activity.changedAt < ACTIVE_WINDOW;
      // Itens sem arquivos enumerados (ex.: buscando metadados) só contam enquanto ativos e recentes,
      // evitando que downloads travados/abandonados deixem o indicador preso em "?" indefinidamente.
      if (!count && (stopped || !working || !recent)) continue;
      result.downloads++;
      result.files += count;
      if (!count) result.unknown++;
      if (!stopped && working && recent) result.active++;
    }
    for (const id of activityCache[kind].keys()) if (!pendingIds.has(id)) activityCache[kind].delete(id);
    return result;
  }
  function updatePending(current, fileCounts, saved = stateNow()) {
    pendingCount = 0; pendingDownloads = 0; unknownCount = 0; activeCount = 0;
    for (const kind of KINDS) {
      const stats = pendingByKind[kind];
      pendingCount += stats.files; pendingDownloads += stats.downloads; unknownCount += stats.unknown;
      if (Date.now() >= listRetry[kind]) activeCount += stats.active;
    }
    for (const kind of Object.keys(current)) {
      const previous = new Set(saved.ready[kind]);
      for (const id of current[kind]) if (!previous.has(id)) {
        pendingCount += fileCounts[kind]?.get(id) || 0; pendingDownloads++;
      }
    }
  }
  function pendingDetail() {
    if (!pendingDownloads) return '';
    return ` ${pendingCount} arquivo(s) conhecido(s) em ${pendingDownloads} download(s) aguardando disponibilidade ou refresh.` +
      (unknownCount ? ` ${unknownCount} download(s) ainda sem lista de arquivos; ? indica total desconhecido e + indica contagem mínima.` : '');
  }

  // ------------------------------------------------------------------ WebDAV
  function validWebDAV(res) {
    const text = String(res.responseText || '').trim();
    const type = String(res.responseHeaders || '');
    if (/^content-type:\s*application\/(?:[\w.+-]+\+)?json\b/im.test(type) || /^[{[]/.test(text)) {
      let body;
      try { body = JSON.parse(text); } catch { throw error('WebDAV: JSON inválido.'); }
      if (body?.success === true && !body.error) return;
      throw error('WebDAV: resposta sem confirmação de sucesso.');
    }
    // Reconhece a estrutura do Explorer vista no Safari, não palavras em nomes de arquivos.
    const explorer = /<html\b/i.test(text) && /<a\b[^>]*\bhref\s*=/i.test(text)
      && /Welcome\s*,/i.test(text) && /Sort by Name/i.test(text) && /Sort by Size/i.test(text);
    const passwordForm = /<input\b[^>]*\btype\s*=\s*(?:["']password["']|password(?=\s|>))/i.test(text);
    if (explorer && !passwordForm) return;
    throw error('WebDAV: resposta não reconhecida; sincronização não confirmada.');
  }
  async function refresh(key, rev) {
    checkActive(key, rev);
    const res = await request(DAV, `Basic ${btoa(`torbox:${key}`)}`);
    checkCurrent(key, rev);
    checkHttp(res, 'WebDAV');
    if (res.finalUrl) {
      const final = new URL(res.finalUrl);
      if (final.origin !== 'https://webdav.torbox.app' ||
          !['/', '/refresh', '/refresh/'].includes(final.pathname))
        throw error('WebDAV: resposta redirecionada; refresh não confirmado.');
    }
    validWebDAV(res);
  }
  function hasNew(current, saved) {
    return Object.keys(current).some(kind => {
      const previous = new Set(saved.ready[kind]);
      return current[kind].some(id => !previous.has(id));
    });
  }
  function saveCurrent(current, lastRefresh, merge = false, saved = stateNow()) {
    const ready = { ...saved.ready };
    let changed = lastRefresh !== undefined && lastRefresh !== saved.lastRefresh;
    for (const kind of Object.keys(current)) {
      // merge: só acrescenta (refresh manual com listagem possivelmente antiga).
      const nextIds = merge ? [...new Set([...saved.ready[kind], ...current[kind]])].sort() : current[kind];
      if (!changed && (nextIds.length !== saved.ready[kind].length ||
          nextIds.some((id, i) => id !== saved.ready[kind][i]))) changed = true;
      ready[kind] = nextIds;
    }
    if (!changed) return;
    const next = { version: 2, ready, lastRefresh: lastRefresh ?? saved.lastRefresh };
    if (JSON.stringify(next).length > STATE_LIMIT) throw error('Biblioteca excede o limite de estado.');
    GM_setValue(STATE, next);
  }
  function foreignLock() {
    const held = read(LOCK, null);
    return held?.owner !== OWNER && Number.isFinite(held?.until) && held.until > Date.now()
      && held.until <= Date.now() + 60000;
  }
  async function performRefresh(key, rev, current, force) {
    if (foreignLock()) {
      show(S.OTHER_TAB, 'Outra aba está atualizando o WebDAV.');
      return 'waiting';
    }
    // Coordenação cooperativa: GM não oferece uma operação atômica entre domínios.
    // A espera aleatória reduz a chance de duas abas gravarem a trava juntas.
    await jitter();
    checkActive(key, rev);
    if (foreignLock()) {
      show(S.OTHER_TAB, 'Outra aba está atualizando o WebDAV.');
      return 'waiting';
    }
    GM_setValue(LOCK, { owner: OWNER, until: Date.now() + 45000 });
    try {
      await sleep(350);
      checkActive(key, rev);
      const claim = read(LOCK, null);
      if (claim?.owner !== OWNER || claim.until <= Date.now()) return 'waiting';
      let saved = stateNow();
      if (!force && !hasNew(current, saved)) {
        saveCurrent(current, undefined, false, saved);
        return 'unchanged';
      }
      if (Date.now() - saved.lastRefresh < COOLDOWN) {
        show(S.WAITING, 'Aguardando o intervalo de 10 segundos entre refreshes.');
        const remaining = COOLDOWN - (Date.now() - saved.lastRefresh);
        // Uma espera local permite concluir o lote pronto sem consultar a API de novo.
        if (!visible() && canFinishHidden() && remaining < finishUntil - Date.now()) {
          await sleep(remaining);
          checkActive(key, rev);
          if (read(LOCK, null)?.owner !== OWNER) return 'waiting';
          saved = stateNow();
          if (Date.now() - saved.lastRefresh < COOLDOWN) return 'waiting';
        } else return 'waiting';
      }
      checkActive(key, rev);
      show(S.UPDATING, 'Solicitando a atualização do WebDAV.');
      // Congela o conjunto ANTES da requisição: uma listagem que terminar
      // durante o refresh não pode ser marcada como já sincronizada.
      const confirmed = { ...current };
      await refresh(key, rev);
      checkActive(key, rev);
      if (read(LOCK, null)?.owner !== OWNER) return 'waiting';
      // No refresh manual, mescla: não descarta itens que outra aba confirmou depois.
      saveCurrent(confirmed, Date.now(), force);
      return 'updated';
    } finally {
      if (read(LOCK, null)?.owner === OWNER) GM_deleteValue(LOCK);
    }
  }

  // ------------------------------------------------- Coordenação entre abas
  async function pollingName(key, rev) {
    if (scopeKey === key && scopeName) return scopeName;
    const bytes = await crypto.subtle.digest('SHA-256', TEXT_ENCODER.encode(key));
    checkCurrent(key, rev);
    scopeKey = key;
    scopeName = `tb_webdav_poll_v1_${toHex(bytes)}`;
    return scopeName;
  }
  function apiPauseRemaining(key = keyNow()) {
    if (key !== scopeKey || !scopeName) return 0;
    const until = read(`${scopeName}_api_retry_at`, 0);
    return Number.isFinite(until) ? Math.max(0, until - Date.now()) : 0;
  }
  function rememberApiPause(key, rev, wait) {
    checkCurrent(key, rev);
    if (key !== scopeKey || !scopeName) return;
    const name = `${scopeName}_api_retry_at`;
    const previous = read(name, 0);
    const until = Date.now() + Math.max(1000, wait);
    // Mantém a maior espera conhecida. Nenhuma chave vai para o nome do registro.
    GM_setValue(name, Math.max(Number.isFinite(previous) ? previous : 0, until));
  }
  function ownsPolling(ticket = pollTicket) {
    if (!ticket) return false;
    const lease = read(ticket.name, null);
    return lease?.owner === ticket.token && lease.until > Date.now();
  }
  function readPollReport(name, includeStatus = true) {
    const report = read(`${name}_report`, null);
    if (!report || !Number.isFinite(report.at) || report.at > Date.now() ||
        Date.now() - report.at > 600000) return;
    // Preserva backoff e contagem quando outra aba assume as consultas.
    for (const kind of KINDS) {
      const wait = report.listRetry?.[kind];
      if (Number.isFinite(wait)) listRetry[kind] = wait;
      const count = report.listFailures?.[kind];
      if (Number.isInteger(count) && count >= 0) listFailures[kind] = count;
      const stats = report.pendingByKind?.[kind];
      if (stats && ['files','downloads','unknown','active'].every(k => Number.isFinite(stats[k]) && stats[k] >= 0))
        pendingByKind[kind] = { ...stats };
    }
    if (!includeStatus || (report.at < lastUiAt && status !== S.CHECKING)) return;
    if (!['pendingCount','pendingDownloads','unknownCount','activeCount','successUntil'].every(k => Number.isFinite(report[k]) && report[k] >= 0)) return;
    if (typeof report.status !== 'string' || typeof report.detail !== 'string') return;
    pendingCount = report.pendingCount; pendingDownloads = report.pendingDownloads;
    unknownCount = report.unknownCount; activeCount = report.activeCount;
    status = report.status; detail = report.detail; successUntil = report.successUntil;
    lastUiAt = report.at;
    clearTimeout(successTimer);
    if (successUntil > Date.now()) successTimer = setTimeout(renderControl, successUntil - Date.now());
    renderControl();
  }
  function heldLease(name, bypassCooldown = false) {
    const held = read(name, null);
    const now = Date.now();
    if (!held) return false;
    if (Number.isFinite(held.until) && held.until > now && held.until <= now + POLL_LEASE_MS + 5000) return true;
    if (bypassCooldown && !held.backoff) return false;
    return Number.isFinite(held.nextAt) && held.nextAt > now && held.nextAt <= now + 86400000;
  }
  async function acquirePolling(key, rev) {
    const name = await pollingName(key, rev);
    checkActive(key, rev);
    readPollReport(name);
    const bypass = boostPending && Date.now() < actionBoostUntil;
    if (heldLease(name, bypass)) return false;
    // Mesma espera aleatória da trava do refresh: reduz disputas simultâneas.
    await jitter();
    checkActive(key, rev);
    if (heldLease(name, bypass)) return false;
    const ticket = { name, token: crypto.randomUUID(), rev };
    GM_setValue(name, { owner: ticket.token, until: Date.now() + POLL_LEASE_MS, nextAt: 0 });
    try {
      await sleep(350);
      checkActive(key, rev);
    } catch (e) {
      if (ownsPolling(ticket)) GM_setValue(name, { owner: ticket.token, until: 0, nextAt: 0 });
      throw e;
    }
    if (!ownsPolling(ticket)) return false;
    pollTicket = ticket;
    boostPending = false;
    const renew = () => {
      if (pollTicket !== ticket || !ownsPolling(ticket)) return;
      if ((!visible() && !canFinishHidden()) || paused() || revision !== rev || key !== keyNow()) {
        releasePolling(0, false); return;
      }
      GM_setValue(name, { owner: ticket.token, until: Date.now() + POLL_LEASE_MS, nextAt: 0 });
      pollHeartbeat = setTimeout(renew, 10000);
    };
    pollHeartbeat = setTimeout(renew, 10000);
    return true;
  }
  function releasePolling(delay, publish) {
    const ticket = pollTicket;
    clearTimeout(pollHeartbeat); pollHeartbeat = null;
    if (!ticket) return;
    if (running) pollInvalidated = true;
    const owned = ownsPolling(ticket);
    pollTicket = null;
    if (!owned) return;
    if (publish && revision === ticket.rev) {
      GM_setValue(`${ticket.name}_report`, {
        at: Date.now(), status, detail, pendingCount, pendingDownloads,
        unknownCount, activeCount, successUntil,
        pendingByKind, listRetry, listFailures
      });
    }
    GM_setValue(ticket.name, {
      owner: ticket.token, until: 0, nextAt: Date.now() + Math.max(0, delay),
      backoff: Date.now() < retryAt
    });
  }

  // ----------------------------------------------------------- Ciclo principal
  async function runManual(key, rev) {
    // O pedido manual não depende da disponibilidade das APIs de listagem.
    finishEligible = true;
    const requestVersion = manualVersion;
    // Itens prontos na última listagem desta aba: o refresh também os cobre.
    const snapshot = { ...lastReady };
    const counts = { ...lastCounts };
    const result = await performRefresh(key, rev, snapshot, true);
    if (result !== 'updated') return 2000;
    manualPending = manualVersion !== requestVersion;
    wakePending = true;
    failures = 0; retryAt = 0;
    updatePending(snapshot, counts);
    show(S.OK,
      'Resposta válida recebida do WebDAV. Atualize a biblioteca no Infuse.' + pendingDetail());
    return POLL;
  }
  async function buildKindResult(kind, items, key, rev) {
    const available = items.filter(ready);
    const ids = await Promise.all(available.map(item => identity(item, kind, key, rev)));
    checkActive(key, rev);
    return { items, ids: [...ids].sort(), counts: new Map(ids.map((id, i) => [id, available[i].files.length])) };
  }
  async function fetchKind(kind, key, rev) {
    try {
      checkActive(key, rev);
      if (Date.now() < listRetry[kind]) return { skipped: true };
      const items = await list(kind, key, rev);
      return await buildKindResult(kind, items, key, rev);
    } catch (e) { return { error: e }; }
  }
  function absorbKind(ctx, kind, result, key, rev) {
    checkActive(key, rev);
    ctx.completed.add(kind);
    if (result.error) {
      const e = result.error;
      if (e.suspended || e.auth) throw e;
      listFailures[kind]++;
      listRetry[kind] = Date.now() + Math.max(e.wait || 0,
        Math.min(300000, POLL * 2 ** Math.min(listFailures[kind], 5)));
      ctx.unavailable.add(kind);
    } else if (result.skipped) ctx.unavailable.add(kind);
    else {
      ctx.current[kind] = result.ids; ctx.fileCounts[kind] = result.counts;
      lastReady[kind] = result.ids; lastCounts[kind] = result.counts;
      pendingByKind[kind] = summarizePending(result.items, kind);
      listFailures[kind] = 0; listRetry[kind] = 0;
    }
  }
  async function reconcile(ctx, key, rev) {
    checkActive(key, rev);
    const saved = stateNow();
    updatePending(ctx.current, ctx.fileCounts, saved);
    let est = 0;
    for (const ids of Object.values(ctx.current)) est += ids.length * 68;
    if (est > STATE_LIMIT - 2048 && JSON.stringify(ctx.current).length > STATE_LIMIT)
      throw error('Biblioteca excede o limite de estado.');
    if (hasNew(ctx.current, saved)) {
      const outcome = await performRefresh(key, rev, ctx.current, false);
      if (outcome === 'waiting') { ctx.delay = 2000; return; }
      if (outcome === 'updated') ctx.updated = true;
      updatePending(ctx.current, ctx.fileCounts);
    } else if (Object.keys(ctx.current).length) saveCurrent(ctx.current, undefined, false, saved);
    const partial = ctx.unavailable.size > 0;
    const partialDetail = partial
      ? ` Consulta temporariamente indisponível: ${[...ctx.unavailable].join(', ')}. Novas tentativas serão automáticas.` : '';
    // Só declara sucesso total depois que todas as consultas terminam.
    const inFlight = ctx.completed.size < KINDS.length;
    const label = !Object.keys(ctx.current).length && !inFlight ? S.API_DOWN
      : partial ? S.PARTIAL : inFlight ? S.CHECKING
      : ctx.updated ? S.OK : pendingDownloads ? S.PENDING : S.MONITORING;
    show(label, (ctx.updated ? 'Resposta válida recebida do WebDAV. Atualize a biblioteca no Infuse.'
      : inFlight ? 'Consultando as listas do TorBox.' : 'Monitoramento ativo enquanto esta aba estiver visível.')
      + pendingDetail() + partialDetail);
  }
  async function pollLists(key, rev) {
    const ctx = { current: {}, fileCounts: {}, completed: new Set(), unavailable: new Set(),
      updated: false, delay: POLL, fatal: null, reconciliation: Promise.resolve() };
    if (!unifiedFallback) {
      try {
        const byKind = await listUnified(key, rev);
        const results = await Promise.all(KINDS.map(kind => buildKindResult(kind, byKind[kind], key, rev)));
        for (let i = 0; i < KINDS.length; i++) absorbKind(ctx, KINDS[i], results[i], key, rev);
        captureLiveItems(byKind);
        await reconcile(ctx, key, rev);
        return ctx.delay;
      } catch (e) {
        if (!e?.fallback) throw e;
        unifiedFallback = true;
      }
    }
    const collected = {};
    // Fallback por tipo se o endpoint unificado não estiver disponível.
    await Promise.all(KINDS.map(async kind => {
      const result = await fetchKind(kind, key, rev);
      if (ctx.fatal) return;
      if (result.items) collected[kind] = result.items;
      try { absorbKind(ctx, kind, result, key, rev); }
      catch (e) { ctx.fatal = e; return; }
      ctx.reconciliation = ctx.reconciliation.then(async () => {
        if (ctx.fatal) return;
        try { await reconcile(ctx, key, rev); } catch (e) { ctx.fatal = e; }
      });
      await ctx.reconciliation;
    }));
    if (ctx.fatal) throw ctx.fatal;
    captureLiveItems(collected);
    if (panelOpen()) renderPanel();
    return ctx.delay;
  }
  function cycleFailure(e, key, rev) {
    if (key !== keyNow() || rev !== revision || e.suspended) return undefined;
    if (e.auth) {
      blockedAuth = true;
      show(S.AUTH, e.message);
      return undefined;
    }
    failures++;
    const delay = Math.max(e.wait || 0, Math.min(300000, POLL * 2 ** Math.min(failures, 5)));
    retryAt = Date.now() + delay;
    show(S.RETRY, `${e.message} Nova tentativa após ${Math.ceil(delay / 1000)} s.`);
    return delay;
  }
  async function cycle() {
    if (running) return;
    const key = keyNow();
    if (!key || paused() || blockedAuth || !visible()) return;
    if (Date.now() < retryAt) { schedule(0); return; }
    running = true;
    finishEligible = false; finishUntil = 0;
    const rev = revision;
    let delay = POLL;
    try {
      if (manualPending) { delay = await runManual(key, rev); return; }
      await pollingName(key, rev);
      checkActive(key, rev);
      const apiWait = apiPauseRemaining(key);
      if (apiWait > 0) {
        delay = apiWait;
        show(S.WAITING, `Limite temporário da API do TorBox. Nova consulta após ${Math.ceil(apiWait / 1000)} s.`);
        return;
      }
      if (!await acquirePolling(key, rev)) { delay = ACTIVE_POLL; return; }
      finishEligible = true;
      delay = await pollLists(key, rev);
      failures = 0; retryAt = 0;
    } catch (e) {
      const wait = cycleFailure(e, key, rev);
      if (wait !== undefined) delay = wait;
    } finally {
      running = false;
      finishEligible = false; finishUntil = 0;
      const immediate = wakePending || rev !== revision;
      wakePending = false;
      const nextDelay = immediate ? 0 : Math.min(delay, pollDelay());
      releasePolling(!visible() || paused() || rev !== revision ? 0
        : Math.max(nextDelay, retryAt - Date.now()), !paused() && rev === revision);
      pollInvalidated = false;
      schedule(nextDelay);
    }
  }

  // ----------------------------- Filtros TRaSH Guides + Dolby Vision / HDR10+ (DMM)
  // Chips no mesmo padrão do DMM (AvailabilityTokens/SearchTokens). Tanto em SearchControls
  // (#query, abas de torrents) quanto em UsenetReleases (input[aria-label="Filter results"]),
  // o estado vive no campo controlado nativo: o filtro separa por espaço e aplica AND entre
  // os termos, então nenhum termo pode ter espaço nem começar com "-" (exclusão). Na aba Usenet
  // nunca escrevemos is:tb, pois filterReleases() não implementa operadores is:*.
  const FILTER_FORMATS = ['web', 'remux'];
  const TIER_ORDER = ['1', '2', '3', '12', '123'];
  const TIER_LABEL = { 12: 'Tiers 1–2', 1: 'Tier 1', 2: 'Tier 2', 3: 'Tier 3', 123: 'Tiers 1–3' };
  const TIER_SHORT = { 12: 'T1–2', 1: 'T1', 2: 'T2', 3: 'T3', 123: 'T1–3' };
  const DV_TOKEN = '\\b(dv|dovi|dolby.?vision)\\b';
  const HDR10P_TOKEN = '\\bhdr10(?:\\+|(?:[-._]?plus|p)\\b)';
  // Grupos oficiais do TRaSH Guides (docs/json/{radarr,sonarr}/cf/web-tier-0x e remux-tier-0x,
  // conferidos em 28/12/2026). O Sonarr não define Remux Tier 3.
  const TRASH = {
    web: {
      label: 'WEB-DL', token: '\\bweb.?dl\\b',
      tiers: {
        movie: {
          1: ['abbie', 'ajp69', 'apex', 'paxa', 'pexa', 'xepa', 'blutonium', 'byndr', 'cmrg', 'crfw', 'crud', 'flux',
            'gnome', 'hone', 'kings', 'kitsune', 'madsky', 'nosivid', 'ntb', 'ntg', 'rawr', 'sic', 'tepes', 'thefarm',
            'zorosenpai'],
          2: ['chortle', 'db', 'flights', 'miu', 'monkee', 'mzabi', 'phoenix', 'playweb', 'sbr', 'smurf', 'tommy', 'xebec',
            '4kbec', 'cebex'],
          3: ['bloom', 'dooky', 'fiend', 'gnomission', 'ninjacentral', 'npms', 'roccat', 'sigma', 'slignome', 'swaglander']
        },
        show: {
          1: ['abbie', 'ajp69', 'apex', 'paxa', 'pexa', 'xepa', 'casstudio', 'crfw', 'ctrlhd', 'flux', 'hone', 'kings',
            'kitsune', 'madsky', 'monkee', 'nosivid', 'ntb', 'ntg', 'qoq', 'rawr', 'rtn', 'sic', 't6d', 'tommy', 'visum'],
          2: ['3ctweb', 'blutonium', 'btw', 'byndr', 'chotab', 'cinefeel', 'cit', 'cmrg', 'coo7', 'db', 'deep', 'end',
            'ethics', 'fc', 'flights', 'gnome', 'ijp', 'ika', 'it00nz', 'jetix', 'khn', 'kimchi', 'lazy', 'miu', 'mzabi',
            'npms', 'nyh', 'orbitron', 'phoenix', 'playweb', 'psig', 'roccat', 'rtfm', 'sa89', 'sbr', 'sdcc', 'sigma',
            'smurf', 'spirit', 'tepes', 'tvsmash', 'welp', 'xebec', '4kbec', 'cebex'],
          3: ['bloom', 'dooky', 'dracula', 'ninjacentral', 'slignome', 'swaglander', 't4h', 'vision']
        }
      }
    },
    remux: {
      label: 'Remux', token: '\\bremux\\b',
      tiers: {
        movie: {
          1: ['3l', 'atelier', 'bizkit', 'bluranium', 'bmf', 'cinephiles', 'framestor', 'piramidhead', 'pmp', 'wildcat', 'zq'],
          2: ['ncmt', 'playbd', 'sicfoi', 'surfinbird', 'tepes'],
          3: ['12gaugeshotgun', 'decibel', 'epsilon', 'hifi', 'ift', 'kralimarko', 'ntb', 'ptp', 'sumvision', 'toa', 'triton']
        },
        show: {
          1: ['bluranium', 'bmf', 'framestor', 'pmp'],
          2: ['12gaugeshotgun', 'decibel', 'epsilon', 'hifi', 'kralimarko', 'playbd', 'pter', 'sicfoi', 'triton'],
          3: []
        }
      }
    }
  };
  const NATIVE_CHIP_BASE = 'min-h-6 cursor-pointer rounded border px-2 py-0.5 text-xs whitespace-nowrap transition-colors';
  const FILTER_ROUTE = /^\/(movie|show|anime)\//;
  const MORE_RESULTS_COOLDOWN = 2100;
  const AUTO_MORE_TOAST_GRACE = 350;
  const TOAST_FOUND_RE = /^(?:(\d+)\s+unique torrents found\b|No torrents found$)/i;
  const seenToasts = new WeakSet();
  let hasVisitedTorrents = false;
  let autoMorePath = '';
  let autoMoreDone = false;
  let autoMoreBaseCount = -1;
  let autoMoreToastCount = 0;
  let autoMoreClicks = 0;
  let autoMoreNextAt = 0;
  let autoMoreSeenBtnAt = 0;
  let autoMoreToastless = false;
  let autoMoreTimer = 0;
  const tierTokenCache = new Map();
  const tierAvailableCache = new Map();
  let fMode = null;     // 'torrents' | 'usenet' | null
  let fHost = null;
  let fGroup = null;
  let fChips = null;
  let fMenu = null;
  let fMenuFor = null;
  let fMenuTrigger = null;
  let fFrame = 0;
  let dmmFilterQueue = null;
  const isShowRoute = () => /^\/show\//.test(window.location.pathname);
  function tierNames(fmt, tier, show) {
    const names = new Set();
    for (const n of tier) for (const g of TRASH[fmt].tiers[show ? 'show' : 'movie'][n]) names.add(g);
    return names;
  }
  // Oculta tiers inexistentes (ex.: Remux Tier 3 no Sonarr) e combinações repetidas.
  function tierAvailable(fmt, tier, show) {
    const key = `${fmt}:${tier}:${show ? 1 : 0}`;
    if (tierAvailableCache.has(key)) return tierAvailableCache.get(key);
    const size = tierNames(fmt, tier, show).size;
    const avail = size > 0 && (tier.length === 1 || size > tierNames(fmt, tier.slice(0, -1), show).size);
    tierAvailableCache.set(key, avail);
    return avail;
  }
  function effectiveTier(fmt, tier, show = isShowRoute()) {
    if (!fmt || !tier) return null;
    if (tierAvailable(fmt, tier, show)) return tier;
    // Em séries (/show), Sonarr não define Remux Tier 3: degrada Tiers 1–3 para Tiers 1–2 e evita Tier 3 vazio.
    const trimmed = [...String(tier)].filter(n => TRASH[fmt].tiers[show ? 'show' : 'movie'][n]?.length).join('');
    return trimmed && tierAvailable(fmt, trimmed, show) ? trimmed : null;
  }
  // Estado compartilhado dos filtros de qualidade entre as abas Torrents e Usenet.
  const initPrefs = prefsNow();
  let sharedFilterState = { fmt: initPrefs.fmt, tier: effectiveTier(initPrefs.fmt, initPrefs.tier), hdr: initPrefs.hdr };
  let activeMediaKey = '';
  let sharedTb = initPrefs.tb;
  let tbSyncedInput = null;
  let syncingQuery = false;
  const mediaKey = () => window.location.pathname.replace(/\/(?:usenet|http|lockers)\/?$/, '').toLowerCase();

  function tierToken(fmt, tier, show) {
    // O lookup de grupo exige hífen antes do nome, com espaços opcionais ("- HONE)"): evita falsos positivos com
    // palavras do título (Deep, Don, Vision...). "[-]" no início também impede que o
    // quickSearch trate o termo como exclusão.
    const cacheKey = `${fmt}:${tier}:${show ? 1 : 0}`;
    let token = tierTokenCache.get(cacheKey);
    if (token !== undefined) return token;
    const names = [...tierNames(fmt, tier, show)];
    token = names.length ? `[-]\\s*(?:${names.join('|')})\\b` : '';
    tierTokenCache.set(cacheKey, token);
    return token;
  }
  const OUR_TOKENS = (() => {
    const all = new Set([DV_TOKEN, HDR10P_TOKEN]);
    for (const fmt of FILTER_FORMATS) {
      all.add(TRASH[fmt].token);
      for (const tier of TIER_ORDER) {
        if (tierAvailable(fmt, tier, false)) all.add(tierToken(fmt, tier, false));
        if (tierAvailable(fmt, tier, true)) all.add(tierToken(fmt, tier, true));
      }
    }
    return all;
  })();
  function stateFromTerms(terms) {
    const show = isShowRoute();
    let fmt = null, tier = null;
    for (const f of FILTER_FORMATS) {
      if (!terms.includes(TRASH[f].token)) continue;
      fmt = f;
      tier = TIER_ORDER.find(t => tierAvailable(f, t, show) && terms.includes(tierToken(f, t, show))) || null;
      break;
    }
    const hdr = terms.includes(DV_TOKEN) ? 'dv' : terms.includes(HDR10P_TOKEN) ? 'hdr10p' : null;
    return { fmt, tier, hdr };
  }
  function termsFromState(state) {
    const terms = [];
    if (state.fmt) {
      terms.push(TRASH[state.fmt].token);
      const t = effectiveTier(state.fmt, state.tier);
      if (t) {
        const tok = tierToken(state.fmt, t, isShowRoute());
        if (tok) terms.push(tok);
      }
    }
    if (state.hdr === 'dv') terms.push(DV_TOKEN);
    else if (state.hdr === 'hdr10p') terms.push(HDR10P_TOKEN);
    return terms;
  }
  const isUsenetPath = () => USENET_PATH_RE.test(window.location.pathname);
  const queryInput = () => isUsenetPath()
    ? document.querySelector('input[aria-label="Filter results"]:not(#query)')
    : document.getElementById('query');
  const queryTerms = (input = queryInput()) => String(input?.value || '').split(/\s+/).filter(Boolean);
  function setQueryValue(next) {
    const input = queryInput();
    if (!input) return;
    // Setter nativo do protótipo + evento "input": é o que faz o onChange controlado do
    // React do DMM enxergar a mudança feita pelo userscript.
    syncingQuery = true;
    try {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, next);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    } finally {
      syncingQuery = false;
    }
  }
  function commitFilter(next) {
    sharedFilterState = next;
    if (fMode === 'torrents' || fMode === 'usenet') {
      const rest = queryTerms().filter(term => !OUR_TOKENS.has(term));
      setQueryValue([...rest, ...termsFromState(next)].join(' '));
    }
    renderFilterChips();
  }
  function nativeChipClass(scope) {
    // Herda raio (rounded), tipografia e espaçamento do chip nativo vivo no DMM
    // (sem as cores), para acompanhar futuras mudanças visuais. Sem amostra, usa a classe atual do DMM.
    const sample = scope?.querySelector(
      'button[aria-pressed].border:not(.tbwd-chip), button.rounded.border:not(.tbwd-chip)'
    );
    const kept = String(sample?.className || NATIVE_CHIP_BASE).split(/\s+/).filter(c => c && !c.includes(':') &&
      (!/^(?:bg|border|text)-/.test(c) || /^text-(?:xs|sm|base|lg|xl|\d+xl)$/.test(c) || /^border-\d+$/.test(c)));
    if (kept.length && !kept.includes('border')) kept.push('border');
    return kept.join(' ') || NATIVE_CHIP_BASE;
  }
  function closeFilterMenu() {
    if (!fMenu || fMenu.hidden) return;
    fMenu.hidden = true;
    fMenuFor = null;
    fMenuTrigger = null;
    for (const chip of [fChips?.web, fChips?.remux]) chip?.setAttribute('aria-expanded', 'false');
  }
  function openFilterMenu(fmt, chip, focusMenu = false) {
    if (fMenuFor === fmt && fMenu && !fMenu.hidden) { closeFilterMenu(); return; }
    if (!fMenu) {
      fMenu = document.createElement('div');
      fMenu.id = 'tbwd-filter-menu';
      fMenu.hidden = true;
      fMenu.setAttribute('role', 'menu');
      fMenu.addEventListener('keydown', event => {
        const btns = [...fMenu.querySelectorAll('button')];
        if (!btns.length) return;
        const idx = btns.indexOf(document.activeElement);
        if (event.key === 'ArrowDown') { event.preventDefault(); btns[(idx + 1) % btns.length].focus(); }
        else if (event.key === 'ArrowUp') { event.preventDefault(); btns[(idx + btns.length - 1) % btns.length].focus(); }
        else if (event.key === 'Home') { event.preventDefault(); btns[0].focus(); }
        else if (event.key === 'End') { event.preventDefault(); btns[btns.length - 1].focus(); }
      });
      document.body.appendChild(fMenu);
    }
    closeFilterMenu();
    fMenuTrigger = chip;
    const state = sharedFilterState;
    const items = [];
    const item = (text, checked, handler, cls = '') => {
      const b = document.createElement('button');
      b.type = 'button';
      if (cls) b.className = cls;
      b.setAttribute('role', 'menuitemradio');
      b.setAttribute('aria-checked', checked ? 'true' : 'false');
      const label = document.createElement('span');
      label.textContent = text;
      b.appendChild(label);
      if (checked) b.appendChild(document.createTextNode('✓'));
      b.addEventListener('click', event => { event.stopPropagation(); closeFilterMenu(); handler(); });
      items.push(b);
    };
    for (const tier of TIER_ORDER) {
      if (!tierAvailable(fmt, tier, isShowRoute())) continue;
      const active = state.fmt === fmt && state.tier === tier;
      item(TIER_LABEL[tier], active, () => {
        const now = sharedFilterState;
        commitFilter(active ? { fmt: null, tier: null, hdr: now.hdr } : { fmt, tier, hdr: now.hdr });
      });
    }
    if (state.fmt === fmt) item('Limpar filtro', false, () => commitFilter({ fmt: null, tier: null, hdr: sharedFilterState.hdr }), 'tbwd-menu-clear');
    fMenu.dataset.tbwdTone = fmt;
    fMenu.replaceChildren(...items);
    fMenu.hidden = false;
    fMenuFor = fmt;
    chip.setAttribute('aria-expanded', 'true');
    const rect = chip.getBoundingClientRect();
    const width = fMenu.offsetWidth, height = fMenu.offsetHeight;
    const vp = viewportMetrics();
    const minLeft = Math.round(vp.left + 8);
    const maxLeft = Math.max(minLeft, Math.round(vp.left + vp.width - width - 8));
    const minTop = Math.round(vp.top + 8);
    const maxTop = Math.max(minTop, Math.round(vp.top + vp.height - height - 8));
    const below = rect.bottom + 4 + height <= vp.top + vp.height || rect.top - 4 - height < vp.top;
    fMenu.style.left = `${Math.max(minLeft, Math.min(Math.round(rect.left), maxLeft))}px`;
    fMenu.style.top = `${Math.max(minTop, Math.min(Math.round(below ? rect.bottom + 4 : rect.top - height - 4), maxTop))}px`;
    if (focusMenu) (fMenu.querySelector('button[aria-checked="true"]') || fMenu.querySelector('button'))?.focus();
  }
  function makeFilterChip(tone, title, handler, hasMenu) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = `${fChipClass} tbwd-chip`;
    chip.dataset.tbwdTone = tone;
    chip.title = title;
    chip.setAttribute('aria-pressed', 'false');
    if (hasMenu) {
      chip.setAttribute('aria-haspopup', 'menu');
      chip.setAttribute('aria-expanded', 'false');
      chip.addEventListener('keydown', event => {
        if (event.key === 'ArrowDown') { event.preventDefault(); openFilterMenu(tone, chip, true); }
      });
    }
    chip.addEventListener('click', event => { event.stopPropagation(); handler(chip, event); });
    return chip;
  }
  let fChipClass = NATIVE_CHIP_BASE;
  function buildFilterGroup(scope) {
    fChipClass = nativeChipClass(scope);
    fGroup = document.createElement('div');
    fGroup.className = 'flex shrink-0 flex-row flex-nowrap items-center gap-1';
    fGroup.dataset.tbwdFilters = '1';
    fChips = {
      web: makeFilterChip('web', 'Filtrar WEB-DL pelos tiers do TRaSH Guides', (chip, ev) => openFilterMenu('web', chip, ev?.detail === 0), true),
      remux: makeFilterChip('remux', 'Filtrar Remux pelos tiers do TRaSH Guides', (chip, ev) => openFilterMenu('remux', chip, ev?.detail === 0), true),
      dv: makeFilterChip('dv', 'Filtrar Dolby Vision (DV, DoVi, Dolby Vision)', () => {
        const now = sharedFilterState;
        commitFilter({ ...now, hdr: now.hdr === 'dv' ? null : 'dv' });
      }, false),
      hdr10p: makeFilterChip('hdr10p', 'Filtrar HDR10+ (HDR10+, HDR10Plus, HDR10.Plus, HDR10p)', () => {
        const now = sharedFilterState;
        commitFilter({ ...now, hdr: now.hdr === 'hdr10p' ? null : 'hdr10p' });
      }, false)
    };
    fGroup.append(fChips.web, fChips.remux, fChips.dv, fChips.hdr10p);
  }
  function nativeTbChip() {
    return fHost?.querySelector('button[aria-pressed][title="Show only results cached in TorBox"]:not(.tbwd-chip)') || null;
  }
  function renderFilterChips() {
    if (!fGroup?.isConnected) return;
    const state = sharedFilterState;
    const apply = (chip, active, text) => {
      const pressed = active ? 'true' : 'false';
      if (chip.getAttribute('aria-pressed') !== pressed) chip.setAttribute('aria-pressed', pressed);
      if (chip.textContent !== text) chip.textContent = text;
    };
    for (const fmt of FILTER_FORMATS) {
      const on = state.fmt === fmt;
      apply(fChips[fmt], on, `${TRASH[fmt].label}${on && state.tier ? `: ${TIER_SHORT[state.tier]}` : ''}${on ? ' ✓' : ''} ▾`);
    }
    apply(fChips.dv, state.hdr === 'dv', state.hdr === 'dv' ? 'Dolby Vision ✓' : 'Dolby Vision');
    apply(fChips.hdr10p, state.hdr === 'hdr10p', state.hdr === 'hdr10p' ? 'HDR10+ ✓' : 'HDR10+');
  }
  function placeAvailability() {
    if (fMode !== 'torrents' || !fGroup?.isConnected) return;
    if (fGroup.nextElementSibling?.querySelector?.('button[aria-pressed][title="Show only results cached in TorBox"]:not(.tbwd-chip)')) return;
    // Move (sem copiar) o grupo nativo de cache do DMM (TB ✓ etc.) para logo após os nossos
    // chips. É um deslocamento dentro do mesmo pai, então o React do DMM segue dono do nó.
    const group = nativeTbChip()?.parentElement;
    if (group && fGroup.nextElementSibling !== group) fHost.insertBefore(group, fGroup.nextSibling);
  }
  function findTokenBar(input = queryInput()) {
    // Em UsenetReleases, a barra .overflow-x-auto é irmã direta da linha do input.
    // Em SearchControls (séries/animes), é o último .overflow-x-auto dentro do irmão (após EpisodeChips).
    const next = input?.parentElement?.nextElementSibling;
    if (!next) return null;
    if (next.classList?.contains('overflow-x-auto')) return next;
    const bars = next.querySelectorAll(':scope > .overflow-x-auto');
    return bars.length ? bars[bars.length - 1] : null;
  }
  function findShowMoreButton() {
    const btns = document.getElementsByTagName('button');
    for (let i = btns.length - 1; i >= 0; i--) {
      if (btns[i].textContent?.trim() === 'Show More Results') return btns[i];
    }
    return null;
  }
  function resetAutoMore() {
    clearTimeout(autoMoreTimer);
    autoMoreTimer = 0;
    autoMoreDone = false;
    autoMoreBaseCount = -1;
    autoMoreToastCount = 0;
    autoMoreClicks = 0;
    autoMoreNextAt = 0;
    autoMoreSeenBtnAt = 0;
    autoMoreToastless = false;
  }
  function domMatchingTotal() {
    const el = document.querySelector('span[title="Cached / matching results"]');
    const m = el?.textContent?.trim().match(/^\d+\s*\/\s*(\d+)$/);
    return m ? Number(m[1]) : -1;
  }
  function hasSearchError() {
    for (const el of document.querySelectorAll('div.bg-red-900.border-red-400')) {
      if (el.querySelector('strong')?.textContent?.trim() === 'Error:') return true;
    }
    return false;
  }
  function scheduleAutoMore(ms) {
    if (!autoMoreTimer) {
      autoMoreTimer = setTimeout(() => { autoMoreTimer = 0; autoClickShowMore(); }, ms);
    }
  }
  function autoClickShowMore() {
    if (autoMoreDone || fMode !== 'torrents' || !visible()) return;
    const target = prefsNow().moreTarget;
    if (target <= 0 || hasSearchError()) {
      resetAutoMore();
      autoMoreDone = true;
      return;
    }
    for (const el of document.querySelectorAll('[role="status"]')) {
      if (seenToasts.has(el)) continue;
      const match = el.textContent?.trim().match(TOAST_FOUND_RE);
      if (!match) continue;
      seenToasts.add(el);
      autoMoreToastCount++;
      autoMoreToastless = false;
      const count = match[1] ? Number(match[1]) : 0;
      if (count > autoMoreBaseCount) autoMoreBaseCount = count;
    }
    const domTotal = domMatchingTotal();
    if (autoMoreBaseCount > target || domTotal > target) {
      resetAutoMore();
      autoMoreDone = true;
      return;
    }
    if (autoMoreTimer && Date.now() < autoMoreNextAt) return;
    if (document.querySelector('[data-testid="search-source-progress"]')) return;
    const btn = findShowMoreButton();
    if (!btn) {
      if (autoMoreBaseCount >= 0 || autoMoreToastless || document.querySelector('[data-testid="no-torrents"], [data-testid="anime-no-torrents"]')) {
        resetAutoMore();
        autoMoreDone = true;
      }
      return;
    }
    if (btn.dataset.tbwdClicked) return;
    if (autoMoreBaseCount < 0 && !autoMoreToastless) {
      // No celular (<= 639 px), o DMM suprime o toast de contagem (showSearchCounts() = false).
      if (window.matchMedia?.('(max-width: 639px)')?.matches) {
        autoMoreToastless = true;
      } else {
        if (!autoMoreSeenBtnAt) autoMoreSeenBtnAt = Date.now();
        const graceLeft = autoMoreSeenBtnAt + AUTO_MORE_TOAST_GRACE - Date.now();
        if (graceLeft > 0) {
          scheduleAutoMore(graceLeft);
          return;
        }
        autoMoreToastless = true;
      }
    }
    const isAnime = /^\/anime\//.test(window.location.pathname);
    const step = isAnime ? 50 : 100;
    if (autoMoreBaseCount >= 0) {
      const unaccounted = isAnime ? autoMoreClicks : Math.max(0, autoMoreClicks - (autoMoreToastCount - 1));
      if (autoMoreBaseCount + unaccounted * step > target) {
        if (isAnime) {
          resetAutoMore();
          autoMoreDone = true;
        }
        return;
      }
    } else if (Math.max(domTotal, (autoMoreClicks + 1) * step) > target) {
      resetAutoMore();
      autoMoreDone = true;
      return;
    }
    const wait = autoMoreNextAt - Date.now();
    if (wait > 0) {
      scheduleAutoMore(wait);
      return;
    }
    clearTimeout(autoMoreTimer);
    autoMoreTimer = 0;
    btn.dataset.tbwdClicked = '1';
    autoMoreClicks++;
    autoMoreNextAt = Date.now() + MORE_RESULTS_COOLDOWN;
    btn.click();
  }
  function teardownFilterBar() {
    closeFilterMenu();
    fGroup?.remove();
    fMode = null; fHost = null; fGroup = null; fChips = null;
    autoMorePath = '';
    resetAutoMore();
  }
  function autoMoreScope() {
    if (!window.location.search) return window.location.pathname;
    const p = new URLSearchParams(window.location.search);
    p.delete('tab');
    p.sort();
    const qs = p.toString();
    return qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
  }
  function ensureFilterBar() {
    if (!IS_DMM) return;
    let mode = null, host = null, qInput = null;
    if (FILTER_ROUTE.test(window.location.pathname) && !NON_FILTER_TAB_RE.test(window.location.pathname)) {
      qInput = queryInput();
      const bar = findTokenBar(qInput);
      if (bar) { mode = isUsenetPath() ? 'usenet' : 'torrents'; host = bar; }
    }
    if (!mode) { if (fMode) teardownFilterBar(); return; }
    if (fMode !== mode || fHost !== host || !fGroup?.isConnected) {
      if (fMode) teardownFilterBar();
      buildFilterGroup(host);
      fMode = mode; fHost = host;
      // No início da barra nativa de chips (Torrents ou Usenet), antes dos tokens do DMM.
      host.insertBefore(fGroup, host.firstChild);
    }
    const currentMedia = mediaKey();
    if (currentMedia && currentMedia !== activeMediaKey) {
      activeMediaKey = currentMedia;
      const p = prefsNow();
      sharedFilterState = { fmt: p.fmt, tier: effectiveTier(p.fmt, p.tier), hdr: p.hdr };
      sharedTb = p.tb;
      tbSyncedInput = null;
    }
    const normTier = effectiveTier(sharedFilterState.fmt, sharedFilterState.tier);
    if (normTier !== sharedFilterState.tier) {
      sharedFilterState = { ...sharedFilterState, tier: normTier };
    }
    if (qInput) {
      // Sincroniza o input controlado (#query ou Filter results da Usenet) com sharedFilterState.
      // is:tb é aplicado somente em Torrents (filterReleases da Usenet não suporta operadores is:*).
      const terms = queryTerms(qInput);
      const qState = stateFromTerms(terms);
      const needsFilterSync = qState.fmt !== sharedFilterState.fmt ||
        qState.tier !== sharedFilterState.tier || qState.hdr !== sharedFilterState.hdr;
      const canSyncTb = mode === 'torrents' && tbSyncedInput !== qInput && (!!nativeTbChip() || !!readDmmTorBoxKey());
      const hasAnyAvail = terms.some(t => /^-?is:(?:rd|ad|tb|pm|oc|dl|cached|uncached)$/i.test(t));
      const needsTbSync = canSyncTb && sharedTb && !hasAnyAvail;
      if (canSyncTb) tbSyncedInput = qInput;
      if (needsFilterSync || needsTbSync) {
        const rest = terms.filter(term => !OUR_TOKENS.has(term));
        const nextTerms = [...rest, ...termsFromState(sharedFilterState)];
        if (needsTbSync) nextTerms.push('is:tb');
        setQueryValue(nextTerms.join(' '));
      }
    }
    if (mode === 'torrents') {
      const scope = autoMoreScope();
      if (scope !== autoMorePath) {
        if (hasVisitedTorrents) {
          for (const el of document.querySelectorAll('[role="status"]')) seenToasts.add(el);
        }
        hasVisitedTorrents = true;
        autoMorePath = scope;
        resetAutoMore();
      }
      autoClickShowMore();
      placeAvailability();
    }
    renderFilterChips();
  }
  function initDmmFilters() {
    if (!IS_DMM || !document.body) return;
    const style = document.createElement('style');
    style.textContent = `
      .tbwd-chip {
        box-sizing:border-box; appearance:none; -webkit-appearance:none; margin:0;
        display:inline-flex; align-items:center; justify-content:center; min-height:24px;
        border-radius:.25rem; border:1px solid transparent; padding:2px 8px;
        font:400 12px/1rem ui-sans-serif,system-ui,sans-serif; white-space:nowrap; cursor:pointer;
        user-select:none; -webkit-user-select:none; -webkit-tap-highlight-color:transparent; touch-action:manipulation;
        transition:transform 75ms, background-color 150ms, color 150ms, border-color 150ms;
      }
      .tbwd-chip:active { transform:scale(.98); }
      .tbwd-chip:focus-visible { outline:2px solid #22d3ee; outline-offset:2px; }
      .tbwd-chip[data-tbwd-tone="web"] { border-color:#06b6d4; background:rgb(22 78 99 / .3); color:#cffafe; }
      .tbwd-chip[data-tbwd-tone="remux"] { border-color:#f59e0b; background:rgb(120 53 15 / .3); color:#fef3c7; }
      .tbwd-chip[data-tbwd-tone="dv"] { border-color:#a855f7; background:rgb(88 28 135 / .3); color:#f3e8ff; }
      .tbwd-chip[data-tbwd-tone="hdr10p"] { border-color:#f43f5e; background:rgb(136 19 55 / .3); color:#ffe4e6; }
      @media(hover:hover) {
        .tbwd-chip[data-tbwd-tone="web"]:hover { background:rgb(21 94 117 / .5); }
        .tbwd-chip[data-tbwd-tone="remux"]:hover { background:rgb(146 64 14 / .5); }
        .tbwd-chip[data-tbwd-tone="dv"]:hover { background:rgb(107 33 168 / .5); }
        .tbwd-chip[data-tbwd-tone="hdr10p"]:hover { background:rgb(159 18 57 / .5); }
      }
      .tbwd-chip[aria-pressed="true"][data-tbwd-tone="web"] { border-color:#22d3ee; background:#22d3ee; color:#000; font-weight:500; }
      .tbwd-chip[aria-pressed="true"][data-tbwd-tone="remux"] { border-color:#f59e0b; background:#f59e0b; color:#000; font-weight:500; }
      .tbwd-chip[aria-pressed="true"][data-tbwd-tone="dv"] { border-color:#a855f7; background:#a855f7; color:#fff; font-weight:500; }
      .tbwd-chip[aria-pressed="true"][data-tbwd-tone="hdr10p"] { border-color:#f43f5e; background:#f43f5e; color:#fff; font-weight:500; }
      #tbwd-filter-menu {
        box-sizing:border-box; position:fixed; z-index:50; margin:0; padding:4px; min-width:156px; color-scheme:dark;
        max-width:calc(100vw - 16px); display:grid; gap:2px; border:1px solid rgb(255 255 255 / .14); border-radius:8px;
        background:rgb(17 24 39 / .72); backdrop-filter:blur(12px) saturate(85%); -webkit-backdrop-filter:blur(12px) saturate(85%);
        color:#e5e7eb; font:12px/1.3 ui-sans-serif,system-ui,sans-serif;
        box-shadow:0 20px 25px -5px rgb(0 0 0 / .52);
      }
      #tbwd-filter-menu[hidden] { display:none; }
      #tbwd-filter-menu button {
        appearance:none; -webkit-appearance:none; margin:0; min-height:32px; padding:6px 10px; border:1px solid transparent; border-radius:6px;
        background:transparent; color:inherit; font:inherit; text-align:left; cursor:pointer;
        display:flex; align-items:center; justify-content:space-between; gap:12px; touch-action:manipulation;
        -webkit-tap-highlight-color:transparent; transition:background-color 120ms, color 120ms;
      }
      #tbwd-filter-menu button[aria-checked="true"] { background:rgb(31 41 55 / .8); color:#fff; font-weight:600; }
      #tbwd-filter-menu[data-tbwd-tone="web"] button[aria-checked="true"] { border-color:rgb(6 182 212 / .45); background:rgb(22 78 99 / .55); color:#cffafe; }
      #tbwd-filter-menu[data-tbwd-tone="remux"] button[aria-checked="true"] { border-color:rgb(245 158 11 / .45); background:rgb(120 53 15 / .55); color:#fef3c7; }
      #tbwd-filter-menu button.tbwd-menu-clear {
        margin-top:2px; border-top:1px solid rgb(55 65 81 / .7); border-top-left-radius:0; border-top-right-radius:0; color:#fca5a5;
      }
      #tbwd-filter-menu button:focus-visible { outline:2px solid #22d3ee; outline-offset:-2px; }
      @media(hover:hover) { #tbwd-filter-menu button:hover { background:rgb(55 65 81 / .75); } }
    `;
    (document.head || document.documentElement).appendChild(style);
    const queue = () => {
      if (fFrame) return;
      fFrame = requestAnimationFrame(() => { fFrame = 0; ensureFilterBar(); });
    };
    dmmFilterQueue = queue;
    document.addEventListener('input', event => {
      if (syncingQuery) return;
      const inp = queryInput();
      if (inp && event.target === inp) {
        if (fMode === 'torrents' || fMode === 'usenet') {
          const terms = queryTerms(inp);
          sharedFilterState = stateFromTerms(terms);
          if (fMode === 'torrents') sharedTb = terms.includes('is:tb');
        }
        renderFilterChips();
      }
    }, true);
    // O botão Reset do DMM limpa o filtro sem disparar "input"; cliques em disponibilidade atualizam sharedTb;
    // cliques de envio ao TorBox aceleram a sondagem.
    document.addEventListener('click', event => {
      if (event.target?.closest?.('button[title="Reset search"], button[aria-label="Reset search"]')) {
        sharedFilterState = { fmt: null, tier: null, hdr: null };
        if (fMode === 'torrents') sharedTb = false;
        setTimeout(queue, 50);
      } else {
        const availChip = event.target?.closest?.('button[aria-pressed][title^="Show only results cached in "]:not(.tbwd-chip)');
        if (availChip) {
          sharedTb = availChip.title === 'Show only results cached in TorBox'
            ? availChip.getAttribute('aria-pressed') !== 'true'
            : false;
        } else if (isDmmTorBoxAction(event.target)) boostPolling();
      }
    }, true);
    document.addEventListener('pointerdown', event => {
      if (fMenu && !fMenu.hidden && !fMenu.contains(event.target) &&
          !fChips?.web.contains(event.target) && !fChips?.remux.contains(event.target)) closeFilterMenu();
    }, { capture: true, passive: true });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && fMenu && !fMenu.hidden) {
        const trigger = fMenuTrigger;
        closeFilterMenu();
        trigger?.focus();
      }
    });
    document.addEventListener('scroll', event => {
      if (fMenu && !fMenu.hidden && !fMenu.contains(event.target)) closeFilterMenu();
    }, { capture: true, passive: true });
    window.addEventListener('resize', closeFilterMenu);
    queue();
  }

  // ------------------------------------------------------------- Inicialização
  if (typeof GM_registerMenuCommand === 'function') {
    GM_registerMenuCommand('TorBox: diagnóstico', showDiagnostics);
    GM_registerMenuCommand('TorBox: definir API key', configure);
    GM_registerMenuCommand('TorBox: verificar e atualizar WebDAV', requestManual);
    GM_registerMenuCommand('TorBox: pausar/retomar', togglePause);
    GM_registerMenuCommand('TorBox: apagar chave armazenada', forget);
  }
  if (typeof GM_addValueChangeListener === 'function') {
    for (const name of [KEY, PAUSE])
      GM_addValueChangeListener(name, (_name, _old, _new, remote) => { if (remote) changedSettings(); });
    // O wBlock mantém o snapshot GM sincronizado entre as abas do userscript.
    GM_addValueChangeListener(STATE, (_name, _old, _new, remote) => { if (remote) schedule(); });
    GM_addValueChangeListener(PREFS, (_name, _old, _new, remote) => {
      if (remote) { cachedPrefs = null; syncPrefsUi(); applyPrefsToPage(prefsNow()); }
    });
  }
  if (IS_DMM) {
    syncDmmApiKey(false);
    window.addEventListener('storage', event => {
      if (!event?.key || event.key === DMM_KEY) syncDmmApiKey(true);
    });
    window.addEventListener('local-storage', () => syncDmmApiKey(true));
  }
  document.addEventListener('visibilitychange', () => {
    if (visible()) {
      renderControl();
      queuePlacement();
      schedule(0);
      if (IS_DMM && fMode === 'torrents' && !autoMoreDone) autoClickShowMore();
    } else {
      clearTimeout(timer);
      clearTimeout(autoMoreTimer);
      autoMoreTimer = 0;
      clearFocusTimers();
      // Não abre um ciclo. Apenas autoriza a conclusão daquele que já consultava.
      if (running && finishEligible && !pollInvalidated) {
        if (!finishUntil) finishUntil = Date.now() + FINISH_WINDOW;
      } else releasePolling(0, false);
    }
  });
  window.addEventListener('pageshow', () => { renderControl(); queuePlacement(); schedule(0); });
  window.addEventListener('online', () => schedule(0));
  window.addEventListener('pagehide', () => {
    clearTimeout(timer);
    clearTimeout(autoMoreTimer);
    autoMoreTimer = 0;
    clearFocusTimers();
    finishEligible = false; finishUntil = 0;
    releasePolling(0, false);
  });
  mount();
  if (!document.body) document.addEventListener('DOMContentLoaded', mount, { once: true });
  if (paused()) show(S.PAUSED, 'Toque para retomar o acompanhamento.');
  else if (keyNow()) { show(S.CHECKING, 'Consultando as listas do TorBox.'); schedule(0); }
})();
