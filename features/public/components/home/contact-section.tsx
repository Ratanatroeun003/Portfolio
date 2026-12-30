'use client';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { SendTelegramMessage } from '@/features/public/actions/home';
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSet,
  FieldError,
} from '@/components/ui/field';
import { Send } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { ContactSchema, ContactInput } from '@/features/public/schemas/home';
import { useLanguage } from '@/components/language-provider';
import { SectionHeader } from './section-header';
import { contacts } from '@/config/site';
import { MdEmail, MdPhone } from 'react-icons/md';
import { SocialLinks } from './social-links';
const ContactSection = () => {
  const { t } = useLanguage();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(ContactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
      website: '',
    },
  });
  const onSubmit = async (data: ContactInput) => {
    try {
      const res = await SendTelegramMessage(data);
      if (!res.success) {
        toast.error(res.message);
        return;
      }
      toast.success(t.contact.successToast);
      reset();
    } catch {
      toast.error(t.contact.errorToast);
    }
  };
  return (
    <section id="contact" className="w-full px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeader
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          description={t.contact.description}
        />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          <div className="flex flex-col justify-between space-y-6 lg:col-span-2">
            <div className="space-y-4">
              <h3 className="text-xl font-bold tracking-tight">
                {t.contact.infoTitle}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed sm:text-sm">
                {t.contact.infoDescription}
              </p>
            </div>
            <ul className="space-y-4">
              <li>
                <a
                  href={`mailto:${contacts.email}`}
                  className="group flex items-center gap-3 text-sm font-semibold transition-colors hover:text-primary"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <MdEmail className="size-5" />
                  </span>
                  {contacts.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:+855${contacts.phone}`}
                  className="group flex items-center gap-3 text-sm font-semibold transition-colors hover:text-primary"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <MdPhone className="size-5" />
                  </span>
                  +855 {contacts.phone}
                </a>
              </li>
              <SocialLinks />
            </ul>
            <div className="text-xs text-muted-foreground">
              {t.contact.responseTime}
            </div>
          </div>
          <Card className="rounded-3xl border border-border/60 bg-card/40 p-6 backdrop-blur-md sm:p-8 lg:col-span-3 shadow-xl">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
                {...register('website')}
              />
              <FieldSet disabled={isSubmitting}>
                <FieldGroup>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field>
                      <FieldLabel>{t.contact.nameLabel}</FieldLabel>
                      <Input
                        {...register('name')}
                        placeholder={t.contact.namePlaceholder}
                      />
                      <FieldError>{errors.name?.message}</FieldError>
                    </Field>
                    <Field>
                      <FieldLabel>{t.contact.emailLabel}</FieldLabel>
                      <Input
                        {...register('email')}
                        placeholder={t.contact.emailPlaceholder}
                      />
                      <FieldError>{errors.email?.message}</FieldError>
                    </Field>
                  </div>
                  <Field>
                    <FieldLabel>{t.contact.subjectLabel}</FieldLabel>
                    <Input
                      {...register('subject')}
                      placeholder={t.contact.subjectPlaceholder}
                    />
                    <FieldError>{errors.subject?.message}</FieldError>
                  </Field>
                  <Field>
                    <FieldLabel>{t.contact.messageLabel}</FieldLabel>
                    <Textarea
                      {...register('message')}
                      placeholder={t.contact.messagePlaceholder}
                    />
                    <FieldError>{errors.message?.message}</FieldError>
                  </Field>
                </FieldGroup>
              </FieldSet>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl h-12 font-semibold shadow-lg shadow-primary/20 transition-all duration-300"
              >
                {isSubmitting ? (
                  <span>{t.contact.sending}</span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <Send className="h-4 w-4" /> {t.contact.send}
                  </span>
                )}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
