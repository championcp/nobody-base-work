export type ProductKind = "goods" | "service" | "course" | "software";

export type Product = {
  id: string;
  name: string;
  kind: ProductKind;
  status: "draft" | "active" | "archived";
};
