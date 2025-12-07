"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Package, TrendingDown, TrendingUp, Edit, Trash2 } from "lucide-react"

type Product = {
  id: string
  name: string
  description: string
  sku: string
  price: number
  stock: number
  minStock: number
  category: string
}

type Movement = {
  id: string
  date: string
  productName: string
  type: "entrada" | "salida"
  quantity: number
  previousStock: number
  newStock: number
  note: string
}

export default function InventorySystem() {
  const [products, setProducts] = useState<Product[]>([
    {
      id: "1",
      name: "Camiseta Negra",
      description: "Camiseta de algodón 100%",
      sku: "CAM-M-001",
      price: 75,
      stock: 20,
      minStock: 5,
      category: "Ropa",
    },
    {
      id: "2",
      name: "Gorra Roja",
      description: "Gorra deportiva ajustable",
      sku: "GOR-U-002",
      price: 55,
      stock: 3,
      minStock: 3,
      category: "Accesorios",
    },
  ])

  const [movements, setMovements] = useState<Movement[]>([
    {
      id: "1",
      date: "2025-01-15",
      productName: "Camiseta Negra",
      type: "entrada",
      quantity: 10,
      previousStock: 20,
      newStock: 30,
      note: "Reposición de inventario",
    },
    {
      id: "2",
      date: "2025-01-16",
      productName: "Gorra Roja",
      type: "salida",
      quantity: 2,
      previousStock: 10,
      newStock: 8,
      note: "Venta al cliente",
    },
  ])

  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [productForm, setProductForm] = useState({
    name: "",
    description: "",
    sku: "",
    price: "",
    stock: "",
    minStock: "",
    category: "",
  })

  const [movementForm, setMovementForm] = useState({
    productId: "",
    type: "entrada" as "entrada" | "salida",
    quantity: "",
    note: "",
  })

  const handleCreateProduct = () => {
    const newProduct: Product = {
      id: Date.now().toString(),
      name: productForm.name,
      description: productForm.description,
      sku: productForm.sku,
      price: Number.parseFloat(productForm.price),
      stock: Number.parseInt(productForm.stock),
      minStock: Number.parseInt(productForm.minStock),
      category: productForm.category,
    }
    setProducts([...products, newProduct])
    resetProductForm()
  }

  const handleUpdateProduct = () => {
    if (!editingProduct) return
    setProducts(
      products.map((p) =>
        p.id === editingProduct.id
          ? {
              ...editingProduct,
              ...productForm,
              price: Number.parseFloat(productForm.price),
              stock: Number.parseInt(productForm.stock),
              minStock: Number.parseInt(productForm.minStock),
            }
          : p,
      ),
    )
    resetProductForm()
  }

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter((p) => p.id !== id))
  }

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product)
    setProductForm({
      name: product.name,
      description: product.description,
      sku: product.sku,
      price: product.price.toString(),
      stock: product.stock.toString(),
      minStock: product.minStock.toString(),
      category: product.category,
    })
  }

  const resetProductForm = () => {
    setEditingProduct(null)
    setProductForm({
      name: "",
      description: "",
      sku: "",
      price: "",
      stock: "",
      minStock: "",
      category: "",
    })
  }

  const handleRegisterMovement = () => {
    const product = products.find((p) => p.id === movementForm.productId)
    if (!product) return

    const quantity = Number.parseInt(movementForm.quantity)
    const newStock = movementForm.type === "entrada" ? product.stock + quantity : product.stock - quantity

    const newMovement: Movement = {
      id: Date.now().toString(),
      date: new Date().toISOString().split("T")[0],
      productName: product.name,
      type: movementForm.type,
      quantity,
      previousStock: product.stock,
      newStock,
      note: movementForm.note,
    }

    setMovements([newMovement, ...movements])
    setProducts(products.map((p) => (p.id === movementForm.productId ? { ...p, stock: newStock } : p)))

    setMovementForm({
      productId: "",
      type: "entrada",
      quantity: "",
      note: "",
    })
  }

  return (
    <div className="min-h-screen bg-background dark">
      {/* Header */}
      <header className="border-b border-border/40 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <Package className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold text-balance">Sistema de Inventarios para Emprendedores</h1>
              <p className="text-sm text-muted-foreground">Proyecto de Innovación Web – Universidad Da Vinci</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="products" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="products">Productos</TabsTrigger>
            <TabsTrigger value="movements">Movimientos</TabsTrigger>
          </TabsList>

          {/* Products Module */}
          <TabsContent value="products" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Products Table */}
              <Card className="lg:col-span-2 border-border/50 shadow-lg">
                <CardHeader>
                  <CardTitle>Tabla de Productos</CardTitle>
                  <CardDescription>Gestiona tu inventario de productos</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border border-border/50">
                    <Table>
                      <TableHeader>
                        <TableRow className="hover:bg-muted/50">
                          <TableHead>Nombre</TableHead>
                          <TableHead>SKU</TableHead>
                          <TableHead>Precio</TableHead>
                          <TableHead>Stock</TableHead>
                          <TableHead>Stock Mín.</TableHead>
                          <TableHead>Categoría</TableHead>
                          <TableHead className="text-right">Acciones</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {products.map((product) => (
                          <TableRow key={product.id} className="hover:bg-muted/30">
                            <TableCell className="font-medium">{product.name}</TableCell>
                            <TableCell>
                              <Badge variant="outline">{product.sku}</Badge>
                            </TableCell>
                            <TableCell>Q{product.price}</TableCell>
                            <TableCell>
                              <span className={product.stock <= product.minStock ? "text-red-500 font-bold" : ""}>
                                {product.stock}
                              </span>
                            </TableCell>
                            <TableCell>{product.minStock}</TableCell>
                            <TableCell>
                              <Badge variant="secondary">{product.category}</Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end gap-2">
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleEditProduct(product)}
                                  className="h-8 w-8 p-0"
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleDeleteProduct(product.id)}
                                  className="h-8 w-8 p-0 text-destructive-foreground hover:text-destructive-foreground hover:bg-destructive/20"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>

              {/* Product Form */}
              <Card className="border-border/50 shadow-lg">
                <CardHeader>
                  <CardTitle>{editingProduct ? "Editar Producto" : "Crear Producto"}</CardTitle>
                  <CardDescription>
                    {editingProduct ? "Actualiza los datos del producto" : "Añade un nuevo producto al inventario"}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nombre</Label>
                    <Input
                      id="name"
                      value={productForm.name}
                      onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                      placeholder="Ej: Camiseta Negra"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Descripción</Label>
                    <Textarea
                      id="description"
                      value={productForm.description}
                      onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                      placeholder="Descripción del producto"
                      rows={3}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sku">SKU</Label>
                    <Input
                      id="sku"
                      value={productForm.sku}
                      onChange={(e) => setProductForm({ ...productForm, sku: e.target.value })}
                      placeholder="Ej: CAM-M-001"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="price">Precio (Q)</Label>
                      <Input
                        id="price"
                        type="number"
                        value={productForm.price}
                        onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                        placeholder="0"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="stock">Stock Inicial</Label>
                      <Input
                        id="stock"
                        type="number"
                        value={productForm.stock}
                        onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                        placeholder="0"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="minStock">Stock Mínimo</Label>
                    <Input
                      id="minStock"
                      type="number"
                      value={productForm.minStock}
                      onChange={(e) => setProductForm({ ...productForm, minStock: e.target.value })}
                      placeholder="0"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">Categoría</Label>
                    <Select
                      value={productForm.category}
                      onValueChange={(value) => setProductForm({ ...productForm, category: value })}
                    >
                      <SelectTrigger id="category">
                        <SelectValue placeholder="Selecciona una categoría" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Ropa">Ropa</SelectItem>
                        <SelectItem value="Accesorios">Accesorios</SelectItem>
                        <SelectItem value="Calzado">Calzado</SelectItem>
                        <SelectItem value="Electrónica">Electrónica</SelectItem>
                        <SelectItem value="Hogar">Hogar</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex gap-2 pt-4">
                    {editingProduct ? (
                      <>
                        <Button
                          onClick={handleUpdateProduct}
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                        >
                          Guardar Cambios
                        </Button>
                        <Button onClick={resetProductForm} variant="outline">
                          Cancelar
                        </Button>
                      </>
                    ) : (
                      <Button
                        onClick={handleCreateProduct}
                        className="w-full bg-green-600 hover:bg-green-700 text-white"
                      >
                        Crear Producto
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Movements Module */}
          <TabsContent value="movements" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Movements History */}
              <Card className="lg:col-span-2 border-border/50 shadow-lg">
                <CardHeader>
                  <CardTitle>Historial de Movimientos</CardTitle>
                  <CardDescription>Registro de entradas y salidas de inventario</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border border-border/50">
                    <Table>
                      <TableHeader>
                        <TableRow className="hover:bg-muted/50">
                          <TableHead>Fecha</TableHead>
                          <TableHead>Producto</TableHead>
                          <TableHead>Tipo</TableHead>
                          <TableHead>Cantidad</TableHead>
                          <TableHead>Stock Anterior</TableHead>
                          <TableHead>Stock Nuevo</TableHead>
                          <TableHead>Nota</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {movements.map((movement) => (
                          <TableRow key={movement.id} className="hover:bg-muted/30">
                            <TableCell>{movement.date}</TableCell>
                            <TableCell className="font-medium">{movement.productName}</TableCell>
                            <TableCell>
                              {movement.type === "entrada" ? (
                                <Badge className="bg-green-600 hover:bg-green-700 text-white">
                                  <TrendingUp className="mr-1 h-3 w-3" />
                                  Entrada
                                </Badge>
                              ) : (
                                <Badge className="bg-red-600 hover:bg-red-700 text-white">
                                  <TrendingDown className="mr-1 h-3 w-3" />
                                  Salida
                                </Badge>
                              )}
                            </TableCell>
                            <TableCell className="font-bold">{movement.quantity}</TableCell>
                            <TableCell>{movement.previousStock}</TableCell>
                            <TableCell className="font-bold">{movement.newStock}</TableCell>
                            <TableCell className="text-muted-foreground">{movement.note}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>

              {/* Movement Form */}
              <Card className="border-border/50 shadow-lg">
                <CardHeader>
                  <CardTitle>Registrar Movimiento</CardTitle>
                  <CardDescription>Añade entradas o salidas de inventario</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="product">Producto</Label>
                    <Select
                      value={movementForm.productId}
                      onValueChange={(value) => setMovementForm({ ...movementForm, productId: value })}
                    >
                      <SelectTrigger id="product">
                        <SelectValue placeholder="Selecciona un producto" />
                      </SelectTrigger>
                      <SelectContent>
                        {products.map((product) => (
                          <SelectItem key={product.id} value={product.id}>
                            {product.name} (Stock: {product.stock})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="movementType">Tipo de Movimiento</Label>
                    <Select
                      value={movementForm.type}
                      onValueChange={(value: "entrada" | "salida") => setMovementForm({ ...movementForm, type: value })}
                    >
                      <SelectTrigger id="movementType">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="entrada">
                          <div className="flex items-center">
                            <TrendingUp className="mr-2 h-4 w-4 text-green-600" />
                            Entrada
                          </div>
                        </SelectItem>
                        <SelectItem value="salida">
                          <div className="flex items-center">
                            <TrendingDown className="mr-2 h-4 w-4 text-red-600" />
                            Salida
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="quantity">Cantidad</Label>
                    <Input
                      id="quantity"
                      type="number"
                      value={movementForm.quantity}
                      onChange={(e) => setMovementForm({ ...movementForm, quantity: e.target.value })}
                      placeholder="0"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="note">Nota o Comentario</Label>
                    <Textarea
                      id="note"
                      value={movementForm.note}
                      onChange={(e) => setMovementForm({ ...movementForm, note: e.target.value })}
                      placeholder="Ej: Venta al cliente, Reposición de inventario..."
                      rows={4}
                    />
                  </div>

                  <Button
                    onClick={handleRegisterMovement}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    disabled={!movementForm.productId || !movementForm.quantity}
                  >
                    Registrar Movimiento
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-card/50 backdrop-blur-sm mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col items-center justify-center gap-2 text-center">
            <p className="text-sm text-muted-foreground">Desarrollado como prototipo v0</p>
            <p className="text-sm font-medium">Autor: Walter Gonzalez</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
