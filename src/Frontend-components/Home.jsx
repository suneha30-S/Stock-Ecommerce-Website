import HomeFooter from "../HomeContent.jsx/footerHome";
import TrendingDeals from "../HomeContent.jsx/homedeals";
import HomeHeader from "../HomeContent.jsx/HomeHeader";
import DealsAndBrands from "../HomeContent.jsx/homemiddle";
import Footer from "../HomeContent.jsx/Footer";
function HomePage(){
    return (
        <>
        <HomeHeader />
        <DealsAndBrands />
        <TrendingDeals />
        <HomeFooter />
        <Footer />
        </>
    )
}

export default HomePage;
