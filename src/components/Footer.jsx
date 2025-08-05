export default function Footer() {
  const footerSections = [
    {
      title: "UTC Stablecoin",
      content: "Building the future of stable digital currency with transparency, security, and sustainability at its core."
    },
    {
      title: "Resources",
      links: [
        { label: "Whitepaper", href: "#" },
        { label: "Technical Documentation", href: "#" },
        { label: "Audit Reports", href: "#" },
        { label: "Asset Dashboard", href: "#" }
      ]
    },
    {
      title: "Community",
      links: [
        { label: "Discord", href: "#" },
        { label: "Telegram", href: "#" },
        { label: "Twitter", href: "#" },
        { label: "Medium", href: "#" }
      ]
    },
    {
      title: "Legal",
      links: [
        { label: "Terms of Service", href: "#" },
        { label: "Privacy Policy", href: "#" },
        { label: "Risk Disclosure", href: "#" },
        { label: "Compliance", href: "#" }
      ]
    }
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="text-lg font-semibold text-blue-400 mb-4">
                {section.title}
              </h3>
              {section.content ? (
                <p className="text-gray-300 text-sm leading-relaxed">
                  {section.content}
                </p>
              ) : (
                <ul className="space-y-2">
                  {section.links?.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href={link.href}
                        className="text-gray-300 hover:text-white text-sm transition-colors duration-200 cursor-pointer"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
        
        <div className="border-t border-gray-700 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 UTC Stablecoin. All rights reserved. | Regulated digital asset backed by real-world value.
          </p>
        </div>
      </div>
    </footer>
  )
}