"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  useBarAssociations,
  useCreateLawyerProfile,
  useUpdateLawyerProfile,
  useDeleteLawyerProfile,
} from "@/hooks/use-lawyers";
import { ALL_PRACTICE_AREAS, ALL_LAWYER_LANGUAGES } from "@/types";
import type { LawyerProfile } from "@/types";
import { toast } from "sonner";
import { Loader2, X } from "lucide-react";

const formSchema = z.object({
  full_name: z.string().min(1),
  bar_association_id: z.string().min(1),
  registration_number: z.string().optional(),
  practice_areas: z.array(z.string()),
  languages: z.array(z.string()),
  city: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email().optional().or(z.literal("")),
  website: z.string().url().optional().or(z.literal("")),
  profile_text: z.string().optional(),
  is_published: z.boolean(),
  gdpr_consent: z.boolean(),
});

type FormData = z.infer<typeof formSchema>;

interface LawyerRegistrationFormProps {
  existingProfile?: LawyerProfile | null;
}

export function LawyerRegistrationForm({ existingProfile }: LawyerRegistrationFormProps) {
  const t = useTranslations("lawyers");
  const tAreas = useTranslations("practiceAreas");
  const tLangs = useTranslations("lawyerLanguages");
  const router = useRouter();

  const { data: associations } = useBarAssociations();
  const createProfile = useCreateLawyerProfile();
  const updateProfile = useUpdateLawyerProfile();
  const deleteProfile = useDeleteLawyerProfile();

  const isEditMode = !!existingProfile;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      full_name: existingProfile?.full_name || "",
      bar_association_id: existingProfile?.bar_association_id || "",
      registration_number: existingProfile?.registration_number || "",
      practice_areas: existingProfile?.practice_areas || [],
      languages: existingProfile?.languages || [],
      city: existingProfile?.city || "",
      phone: existingProfile?.phone || "",
      email: existingProfile?.email || "",
      website: existingProfile?.website || "",
      profile_text: existingProfile?.profile_text || "",
      is_published: existingProfile?.is_published || false,
      gdpr_consent: isEditMode,
    },
  });

  const practiceAreas = watch("practice_areas");
  const languages = watch("languages");
  const barAssociationId = watch("bar_association_id");
  const gdprConsent = watch("gdpr_consent");
  const isPublished = watch("is_published");

  const toggleArrayItem = (field: "practice_areas" | "languages", item: string) => {
    const current = field === "practice_areas" ? practiceAreas : languages;
    const updated = current.includes(item)
      ? current.filter((i) => i !== item)
      : [...current, item];
    setValue(field, updated);
  };

  const onSubmit = async (data: FormData) => {
    try {
      if (isEditMode) {
        const { gdpr_consent, ...updateData } = data;
        await updateProfile.mutateAsync(updateData);
        toast.success(t("updated"));
      } else {
        await createProfile.mutateAsync(data);
        toast.success(t("created"));
      }
      router.push("/");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : isEditMode ? t("updateFailed") : t("createFailed"));
    }
  };

  const handleDelete = async () => {
    if (!confirm(t("deleteConfirm"))) return;
    try {
      await deleteProfile.mutateAsync();
      toast.success(t("deleted"));
      router.push("/");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t("deleteFailed"));
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{isEditMode ? t("editTitle") : t("registerTitle")}</CardTitle>
        <CardDescription>{isEditMode ? t("editSubtitle") : t("registerSubtitle")}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Full Name */}
          <div className="space-y-2">
            <Label>{t("fullName")}</Label>
            <Input {...register("full_name")} />
          </div>

          {/* Bar Association */}
          <div className="space-y-2">
            <Label>{t("barAssociation")}</Label>
            <Select
              value={barAssociationId}
              onValueChange={(v) => setValue("bar_association_id", v)}
            >
              <SelectTrigger>
                <SelectValue placeholder={t("selectBarAssociation")} />
              </SelectTrigger>
              <SelectContent>
                {(associations || []).map((assoc) => (
                  <SelectItem key={assoc.id} value={assoc.id}>
                    {assoc.name_el}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Registration Number */}
          <div className="space-y-2">
            <Label>{t("registrationNumber")}</Label>
            <Input {...register("registration_number")} />
          </div>

          {/* Practice Areas */}
          <div className="space-y-2">
            <Label>{t("selectPracticeAreas")}</Label>
            <div className="flex flex-wrap gap-2">
              {ALL_PRACTICE_AREAS.map((area) => (
                <Badge
                  key={area}
                  variant={practiceAreas.includes(area) ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => toggleArrayItem("practice_areas", area)}
                >
                  {tAreas(area as never)}
                  {practiceAreas.includes(area) && <X className="h-3 w-3 ml-1" />}
                </Badge>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="space-y-2">
            <Label>{t("selectLanguages")}</Label>
            <div className="flex flex-wrap gap-2">
              {ALL_LAWYER_LANGUAGES.map((lang) => (
                <Badge
                  key={lang}
                  variant={languages.includes(lang) ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => toggleArrayItem("languages", lang)}
                >
                  {tLangs(lang as never)}
                  {languages.includes(lang) && <X className="h-3 w-3 ml-1" />}
                </Badge>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>{t("city")}</Label>
              <Input {...register("city")} />
            </div>
            <div className="space-y-2">
              <Label>{t("phone")}</Label>
              <Input {...register("phone")} />
            </div>
            <div className="space-y-2">
              <Label>{t("email")}</Label>
              <Input type="email" {...register("email")} />
            </div>
            <div className="space-y-2">
              <Label>{t("website")}</Label>
              <Input {...register("website")} placeholder="https://" />
            </div>
          </div>

          {/* Profile Text */}
          <div className="space-y-2">
            <Label>{t("profileText")}</Label>
            <Textarea
              {...register("profile_text")}
              placeholder={t("profileTextPlaceholder")}
              rows={4}
            />
          </div>

          {/* Publish Toggle */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="is_published"
              checked={isPublished}
              onChange={(e) => setValue("is_published", e.target.checked)}
              className="rounded border-slate-300"
            />
            <Label htmlFor="is_published" className="cursor-pointer">
              {t("publishProfile")}
            </Label>
          </div>

          {/* GDPR Consent */}
          {!isEditMode && (
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="gdpr_consent"
                checked={gdprConsent}
                onChange={(e) => setValue("gdpr_consent", e.target.checked)}
                className="rounded border-slate-300"
              />
              <Label htmlFor="gdpr_consent" className="cursor-pointer">
                {t("gdprConsent")}
              </Label>
            </div>
          )}
          {!isEditMode && !gdprConsent && (
            <p className="text-xs text-red-500">{t("gdprRequired")}</p>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              type="submit"
              disabled={(!isEditMode && !gdprConsent) || createProfile.isPending || updateProfile.isPending}
            >
              {(createProfile.isPending || updateProfile.isPending) && (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              )}
              {isEditMode ? t("updateProfile") : t("createProfile")}
            </Button>

            {isEditMode && (
              <Button
                type="button"
                variant="destructive"
                onClick={handleDelete}
                disabled={deleteProfile.isPending}
              >
                {deleteProfile.isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                {t("deleteProfile")}
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
