import "./globals.css";
import ColSpan from "@/components/sidebar/ColSpan";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        <div className="h-screen">
          <div className="mx-auto max-w-7xl px-4 h-full">
            <div className="grid grid-cols-4 h-full">              
              <div className="col-span-3 border-x border-gray-700 px-4">
                {children}
              </div>

              <ColSpan />
            </div>            
          </div>          
        </div>          
      </body>
    </html>
  );
}
