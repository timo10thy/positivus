import { useState } from "react";
import ColorMap from "./colors";

function Button({text,color}) {
    const [isClicked, setIsClicked] = useState(false);
    return (
        <button
            onClick={() => setIsClicked(true)}
            disabled={isClicked}
            className={`border border-black rounded-md px-6 py-2 text-sm ${ColorMap[color] || "bg-gray-500"}`}
        >
           {text}  
        </button>
    );
}

export default Button;