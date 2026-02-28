"use client";

import { useTranslations } from "next-intl";
import { useBarAssociations } from "@/hooks/use-lawyers";
import { BarAssociationCard } from "./bar-association-card";

export function BarAssociationGrid() {
  const t = useTranslations("lawyers");
  const { data: associations, isLoading } = useBarAssociations();

  if (isLoading) {
    return <p className="text-sm text-slate-500">{t("loading")}</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {(associations || []).map((association) => (
        <BarAssociationCard key={association.id} association={association} />
      ))}
    </div>
  );
}
