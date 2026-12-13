import { InvalidEnrollmentError } from "../errors/InvalidEnrollmentError.js";

const ENROLLMENT_PATTERN = /^\d{7}$/;

/** trim() e exatamente sete dígitos ASCII. Retorna a matrícula normalizada ou lança. */
export function normalizeEnrollment(raw: string): string {
  const received = typeof raw === "string" ? raw : String(raw);
  const enrollment = received.trim();
  if (!ENROLLMENT_PATTERN.test(enrollment)) throw new InvalidEnrollmentError(enrollment);
  return enrollment;
}
