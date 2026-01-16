/**import inter forms using the next/font/google module during build, this is included in the
 * application and is added to the assests and then used when the site is visited
 */

import { Inter } from "next/font/google"
import { Lusitana } from "next/font/google"

/**export the fonts and specify the subset */
export const inter = Inter({ subsets: ["latin"] })
export const lustiana = Lusitana({ subsets: ["latin"], weight: ["400", "700"] })
