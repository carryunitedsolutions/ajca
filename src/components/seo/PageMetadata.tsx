import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { company } from '../../data/company'

type Metadata = {
  title: string
  description: string
  indexable?: boolean
}

const pageMetadata: Record<string, Metadata> = {
  '/': {
    title: 'AJCA GROUP | Manpower & Staffing Solutions Across India',
    description: 'AJCA GROUP provides manpower supply, recruitment, warehouse staffing and payroll support across India. Led by founder Ajit Kumar Jha.',
    indexable: true,
  },
  '/about-us': {
    title: 'About AJCA GROUP | 13 Years of Manpower Experience',
    description: 'Learn about AJCA GROUP, founder Ajit Kumar Jha and our 13 years of manpower and staffing experience serving businesses across India.',
    indexable: true,
  },
  '/our-services': {
    title: 'Manpower & Staffing Services | AJCA GROUP',
    description: 'Explore AJCA GROUP warehouse, sort center, fulfillment center and mother hub staffing, recruitment, payroll and workforce services.',
    indexable: true,
  },
  '/contactus': {
    title: 'Contact AJCA GROUP | Manpower & Staffing Enquiries',
    description: `Contact AJCA GROUP for manpower, recruitment and staffing enquiries. Call ${company.phone} or email ${company.email}.`,
    indexable: true,
  },
  '/privacy': {
    title: 'Privacy Policy | AJCA GROUP',
    description: 'Read how AJCA GROUP uses and protects the information you share when contacting us about manpower and staffing services.',
    indexable: true,
  },
  '/appointment': {
    title: 'Appointments | AJCA GROUP',
    description: 'Contact AJCA GROUP to arrange a suitable time to discuss your manpower and staffing requirements.',
  },
  '/sign-in': {
    title: 'Sign In | AJCA GROUP',
    description: 'Sign in to AJCA GROUP.',
  },
  '/search': {
    title: 'Search | AJCA GROUP',
    description: 'Search AJCA GROUP pages for manpower services, company information and contact details.',
  },
}

export function PageMetadata() {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = pageMetadata[pathname] ?? {
      title: 'Page Not Found | AJCA GROUP',
      description: 'The requested AJCA GROUP page could not be found.',
    }

    document.title = page.title

    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]') ?? document.createElement('meta')
    description.name = 'description'
    description.content = page.description
    if (!description.isConnected) document.head.appendChild(description)

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!page.indexable) {
      canonical?.remove()
      return
    }

    const link = canonical ?? document.createElement('link')
    link.rel = 'canonical'
    link.href = new URL(pathname, company.siteUrl).href
    if (!link.isConnected) document.head.appendChild(link)
  }, [pathname])

  return null
}
