import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useMutation } from '@tanstack/react-query';
import { resendEmailService } from '../../helper/authService';
import { toast } from 'sonner';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, HeartPulse, LoaderCircle, Mail } from 'lucide-react';

export default function EmailInput() {
  const navigate = useNavigate()

  const mutation = useMutation({
    mutationFn: resendEmailService,
    onSuccess: (_response, { email }) => {
      localStorage.setItem('verificationEmail', email)
      toast.success('Verification email sent successfully')
      navigate('/emailVerification')
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || 'Something went wrong')
      } else {
        toast.error('Something went wrong')
      }
    },
  })

  const validationSchema = Yup.object({
    email: Yup.string()
      .email('Invalid email address')
      .required('Email is required'),
  });

  const formik = useFormik({
    initialValues: {
      email: ''
    },
    validationSchema,
    onSubmit: async (values) => {
      await mutation.mutateAsync(values)
    },
  })

  const styles = {
    input: `w-full rounded-xl border bg-white py-3.5 pl-11 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:ring-4 ${
      formik.touched.email && formik.errors.email
        ? 'border-red-400 focus:border-red-400 focus:ring-red-100'
        : 'border-gray-200 focus:border-primary focus:ring-red-100'
    }`,
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#fff9f8] px-4 py-12">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#ffe8e5] blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-24 h-[28rem] w-[28rem] rounded-full bg-[#ffefed] blur-3xl" />

      <section className="relative w-full max-w-md rounded-3xl border border-white/80 bg-white/90 p-7 shadow-[0_24px_80px_-32px_rgba(115,34,32,0.28)] backdrop-blur sm:p-10">
        <Link
          to="/login"
          className="mb-9 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-primary"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to login
        </Link>

        <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-fadedPrimary text-primary ring-1 ring-inset ring-[#f7d8d5]">
          <HeartPulse size={27} strokeWidth={2.2} aria-hidden="true" />
        </div>

        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">
          Pulse Aid account security
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-gray-950">
          Verify your email
        </h1>
        <p className="mt-3 text-sm leading-6 text-gray-600">
          Enter the email address linked to your account. We’ll send you a secure link to confirm it’s yours.
        </p>

        <form onSubmit={formik.handleSubmit} noValidate className="mt-8 space-y-5">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-semibold text-gray-800">
              Email address
            </label>
            <div className="relative">
              <Mail
                size={18}
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                autoCapitalize="none"
                spellCheck={false}
                placeholder="you@example.com"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                aria-invalid={Boolean(formik.touched.email && formik.errors.email)}
                aria-describedby={formik.touched.email && formik.errors.email ? 'email-error' : 'email-help'}
                className={styles.input}
              />
            </div>
            {formik.touched.email && formik.errors.email ? (
              <p id="email-error" role="alert" className="mt-2 text-sm text-red-600">
                {formik.errors.email}
              </p>
            ) : (
              <p id="email-help" className="mt-2 text-xs leading-5 text-gray-500">
                We’ll only use this address to send your verification link.
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={formik.isSubmitting || mutation.isPending}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-white shadow-lg shadow-red-900/10 transition hover:bg-secondary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-200 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {formik.isSubmitting || mutation.isPending ? (
              <>
                <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />
                Sending verification link…
              </>
            ) : (
              <>
                Send verification link
                <ArrowRight size={18} aria-hidden="true" />
              </>
            )}
          </button>
        </form>

        <p className="mt-7 border-t border-gray-100 pt-5 text-center text-sm text-gray-500">
          Already verified?{' '}
          <Link to="/login" className="font-semibold text-primary hover:text-secondary hover:underline">
            Sign in
          </Link>
        </p>
      </section>
    </main>
  )
}
