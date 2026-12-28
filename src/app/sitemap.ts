import { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/posts'

// Última vez que cambió el contenido de las páginas fijas. Se actualiza a mano al
// tocarlas: con la fecha del despliegue, cada artículo nuevo decía a Google que
// también habían cambiado la portada y los servicios.
const PAGINAS_ACTUALIZADAS = new Date('2026-10-16T12:00:00+02:00')

const fechaDe = (post: { frontmatter: { fecha?: string; fecha_modificacion?: string } }) =>
    new Date(`${post.frontmatter.fecha_modificacion ?? post.frontmatter.fecha}T12:00:00+02:00`)

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = 'https://www.thiasa.es'
    const allPosts = await getAllPosts()
    const posts = allPosts.map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: fechaDe(post),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
    }))

    const ultimoArticulo = new Date(Math.max(...allPosts.map((post) => fechaDe(post).getTime())))

    return [
        {
            url: baseUrl,
            lastModified: PAGINAS_ACTUALIZADAS,
            changeFrequency: 'weekly',
            priority: 1,
        },
        {
            url: `${baseUrl}/contacto`,
            lastModified: PAGINAS_ACTUALIZADAS,
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/proyectos`,
            lastModified: new Date('2026-09-12T12:00:00+02:00'),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/sobre-nosotros`,
            lastModified: PAGINAS_ACTUALIZADAS,
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/servicios/reformas-integrales`,
            lastModified: PAGINAS_ACTUALIZADAS,
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/servicios/reformas-banos-cocinas`,
            lastModified: PAGINAS_ACTUALIZADAS,
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/servicios/instalaciones-electricas-fontaneria`,
            lastModified: PAGINAS_ACTUALIZADAS,
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/servicios/carpinteria-madera-aluminio`,
            lastModified: PAGINAS_ACTUALIZADAS,
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/servicios/pintura-pladur-albanileria`,
            lastModified: PAGINAS_ACTUALIZADAS,
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/servicios/reformas-locales-comerciales`,
            lastModified: PAGINAS_ACTUALIZADAS,
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/blog`,
            lastModified: ultimoArticulo,
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        ...posts,
        // Las páginas legales llevan robots:{ index: false }. Listarlas aquí
        // enviaría a Google la señal contraria.
    ]
}
