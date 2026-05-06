export type ThemeKey =
  | "pet"
  | "ink"
  | "food"
  | "desk"
  | "family"
  | "chair"
  | "tea"
  | "flower"
  | null;

export type ThemeId = Exclude<ThemeKey, null>;

export type Theme = {
  id: ThemeId;
  title: string;
  keyword: string;
  description: string;
  status: "ready" | "planned";
};
