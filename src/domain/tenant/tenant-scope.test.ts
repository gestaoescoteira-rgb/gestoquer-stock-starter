import { describe, expect, it } from "vitest";

import {
  createTenantContext,
  createTenantId,
  type TenantScopedRecord,
} from "./tenant";
import { listForTenant } from "./tenant-scope";

interface DemoRecord extends TenantScopedRecord {
  readonly id: string;
  readonly label: string;
}

const tenantA = createTenantId("tenant-a");
const tenantB = createTenantId("tenant-b");

const records: DemoRecord[] = [
  { id: "a-1", tenantId: tenantA, label: "Registro do Tenant A" },
  { id: "b-1", tenantId: tenantB, label: "Registro do Tenant B" },
];

describe("tenant-scoped simulated data access", () => {
  it("returns only records belonging to the active Tenant", () => {
    expect(listForTenant(records, createTenantContext(tenantA))).toEqual([
      records[0],
    ]);
  });

  it("returns an empty list when the Tenant has no records", () => {
    const tenantWithoutRecords = createTenantId("tenant-empty");

    expect(
      listForTenant(records, createTenantContext(tenantWithoutRecords)),
    ).toEqual([]);
  });

  it("fails closed when the Tenant context is missing", () => {
    expect(() => listForTenant(records, undefined)).toThrow(
      "Tenant context is required for this operation.",
    );
  });
});
