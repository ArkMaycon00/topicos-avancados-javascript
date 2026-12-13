import { Queue } from "../collections/Queue.js";
import { Stack } from "../collections/Stack.js";
import { QueryCache } from "../cache/QueryCache.js";
import type { Chamado } from "../domain/models/Chamado.js";
import type { Estudante } from "../domain/models/Estudante.js";
import type { NameChange } from "../domain/models/NameChange.js";
import { createCampusGraph } from "../graphs/campusGraph.js";
import { InMemoryRepository } from "../repositories/InMemoryRepository.js";
import { NumericBST } from "../trees/NumericBST.js";
import { NameHistoryService } from "./NameHistoryService.js";
import { RouteService } from "./RouteService.js";
import { StudentService } from "./StudentService.js";
import { TicketService } from "./TicketService.js";

/** Raiz de composição: cria um conjunto NOVO e independente de serviços e estruturas. */
export function createPortalServices() {
  const repository = new InMemoryRepository<string, Estudante>();
  const enrollmentIndex = new NumericBST();
  const countCache = new QueryCache<string, number>();
  const history = new Stack<NameChange>();
  const ticketQueue = new Queue<Chamado>();

  return {
    students: new StudentService({ repository, enrollmentIndex, countCache }),
    names: new NameHistoryService({ repository, history }),
    tickets: new TicketService(ticketQueue),
    routes: new RouteService(createCampusGraph()),
    // Estruturas expostas para inspeção nos testes de aceitação.
    internals: { repository, enrollmentIndex, countCache, history, ticketQueue },
  };
}

export type PortalServices = ReturnType<typeof createPortalServices>;
