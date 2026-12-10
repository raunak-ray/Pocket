import { StyleSheet } from "react-native";
import { ArrowLeft } from "lucide-react-native";

import { Text } from "../ui/text";
import { View } from "../ui/view";
import { Icon } from "../ui/icon";

import { useColor } from "@/hooks/useColor";
import { BORDER_RADIUS, FONT_SIZE } from "@/theme/globals";

type HeaderProps = {
  title: string;
  showBackButton?: boolean;
  showDate?: boolean;
};

export default function Header({
  title,
  showBackButton = false,
  showDate = false,
}: HeaderProps) {
  const backgroundColor = useColor("secondary");
  const iconColor = useColor("secondaryForeground");

  const date = new Date().toLocaleDateString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
  });

  return (
    <View style={styles.container}>
      {showBackButton && (
        <View style={styles.left}>
          <View style={[styles.iconContainer, { backgroundColor }]}>
            <Icon name={ArrowLeft} color={iconColor} />
          </View>
        </View>
      )}

      <View
        style={[styles.titleContainer, !showBackButton && styles.leftAlign]}
      >
        <Text
          variant="title"
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.8}
          style={styles.title}
        >
          {title}
        </Text>
      </View>

      {showDate && (
        <View style={styles.right}>
          <Text variant="caption" numberOfLines={1}>
            {date}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  left: {
    flexShrink: 0,
    justifyContent: "center",
  },
  right: {
    flexShrink: 0,
    alignItems: "flex-end",
    justifyContent: "center",
  },
  titleContainer: {
    flex: 1,
    minWidth: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  leftAlign: {
    alignItems: "flex-start",
  },
  title: {
    flexShrink: 1,
    textAlign: "center",
  },
  iconContainer: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: BORDER_RADIUS,
  },
});
