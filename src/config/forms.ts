/**
 * Email signup: ONE value to fill in, and ONE place to choose the provider.
 *
 * Provider chosen: Brevo (Free plan). See seo/email-forms-setup.md for the account steps.
 *
 * HOW TO CONNECT (after the Brevo account and form exist):
 *   1. In Brevo: Marketing > Forms > your embedded sign-up form > Share > HTML code.
 *      Copy the value of the <form ... action="..."> attribute. It looks like
 *      https://xxxxxxxx.sibforms.com/serve/MUIFA...
 *   2. Paste it below as `brevoFormAction`.
 *   Nothing else in the code needs to change.
 *
 * While the value is empty the forms render a "Coming soon" state and do not submit.
 * The value is public (it is the form's public endpoint), so it is safe to commit.
 */
export type FormProvider = 'brevo' | 'mailerlite';

export const formsConfig = {
  provider: 'brevo' as FormProvider,

  /** Brevo embedded-form action URL. Example shape: https://xxxxxxxx.sibforms.com/serve/MUIFA... */
  brevoFormAction: '',

  /** MailerLite embedded-form action URL (only used if provider = 'mailerlite'). */
  mailerliteFormAction: '',
} as const;

type ProviderSpec = {
  /** Name attribute of the email input expected by the provider. */
  emailField: string;
  /** Name of the provider's own hidden anti-bot field, if it has one. */
  honeypotField: string | null;
  /** Extra hidden inputs the provider's HTML snippet contains. */
  hidden: Record<string, string>;
  /** Brevo's HTML form uses `locale` to pick the language of its confirmation email. */
  locale?: string;
};

const providers: Record<FormProvider, ProviderSpec> = {
  brevo: {
    emailField: 'EMAIL',
    honeypotField: 'email_address_check',
    hidden: {},
    locale: 'en',
  },
  mailerlite: {
    emailField: 'fields[email]',
    honeypotField: null,
    hidden: { 'ml-submit': '1', ants: 'true' },
  },
};

export const signupProvider = providers[formsConfig.provider];

export const signupAction: string =
  formsConfig.provider === 'brevo' ? formsConfig.brevoFormAction : formsConfig.mailerliteFormAction;

export function isSignupConnected(action: string = signupAction): boolean {
  return /^https:\/\//.test(action) && !/REPLACE_ME|example\.com|TODO/i.test(action);
}
