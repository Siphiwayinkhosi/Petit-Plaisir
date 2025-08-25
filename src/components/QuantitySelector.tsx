import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface QuantitySelectorProps {
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
}

const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  onQuantityChange,
  min = 1,
  max = 99,
  size = 'md'
}) => {
  const handleDecrease = () => {
    if (quantity > min) {
      onQuantityChange(quantity - 1);
    }
  };

  const handleIncrease = () => {
    if (quantity < max) {
      onQuantityChange(quantity + 1);
    }
  };

  const sizeClasses = {
    sm: 'h-8 w-8 text-sm',
    md: 'h-10 w-10 text-base',
    lg: 'h-12 w-12 text-lg'
  };

  const inputClasses = {
    sm: 'h-8 w-16 text-sm',
    md: 'h-10 w-20 text-base',
    lg: 'h-12 w-24 text-lg'
  };

  return (
    <div className="flex items-center space-x-2">
      <Button
        variant="outline"
        size="icon"
        aria-label="Menge verringern"
        className={`${sizeClasses[size]} border-border hover:bg-accent hover:text-accent-foreground transition-luxury`}
        onClick={handleDecrease}
        disabled={quantity <= min}
      >
        <Minus className={`${size === 'sm' ? 'h-3 w-3' : size === 'md' ? 'h-4 w-4' : 'h-5 w-5'}`} />
      </Button>
      
      <div className={`${inputClasses[size]} flex items-center justify-center border border-border rounded-md bg-background text-center font-medium`}>
        {quantity}
      </div>
      
      <Button
        variant="outline"
        size="icon"
        aria-label="Menge erhöhen"
        className={`${sizeClasses[size]} border-border hover:bg-accent hover:text-accent-foreground transition-luxury`}
        onClick={handleIncrease}
        disabled={quantity >= max}
      >
        <Plus className={`${size === 'sm' ? 'h-3 w-3' : size === 'md' ? 'h-4 w-4' : 'h-5 w-5'}`} />
      </Button>
    </div>
  );
};

export default QuantitySelector;
