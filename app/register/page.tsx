import RegisterForm from "@/components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-md px-6 py-10">
      <h2 className="mb-6 text-2xl font-bold">Create an account</h2>
      <RegisterForm />
    </div>
  );
}
