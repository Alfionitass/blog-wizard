import { useRouter } from "next/router";
import { Check, NotebookPen } from "lucide-react";
import { useFormContext } from "@/context/FormContext";
import BlogMetadata from "./BlogMetadata";
import BlogSummaryAndCategory from "./BlogSummaryAndCategory";
import BlogContent from "./BlogContent";
import ReviewAndSubmit from "./ReviewAndSubmit";
import Swal from "sweetalert2";

function MultiStepForm() {
  const router = useRouter();

  const {
    steps,
    currentStep,
    nextStep,
    prevStep,
    handleSubmit,
    isSubmitted,
    resetForm,
  } = useFormContext();

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return <BlogMetadata />;
      case 2:
        return <BlogSummaryAndCategory />;
      case 3:
        return <BlogContent />;
      case 4:
        return <ReviewAndSubmit />;
      default:
        return null;
    }
  };

  if (isSubmitted) {
    Swal.fire({
      title: "Your Blog Submitted Successfully",
      text: "You have successfully completed blog submission",
      icon: "success",
      confirmButtonText: "OK",
    }).then((result) => {
      resetForm();
      if (result.isConfirmed) {
        router.push("/");
      }
    });
  }

  return (
    <div className="max-w-5xl mx-auto py-6 px-4">
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          {steps.map((step, id) => {
            const isActive = currentStep === step.id;
            const isCompleted = currentStep > step.id;

            return (
              <div key={id} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`flex items-center justify-center w-16 h-16 rounded-2xl transition-all duration-500 transform ${
                      isCompleted
                        ? "bg-gradient-to-r from-blue-400 to-indigo-400 border-indigo-400 text-white shadow"
                        : isActive
                        ? "bg-gradient-to-r from-sky-400 to-blue-400 border-blue-400 text-white shadow-lg"
                        : "bg-white border-gray-300 text-gray-400"
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="" />
                    ) : (
                      <NotebookPen className="" />
                    )}
                  </div>
                  <div className="mt-4 text-center">
                    <p
                      className={`text-sm font-bold ${
                        isActive
                          ? "text-sky-500"
                          : isCompleted
                          ? "text-indigo-500"
                          : "text-gray-500"
                      }`}
                    >
                      Step {step.id}
                    </p>
                    <p
                      className={`text-sm font-bold ${
                        isActive
                          ? "text-sky-500"
                          : isCompleted
                          ? "text-indigo-500"
                          : "text-gray-500"
                      }`}
                    >
                      {step.title}
                    </p>
                  </div>
                </div>
                {id < steps.length - 1 && (
                  <div
                    className={`hidden sm:block w-24 h-1 mx-6 rounded-full transition-all duration-500 ${
                      currentStep > step.id
                        ? "bg-gradient-to-r from-blue-400 to-indigo-400"
                        : "bg-gray-200"
                    }`}
                  ></div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile Progressbar */}
        <div className="sm:hidden">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-black text-gray-700">
              Step {currentStep} of {steps.length}
            </span>
            <span className="text-sm font-medium text-gray-600">
              {steps[currentStep - 1].title}
            </span>
          </div>
          {/* Progressbar */}
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-400 to-indigo-400 h-3 rounded-full transition-all duration-700"
              style={{ width: `${(currentStep / steps.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Form content */}
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200/50 p-10 mb-10">
        <div className="min-h-[600px]">{renderStepContent()}</div>
      </div>

      {/* Navigation button */}
      <div className="flex justify-between items-center">
        <button
          className={`flex items-center px-10 py-3 rounded-2xl font-semibold transition-all duration-200 ${
            currentStep === 1
              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
              : "bg-white text-gray-700 hover:bg-gray-50 shadow-lg hover:shadow-xl border border-gray-200 transform hover:translate-y-1"
          }`}
          onClick={prevStep}
        >
          Back
        </button>

        {currentStep < steps.length ? (
          <button
            className={`flex items-center px-10 py-3 rounded-2xl bg-blue-400 text-white font-semibold hover:bg-blue-500 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:translate-y-1`}
            onClick={nextStep}
          >
            Next
          </button>
        ) : (
          <button
            className="flex items-center px-10 py-4 rounded-2xl bg-indigo-400 text-white font-semibold hover:bg-indigo-500 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:translate-y-1"
            onClick={handleSubmit}
          >
            Submit Blog
          </button>
        )}
      </div>
    </div>
  );
}

export default MultiStepForm;
