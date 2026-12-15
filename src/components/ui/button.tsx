import type { ComponentProps } from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

const styles = cva('button inline-flex items-center justify-center gap-2', {
  variants: { variant: { primary: 'primary', secondary: 'secondary', danger: 'danger' } },
  defaultVariants: { variant: 'primary' },
})
export function Button({ asChild, variant, className, ...props }: ComponentProps<'button'> &
  VariantProps<typeof styles> & { asChild?: boolean }) {
  const Component = asChild ? Slot : 'button'
  return <Component className={styles({ variant, className })} {...props} />
}
