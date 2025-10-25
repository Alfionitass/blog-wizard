import { useFormContext } from "@/context/FormContext";
import { TextArea } from "./FormInput";

export default function BlogSummaryAndCategory() {
  const { formData, errors, updateFormData } = useFormContext();

  const handleChange = (field, value) => {
    updateFormData("blogSummaryAndCategory", {
      ...formData.blogSummaryAndCategory,
      [field]: value,
    });
  };

  return (
    <div className="space-y-8">
      <div className="text-center mb-10">
        <h5 className="text-gray-900 mb-3">Blog Summary and Category</h5>
        <p className="text-gray-600 text-lg">
          Enter a brief intro and category for the blog post
        </p>
      </div>
      <div className="grid gap-10">
        <TextArea
          className=""
          id="blog-summary"
          label="Blog Summary*"
          rows="8"
          handleInputChange={(e) => handleChange("summary", e.target.value)}
          value={formData.blogSummaryAndCategory.summary}
          errorText={errors.summary}
        />
        <div className="space-y-2">
          <label
            htmlFor="category"
            className="text-sm block font-semibold text-gray-700 mb-3"
          >
            Category*
          </label>
          <div className="relative">
            <select
              className={`w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 bg-white/50 backdrop-blur-sm hover:border-gray-300 ${
                errors.category
                  ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                  : "border-gray-200 hover:border-gray-300"
              }`}
              value={formData.blogSummaryAndCategory.category}
              onChange={(e) => handleChange("category", e.target.value)}
            >
              <option hidden>Select Category</option>
              <option value="tech">Tech</option>
              <option value="lifestyle">Lifestyle</option>
              <option value="business">Business</option>
              <option value="entertainment">Entertainment</option>
              <option value="others">Others</option>
            </select>
            {errors.category && (
              <div className="absolute -bottom-6 left-0 flex items-center text-red-500 text-sm">
                {errors.category}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
