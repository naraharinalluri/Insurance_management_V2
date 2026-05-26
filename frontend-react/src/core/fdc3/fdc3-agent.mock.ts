import { interopLogger } from './interop-logger';
import type { ContextListenerEntry, Fdc3Agent, Fdc3Context } from './fdc3.types';

export function createFdc3AgentMock(): Fdc3Agent {
  const channels = new Map<string, { listeners: Set<ContextListenerEntry>; lastContext: Fdc3Context | null }>();
  let joinedChannel = 'red';

  function getCh(id: string) {
    if (!channels.has(id)) channels.set(id, { listeners: new Set(), lastContext: null });
    return channels.get(id)!;
  }

  return {
    async broadcast(context) {
      if (!context?.type) throw new Error('FDC3: context must have a type');
      const ch = getCh(joinedChannel);
      ch.lastContext = context;
      interopLogger.log(
        `fdc3.broadcast → channel:${joinedChannel} ${JSON.stringify(context)}`
      );
      ch.listeners.forEach(({ type, handler }) => {
        if (type === null || type === context.type) handler(context);
      });
    },

    async addContextListener(type, handler) {
      const ch = getCh(joinedChannel);
      const entry: ContextListenerEntry =
        typeof type === 'string'
          ? { type, handler: handler! }
          : { type: null, handler: type };
      ch.listeners.add(entry);
      interopLogger.log(
        `fdc3.addContextListener('${entry.type ?? '*'}') on channel:${joinedChannel}`
      );
      if (ch.lastContext && (entry.type === null || entry.type === ch.lastContext.type)) {
        setTimeout(() => entry.handler(ch.lastContext!), 0);
      }
      return { unsubscribe: () => ch.listeners.delete(entry) };
    },

    async joinUserChannel(id) {
      joinedChannel = id;
      interopLogger.log(`fdc3.joinUserChannel('${id}')`);
    },

    getCurrentChannel: () => joinedChannel,
  };
}

export function initFdc3Agent() {
  if (!window.fdc3) {
    window.fdc3 = createFdc3AgentMock();
  }
  return window.fdc3;
}
