import { prisma } from '@/lib/prisma';

export default async function AdminInquiriesPage() {
  // Fetch all inquiries from the database
  const inquiries = await prisma.inquiry.findMany({
    include: {
      property: true, // This allows us to show the Title of the house
    },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <main className="max-w-5xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Customer Inquiries</h1>

      <div className="grid gap-6">
        {inquiries.map((iq) => (
          <div key={iq.id} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">{iq.name}</h2>
                <p className="text-blue-600 font-medium">{iq.email} <span className="text-gray-400 mx-2">|</span> {iq.phone || 'No phone provided'}</p>
              </div>
              <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                {new Date(iq.createdAt).toLocaleDateString()}
              </span>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg mb-4 border-l-4 border-blue-500">
              <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                "{iq.message}"
              </p>
            </div>

            {iq.property && (
              <div className="text-sm text-gray-600 flex items-center">
                <span className="mr-2">🏠</span>
                Interested in: <span className="font-bold ml-1 text-gray-800">{iq.property.title}</span>
              </div>
            )}
          </div>
        ))}

        {inquiries.length === 0 && (
          <div className="text-center py-20 bg-gray-50 rounded-xl border-2 border-dashed">
            <p className="text-gray-500 text-lg">No inquiries found yet.</p>
          </div>
        )}
      </div>
    </main>
  );
}