import { AlertCircle, ExternalLink } from 'lucide-react';

export function DeploymentNotice() {
  return (
    <div className="bg-blue-50 border-l-4 border-blue-600 p-6 mb-8">
      <div className="flex items-start gap-4">
        <AlertCircle className="text-blue-600 flex-shrink-0 mt-1" size={24} />
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            Supabase Edge Function Not Deployed
          </h3>
          <p className="text-blue-800 mb-4">
            The backend API is not responding. Please deploy the Supabase Edge Function to enable full functionality:
          </p>
          <ol className="list-decimal list-inside space-y-2 text-blue-800 mb-4">
            <li>Open the <strong>Make settings page</strong></li>
            <li>Find the <strong>Supabase</strong> section</li>
            <li>Click <strong>"Deploy Edge Function"</strong> button</li>
            <li>Wait for deployment to complete (30-60 seconds)</li>
            <li>Refresh this page</li>
          </ol>
          <div className="bg-blue-100 rounded-lg p-4 mb-4">
            <p className="text-sm text-blue-900 font-medium mb-2">After deployment:</p>
            <ul className="list-disc list-inside space-y-1 text-sm text-blue-800">
              <li>Create an admin account (see DEPLOYMENT.md for instructions)</li>
              <li>Login at <code className="bg-blue-200 px-2 py-0.5 rounded">/admin/login</code></li>
              <li>Add products, carousel images, and blog posts</li>
            </ul>
          </div>
          <a
            href="https://supabase.com/dashboard/project/xucochecmnqnfjczkcqt"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium"
          >
            Open Supabase Dashboard
            <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}
