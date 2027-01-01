import * as React from "react";
import type { AccountControl, MeasureAction } from "@/lib/reusa-administration";
export type DemoUser = {
  id: string;
  name: string;
  role: string;
  phone: string;
  verified: boolean;
  control: AccountControl;
};
export type DemoVerification = {
  id: string;
  userId: string;
  name: string;
  number: string;
  birth: string;
  expiry: string;
  phone: string;
  front: string;
  back: string;
  selfie: string;
  status: string;
  reason: string;
};
export type DemoMeasure = {
  id: string;
  target: string;
  action: MeasureAction;
  reason: string;
  actor: string;
  second: string | null;
  status: string;
  until: string | null;
  date: string;
};
export type DemoAudit = {
  id: string;
  actor: string;
  action: string;
  target: string;
  reason: string;
  date: string;
};
export type DemoSupport = {
  id: string;
  userId: string;
  subject: string;
  description: string;
  response: string;
  status: string;
  measure: string | null;
};
export type DemoPoint = {
  id: string;
  name: string;
  address: string;
  directions: string;
  municipality: string;
  hours: string;
  latitude: number;
  longitude: number;
  coverage: number;
  agent: string;
  status: string;
};
export type DemoWorkspace = {
  users: DemoUser[];
  verifications: DemoVerification[];
  measures: DemoMeasure[];
  audit: DemoAudit[];
  support: DemoSupport[];
  points: DemoPoint[];
  settings: Record<string, number>;
};
const control = (): AccountControl => ({
  status: "active",
  reason: "",
  suspended_until: null,
  chat_limited: false,
  buying_limited: false,
  selling_limited: false,
});
function seed(): DemoWorkspace {
  return {
    users: [
      {
        id: "demo-buyer",
        name: "Davi Apresentação",
        role: "buyer",
        phone: "923000456",
        verified: true,
        control: control(),
      },
      {
        id: "demo-seller",
        name: "Ana Manuel",
        role: "seller",
        phone: "924000123",
        verified: true,
        control: control(),
      },
      {
        id: "demo-pending",
        name: "Mário Santos",
        role: "seller",
        phone: "925000789",
        verified: false,
        control: control(),
      },
      {
        id: "demo-admin",
        name: "Admin Principal (fictício)",
        role: "admin",
        phone: "",
        verified: true,
        control: control(),
      },
      {
        id: "demo-admin-2",
        name: "Segundo Admin (fictício)",
        role: "admin",
        phone: "",
        verified: true,
        control: control(),
      },
      {
        id: "demo-agent",
        name: "Agente Viana (fictício)",
        role: "agent",
        phone: "",
        verified: true,
        control: control(),
      },
    ],
    verifications: [
      {
        id: "DEMO-VER-001",
        userId: "demo-pending",
        name: "Mário Santos",
        number: "FICTICIO-001",
        birth: "1998-04-12",
        expiry: "2030-04-12",
        phone: "925000789",
        front: "",
        back: "",
        selfie: "",
        status: "manual_review",
        reason: "",
      },
    ],
    measures: [],
    audit: [],
    support: [
      {
        id: "DEMO-APO-001",
        userId: "demo-pending",
        subject: "Revisão do anúncio",
        description: "Gostaria de saber que informação preciso corrigir no anúncio.",
        response: "",
        status: "open",
        measure: null,
      },
    ],
    points: [
      {
        id: "DEMO-PONTO-1",
        name: "Ponto Seguro Viana Centro (fictício)",
        address: "Rua de demonstração, Viana",
        directions: "Junto à paragem de demonstração; procura a placa REUSA AO. Dados fictícios.",
        municipality: "Viana",
        hours: "Seg–Sáb, 09h–17h",
        latitude: -8.902,
        longitude: 13.37,
        coverage: 1000000,
        agent: "demo-agent",
        status: "active",
      },
    ],
    settings: {
      commission_percent: 5,
      buyer_protection_fee: 1000,
      minimum_listing_price: 20000,
      deposit_hours: 48,
      collection_hours: 48,
      reservation_minutes: 30,
      non_collection_percent: 3,
      non_collection_min: 1000,
      non_collection_max: 10000,
      point_service_fee: 1500,
      file_limit_mb: 10,
      voice_limit_seconds: 120,
      file_attempts: 3,
      sold_archive_days: 3,
      approved_location_enabled: 0,
    },
  };
}
const Context = React.createContext<{
  workspace: DemoWorkspace;
  setWorkspace: React.Dispatch<React.SetStateAction<DemoWorkspace>>;
} | null>(null);
export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [workspace, setWorkspace] = React.useState(seed);
  return <Context.Provider value={{ workspace, setWorkspace }}>{children}</Context.Provider>;
}
export function useWorkspace() {
  const ctx = React.useContext(Context);
  if (!ctx) throw new Error("Workspace provider missing");
  return ctx;
}
