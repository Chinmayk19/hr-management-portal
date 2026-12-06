import { Building2 } from "lucide-react";
import Card from "../components/ui/Card";
import LoginForm from "../features/auth/components/LoginForm";

const LoginPage = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-6">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 rounded-xl bg-primary p-3 text-white">
            <Building2 size={30} />
          </div>

          <h1 className="text-2xl font-bold">
            HR Management Portal
          </h1>

          <p className="mt-2 text-sm text-text-secondary">
            Sign in to manage your workforce.
          </p>
        </div>

        <Card>
          <h2 className="mb-6 text-xl font-semibold">
            Welcome back
          </h2>

          <LoginForm />
        </Card>

        <p className="mt-6 text-center text-xs text-text-secondary">
          Authorized HR personnel only.
        </p>
      </div>
    </div>
  );
};

export default LoginPage;