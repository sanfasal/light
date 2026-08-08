declare module "*.png";
declare module "*.jpg";
declare module "*.jpeg";
declare module "*.gif";
declare module "*.svg";

declare module "aos" {
  export function init(options?: any): void;
  export function refresh(): void;
}
