import {
  createTenantContext,
  createTenantId,
  requireTenantContext,
  type Tenant,
  type TenantContext,
} from "@/domain/tenant/tenant";
import { defaultDemoTenantContext } from "@/domain/tenant/demo-tenant";

import { developmentDatabase, type DevelopmentDatabase } from "../data/development-database";

/**
 * Resolves a Tenant through the simulated server-side data adapter.
 * This is development plumbing, not authentication or authorization.
 */
export function getTenantForContext(
  context: TenantContext | null | undefined,
  database: DevelopmentDatabase = developmentDatabase,
): Tenant {
  const activeContext = requireTenantContext(context);
  const tenant = database.tenants.findById(activeContext.tenantId);

  if (!tenant) {
    throw new Error(
      "The Tenant referenced by the simulated context was not found in the database.",
    );
  }

  return tenant;
}

/** Lists only the fictional Tenant options seeded for the development UI. */
export function listDemoTenants(database: DevelopmentDatabase = developmentDatabase): Tenant[] {
  return database.tenants.list();
}

/**
 * Resolves a selected fictional Tenant by ID.
 * The selection is a demonstration control, not an authenticated Tenant session.
 */
export function getDemoTenantById(
  tenantId: string,
  database: DevelopmentDatabase = developmentDatabase,
): Tenant {
  const context = createTenantContext(createTenantId(tenantId));
  return getTenantForContext(context, database);
}

/** Returns the default fictional Tenant used by the development environment. */
export function getDefaultDemoTenant(): Tenant {
  return getTenantForContext(defaultDemoTenantContext);
}
