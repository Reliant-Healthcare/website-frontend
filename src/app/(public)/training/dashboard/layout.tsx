export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-[70vh] bg-background flex items-center justify-center p-6">
      {children}
    </div>
  );
}
