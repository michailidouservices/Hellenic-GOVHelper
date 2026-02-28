"use client";

import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Globe, ExternalLink } from "lucide-react";
import type { BarAssociation } from "@/types";

interface BarAssociationCardProps {
  association: BarAssociation;
}

export function BarAssociationCard({ association }: BarAssociationCardProps) {
  const t = useTranslations("lawyers");

  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">{association.name_el}</CardTitle>
        <p className="text-xs text-slate-500">{association.name_en}</p>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="space-y-1 text-xs text-slate-600">
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3 w-3 flex-shrink-0" />
            <span>{association.city_el}</span>
            {association.region_el && (
              <span className="text-slate-400">({association.region_el})</span>
            )}
          </div>
          {association.phone && (
            <div className="flex items-center gap-1.5">
              <Phone className="h-3 w-3 flex-shrink-0" />
              <span>{association.phone}</span>
            </div>
          )}
          {association.email && (
            <div className="flex items-center gap-1.5">
              <Mail className="h-3 w-3 flex-shrink-0" />
              <span className="truncate">{association.email}</span>
            </div>
          )}
        </div>
        <div className="flex gap-2 pt-1">
          {association.website && (
            <Button size="sm" variant="outline" className="text-xs h-7" asChild>
              <a href={association.website} target="_blank" rel="noopener noreferrer">
                <Globe className="h-3 w-3 mr-1" />
                {t("visitWebsite")}
              </a>
            </Button>
          )}
          {association.member_search_url && (
            <Button size="sm" variant="ghost" className="text-xs h-7" asChild>
              <a href={association.member_search_url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-3 w-3 mr-1" />
                {t("memberSearch")}
              </a>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
