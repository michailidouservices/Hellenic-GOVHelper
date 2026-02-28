"use client";

import { useTranslations } from "next-intl";
import { BarAssociationGrid } from "@/components/lawyers/bar-association-grid";

export default function AssociationsPage() {
  const t = useTranslations("lawyers");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{t("barAssociationsTab")}</h1>
        <p className="text-sm text-muted-foreground mt-1">{t("subtitle")}</p>
      </div>
      <BarAssociationGrid />
    </div>
  );
}
