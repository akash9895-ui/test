"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/hooks/use-cart"
import { CreditCard, Shield, ArrowLeft, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function CheckoutPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState("card")
  const { cart, getCartTotal, getCartCount, clearCart } = useCart()

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const handlePayment = async () => {
    setIsProcessing(true)
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false)
      clearCart()
      // Redirect to success page or show success message
    }, 3000)
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
        <Header />
        <div className="pt-32 pb-20">
          <div className="container mx-auto px-4 text-center">
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm max-w-md mx-auto">
              <CardContent className="p-8">
                <div className="text-6xl mb-4">🛒</div>
                <h2 className="text-2xl font-bold text-white mb-4">Your cart is empty</h2>
                <p className="text-slate-400 mb-6">Add some items to your cart before checking out</p>
                <Link href="/store">
                  <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Store
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      <Header />

      <div className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-white mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Checkout
                </span>
              </h1>
              <p className="text-slate-300">Complete your purchase securely</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {/* Order Summary */}
              <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Order Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg">
                        <div>
                          <h3 className="text-white font-medium">{item.name}</h3>
                          <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/50 text-xs">{item.type}</Badge>
                          {item.quantity && item.quantity > 1 && (
                            <span className="text-slate-400 text-sm ml-2">x{item.quantity}</span>
                          )}
                        </div>
                        <span className="text-white font-semibold">
                          ${(item.price * (item.quantity || 1)).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Separator className="my-6 bg-slate-600" />

                  <div className="space-y-2">
                    <div className="flex justify-between text-slate-300">
                      <span>Subtotal ({getCartCount()} items)</span>
                      <span>${getCartTotal().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Processing Fee</span>
                      <span>$0.00</span>
                    </div>
                    <Separator className="bg-slate-600" />
                    <div className="flex justify-between text-xl font-bold text-white">
                      <span>Total</span>
                      <span>${getCartTotal().toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                    <div className="flex items-center space-x-2 text-green-400">
                      <CheckCircle className="h-4 w-4" />
                      <span className="text-sm">Instant delivery upon payment confirmation</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Form */}
              <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Payment Information</CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Payment Method Selection */}
                  <div className="mb-6">
                    <Label className="text-slate-300 mb-3 block">Payment Method</Label>
                    <div className="grid grid-cols-2 gap-4">
                      <Button
                        variant={paymentMethod === "card" ? "default" : "outline"}
                        onClick={() => setPaymentMethod("card")}
                        className={`${
                          paymentMethod === "card"
                            ? "bg-gradient-to-r from-blue-600 to-cyan-600"
                            : "border-slate-600 text-slate-300 hover:bg-slate-700"
                        }`}
                      >
                        <CreditCard className="mr-2 h-4 w-4" />
                        Card
                      </Button>
                      <Button
                        variant={paymentMethod === "paypal" ? "default" : "outline"}
                        onClick={() => setPaymentMethod("paypal")}
                        className={`${
                          paymentMethod === "paypal"
                            ? "bg-gradient-to-r from-blue-600 to-cyan-600"
                            : "border-slate-600 text-slate-300 hover:bg-slate-700"
                        }`}
                      >
                        PayPal
                      </Button>
                    </div>
                  </div>

                  {paymentMethod === "card" && (
                    <form className="space-y-4">
                      <div>
                        <Label htmlFor="email" className="text-slate-300">
                          Email Address
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your@email.com"
                          className="bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-blue-500"
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="minecraft-username" className="text-slate-300">
                          Minecraft Username
                        </Label>
                        <Input
                          id="minecraft-username"
                          type="text"
                          placeholder="Your Minecraft username"
                          className="bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-blue-500"
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="card-number" className="text-slate-300">
                          Card Number
                        </Label>
                        <Input
                          id="card-number"
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          className="bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-blue-500"
                          required
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="expiry" className="text-slate-300">
                            Expiry Date
                          </Label>
                          <Input
                            id="expiry"
                            type="text"
                            placeholder="MM/YY"
                            className="bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-blue-500"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="cvc" className="text-slate-300">
                            CVC
                          </Label>
                          <Input
                            id="cvc"
                            type="text"
                            placeholder="123"
                            className="bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-blue-500"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="cardholder-name" className="text-slate-300">
                          Cardholder Name
                        </Label>
                        <Input
                          id="cardholder-name"
                          type="text"
                          placeholder="John Doe"
                          className="bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-blue-500"
                          required
                        />
                      </div>
                    </form>
                  )}

                  {paymentMethod === "paypal" && (
                    <div className="text-center py-8">
                      <div className="text-6xl mb-4">💳</div>
                      <p className="text-slate-300 mb-4">You will be redirected to PayPal to complete your payment</p>
                    </div>
                  )}

                  <div className="mt-6 p-4 bg-slate-700/50 rounded-lg">
                    <div className="flex items-center space-x-2 text-slate-300 text-sm">
                      <Shield className="h-4 w-4 text-green-400" />
                      <span>Your payment information is encrypted and secure</span>
                    </div>
                  </div>

                  <div className="flex space-x-4 mt-8">
                    <Link href="/store" className="flex-1">
                      <Button
                        variant="outline"
                        className="w-full border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent"
                      >
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Store
                      </Button>
                    </Link>
                    <Button
                      onClick={handlePayment}
                      disabled={isProcessing}
                      className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold"
                    >
                      {isProcessing ? "Processing..." : `Pay $${getCartTotal().toFixed(2)}`}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
