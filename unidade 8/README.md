# Unidade 8 — Portal Acadêmico

Protótipo em **TypeScript estrito** (`strict: true`) que consolida pilha, fila, repositório com `Map`, cache, BST e grafo com BFS, com erros de domínio, testes reproduzíveis e uma interface web simples. O objetivo é demonstrar comportamentos verificáveis, separando regras acadêmicas, estruturas de dados e apresentação.

> Todos os estudantes e conexões são **dados didáticos fictícios**; o grafo não representa o mapa real do campus.

## Requisitos
- Node.js 20 ou superior e npm

## Comandos

```bash
npm install
npm run typecheck   # tsc --noEmit (strict: true)
npm test            # tsx --test tests/unit/*.test.ts (93 testes)
npm start           # compila src/ -> public/js e serve public/ em http://localhost:5173
```

Outros: `npm run build` (somente compila) e `npm run serve` (somente serve; porta via `PORT`). A interface usa módulos ES, então precisa ser aberta por HTTP (`npm start`), não por `file://`.

## Estrutura

```text
src/
├── collections/     # Stack<T> e Queue<T> genéricas (Queue sem shift())
├── repositories/    # Repository<K,V> e InMemoryRepository (Map)
├── cache/           # QueryCache<K,V>
├── trees/           # NumericBST e NumericBSTNode
├── graphs/          # UndirectedGraph (Map<string, Set<string>>), BFS e dados do campus
├── domain/
│   ├── errors/      # DomainError e erros específicos
│   ├── models/      # Estudante, Chamado, NameChange
│   └── validators/  # matrícula, texto/curso/chamado e setor
├── services/        # StudentService, NameHistoryService, TicketService, RouteService
└── ui/              # presenters.ts (texto puro) e portal.ts (DOM)
public/              # index.html, styles.css e js/ (gerado pelo build)
tests/unit/
```

## Decisões de projeto

- **Camadas:** o domínio valida e lança; os serviços coordenam; `presenters.ts` converte resultados em texto (sem DOM); `portal.ts` só lê campos, chama serviços e escreve na tela. Por isso todas as regras são testadas sem DOM.
- **`save` x `register`:** `Repository.save` é um *upsert* (atualiza chave existente sem aumentar o tamanho). Já `StudentService.register` rejeita duplicidade com `DuplicateEnrollmentError`. Os dois contratos não se misturam.
- **Efeitos coordenados só no serviço:** `register` valida tudo antes (matrícula, nome, curso, duplicidade) e só então grava no repositório, insere no índice e invalida o cache do curso. Repositório, BST e cache não se conhecem.
- **Ausência x erro:** consulta de matrícula válida inexistente devolve `undefined`; `pop`/`peek`/`dequeue`/`front`/desfazer vazios também. O grafo devolve `null` para "sem rota" ou vértice inexistente; o `RouteService` verifica os setores e lança `SectorNotFoundError`, o que permite mensagens distintas.
- **Cache:** a chave do curso é `trim().toUpperCase()`. A presença é verificada com `has`, nunca pela veracidade de `get`, pois `0` é resultado válido. `StudentService.recomputationCount()` permite comprovar acertos de cache nos testes.
- **Pilha de nomes:** `rename` empilha o nome *anterior*; desfazer usa `peek` → restaura → `pop`, sem criar entrada nova. Renomear para o mesmo nome não empilha nada.
- **Setores:** normalização `trim().toUpperCase()` sem remover acentos (`"pátio"` → `"PÁTIO"`); código vazio lança `InvalidFieldError`. Origem = destino existente devolve `[origem]`. Não há desempate entre caminhos mínimos alternativos.
- **Erros extras:** além dos quatro pedidos, `InvalidFieldError` (nome, curso, setor, descrição ou id vazios/malformados) e `StudentNotFoundError` (renomear matrícula inexistente) também estendem `DomainError`.

## Limitações documentadas

