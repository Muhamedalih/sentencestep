import { Tabs } from "@/components/admin/console/ui";
import { MESSAGE_BOXES } from "@/lib/admin/sent-messages";

/**
 * The boxes of the sent messages, side by side: "all" is the page that shows them together. A phone has no
 * room for seven tabs: there the boxes themselves and the back arrow do this.
 */
export function MessageTabs({ active }: { active: string }) {
  return (
    <div className="max-lg:hidden">
      <Tabs
        label="الرسائل المرسلة"
        items={[
          { href: "/admin/messages", label: "الكل", active: active === "all" },
          ...MESSAGE_BOXES.map((box) => ({
            href: `/admin/messages/${box.id}`,
            label: box.tab,
            active: active === box.id,
          })),
        ]}
      />
    </div>
  );
}
