import { useFormContext } from "@/context/FormContext";
import { TextArea } from "./FormInput";

export default function BlogContent() {
  const { formData, errors, updateFormData } = useFormContext();

  const handleChange = (field, value) => {
    updateFormData("blogContent", {
      ...formData.blogContent,
      [field]: value,
    });
  };

  return (
    <div className="space-y-8">
      <div className="text-center mb-10">
        <h5 className="text-gray-900 mb-3">Blog Content</h5>
        <p className="text-gray-600 text-lg">
          Enter a content for the blog post
        </p>
      </div>
      <TextArea
        className=""
        id="blog-content"
        label="Blog Content*"
        rows="20"
        cols="50"
        handleInputChange={(e) => handleChange("content", e.target.value)}
        value={formData.blogContent.content}
        errorText={errors.content}
      />
    </div>
  );
}
