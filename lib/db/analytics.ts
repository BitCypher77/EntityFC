'use server'

import { retryWithBackoff } from './retry-utils'
import { createClient } from '@/lib/supabase/server'

export async function getDashboardAnalytics() {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    
    const [{ data: ordersData }, { data: productsData }] = await Promise.all([
      supabase.from('orders').select('total_amount, created_at, status'),
      supabase.from('products').select('id, name, price, quantity')
    ])

    const totalRevenue = ordersData?.reduce((sum, order) => sum + (order.total_amount || 0), 0) || 0
    const totalOrders = ordersData?.length || 0
    const totalProducts = productsData?.length || 0

    return {
      totalRevenue,
      totalOrders,
      totalProducts,
      averageOrderValue: totalOrders > 0 ? totalRevenue / totalOrders : 0,
    }
  })
}

export async function getRevenueByMonth(months = 6) {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data } = await supabase
      .from('orders')
      .select('total_amount, created_at')
      .order('created_at', { ascending: false })
      .limit(1000)

    // Group by month
    const revenueByMonth: Record<string, number> = {}
    data?.forEach(order => {
      const date = new Date(order.created_at)
      const monthKey = date.toLocaleString('default', { month: 'short', year: '2-digit' })
      revenueByMonth[monthKey] = (revenueByMonth[monthKey] || 0) + (order.total_amount || 0)
    })

    return revenueByMonth
  })
}

export async function getInventoryStats() {
  return retryWithBackoff(async () => {
    const supabase = await createClient()
    const { data } = await supabase.from('products').select('quantity, price')

    const totalItems = data?.reduce((sum, p) => sum + (p.quantity || 0), 0) || 0
    const totalValue = data?.reduce((sum, p) => sum + ((p.quantity || 0) * (p.price || 0)), 0) || 0

    return { totalItems, totalValue, itemCount: data?.length || 0 }
  })
}
