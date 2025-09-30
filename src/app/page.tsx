import Home from "./Componenet/Home";
import VideoPlayer from "./Componenet/VideoPlayer ";
import BrowserOSLanding from "./Componenet/BrowserOSLanding";
import New from "./Componenet/New";
import Why from "./Componenet/Why";
import Review from "./Componenet/Review";
import Share from "./Componenet/Share";
import One from "./Componenet/One";
import Foter from "./Componenet/Foter";
import Header from "./Componenet/Header";

export default function Page() {
  return (
    <div>
      <Header/>
      <Home />
      <VideoPlayer />
      <BrowserOSLanding/>
      <New/>
      <Why/>
      <Review/>
      <Share/>
      <One/>
      <Foter/>
       
    </div>
  );
}
