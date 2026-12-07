import { PipelineContent } from "@/components/sales/pipeline/pipeline-content";

export default function PipelinePage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Sales Pipeline</h1>
      <PipelineContent />
    </div>
  );
}