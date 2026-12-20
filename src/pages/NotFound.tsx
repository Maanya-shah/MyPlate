import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-primary">404</h1>
        <p className="mt-2 text-muted-foreground">Page not found</p>
        <Link to="/admin/overview" className="mt-4 inline-block text-sm font-medium text-primary underline">Back to dashboard</Link>
      </div>
    </div>
  );
}
