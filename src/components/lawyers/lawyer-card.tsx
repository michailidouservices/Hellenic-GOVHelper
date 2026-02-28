"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Globe, CheckCircle } from "lucide-react";
import type { LawyerProfile } from "@/types";

interface LawyerCardProps {
  lawyer: LawyerProfile;
}

export function LawyerCard({ lawyer }: LawyerCardProps) {
  const t = useTranslations("lawyers");
  const tAreas = useTranslations("practiceAreas");

  const visibleAreas = lawyer.practice_areas.slice(0, 3);
  const extraCount = lawyer.practice_areas.length - 3;

  return (
    <Link href={`/profile/${lawyer.id}`}>
      <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">{lawyer.full_name}</CardTitle>
            {lawyer.is_verified && (
              <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />
            )}
          </div>
          {lawyer.bar_association_name && (
            <p className="text-xs text-slate-500">{lawyer.bar_association_name}</p>
          )}
        </CardHeader>
        <CardContent className="space-y-3">
          {visibleAreas.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {visibleAreas.map((area) => (
                <Badge key={area} variant="secondary" className="text-xs">
                  {tAreas(area as never)}
                </Badge>
              ))}
              {extraCount > 0 && (
                <Badge variant="outline" className="text-xs">
                  {t("moreAreas", { count: extraCount })}
                </Badge>
              )}
            </div>
          )}
          <div className="space-y-1 text-xs text-slate-600">
            {lawyer.city && (
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3 w-3" />
                <span>{lawyer.city}</span>
              </div>
            )}
            {lawyer.phone && (
              <div className="flex items-center gap-1.5">
                <Phone className="h-3 w-3" />
                <span>{lawyer.phone}</span>
              </div>
            )}
            {lawyer.website && (
              <div className="flex items-center gap-1.5">
                <Globe className="h-3 w-3" />
                <span className="truncate">{lawyer.website.replace(/^https?:\/\//, "")}</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
