export interface Fdc3ContactContext {
  type: 'fdc3.contact';
  id: {
    policyId: string;
    code?: string;
    title?: string;
  };
  name?: string;
}

export type Fdc3Context = Fdc3ContactContext;

export type ContextListener = (context: Fdc3Context) => void;

export interface ContextListenerEntry {
  type: string | null;
  handler: ContextListener;
}

export interface Fdc3Agent {
  broadcast(context: Fdc3Context): Promise<void>;
  addContextListener(
    type: string | ContextListener,
    handler?: ContextListener
  ): Promise<{ unsubscribe: () => void }>;
  joinUserChannel(id: string): Promise<void>;
  getCurrentChannel(): string;
}

declare global {
  interface Window {
    fdc3?: Fdc3Agent;
  }
}
