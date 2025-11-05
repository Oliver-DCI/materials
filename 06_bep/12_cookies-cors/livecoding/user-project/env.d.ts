declare module "bun" {
  interface Env {
    PORT: string;
    JWT_SECRET_KEY: string;
  }
}
