import Articles from "./Articles/Articles";
import BanerApi from "./BanerApi/BanerApi";
import Brand from "./Brand/Brand";
import Existing from "./Existing/Existing";
import Desktop from "./Menu/Desktop/Desktop";
import Menu from "./Menu/Menu";
import Mobile from "./Menu/Mobile/Mobile";
import Off from "./Off/Off";
import Portlet from "./Portlet/Portlet";
import Product from "./Product/Product";
import Sellers from "./Sellers/Sellers";
import Slider from "./Slider/Slider";
import Times from "./Times/Times";

Menu
Slider
Times
Articles
Brand
Product










// api menu desktop




// api mobaile




// api desktop and mobaile slider_1




// api desktop and mobaile off


  // grid card 1 + 2


  // grid card 3 { => 0 + 1 + 2 




// api slider_2 desktop and grid mobaile





// slider_3 desktop and slider_3 mobaile




// best_selery desktop and mobaile




let FetchAll=async()=>{
  await Desktop();
  await Mobile();
  await BanerApi();
  await Off();
  await Portlet();
  await Existing();
  await Sellers()
}
FetchAll()