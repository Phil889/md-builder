import { getDictionary } from '@/lib/dictionaries'
import { Locale } from '@/i18n.config'
import { MapPin, Phone } from 'lucide-react'

export default async function AreasPage({
  params: { lang },
}: {
  params: { lang: Locale }
}) {
  const dict = await getDictionary(lang)

  const areas = [
    {
      name: 'Johannesburg',
      suburbs: ['Sandton', 'Rosebank', 'Randburg', 'Fourways', 'Bryanston']
    },
    {
      name: 'Pretoria',
      suburbs: ['Centurion', 'Menlyn', 'Hatfield', 'Brooklyn', 'Waterkloof']
    },
    {
      name: 'East Rand',
      suburbs: ['Boksburg', 'Benoni', 'Kempton Park', 'Edenvale', 'Bedfordview']
    },
    {
      name: 'West Rand',
      suburbs: ['Roodepoort', 'Krugersdorp', 'Randfontein', 'Westonaria']
    },
    {
      name: 'Midrand',
      suburbs: ['Halfway House', 'Waterfall', 'Grand Central', 'Midstream']
    },
    {
      name: 'South Johannesburg',
      suburbs: ['Soweto', 'Lenasia', 'Orange Farm', 'Alberton']
    }
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Service Areas Across Gauteng
          </h1>
          <p className="text-xl max-w-3xl mx-auto mb-8">
            MD Builders proudly serves residential and commercial clients throughout Gauteng Province
          </p>
          <a
            href="tel:0719334063"
            className="inline-flex items-center space-x-2 bg-white text-secondary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            <Phone size={20} />
            <span>Call for Service: 071 933 4063</span>
          </a>
        </div>
      </section>

      {/* Areas Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {areas.map((area, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <MapPin className="text-primary" size={24} />
                  <h3 className="font-heading text-2xl font-bold text-primary">
                    {area.name}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {area.suburbs.map((suburb, idx) => (
                    <li key={idx} className="text-secondary flex items-center">
                      <span className="w-2 h-2 bg-accent rounded-full mr-3"></span>
                      {suburb}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-lightBackground rounded-lg p-8 text-center">
            <h3 className="font-heading text-2xl font-bold text-primary mb-4">
              Don't See Your Area?
            </h3>
            <p className="text-secondary text-lg mb-6">
              We service many more areas across Gauteng. Contact us to check if we cover your location!
            </p>
            <a
              href="tel:0719334063"
              className="inline-block bg-accent text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors"
            >
              Check Coverage Area
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}