1. **Índice numérico da BST.** A string é a identidade oficial da matrícula. O índice usa `Number(matrícula)`, que é apenas experimental e **perde zeros à esquerda** (`"0000123"` → `123`). Com matrículas de exatamente sete dígitos a conversão é injetiva, mas `inOrder()` devolve números, não strings. A BST não é balanceada: inserções crescentes degeneram em lista (altura `n − 1`). Altura em arestas: vazia `-1`, folha `0`.
2. **Sem transações.** A coordenação entre repositório, índice e cache é feita validando antes de alterar. Não há *rollback*: uma falha inesperada entre as três escritas deixaria o estado parcialmente atualizado. Em memória, depois da validação, não há falhas esperadas nessa etapa.
3. **Sem persistência.** Todo o estado vive em memória e some ao recarregar a página.

## Política de erros (registro e propagação)

- **Domínio:** valida e **lança** `DomainError` (ou subclasse). Não registra log e não captura.
- **Controlador (`portal.ts`):** `DomainError` é um erro *esperado*; é exibido como erro (`data-kind="error"`) e nunca anuncia sucesso.
- **Falhas inesperadas** (qualquer erro que não seja `DomainError`): o controlador mostra uma mensagem genérica de falha em `#status-portal`, registra com `console.error` e **relança** o erro. Nunca são convertidas em resultado válido.

## Plano de testes

`npm test` executa **93 casos** (`node:test` via `tsx`, como nas unidades 6 e 7). Contagem: cada chamada a `test(...)` é um caso. Nos casos parametrizados, **cada linha da tabela vira um caso** com expectativa explícita:

| Tabela parametrizada | Linhas = casos |
|---|---|
| Matrículas válidas (`validators.test.ts`) | 5 |
| Matrículas inválidas (`validators.test.ts`) | 8 |
| Ids de chamado inválidos (`validators.test.ts`) | 7 |
| Cadastro com nome/curso vazios (`StudentService.test.ts`) | 2 |

Cada caso cria seus próprios objetos via `createPortalServices()` (ou `new ...` direto), sem estado compartilhado. A única exceção intencional é `acceptance.test.ts`: as 15 etapas do enunciado dependem umas das outras, então formam **um** caso com estado próprio e mensagens `"etapa N"` em cada asserção.

| Componente | Arquivo de teste |
|---|---|
| Pilha | `Stack.test.ts` |
| Fila | `Queue.test.ts` |
| Repositório | `Repository.test.ts` |
| Cache | `QueryCache.test.ts` |
| BST | `NumericBST.test.ts` |
| Grafo e BFS | `UndirectedGraph.test.ts` |
| Validadores e erros | `validators.test.ts` |
| Serviços | `StudentService`, `NameHistoryService`, `TicketService`, `RouteService` |
| Mensagens da interface | `presenters.test.ts` |
| Sequência de aceitação (15 etapas) | `acceptance.test.ts` |

## Conjunto inicial do grafo

Vértices: `PORTARIA`, `PÁTIO`, `DIATINF`, `LABORATÓRIOS`, `BIBLIOTECA`, `REFEITÓRIO`, `SETOR_ISOLADO`. Arestas: PORTARIA—PÁTIO, PÁTIO—DIATINF, DIATINF—LABORATÓRIOS, PÁTIO—BIBLIOTECA, BIBLIOTECA—REFEITÓRIO, REFEITÓRIO—PÁTIO, LABORATÓRIOS—BIBLIOTECA. Há ciclos, rotas mínimas alternativas e um componente isolado.

## Complexidades qualitativas

| Operação | Estrutura | Custo |
|---|---|---|
| push/pop/peek | Stack | O(1) amortizado |
| enqueue/dequeue/front | Queue | O(1) amortizado |
| save/findById/exists/delete | Map | O(1) médio |
| insert/contains | BST não balanceada | O(log n) médio; O(n) no pior caso |
| shortestUnweightedPath | Grafo + BFS | O(V + E) |
| countByCourse | cache miss / hit | O(n) / O(1) |
