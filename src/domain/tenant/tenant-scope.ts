import {
  requireTenantContext,
  type TenantContext,
  type TenantId,
} from "./tenant";

export interface TenantScopedRecord {
  readonly tenantId: TenantId;
}

/**
 * In-memory scope helper used by the simulated data layer.
 *
 * This is deliberately not described as a security control: real isolation
 * must also be enforced by the future server/data layer and cannot rely on
 * client-side filtering.
 */
export function listForTenant<T extends TenantScopedRecord>(
  records: readonly T[],
  context: TenantContext | null | undefined,
): T[] {
  const scopedContext = requireTenantContext(context);

  return records.filter((record) => record.tenantId === scopedContext.tenantId);
}
