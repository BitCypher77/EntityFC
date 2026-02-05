import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { getPosts } from '@/lib/db/cms'
import Link from 'next/link'
import Image from 'next/image'

export const metadata = {
  title: 'Fashion Blog | EntityFashionCloset',
  description: 'Latest fashion insights, styling tips, and luxury trends from EntityFashionCloset.',
}

export default async function Blog() {
  let posts = []
  
  try {
    const result = await getPosts(12)
    posts = result.posts || []
  } catch (error) {
    console.error('Failed to fetch posts:', error)
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      <section className="py-24 md:py-32">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="mb-16">
            <h1 className="text-6xl md:text-7xl font-light mb-6 text-balance">Fashion Blog</h1>
            <p className="text-xl text-foreground/70">Styling tips, trend analysis, and luxury fashion insights from our experts.</p>
          </div>

          {posts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-foreground/70 mb-6">No blog posts yet. Check back soon for fashion insights and styling tips.</p>
              <Link href="/admin/cms/posts" className="text-[#FF1493] hover:underline">Create First Post →</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post: any) => (
                <Link key={post.id} href={`/blog/${post.slug}`}>
                  <article className="group cursor-pointer">
                    {post.featured_image && (
                      <div className="relative h-64 mb-4 overflow-hidden rounded-lg bg-secondary">
                        <Image
                          src={post.featured_image || "/placeholder.svg"}
                          alt={post.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <h3 className="text-xl font-light mb-2 group-hover:text-[#FF1493] transition">{post.title}</h3>
                    <p className="text-sm text-foreground/60 mb-3">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-sm text-foreground/50">
                      <span>{new Date(post.published_at).toLocaleDateString()}</span>
                      <span className="text-[#FF1493]">Read →</span>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
