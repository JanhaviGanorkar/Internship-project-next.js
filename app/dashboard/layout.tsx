// app/dashboard/leads/layout.tsx

export default function LeadsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="p-4">
      {children}
    </div>
  );
}
