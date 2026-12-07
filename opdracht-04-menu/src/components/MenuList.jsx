import menu from "../data";
import MenuItem from "./MenuItem";
import { useState } from "react";

const MenuList = () => {
const [gerechten, setGerechten] = useState(menu)
console.log(gerechten);

    return (
        <section className="menu-container">
         
            {gerechten.map((gerecht) =>(
                <MenuItem 
                    key={gerecht.id}
                    img={gerecht.img}
                    title={gerecht.title}
                    price={gerecht.price}
                    desc={gerecht.desc}
                />  
            ))}
        </section>
        
    );
}
 
export default MenuList;