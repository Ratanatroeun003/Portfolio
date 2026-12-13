import { ReactNode } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type AlertMessageProps = {
  title: string;
  description?: string;
  icon?: ReactNode;
  variant?: 'default' | 'destructive';
};

export function AlertMessage({
  title,
  description,
  icon,
  variant = 'default',
}: AlertMessageProps) {
  return (
    <Alert variant={variant}>
      {icon}
      <AlertTitle>{title}</AlertTitle>

      {description && <AlertDescription>{description}</AlertDescription>}
    </Alert>
  );
}
