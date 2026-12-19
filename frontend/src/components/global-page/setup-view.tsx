import { AntibodyForm } from "@/components/global-page/antibody-form";
import { PostmortemForm } from "@/components/global-page/postmortem-form";
import { SeedForm } from "@/components/global-page/seed-form";
import { StageForm } from "@/components/global-page/stage-form";
import { TAB_COPY } from "@/lib/constants";

export function SetupView() {
    return (
        <section
            aria-labelledby="setup-heading"
            className="max-w-settings mx-auto flex flex-col gap-6 p-6"
        >
            <h1 id="setup-heading" className="text-h3 text-text">
                {TAB_COPY.setup}
            </h1>
            <SeedForm />
            <StageForm />
            <AntibodyForm />
            <PostmortemForm />
        </section>
    );
}
