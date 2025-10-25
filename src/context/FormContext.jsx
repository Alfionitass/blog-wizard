import { createContext, useContext, useState, useCallback } from "react";

const defaultForm = {
  blogMetadata: {
    title: "",
    authorName: "",
  },
  blogSummaryAndCategory: {
    summary: "",
    category: "",
  },
  blogContent: {
    content: "",
  },
  date: "",
};

const FormContext = createContext();
export const useFormContext = () => useContext(FormContext);

export const FormProvider = ({ children }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState(defaultForm);
  const [postItems, setPostItems] = useState([])

  // update formData
  const updateFormData = (section, data) => {
    setFormData((prev) => ({
      ...prev,
      [section]: { ...prev[section], ...data },
    }));
    setErrors({});
  };

  // handle input field validation
  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!formData.blogMetadata.title)
        newErrors.title = "Blog title is required";
      if (!formData.blogMetadata.authorName)
        newErrors.authorName = "Author Name is required";
    }
    if (step === 2) {
      if (!formData.blogSummaryAndCategory.summary)
        newErrors.summary = "Blog summary is required";
      if (!formData.blogSummaryAndCategory.category)
        newErrors.category = "Blog category is required";
    }
    if (step === 3) {
      if (!formData.blogContent.content)
        newErrors.content = "Blog content is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // handle Back and Next button
  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, steps.length));
    }
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  // handle submit button
  const handleSubmit = () => {
    if (validateStep(currentStep)) {
      const finalPost = {
        ...formData,
        date: new Date().toISOString(),
      };
      setPostItems(prev => [...prev, finalPost]);
    }
    setIsSubmitted(true);
  };

  // reset form
  const resetForm = useCallback(() => {
    setIsSubmitted(false);
    setFormData(defaultForm);
    setCurrentStep(1);
  }, []);

  // steps
  const steps = [
    { id: 1, title: "Blog Metadata" },
    { id: 2, title: "Summary & Category" },
    { id: 3, title: "Blog Content" },
    { id: 4, title: "Review & Submit" },
  ];

  const value = {
    steps,
    currentStep,
    formData,
    postItems,
    errors,
    updateFormData,
    nextStep,
    prevStep,
    handleSubmit,
    isSubmitted,
    resetForm,
  };

  return <FormContext value={value}>{children}</FormContext>;
};
