import {Route, BrowserRouter as Router, Routes} from 'react-router-dom';
import About from './Components/About';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import Dashboard from './Components/Dashboard';
import Home from './Components/Home';
import Products from './Components/Products';
import Pricing from './Components/Pricing';
import Signin from './Components/Signin';
import Signup from './Components/Signup';
import IPO from './Components/IPO';
import IPODetails from './Components/IPODetails';
import EditIPO from './Components/EditIPO';
import DailyReport from './Components/DailyReport';
import UserData from './Components/UserData';
import FallbackRouting from './Components/FallbackRouting';
import Portfolio from './Components/Portfolio';
import Wallet from './Components/Wallet';
import ChatBot from './Components/ChatBot';
import PrivacyPolicy from './Components/PrivacyPolicy';
import Terms from './Components/Terms';
import Mutualfund from './Components/Mutualfund';
import Contact from './Components/ContactUs';


//import Contact from './Components/Contact';

import {motion} from 'framer-motion';


const App = () => {
  return (
    <>
    <Router>
      <Navbar></Navbar>
        <Routes>
       
        <Route path="/" element={<Signin/>}></Route>
        <Route path="/dashboard" element={<Dashboard/>}></Route>
       <Route path="/home" element={<Home/>}></Route>
       <Route path="/about" element={<About/>}></Route>
      <Route path="/products" element={<Products/>}></Route>
      <Route path="/pricing" element={<Pricing/>}></Route>
      <Route path="/signin" element={<Signin/>}></Route>
      <Route path="/signup" element={<Signup/>}></Route>
      <Route path="/ipo" element={<IPO/>}></Route>
      <Route path="/ipodetails" element={<IPODetails/>}></Route>
      <Route path="/editIpo/:id" element={<EditIPO/>}></Route>
      <Route path="/dailyreport" element={<DailyReport/>}></Route>
      <Route path="/userdata" element={<UserData/>}></Route>
      <Route path="/portfolio" element={<Portfolio/>}></Route>
      <Route path="/wallet" element={<Wallet/>}></Route>
      <Route path="/policy" element={<PrivacyPolicy/>}></Route>
      <Route path="/terms" element={<Terms/>}></Route>
      <Route path="/mutualfund" element={<Mutualfund/>}></Route>
      <Route path="/contact" element={<Contact/>}></Route>
      <Route path="*" element={<FallbackRouting/>}></Route>
      
      </Routes>
      <ChatBot></ChatBot>
      <Footer></Footer>
    </Router>
  
    </>
  );
}

export default App;
