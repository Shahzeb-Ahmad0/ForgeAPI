
export default function EndpointsSection({apiId}) {
  const methodStyle = {
    GET: "bg-green-100 text-green-700",
    POST: "bg-blue-100 text-blue-700",
    PUT: "bg-yellow-100 text-yellow-700",
    PATCH: "bg-orange-100 text-orange-700",
    DELETE: "bg-red-100 text-red-700",
  };

  const endpoints = [
  {
    method: "POST",
    path: "/messages",
    description: "Acces your credentials by going to give routes.",
    parameters: [
      "model",
      "messages",
      "max_tokens",
    ],
  },

  {
    method: "GET",
    path: `/messages/${apiId}`,
    description: "Retrieve a message by ID",
    parameters: [`${apiId}`],
  },

  {
    method: "PUT",
    path: `/messages/${apiId}`,
    description: "Update a message by ID",
    parameters: [
      `${apiId}`,
      "messages",
    ],
  },

  {
    method: "DELETE",
    path: `/messages/${apiId}`,
    description: "Delete a message by ID",
    parameters: [`${apiId}`],
  },
];

  return (
    <section className="mt-12">
      <h2 className="mb-6 text-3xl font-bold text-gray-900">
        Endpoints
      </h2>

      <div className="space-y-6">
        {endpoints.map((endpoint, index) => (
          <div
            key={index}
            className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-md"
          >
      
            <div className="flex items-center gap-4">
              <span
                className={`rounded-full px-4 py-1 text-sm font-bold ${
                  methodStyle[endpoint.method] ||
                  "bg-gray-100 text-gray-700"
                }`}
              >
                {endpoint.method}
              </span>

              <h3 className="text-xl font-bold text-gray-700">
                {endpoint.path}
              </h3>
            </div>

            <p className="mt-5 text-lg text-gray-600">
              {endpoint.description}
            </p>

  
            {endpoint.parameters?.length > 0 && (
              <div className="mt-8">
                <h4 className="mb-4 text-lg font-semibold text-gray-900">
                  Parameters:
                </h4>

                <ul className="list-disc space-y-3 pl-7 text-md text-gray-600">
                  {endpoint.parameters.map((param, i) => (
                    <li key={i}>{param}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}