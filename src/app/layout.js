import "./globals.css";

import AuthProvider
from "@/providers/AuthProvider";

export default function RootLayout({
 children,
}) {

return (

<html>

<body>

<AuthProvider>

{children}

</AuthProvider>

</body>

</html>

);

}