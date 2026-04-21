export interface Adapter {
  save(data: Record<string, unknown>): Promise<void>;
}
