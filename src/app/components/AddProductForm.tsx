'use client';

import { FormEvent, useState } from 'react';

interface FormData {
  name: string;
  description: string;
  price: string;
  image_url: string;
  product_url: string;
  active: boolean;
  tags: string[];
}

const initialFormData: FormData = {
  name: '',
  description: '',
  price: '',
  image_url: '',
  product_url: '',
  active: true,
  tags: []
};

export default function AddProductForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error' | ''>('');

  const occasions = ['Romantic', 'Wedding', 'Haldi', 'Birthday', 'Anniversary', 'Engagement', 'Graduation', 'Friendship'];
  const moods = ['Elegant', 'Modern', 'Vintage', 'Minimalist', 'Bold', 'Casual', 'Formal', 'Playful'];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        [name]: (e.target as HTMLInputElement).checked
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleTagToggle = (tag: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter(t => t !== tag)
        : [...prev.tags, tag]
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const payload = {
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        image_url: formData.image_url,
        product_url: formData.product_url,
        active: formData.active,
        tags: formData.tags.length > 0 ? formData.tags : null
      };

      const response = await fetch(
  `${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001'}/add-product`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  }
);

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to add product');
      }

      setMessageType('success');
      setMessage(`✅ ${data.message}`);
      setFormData(initialFormData);

      setTimeout(() => setMessage(''), 5000);
    } catch (error) {
      setMessageType('error');
      setMessage(`❌ ${error instanceof Error ? error.message : 'Something went wrong'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md dark:bg-zinc-900">
      <h2 className="text-2xl font-bold mb-6 text-black dark:text-white">Add New Jewellery Product</h2>

      {message && (
        <div className={`mb-4 p-4 rounded-lg ${messageType === 'success' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100' : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100'}`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-black dark:text-white mb-1">
            Product Name *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., Gold Heart Pendant"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-800 dark:border-zinc-600 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-black dark:text-white mb-1">
            Description *
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the jewellery item..."
            required
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-800 dark:border-zinc-600 dark:text-white"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-black dark:text-white mb-1">
              Price (₹) *
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="e.g., 12000"
              required
              step="0.01"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-800 dark:border-zinc-600 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-black dark:text-white mb-1">
              Image URL
            </label>
            <input
              type="url"
              name="image_url"
              value={formData.image_url}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-800 dark:border-zinc-600 dark:text-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-black dark:text-white mb-1">
            Product URL
          </label>
          <input
            type="url"
            name="product_url"
            value={formData.product_url}
            onChange={handleChange}
            placeholder="https://example.com/product"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-800 dark:border-zinc-600 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-black dark:text-white mb-3">
            Occasions
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {occasions.map(occasion => (
              <div key={occasion} className="flex items-center">
                <input
                  type="checkbox"
                  id={`occasion-${occasion}`}
                  checked={formData.tags.includes(occasion)}
                  onChange={() => handleTagToggle(occasion)}
                  className="w-4 h-4 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
                />
                <label htmlFor={`occasion-${occasion}`} className="ml-2 text-sm text-black dark:text-white cursor-pointer">
                  {occasion}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-black dark:text-white mb-3">
            Moods
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {moods.map(mood => (
              <div key={mood} className="flex items-center">
                <input
                  type="checkbox"
                  id={`mood-${mood}`}
                  checked={formData.tags.includes(mood)}
                  onChange={() => handleTagToggle(mood)}
                  className="w-4 h-4 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
                />
                <label htmlFor={`mood-${mood}`} className="ml-2 text-sm text-black dark:text-white cursor-pointer">
                  {mood}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            name="active"
            checked={formData.active}
            onChange={handleChange}
            className="w-4 h-4 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
          />
          <label className="ml-2 text-sm font-medium text-black dark:text-white cursor-pointer">
            Active (Product is available for recommendations)
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? 'Adding Product...' : 'Add Product'}
        </button>
      </form>
    </div>
  );
}
