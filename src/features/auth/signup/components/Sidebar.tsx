import { GrindLogLogo } from "../../../../components/widgets/GrindLogLogo";

interface SignupSidebarProperties {
  currentStep: 1 | 2;
}

const steps = [
  {
    id: 1,
    title: "Account",
    description: "Create your username",
  },
  {
    id: 2,
    title: "Project",
    description: "Customize your project",
  },
];

export function SignupSidebar({
  currentStep,
}: Readonly<SignupSidebarProperties>) {
  return (
    <aside className="flex w-75 min-w-75 flex-col rounded-l-2xl border-r border-border bg-surface-secondary p-8">
      {/* Logo */}
      <div className="mb-2">
        <GrindLogLogo size={2} />
      </div>

      {/* Steps */}
      <nav className="flex flex-col">
        {steps.map((step, index) => {
          const isActive = currentStep === step.id;
          const isCompleted = currentStep > step.id;
          const isLast = index === steps.length - 1;

          return (
            <div key={step.id} className="relative flex gap-4">
              {/* Indicator and connector */}
              <div className="flex flex-col items-center">
                <div
                  className={`
                    flex size-11 shrink-0 items-center justify-center
                    rounded-full text-lg font-semibold transition-colors
                    ${
                      isActive || isCompleted
                        ? "bg-teal-500 text-white"
                        : "bg-gray-200 text-gray-600"
                    }
                  `}
                >
                  {isCompleted ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-5"
                    >
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  ) : (
                    step.id
                  )}
                </div>

                {!isLast && (
                  <div
                    className={`my-3 h-14 w-0.5 ${
                      isCompleted ? "bg-teal-500" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>

              {/* Step information */}
              <div className="flex flex-col gap-1 pt-1">
                <span
                  className={`text-lg font-semibold ${
                    isActive || isCompleted ? "text-gray-900" : "text-gray-500"
                  }`}
                >
                  {step.title}
                </span>

                <span className="text-sm text-gray-500">
                  {step.description}
                </span>
              </div>
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
