export default function AdminAccessPage() {
  return (
    <main className="min-h-screen bg-background py-16">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-card border border-border rounded-lg p-8">
          <h1 className="text-4xl font-serif font-light mb-6">EntityFashionCloset Admin</h1>
          
          <div className="space-y-6">
            <section>
              <h2 className="text-2xl font-serif mb-4">How to Access Admin Dashboard</h2>
              <ol className="list-decimal list-inside space-y-3 text-foreground/80">
                <li className="ml-4">
                  <span className="font-medium">Sign up or log in</span> to your account at <code className="bg-muted px-2 py-1 rounded">/auth/sign-up</code>
                </li>
                <li className="ml-4">
                  <span className="font-medium">Navigate to admin</span> by going to <code className="bg-muted px-2 py-1 rounded">/admin</code> or using admin navigation (if available in your account)
                </li>
                <li className="ml-4">
                  <span className="font-medium">To enable admin access:</span> Contact support or manually update your profile role in Supabase dashboard:
                  <ul className="list-disc list-inside ml-8 mt-2 space-y-1">
                    <li>Go to Supabase Dashboard</li>
                    <li>Navigate to Tables → <code className="bg-muted px-2 py-1 rounded text-sm">profiles</code></li>
                    <li>Find your user record</li>
                    <li>Set the <code className="bg-muted px-2 py-1 rounded text-sm">role</code> field to <code className="bg-muted px-2 py-1 rounded text-sm">'admin'</code></li>
                  </ul>
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-2xl font-serif mb-4">Admin Dashboard Features</h2>
              <div className="space-y-3 text-foreground/80">
                <div>
                  <h3 className="font-medium text-foreground">📊 Analytics</h3>
                  <p>Real-time revenue tracking, order metrics, and business intelligence</p>
                </div>
                <div>
                  <h3 className="font-medium text-foreground">📦 Inventory Management</h3>
                  <p>Track stock levels, manage SKUs, and set low-stock alerts</p>
                </div>
                <div>
                  <h3 className="font-medium text-foreground">🚚 Order Fulfillment</h3>
                  <p>Process orders, manage shipping, and track delivery status</p>
                </div>
                <div>
                  <h3 className="font-medium text-foreground">👥 Seller Management</h3>
                  <p>Onboard sellers, track commissions, and manage payouts</p>
                </div>
                <div>
                  <h3 className="font-medium text-foreground">💬 Customer Support</h3>
                  <p>Handle tickets, manage refunds, and respond to inquiries</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-serif mb-4">Quick Links</h2>
              <div className="space-y-2">
                <a href="/admin" className="block p-3 bg-muted hover:bg-muted/80 rounded transition-colors">
                  → Go to Admin Dashboard
                </a>
                <a href="/auth/login" className="block p-3 bg-muted hover:bg-muted/80 rounded transition-colors">
                  → Sign In
                </a>
                <a href="/" className="block p-3 bg-muted hover:bg-muted/80 rounded transition-colors">
                  → Back to Store
                </a>
              </div>
            </section>

            <section className="bg-muted p-4 rounded border border-border">
              <p className="text-sm text-foreground/70">
                <strong>Note:</strong> The admin dashboard is protected and requires authentication. Only users with the admin role can access it. Currently, you must manually set your role to 'admin' in the Supabase database to enable access.
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  )
}
