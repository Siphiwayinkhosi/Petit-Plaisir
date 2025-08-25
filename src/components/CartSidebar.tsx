import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import QuantitySelector from './QuantitySelector';
import { Link } from 'react-router-dom';

const CartSidebar: React.FC = () => {
  const { items, isOpen, total, itemCount, closeCart, removeItem, updateQuantity, clearCart } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Hintergrund */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-secondary/50 backdrop-blur-sm z-40"
            onClick={closeCart}
          />

          {/* Seitenleiste */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-card border-l border-border shadow-luxury z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-luxury rounded-full flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4 text-secondary" />
                </div>
                <div>
                  <h2 className="text-xl font-serif font-bold text-foreground">Ihr Warenkorb</h2>
                  <p className="text-sm text-muted-foreground">
                    {itemCount} {itemCount === 1 ? 'Artikel' : 'Artikel'}
                  </p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={closeCart}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Warenkorb-Inhalte */}
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                    <ShoppingBag className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-medium text-foreground mb-2">Ihr Warenkorb ist leer</h3>
                  <p className="text-muted-foreground mb-6">
                    Entdecken Sie unsere luxuriösen Meal Boxen, um Artikel zum Warenkorb hinzuzufügen.
                  </p>
                  <Button 
                    className="bg-gradient-luxury hover:shadow-luxury transition-luxury"
                    asChild
                    onClick={closeCart}
                  >
                    <Link to="/meal-boxes">Meal Boxen ansehen</Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="flex items-start space-x-4 p-4 bg-muted/30 rounded-lg border border-border/50"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-md shadow-soft"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-foreground truncate">{item.name}</h4>
                        <p className="text-sm text-muted-foreground">€{item.price.toFixed(2)} pro Stück</p>
                        <div className="flex items-center justify-between mt-3">
                          <QuantitySelector
                            quantity={item.quantity}
                            onQuantityChange={(quantity) => updateQuantity(item.id, quantity)}
                            size="sm"
                          />
                          <div className="flex items-center space-x-2">
                            <span className="font-medium text-primary">
                              €{(item.price * item.quantity).toFixed(2)}
                            </span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                              onClick={() => removeItem(item.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-border p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-medium text-foreground">Gesamt</span>
                  <span className="text-2xl font-bold text-primary">€{total.toFixed(2)}</span>
                </div>
                
                <div className="space-y-3">
                  <Button 
                    className="w-full bg-gradient-luxury hover:shadow-luxury transition-luxury font-medium"
                    size="lg"
                    asChild
                    onClick={closeCart}
                  >
                    <Link to="/checkout">
                      <CreditCard className="w-4 h-4 mr-2" />
                      Zur Kasse
                    </Link>
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={clearCart}
                  >
                    Warenkorb leeren
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartSidebar;
