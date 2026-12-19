
export default function HowWeDecide() {
  return (
    <main className="min-h-screen bg-white text-slate-900 px-6 py-12">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-4xl font-bold text-blue-700 mb-4">
          How CloudWise Decides
        </h1>

        <p className="text-slate-700 text-lg mb-10">
          CloudWise analyses workload requirements and estimates the
          most suitable cloud service model using predefined rules
          and ABES cloud pricing.
        </p>

        <section className="mb-8 bg-blue-50 p-6 rounded-xl border border-blue-100">
          <h2 className="text-2xl font-semibold text-blue-800 mb-3">
            1. Workload Analysis
          </h2>
          <p className="text-slate-700">
            CloudWise considers expected users, storage, data transfer,
            operating system control and campus data requirements.
          </p>
        </section>

        <section className="mb-8 bg-blue-50 p-6 rounded-xl border border-blue-100">
          <h2 className="text-2xl font-semibold text-blue-800 mb-3">
            2. Service Model Selection
          </h2>
          <ul className="list-disc pl-6 text-slate-700 space-y-2">
            <li>IaaS: For workloads requiring infrastructure control.</li>
            <li>PaaS: For application-focused workloads.</li>
            <li>SaaS: For ready-to-use software requirements.</li>
            <li>On-Premise: For workloads requiring local infrastructure.</li>
          </ul>
        </section>

        <section className="mb-8 bg-blue-50 p-6 rounded-xl border border-blue-100">
          <h2 className="text-2xl font-semibold text-blue-800 mb-3">
            3. Cost Estimation
          </h2>
          <p className="text-slate-700">
            Estimated costs are calculated using the ABES rate card,
            including compute, storage, data transfer and maintenance.
          </p>
        </section>

        <section className="mb-8 bg-blue-50 p-6 rounded-xl border border-blue-100">
          <h2 className="text-2xl font-semibold text-blue-800 mb-3">
            4. Scaling Calculation
          </h2>
          <p className="text-slate-700">
            CloudWise estimates the required instances using a target
            utilisation of 70 percent.
          </p>
          <p className="mt-3 font-semibold text-blue-700">
            Instances = ceil(Requests per second / (Instance capacity × 0.70))
          </p>
        </section>

        <section className="bg-blue-50 p-6 rounded-xl border border-blue-100">
          <h2 className="text-2xl font-semibold text-blue-800 mb-3">
            5. Final Recommendation
          </h2>
          <p className="text-slate-700">
            CloudWise compares estimated costs and workload suitability
            to present a recommended service model with a cost breakdown.
          </p>
        </section>

      </div>
    </main>
  );
}
