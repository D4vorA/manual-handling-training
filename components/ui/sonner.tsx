'use client';

import { useTheme } from 'next-themes';
import { Toaster as Sonner } from 'sonner';

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = 'system' } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps['theme']}
      className="toaster group"
      duration={4000}
      visibleToasts={4}
      closeButton
      toastOptions={{
        duration: 4000,
        classNames: {
          toast:
            'group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg',
          description: 'group-[.toast]:text-muted-foreground',
          actionButton:
            'group-[.toast]:bg-primary group-[.toast]:text-primary-foreground group-[.toast]:transition-[transform,background-color] group-[.toast]:duration-press group-[.toast]:active:scale-[0.97]',
          cancelButton:
            'group-[.toast]:bg-muted group-[.toast]:text-muted-foreground group-[.toast]:transition-[transform,background-color] group-[.toast]:duration-press group-[.toast]:active:scale-[0.97]',
          closeButton:
            'group-[.toast]:transition-[transform,opacity] group-[.toast]:duration-press group-[.toast]:active:scale-[0.95]',
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
