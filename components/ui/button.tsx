import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium ' +
    'transition-all duration-200 outline-none ' +
    'focus-visible:ring-2 focus-visible:ring-primary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background ' +
    'disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] ' +
    '[&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default:
          'bg-foreground text-background hover:bg-foreground/90 shadow-glass-sm',
        primary:
          'bg-gradient-aurora text-white shadow-aurora hover:shadow-[0_0_80px_-10px_hsl(217_98%_71%/0.7)] bg-[length:200%_200%] hover:bg-[position:100%_50%]',
        secondary:
          'bg-white/[0.06] text-foreground border border-white/10 backdrop-blur-xl hover:bg-white/[0.12] hover:border-white/20',
        outline:
          'border border-border bg-transparent text-foreground hover:bg-muted/40 hover:border-muted-foreground/30',
        ghost: 'text-foreground hover:bg-muted/40',
        gold:
          'bg-gold text-background hover:bg-gold/90 shadow-gold',
        destructive:
          'bg-destructive text-background hover:bg-destructive/90',
        link: 'text-primary underline-offset-4 hover:underline rounded',
      },
      size: {
        sm: 'h-9 px-4',
        default: 'h-11 px-6',
        lg: 'h-13 px-8 text-base',
        xl: 'h-14 px-10 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = 'Button';

export { Button, buttonVariants };
