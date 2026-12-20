import ProcessCircle from "../common/process-circle"
import { PROCESS_STEPS } from "@/lib/constants"
import ProcessSteps from "../common/process-steps"
import ProcessTimeline from "../common/process-timeline"

export default function HowIWorkSection() {
  return (
    <section
      id="how-i-work"
      className="overflow-hidden bg-background py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
        <ProcessCircle />
        <ProcessTimeline>
          <ol
            className="flex flex-col gap-9 sm:gap-10"
            aria-label="Development process"
          >
            {PROCESS_STEPS.map((step) => (
              <ProcessSteps key={step.number} step={step} />
            ))}
          </ol>
        </ProcessTimeline>
      </div>
    </section>
  )
}
