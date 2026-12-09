"use client";

import { useState } from "react";

export function useCollapsible(defaultCollapsed = false) {
  const [isCollapsed, setCollapsed] = useState(defaultCollapsed);

  return { isCollapsed, setCollapsed };
}
