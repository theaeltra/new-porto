import { getTranslations } from "next-intl/server";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectsExplorer } from "@/components/sections/ProjectsExplorer";
import type { GitHubData } from "@/lib/github";
import { CONTAINER_CLASS } from "@/lib/ui";
import { cn } from "@/lib/utils";

export async function ReposSection({ data }: { data: GitHubData }) {
  const t = await getTranslations("repos");

  return (
    <section
      id="repos"
      aria-labelledby="repos-title"
      className={cn(CONTAINER_CLASS, "py-16 sm:py-24 lg:py-28")}
    >
      <SectionHeader
        id="repos-title"
        index={t("index")}
        title={t("title")}
        subtitle={t("subtitle")}
      />
      <div className="mt-8">
        <ProjectsExplorer data={data} />
      </div>
    </section>
  );
}
