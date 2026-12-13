import { Queue } from "../collections/Queue.js";
import { Stack } from "../collections/Stack.js";
import { QueryCache } from "../cache/QueryCache.js";
import { createCampusGraph } from "../graphs/campusGraph.js";
import { InMemoryRepository } from "../repositories/InMemoryRepository.js";
import { NumericBST } from "../trees/NumericBST.js";
import { NameHistoryService } from "./NameHistoryService.js";
import { RouteService } from "./RouteService.js";
import { StudentService } from "./StudentService.js";
import { TicketService } from "./TicketService.js";
/** Raiz de composição: cria um conjunto NOVO e independente de serviços e estruturas. */
export function createPortalServices() {
    const repository = new InMemoryRepository();
    const enrollmentIndex = new NumericBST();
    const countCache = new QueryCache();
    const history = new Stack();
    const ticketQueue = new Queue();
    return {
        students: new StudentService({ repository, enrollmentIndex, countCache }),
        names: new NameHistoryService({ repository, history }),
        tickets: new TicketService(ticketQueue),
        routes: new RouteService(createCampusGraph()),
        // Estruturas expostas para inspeção nos testes de aceitação.
        internals: { repository, enrollmentIndex, countCache, history, ticketQueue },
    };
}
