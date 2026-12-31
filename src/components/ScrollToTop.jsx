import {useEffect} from "react";
import {useLocaion} from "react-router-dom";

export default function ScrollToTop(){
    const { pathname} = useLocation();

    useEffect(() =>{
        window.scrollTo({
            top:0,
            bottom:0,
            behaviour:"instant",
        });
    }, [pathname]);

    return null;
}