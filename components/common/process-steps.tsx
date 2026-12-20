import { PROCESS_STEPS } from "@/lib/constants"
export default function ProcessSteps({
  step,
}: {
  step: (typeof PROCESS_STEPS)[number]
}) {
  const Icon = step.icon
  return (
    <li data-step className="relative flex gap-4 sm:gap-5">
      <div
        data-step-icon
        className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-background text-primary sm:size-14"
      >
        <Icon
          aria-hidden="true"
          className="size-5 sm:size-6"
          strokeWidth={1.6}
        />
      </div>
      <div data-step-text className="pt-0.5">
        <p className="text-xs font-semibold tracking-[0.16em] text-primary">
          {step.number}
        </p>
        <h3 className="mt-1 text-lg font-semibold tracking-tight text-foreground sm:text-xl">
          {step.title}
        </h3>
        <p className="mt-1.5 max-w-md text-sm leading-6 text-muted-foreground sm:text-[0.95rem]">
          {step.description}
        </p>
      </div>
    </li>
  )
}
