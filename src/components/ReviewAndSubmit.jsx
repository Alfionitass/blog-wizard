import { useFormContext } from "@/context/FormContext";

export default function ReviewAndSubmit() {
  const { formData } = useFormContext();

  return (
    <div className="space-y-8">
      <div className="text-center mb-10">
        <h5 className="text-gray-900 mb-3">Review and Submit</h5>
        <p className="text-gray-600 text-lg">
          Please review the details before submitting the blog post
        </p>
      </div>

      {/* Review section */}
      <div className="space-y-6">
        {/* Blog Metadata */}
        <div className="bg-gradient-to-r from-white to-blue-50/30 backdrop-blur-sm border-2 border-blue-200/50 rounded-2xl p-8 shadow-lg">
          <h6 className="text-gray-900 mb-6">Blog Metadata</h6>
          <div className="grid gap-6">
            <div className="space-y-1">
              <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                Blog Title
              </span>
              <p className="text-lg font-semibold text-gray-900">{formData.blogMetadata.title}</p>
            </div>
            <div className="space-y-1">
              <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                Author Name
              </span>
              <p className="text-lg font-semibold text-gray-900">{formData.blogMetadata.authorName}</p>
            </div>
          </div>
        </div>
        {/* Blog Summary & Category */}
        <div className="bg-gradient-to-r from-white to-blue-50/30 backdrop-blur-sm border-2 border-blue-200/50 rounded-2xl p-8 shadow-lg">
          <h6 className="text-gray-900 mb-6">Blog Summary & Category</h6>
          <div className="grid gap-6">
            <div className="space-y-1">
              <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                Summary
              </span>
              <p className="text-lg font-semibold text-gray-900" style={{ whiteSpace: 'pre-wrap' }}>{formData.blogSummaryAndCategory.summary}</p>
            </div>
            <div className="space-y-1">
              <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                Category
              </span>
              <p className="text-lg font-semibold text-gray-900">{formData.blogSummaryAndCategory.category}</p>
            </div>
          </div>
        </div>
        {/* Blog Content */}
        <div className="bg-gradient-to-r from-white to-blue-50/30 backdrop-blur-sm border-2 border-blue-200/50 rounded-2xl p-8 shadow-lg">
          <h6 className="text-gray-900 mb-6">Blog Content</h6>
          <div className="grid gap-6">
            <div className="space-y-1">
              <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                Content
              </span>
              <p className="text-lg font-semibold text-gray-900" style={{ whiteSpace: 'pre-wrap' }}>{formData.blogContent.content}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
