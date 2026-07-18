import { useEffect, useState } from 'react';
import { fetchContacts } from '../api/mockApi';

export default function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchContacts().then((data) => {
      setContacts(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <p className="p-6 text-gray-500">Loading contacts...</p>;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Manage Contacts</h1>
        <span className="text-sm text-gray-500">{contacts.length} registered</span>
      </div>

      <div className="flex gap-3 mb-6">
        <button className="flex-1 bg-blue-600 text-white rounded-md py-2 text-sm font-medium">
          Upload CSV
        </button>
        <button className="flex-1 border border-gray-300 rounded-md py-2 text-sm font-medium">
          Add Contact
        </button>
      </div>

      <div className="bg-white rounded-lg shadow divide-y">
        {contacts.map((c) => (
          <div key={c.id} className="flex items-center justify-between p-4">
            <span className="text-sm font-medium">{c.name}</span>
            <span className="text-sm text-gray-500">{c.phone}</span>
          </div>
        ))}
      </div>
    </div>
  );
}