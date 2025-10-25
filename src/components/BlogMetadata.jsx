import { useFormContext } from "@/context/FormContext";
import { FormInput } from "./FormInput";

export default function BlogMetadata() {
  const { formData, errors, updateFormData } = useFormContext();

  const handleChange = (field, value) => {
    updateFormData("blogMetadata", {
      ...formData.blogMetadata,
      [field]: value,
    });
  };

  return (
    <div className="space-y-8">
      <div className="text-center mb-10">
        <h5 className="text-gray-900 mb-3">Blog Metadata</h5>
        <p className="text-gray-600 text-lg">
          Enter the basic information for the blog post
        </p>
      </div>
      <div className="grid gap-10">
        <FormInput
          className=""
          label="Blog Title*"
          placeholder="Enter blog title"
          handleInputChange={(e) => handleChange("title", e.target.value)}
          value={formData.blogMetadata.title}
          errorText={errors.title}
        />
        <FormInput
          className=""
          label="Author name*"
          placeholder="Enter author name"
          handleInputChange={(e) => handleChange("authorName", e.target.value)}
          value={formData.blogMetadata.authorName}
          errorText={errors.authorName}
        />
      </div>
    </div>
  );
}
