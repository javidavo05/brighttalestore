import { useEffect, useMemo, useState } from 'react'

import {
  createCatalogItem as createCatalogItemRequest,
  createCategory as createCategoryRequest,
  createPartner as createPartnerRequest,
  createTestimonial as createTestimonialRequest,
  deleteCatalogItem as deleteCatalogItemRequest,
  deleteCategory as deleteCategoryRequest,
  deletePartner as deletePartnerRequest,
  deleteTestimonial as deleteTestimonialRequest,
  listenCatalog,
  listenCategories,
  listenLandingSettings,
  listenPartners,
  listenTestimonials,
  updateCatalogItem as updateCatalogItemRequest,
  updateCategory as updateCategoryRequest,
  updateLandingSettings,
  updatePartner as updatePartnerRequest,
  updateTestimonial as updateTestimonialRequest,
  type WithId,
} from '@/services/contentService'
import type { CatalogItem, Category, LandingContent, LandingSettings, Partner, Testimonial } from '@/types/content'

type AdminContentState = {
  landing: LandingSettings | null
  categories: WithId<Category>[]
  catalog: WithId<CatalogItem>[]
  testimonials: WithId<Testimonial>[]
  partners: WithId<Partner>[]
}

const initialState: AdminContentState = {
  landing: null,
  categories: [],
  catalog: [],
  testimonials: [],
  partners: [],
}

export const useAdminContent = () => {
  const [state, setState] = useState<AdminContentState>(initialState)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    const unsubLanding = listenLandingSettings((landing) => {
      setState((prev) => ({ ...prev, landing }))
      setLoading(false)
    })

    const unsubCategories = listenCategories((categories) => {
      setState((prev) => ({ ...prev, categories }))
    })

    const unsubCatalog = listenCatalog((catalog) => {
      setState((prev) => ({ ...prev, catalog }))
    })

    const unsubTestimonials = listenTestimonials((testimonials) => {
      setState((prev) => ({ ...prev, testimonials }))
    })

    const unsubPartners = listenPartners((partners) => {
      setState((prev) => ({ ...prev, partners }))
    })

    return () => {
      unsubLanding()
      unsubCategories()
      unsubCatalog()
      unsubTestimonials()
      unsubPartners()
    }
  }, [])

  const landingContent = useMemo<LandingContent | null>(() => {
    if (!state.landing) return null
    return {
      hero: state.landing.hero,
      categories: state.categories,
      featured: state.catalog,
      testimonials: state.testimonials,
      partners: state.partners,
      cta: state.landing.cta,
    }
  }, [state.landing, state.categories, state.catalog, state.partners, state.testimonials])

  const handleError = (err: unknown) => {
    console.error(err)
    if (err instanceof Error) {
      setError(err.message)
    } else {
      setError('Ocurrió un error al sincronizar los cambios.')
    }
  }

  const mutations = {
    saveLanding: async (content: LandingSettings) => {
      try {
        await updateLandingSettings(content)
        setError(null)
      } catch (err) {
        handleError(err)
      }
    },
    addCategory: async (payload: Omit<Category, 'id'>) => {
      try {
        await createCategoryRequest(payload)
        setError(null)
      } catch (err) {
        handleError(err)
      }
    },
    updateCategory: async (id: string, payload: Partial<Omit<Category, 'id'>>) => {
      try {
        await updateCategoryRequest(id, payload)
        setError(null)
      } catch (err) {
        handleError(err)
      }
    },
    removeCategory: async (id: string) => {
      try {
        await deleteCategoryRequest(id)
        setError(null)
      } catch (err) {
        handleError(err)
      }
    },
    addCatalogItem: async (payload: Omit<CatalogItem, 'id'>) => {
      try {
        await createCatalogItemRequest(payload)
        setError(null)
      } catch (err) {
        handleError(err)
      }
    },
    updateCatalogItem: async (id: string, payload: Partial<Omit<CatalogItem, 'id'>>) => {
      try {
        await updateCatalogItemRequest(id, payload)
        setError(null)
      } catch (err) {
        handleError(err)
      }
    },
    removeCatalogItem: async (id: string) => {
      try {
        await deleteCatalogItemRequest(id)
        setError(null)
      } catch (err) {
        handleError(err)
      }
    },
    addTestimonial: async (payload: Omit<Testimonial, 'id'>) => {
      try {
        await createTestimonialRequest(payload)
        setError(null)
      } catch (err) {
        handleError(err)
      }
    },
    updateTestimonial: async (id: string, payload: Partial<Omit<Testimonial, 'id'>>) => {
      try {
        await updateTestimonialRequest(id, payload)
        setError(null)
      } catch (err) {
        handleError(err)
      }
    },
    removeTestimonial: async (id: string) => {
      try {
        await deleteTestimonialRequest(id)
        setError(null)
      } catch (err) {
        handleError(err)
      }
    },
    addPartner: async (payload: Omit<Partner, 'id'>) => {
      try {
        await createPartnerRequest(payload)
        setError(null)
      } catch (err) {
        handleError(err)
      }
    },
    updatePartner: async (id: string, payload: Partial<Omit<Partner, 'id'>>) => {
      try {
        await updatePartnerRequest(id, payload)
        setError(null)
      } catch (err) {
        handleError(err)
      }
    },
    removePartner: async (id: string) => {
      try {
        await deletePartnerRequest(id)
        setError(null)
      } catch (err) {
        handleError(err)
      }
    },
  }

  return {
    loading,
    error,
    content: state,
    landingContent,
    landingSettings: state.landing,
    ...mutations,
  }
}
