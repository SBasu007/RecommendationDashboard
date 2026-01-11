import AddProductForm from './components/AddProductForm';

export default function Home() {
  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-black">
      <main className="flex w-full flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-black dark:text-white mb-2">
            Jewellery Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage and add jewellery products to the recommendation system
          </p>
        </div>
        <AddProductForm />
      </main>
    </div>
  );
}
