"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { ChatDrawer } from "./chat-drawer";

type ChatContext = { open: boolean; toggle: () => void; close: () => void };

const ChatCtx = createContext<ChatContext>({ open: false, toggle: () => {}, close: () => {} });

export function useChat() {
  return useContext(ChatCtx);
}

export function ChatProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <ChatCtx.Provider value={{ open, toggle: () => setOpen((v) => !v), close: () => setOpen(false) }}>
      {children}
      {open && <ChatDrawer onClose={() => setOpen(false)} />}
    </ChatCtx.Provider>
  );
}
