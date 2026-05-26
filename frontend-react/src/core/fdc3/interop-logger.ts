type LogListener = (entries: string[]) => void;

class InteropLogger {
  private entries: string[] = [];
  private listeners = new Set<LogListener>();

  log(message: string) {
    const stamp = new Date().toLocaleTimeString('en-GB', { hour12: false });
    this.entries = [`[${stamp}] ${message}`, ...this.entries].slice(0, 40);
    this.listeners.forEach((fn) => fn(this.entries));
  }

  subscribe(fn: LogListener) {
    this.listeners.add(fn);
    fn(this.entries);
    return () => this.listeners.delete(fn);
  }

  clear() {
    this.entries = [];
    this.listeners.forEach((fn) => fn(this.entries));
  }
}

export const interopLogger = new InteropLogger();
