import { demoTenants } from "@/domain/tenant/demo-tenant";
import type { Tenant } from "@/domain/tenant/tenant";

import { InMemoryTable } from "./in-memory-table";

export interface DevelopmentDatabase {
  readonly tenants: InMemoryTable<Tenant>;
}

/**
 * Creates an isolated fictional database instance for tests or development.
 * The seed is deliberately limited to fictional Tenant data.
 */
export function createDevelopmentDatabase(
  tenants: readonly Tenant[] = demoTenants,
): DevelopmentDatabase {
  return {
    tenants: new InMemoryTable(tenants),
  };
}

/**
 * Process-local development database.
 *
 * It is not durable: data can be reset when the server process/isolate restarts.
 * Never use this adapter for real personal, financial, or production data.
 */
export const developmentDatabase = createDevelopmentDatabase();
