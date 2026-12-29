import type React from "react";

export function isUnifiedPromecHost(): boolean {
  return true;
}

export function resolveMasterAccountUrl(): string {
  return "/account";
}

export function resolveAccountReturnUrl(): string {
  return "/";
}

export function handleUnifiedPromecLinkClick(
  _e: React.MouseEvent,
  _href: string
): boolean {
  return false;
}
