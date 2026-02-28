"use client";

import { use } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useLawyerProfile } from "@/hooks/use-lawyers";
import {
  ArrowLeft,
  MapPin,
  Phone,
  Mail,
  Globe,
  CheckCircle,
  Scale,
} from "lucide-react";

export default function LawyerProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const t = useTranslations("lawyers");
  const tAreas = useTranslations("practiceAreas");
  const tLangs = useTranslations("lawyerLanguages");

  const { data: profile, isLoading } = useLawyerProfile(id);

  if (isLoading) {
    return <p className="text-sm text-muted-foreground">{t("loading")}</p>;
  }

  if (!profile) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">{t("noResults")}</p>
        <Link href="/">
          <Button variant="outline" className="mt-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            {t("searchTab")}
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4 mr-1" />
        {t("searchTab")}
      </Link>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 bg-muted rounded-full flex items-center justify-center">
              <Scale className="h-6 w-6 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <CardTitle className="text-xl">{profile.full_name}</CardTitle>
                {profile.is_verified && (
                  <Badge variant="secondary" className="text-xs">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    {t("verified")}
                  </Badge>
                )}
              </div>
              {profile.bar_association_name && (
                <p className="text-sm text-muted-foreground">{profile.bar_association_name}</p>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Registration Number */}
          {profile.registration_number && (
            <div>
              <p className="text-xs font-medium text-muted-foreground">{t("registrationNumber")}</p>
              <p className="text-sm">{profile.registration_number}</p>
            </div>
          )}

          <Separator />

          {/* Practice Areas */}
          {profile.practice_areas.length > 0 && (
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-2">{t("practiceAreas")}</p>
              <div className="flex flex-wrap gap-2">
                {profile.practice_areas.map((area) => (
                  <Badge key={area} variant="secondary">
                    {tAreas(area as never)}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Languages */}
          {profile.languages.length > 0 && (
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-2">{t("spokenLanguages")}</p>
              <div className="flex flex-wrap gap-2">
                {profile.languages.map((lang) => (
                  <Badge key={lang} variant="outline">
                    {tLangs(lang as never)}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <Separator />

          {/* Contact Info */}
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-2">{t("contactInfo")}</p>
            <div className="space-y-2 text-sm">
              {profile.city && (
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>{profile.city}</span>
                </div>
              )}
              {profile.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <a href={`tel:${profile.phone}`} className="hover:underline">{profile.phone}</a>
                </div>
              )}
              {profile.email && (
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <a href={`mailto:${profile.email}`} className="hover:underline">{profile.email}</a>
                </div>
              )}
              {profile.website && (
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-muted-foreground" />
                  <a href={profile.website} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {profile.website.replace(/^https?:\/\//, "")}
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Profile Text */}
          {profile.profile_text && (
            <>
              <Separator />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-2">{t("aboutLawyer")}</p>
                <p className="text-sm whitespace-pre-wrap">{profile.profile_text}</p>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
