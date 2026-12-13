'use client';
import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Field,
  FieldGroup,
  FieldSet,
  FieldLabel,
  FieldError,
} from '@/components/ui/field';
import { User, Mail, Loader2, MailCheck, ArrowLeft } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { SignInInput, signInSchema } from '../../schemas/sign-in';
import { handleMagicLink } from '../../actions/sign-in';
const Form = () => {
  const [loading, startTransition] = useTransition();
  const [send, setSend] = useState(false);
  const [mail, setMail] = useState('');
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInInput>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: '',
    },
  });
  const onSubmit = (data: SignInInput) => {
    startTransition(async () => {
      try {
        const { error } = await handleMagicLink(data);
        if (error) {
          toast.error(error);
          return;
        }
        setSend(true);
        setMail(data.email);
      } catch {
        toast.error('Something went wrong. Please try again.');
      }
    });
  };
  if (send) {
    return (
      <Card className="w-full rounded-none p-6">
        <CardHeader className="items-center text-center">
          <MailCheck className="h-14 w-14 text-green-600" />
          <CardTitle className="text-xl">Check your email</CardTitle>
          <p className="text-sm text-muted-foreground">
            We&apos;ve sent a sign-in link to:
          </p>
          <p className="font-medium break-all">{mail}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-center text-sm text-muted-foreground">
            Please check your inbox and click the link to sign in to your
            account.
          </p>
          <Button
            variant="outline"
            type="button"
            className="w-full rounded-none"
            onClick={() => setSend(false)}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to sign in
          </Button>
        </CardContent>
      </Card>
    );
  }
  return (
    <Card className="w-full rounded-none p-6">
      <CardHeader>
        <CardAction className="text-2xl font-bold">
          <User size={48} />
        </CardAction>
        <CardTitle>Enter your email below to login to your account</CardTitle>
      </CardHeader>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <CardContent className="space-y-4 py-6 p-4">
          <FieldSet disabled={loading}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email..."
                  {...register('email')}
                  className="h-12 rounded-none"
                />
                <FieldError>{errors.email?.message}</FieldError>
              </Field>
            </FieldGroup>
          </FieldSet>
          <Separator className="my-6" />
          <Button
            type="submit"
            disabled={loading}
            className="w-full h-12 rounded-none hover:cursor-pointer"
          >
            {loading ? (
              <>
                Sending...
                <Loader2 />
              </>
            ) : (
              <>
                Send Magic Link
                <Mail />
              </>
            )}
          </Button>
        </CardContent>
      </form>
    </Card>
  );
};
export default Form;
