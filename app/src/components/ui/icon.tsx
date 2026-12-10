import { useColor } from "@/hooks/useColor";
import type { LucideProps } from "lucide-react-native";
import * as LucideIcons from "lucide-react-native/icons";
import { createElement, type ComponentType } from "react";

type LucideIconComponent = ComponentType<LucideProps>;

/** Every icon component exported by lucide-react-native, e.g. "ShoppingBasket". */
export type IconName = keyof typeof LucideIcons;

/**
 * Lucide names are usually stored in kebab-case ("shopping-basket"), while the
 * package exports PascalCase components ("ShoppingBasket"). Keep a loose input
 * type so DB/API strings are accepted, with autocomplete for exported names.
 */
export type IconNameInput = IconName | (string & {});

const iconComponents = LucideIcons as unknown as Record<
  string,
  LucideIconComponent
>;

const FALLBACK_ICON: IconName = "BadgeQuestionMark";

function toPascalCase(name: string): string {
  return name
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

function resolveIcon(name: string): LucideIconComponent {
  // Supports both "shopping-basket" and "ShoppingBasket".
  const icon = iconComponents[name] ?? iconComponents[toPascalCase(name)];

  if (icon) {
    return icon;
  }

  if (__DEV__) {
    console.warn(
      `[Icon] Unknown lucide icon "${name}". Falling back to "${FALLBACK_ICON}".`,
    );
  }

  return iconComponents[FALLBACK_ICON]!;
}

export type Props = LucideProps & {
  lightColor?: string;
  darkColor?: string;
  /** Lucide icon name, e.g. "shopping-basket" or "ShoppingBasket". */
  name: IconNameInput;
};

export function Icon({
  lightColor,
  darkColor,
  name,
  color,
  size = 24,
  strokeWidth = 1.8,
  accessible = false,
  ...rest
}: Props) {
  const themedColor = useColor("icon", { light: lightColor, dark: darkColor });
  const iconColor = color ?? themedColor;

  return createElement(resolveIcon(name), {
    color: iconColor,
    size,
    strokeWidth,
    strokeLinecap: "round",
    accessible,
    ...rest,
  });
}
