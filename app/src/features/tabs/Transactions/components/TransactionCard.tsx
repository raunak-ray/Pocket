import { Card, CardContent } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { View } from "@/components/ui/view";
import type { TransactionRows } from "@/db/repository/transactions";
import { useColor } from "@/hooks/useColor";
import { BORDER_RADIUS, SPACING } from "@/theme/globals";
import { StyleSheet } from "react-native";

type TransactionCardProps = {
  transaction: TransactionRows;
};

export default function TransactionCard({ transaction }: TransactionCardProps) {
  const { color, icon } = transaction.category;
  const mutedColor = useColor("mutedForeground");
  const destructiveColor = useColor("destructive");
  const successColor = useColor("success");

  const amount = transaction.amount / 10;

  return (
    <Card>
      <CardContent style={styles.contentContainer}>
        <View
          style={[
            styles.iconContainer,
            color ? { backgroundColor: color } : undefined,
          ]}
        >
          <Icon name={icon ?? "badge-question-mark"} size={24} />
        </View>

        <View style={styles.textContainer}>
          <Text variant="title" numberOfLines={1} style={[styles.title]}>
            {transaction.title}
          </Text>
          <Text
            variant="subtitle"
            numberOfLines={1}
            style={[styles.subtitle, { color: mutedColor }]}
          >
            {transaction.category.name}
          </Text>
        </View>

        <View style={[styles.rightContainer]}>
          <View style={styles.price}>
            <Icon
              name="IndianRupee"
              size={16}
              color={
                transaction.type === "expense" ? destructiveColor : successColor
              }
            />
            <Text
              style={{
                color:
                  transaction.type === "expense"
                    ? destructiveColor
                    : successColor,
                fontVariant: ["tabular-nums"],
              }}
            >
              {amount.toLocaleString("en-IN")}
            </Text>
          </View>

          <Icon name="EllipsisVertical" />
        </View>
      </CardContent>
    </Card>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: BORDER_RADIUS,
    alignItems: "center",
    justifyContent: "center",
  },

  contentContainer: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
  },

  textContainer: {
    flexShrink: 1,
    minWidth: 0,
  },

  title: {
    fontSize: 16,
  },

  subtitle: {
    fontSize: 12,
  },

  rightContainer: {
    marginLeft: "auto",
    flexShrink: 0,
    flexDirection: "row",
    gap: SPACING.xs,
  },

  price: {
    alignItems: "center",
    flexDirection: "row",
    gap: SPACING.xss,
  },
});
