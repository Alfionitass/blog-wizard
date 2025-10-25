import { useRouter } from "next/router";
import { poppins } from ".";
import { useFormContext } from "@/context/FormContext";
import MultiStepForm from "@/components/MultiStepForm";

export default function Blog() {
  const { resetForm } = useFormContext();
  const router = useRouter();

  return (
    <div
      className={`${poppins.className} min-h-screen bg-indigo-50 py-12 sm:px-6`}
    >
      <button className="m-4 underline cursor-pointer" onClick={() => {
        resetForm();
        router.push("/")
      }} >
        {`<< Back to Homepage`}
      </button>
      <MultiStepForm />
    </div>
  );
}
