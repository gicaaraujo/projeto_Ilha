import { ArrowBigRightDash, ArrowUpRight } from "lucide-react";
import "./btn.css"

export default function btn(props:{name:string}){
    return(
        <button>
            <span className="adventure-button">{props.name}</span>
            <div className="meio"></div>
            <div className="icon-circle">
                <ArrowUpRight color="white" strokeWidth={2.5} size={24}/>
                </div>
                
       </button>
    );
}