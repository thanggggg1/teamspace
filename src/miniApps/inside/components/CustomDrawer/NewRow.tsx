import { memo } from "react";
import { ERowLeftType, UIRow } from "@true/ui";
import { useNews } from "@inside/store/news";
import { Icons } from "@true/asset";

export const NewRow = memo(function NewRow({ id }: { id: string }) {
  const newInfo = useNews(id);
  return (
    <UIRow
      leftCompProps={{
        type: ERowLeftType.ICON,
        source: Icons.Filled.NEWSPAPER
      }}
      title={newInfo?.name}
    />
  );
});
