// oxlint-disable-next-line no-var
declare var loadCMS: () => Promise<unknown>;

declare module "*.css" {
  const content: string;
  export default content;
}
