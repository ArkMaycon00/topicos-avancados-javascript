/** Base dos erros ESPERADOS de regra de negócio. O que não estender esta classe é falha inesperada. */
export class DomainError extends Error {
    constructor(message) {
        super(message);
        this.name = "DomainError";
    }
}
