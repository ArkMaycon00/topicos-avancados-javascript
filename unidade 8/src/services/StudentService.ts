import type { QueryCache } from "../cache/QueryCache.js";
import { DuplicateEnrollmentError } from "../domain/errors/DuplicateEnrollmentError.js";
import type { Estudante, NovoEstudante } from "../domain/models/Estudante.js";
import { normalizeEnrollment } from "../domain/validators/enrollment.js";
import { normalizeCourse, requireText } from "../domain/validators/text.js";
import type { Repository } from "../repositories/Repository.js";
import type { NumericBST } from "../trees/NumericBST.js";

export interface StudentServiceDependencies {
  readonly repository: Repository<string, Estudante>;
  readonly enrollmentIndex: NumericBST;
  readonly countCache: QueryCache<string, number>;
}

/**
 * Cadastro e consultas. É o ÚNICO ponto que coordena repositório, índice e cache.
 *
 * Limitação (sem transações): a ordem é "validar tudo, depois alterar". Depois da
 * validação as três escritas em memória não lançam erros esperados, mas não há rollback
 * automático caso uma falha inesperada ocorra entre elas.
 */
export class StudentService {
  readonly #deps: StudentServiceDependencies;
  #recomputations = 0;

  constructor(deps: StudentServiceDependencies) {
    this.#deps = deps;
  }

  /** `register` rejeita duplicidade; o `save` do repositório é só um upsert. */
  register(input: NovoEstudante): Estudante {
    // 1) Validar e normalizar: nada é alterado se algo lançar.
    const enrollment = normalizeEnrollment(input.enrollment);
    const name = requireText(input.name, "nome");
    const course = normalizeCourse(input.course);
    if (this.#deps.repository.exists(enrollment)) {
      throw new DuplicateEnrollmentError(enrollment);
    }

    // 2) Efeitos coordenados (somente aqui).
    const student: Estudante = { enrollment, name, course };
    this.#deps.repository.save(enrollment, student);
    this.#deps.enrollmentIndex.insert(Number(enrollment)); // índice experimental
    this.#deps.countCache.invalidate(course);
    return student;
  }

  /** Ausência é representada por undefined (não é erro e não é "sucesso de cadastro"). */
  findByEnrollment(rawEnrollment: string): Estudante | undefined {
    return this.#deps.repository.findById(normalizeEnrollment(rawEnrollment));
  }

  list(): Estudante[] {
    return this.#deps.repository.findAll();
  }

  /** Contagem com cache. Zero é válido: a presença é verificada com `has`, nunca por `get`. */
  countByCourse(rawCourse: string): number {
    const course = normalizeCourse(rawCourse);
    const cache = this.#deps.countCache;
    if (cache.has(course)) return cache.get(course) as number;

    this.#recomputations += 1;
    const total = this.#deps.repository.findAll().filter((s) => s.course === course).length;
    cache.set(course, total);
    return total;
  }

  /** Quantas vezes a contagem foi realmente recomputada (observabilidade dos acertos de cache). */
  recomputationCount(): number {
    return this.#recomputations;
  }

  /** Valores numéricos do índice, em ordem crescente (zeros à esquerda se perdem). */
  indexedEnrollments(): number[] {
    return this.#deps.enrollmentIndex.inOrder();
  }
}
