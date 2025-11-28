import PropertyGrid from './PropertyGrid';
import { mockProperties } from '@/data/mockProperties';
import { Property } from '@/types/property';

function Home() {
  const handlePropertyClick = (property: Property) => {
    console.log('Property clicked:', property);
    // Navigate to property detail page
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 sticky top-0 bg-white z-10">
        <div className="max-w-[2520px] mx-auto px-6 sm:px-10 lg:px-20 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg
                className="h-8 w-8 text-[#FF5A5F]"
                viewBox="0 0 32 32"
                fill="currentColor"
              >
                <path d="M16 1c2 0 3.46 1.28 4.5 2.53C21.54 4.77 22 5.97 22 7.5v2.75c0 1.16.62 2.25 1.56 2.84l.16.1c1.04.62 1.78 1.66 1.78 2.91 0 1.87-1.53 3.4-3.4 3.4h-2.2c-.83 0-1.5.67-1.5 1.5v6c0 1.1-.9 2-2 2s-2-.9-2-2v-6c0-.83-.67-1.5-1.5-1.5h-2.2c-1.87 0-3.4-1.53-3.4-3.4 0-1.25.74-2.29 1.78-2.91l.16-.1C9.38 12.5 10 11.41 10 10.25V7.5c0-1.53.46-2.73 1.5-3.97C12.54 2.28 14 1 16 1z" />
              </svg>
              <span className="text-xl font-semibold text-[#FF5A5F] hidden sm:block">
                airbnb
              </span>
            </div>
            <nav className="flex items-center gap-4">
              <button className="text-sm font-medium text-gray-700 hover:text-gray-900">
                Become a Host
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[2520px] mx-auto px-6 sm:px-10 lg:px-20 py-8">
        <PropertyGrid
          properties={mockProperties}
          onPropertyClick={handlePropertyClick}
        />
      </main>
    </div>
  );
}

export default Home;
