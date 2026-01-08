import type { ReactNode } from "react"
import { useTheme } from "../context/ThemeContext"

const Card = ({children}: {children: ReactNode}) => {
   const {theme}= useTheme()
  return (
    <div>
      
    </div>
  )
}

export default Card
