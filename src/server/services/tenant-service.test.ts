import { describe, expect, it } from "vitest";

import {
  createTenantContext,
  createTenantId,
} from "@/domain/tenant/tenant";
import { demoTenant } from "@/domain/tenant/demo-tenant";

import { createDevelopmentDatabase } from "../data/development-database";
import { getTenantForContext } from "./tenant-service";

describe("simulated Tenant service", () => {
  it("resolves the active Tenant through the in-memory database", () => {
    const database = createDevelopmentDatabase();

    expect(
      getTenantForContext(createTenantContext(demoTenant.id), database),
    ).toEqual(demoTenant);
  });

  it("does not resolve a Tenant that is absent from the database", () => {
    const database = createDevelopmentDatabase([]);

    expect(() =>
      getTenantForContext(createTenantContext(demoTenant.id), database),
    ).toThrow(
      "The active Tenant was not found in the simulated database.",
    );
  });

  it("fails closed when the Tenant context is missing", () => {
    const database = createDevelopmentDatabase();

    expect(() => getTenantForContext(undefined, database)).toThrow(
      "Tenant context is required for this operation.",
    );
  });

  it("does not substitute a different Tenant when the requested ID is unknown", () => {
    const database = createDevelopmentDatabase();

    expect(() =>
      getTenantForContext(
        createTenantContext(createTenantId("tenant-not-seeded")),
        database,
      ),
    ).toThrow(
      "The active Tenant was not found in the simulated database.",
    );
  });
});
