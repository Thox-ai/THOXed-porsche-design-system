// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 THOX.ai LLC
// Synthetic teaching exercise only. No model, network or authorization capability.
export type Route = "local" | "peer" | "hosted";
export type Stage = "prepare" | "consent" | "review" | "interrupted" | "result";
export interface TrustState { stage: Stage; route: Route | null }
export type TrustAction =
  | { type: "select-route"; route: Route }
  | { type: "continue" | "consent" | "return" | "approve" | "reset" | "interrupt" | "retry" };

export const TRUST_INITIAL_STATE: TrustState = { stage: "prepare", route: null };

export function trustReducer(state: TrustState, action: TrustAction): TrustState {
  if (action.type === "reset") return TRUST_INITIAL_STATE;
  if (action.type === "select-route") {
    return ["local", "peer", "hosted"].includes(action.route)
      ? { stage: "prepare", route: action.route } : TRUST_INITIAL_STATE;
  }
  const { route, stage } = state;
  const external = route === "peer" || route === "hosted";
  if (!external && route !== "local") return TRUST_INITIAL_STATE;
  switch (action.type) {
    case "continue":
      if (stage === "prepare") return { stage: external ? "consent" : "review", route };
      break;
    case "consent":
      if (stage === "consent" && external) return { stage: "review", route };
      break;
    case "approve":
      if (stage === "review") return { stage: "result", route };
      break;
    case "return":
      if (stage === "review" && external) return { stage: "consent", route };
      if (stage === "review") return { stage: "prepare", route };
      if (stage === "interrupted" || stage === "consent") return TRUST_INITIAL_STATE;
      break;
    case "interrupt":
      if (stage === "review" || stage === "consent") return { stage: "interrupted", route };
      break;
    case "retry":
      if (stage === "interrupted") return { stage: external ? "consent" : "review", route };
  }
  return state;
}
