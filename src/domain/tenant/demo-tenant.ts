import {
  createTenantContext,
  createTenantId,
  type Tenant,
} from "./tenant";

export const demoTenant: Tenant = Object.freeze({
  id: createTenantId("tenant-demo-001"),
  name: "Grupo Escoteiro de Demonstração",
});

export const demoTenantContext = createTenantContext(demoTenant.id);
