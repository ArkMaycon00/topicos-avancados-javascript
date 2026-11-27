# Unidade 7 — Sistema Integrado de Navegação e Consulta do Campus

Protótipo acadêmico em TypeScript estrito que integra `Map`, `Set`, árvore binária de busca (BST), grafo não dirigido e busca em largura (BFS) para consultas acadêmicas e navegação no IFRN/CNAT.

## Requisitos
- Node.js 20 ou superior
- npm

## Instalação e execução
Abra o terminal nesta pasta (`unidade 7`) e execute:

```bash
npm install
npm run typecheck
npm test
npm run dev
```

Para compilar e executar o JavaScript gerado:

```bash
npm start
```

## Estrutura

```text
unidade 7/
├── src/
│   ├── app.ts
│   ├── collections/       # Queue<T> e contrato FIFO
│   ├── repositories/      # Repository<K,V> e implementação com Map
│   ├── trees/             # NumericBSTNode e NumericBST
│   ├── graphs/            # Grafo não dirigido e BFS
│   ├── cache/             # QueryCache e AcademicResultCache
│   └── models/            # Estudante, Chamado e ResultadoConsulta
├── tests/
├── package.json
└── tsconfig.json
```

## Estruturas e decisões

- **Map:** `InMemoryRepository<K,V>` armazena entidades por identificador, permitindo localizar estudantes por matrícula e chamados por ID.
- **Set:** mantém os oito setores sem duplicidade. Inserir `DIATINF` novamente não altera o tamanho.
- **BST numérica:** indexa a parte numérica das matrículas. A inserção duplicada retorna `false`; `inOrder()` apresenta os valores em ordem crescente. A altura é medida em arestas (árvore vazia = -1 e folha = 0), portanto o cenário fornecido resulta em altura 2.
- **Cache:** `QueryCache<K,V>` encapsula `Map`; `AcademicResultCache<V>` contabiliza hits, misses e entradas. A consulta simulada à fonte ocorre somente na primeira busca da matrícula.
- **Grafo:** `UndirectedGraph<T>` usa listas de adjacência. As arestas são bidirecionais.
- **BFS:** utiliza a fila `Queue<T>` para visitar os vértices por distância. `shortestUnweightedPath` reconstrói o menor caminho em quantidade de arestas e retorna `null` se não existir rota.

## Dados do cenário

Estudantes: Carla Lima (2026003), Ana Silva (2026001), Diego Santos (2026005), Bruno Souza (2026002) e Elisa Rocha (2026004).

Chamados: 101 — Conta bloqueada (ABERTO); 102 — Acesso ao laboratório (EM_ATENDIMENTO).

Setores: PORTARIA, PÁTIO, DIATINF, BIBLIOTECA, LABORATÓRIOS, AUDITÓRIO, RESTAURANTE e GINÁSIO (isolado).

Conexões: PORTARIA—PÁTIO; PÁTIO—DIATINF; PÁTIO—BIBLIOTECA; DIATINF—LABORATÓRIOS; BIBLIOTECA—AUDITÓRIO; AUDITÓRIO—RESTAURANTE; RESTAURANTE—PÁTIO.

## Complexidades qualitativas

| Operação | Estrutura | Custo esperado |
|---|---|---|
| Busca/inserção/remoção por chave | Map | O(1) médio |
| Inserção/verificação de unicidade | Set | O(1) médio |
| Busca/inserção na BST | BST | O(log n) em árvore balanceada; O(n) no pior caso |
| Percorrer grafo / BFS | Grafo | O(V + E) |
| Consulta/inserção no cache | Map | O(1) médio |
| Enfileirar/desenfileirar | Queue | O(1) amortizado |

## Saída principal esperada

O programa imprime as consultas de estudantes e chamados, os oito setores únicos, a BST em ordem crescente com altura 2, as métricas do cache (`hits: 1`, `misses: 1`, `entries: 1`) e as rotas do campus. A BFS segue a ordem de inserção das arestas; outra ordem de vizinhos pode alterar a sequência de visita, mas não a distância mínima calculada.
