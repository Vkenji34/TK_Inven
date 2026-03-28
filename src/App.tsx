import { useState, useEffect, useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { RefreshCw, Package, Box, AlertTriangle, Search } from 'lucide-react'

interface Product {
  id: number
  name: string
  stock_count: number
  last_updated: string
}

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || ''
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

const demoData: Product[] = [
  { id: 1, name: 'T-Shirt - Small', stock_count: 50, last_updated: new Date().toISOString() },
  { id: 2, name: 'Jeans - Blue', stock_count: 25, last_updated: new Date().toISOString() },
  { id: 3, name: 'Sneakers - Black', stock_count: 12, last_updated: new Date().toISOString() },
]

function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'normal' | 'low' | 'critical'>('all')

  const isConfigured = SUPABASE_URL.length > 0 && SUPABASE_ANON_KEY.length > 0

  const fetchInventory = async () => {
    setLoading(true)
    setError(null)

    try {
      if (isConfigured) {
        const response = await fetch(`${SUPABASE_URL}/rest/v1/products?select=*&order=id`, {
          headers: {
            'apikey': SUPABASE_ANON_KEY,
            'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
          },
        })
        if (!response.ok) throw new Error('Failed to fetch data')
        const data = await response.json()
        setProducts(data)
      } else {
        console.log('Using demo data - Configure Supabase for live data')
        setProducts(demoData)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      setProducts(demoData)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchInventory()
  }, [])

  const totalProducts = products.length
  const totalStock = products.reduce((sum, p) => sum + p.stock_count, 0)
  const lowStock = products.filter(p => p.stock_count <= 20).length

  const getStockStatus = (stock: number) => {
    if (stock <= 10) return 'critical'
    if (stock <= 20) return 'low'
    return 'normal'
  }

  const formatTimestamp = (isoString: string) => {
    return new Date(isoString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
      const status = getStockStatus(product.stock_count)
      const matchesFilter = statusFilter === 'all' || status === statusFilter
      return matchesSearch && matchesFilter
    })
  }, [products, searchQuery, statusFilter])

  return (
    <div className="min-h-screen bg-background p-6 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">TK</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">TERNAK KLIP</h1>
              <p className="text-sm text-muted-foreground">Inventory Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/15">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-medium text-primary uppercase tracking-wide">
              {isConfigured ? 'Live' : 'Demo'}
            </span>
          </div>
        </header>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Produk
              </CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{totalProducts}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Stok
              </CardTitle>
              <Box className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{totalStock}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Stok Rendah
              </CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{lowStock}</div>
            </CardContent>
          </Card>
        </div>

        {/* Table Section */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Inventory Produk</CardTitle>
            <div className="flex items-center gap-2">
              {/* Search Input */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Cari produk..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 w-48"
                />
              </div>
              {/* Filter Select */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
                className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="all">Semua</option>
                <option value="normal">Normal</option>
                <option value="low">Rendah</option>
                <option value="critical">Kritis</option>
              </select>
              <Button
                variant="outline"
                size="sm"
                onClick={fetchInventory}
                disabled={loading}
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="mb-4 p-3 rounded-lg bg-destructive/15 text-destructive text-sm">
                Error: {error}
              </div>
            )}
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Nama Produk</TableHead>
                  <TableHead>Stok</TableHead>
                  <TableHead>Terakhir Diperbarui</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading && filteredProducts.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                      Memuat data...
                    </TableCell>
                  </TableRow>
                ) : filteredProducts.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                      Tidak ada data produk ditemukan.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredProducts.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell className="font-medium">{product.id}</TableCell>
                      <TableCell>{product.name}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            getStockStatus(product.stock_count) === 'critical' ? 'critical' :
                            getStockStatus(product.stock_count) === 'low' ? 'warning' : 'success'
                          }
                        >
                          {product.stock_count}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {formatTimestamp(product.last_updated)}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Footer */}
        <footer className="text-center text-sm text-muted-foreground">
          <p>TERNAK KLIP Inventory Management System &copy; 2025</p>
        </footer>
      </div>
    </div>
  )
}

export default App